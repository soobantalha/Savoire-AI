# Savoiré AI — V2.1 Upgrade Plan

**From:** v2.0.0 (current codebase) · **To:** v2.1.0
**Prepared:** 7 Dec 2026 · **Based on:** full read of `app.js`, `study.js`, `dashboard.html`, `index.html`, `payments.js`, and all 15 API files

---

## The one-line positioning

> **v2.0 = "it generates five study formats."**
> **v2.1 = "it remembers what I studied and tells me what to revise today."**

Right now Savoiré is a **generator**. The moment you add memory + revision scheduling, it becomes a **study system** — that's what makes students come back daily instead of weekly, and daily return is what makes the ₹99 pack convert.

---

## Everything I found in the code (the receipts)

These are real issues in the files you uploaded, in priority order.

### 🔴 A. Things that will cost you money or break at scale

| # | File | Problem | Why it matters |
|---|---|---|---|
| A1 | `study.js:1388` | Credits are billed from `global.__savoireLastUsage` — a **module-level global**, zeroed at request start (`study.js:1056`). | Two overlapping requests on the same warm lambda overwrite each other's usage. Under concurrency you charge the wrong amount (or zero). Must be **per-request** (`const usage = {tokens:0}` passed down). |
| A2 | `study.js`, `user-tokens.js`, `create-order.js`, `redeem-coupon.js`, `delete-account.js` | **No rate limiting anywhere** in the repo. | One loop of `curl` with a valid token drains 1M credits in minutes and hammers your Mesh bill. Needs per-uid + per-IP throttle in Firestore (or Upstash Redis) before you promote v2.1. |
| A3 | `setup-coupons.js` | Public **GET** endpoint that writes **200 × 100,000-credit coupons** (20,000,000 credits). It reseeds them to `unused` if anyone calls it again. | Anyone who guesses `/api/setup-coupons` re-arms every spent coupon. **Delete this file from the deployment** and keep the seeder as a local script. |
| A4 | `verify-payment.js` (v1) | Still present, still insecure: trusts `plan` + `uid` **from the request body**, compares HMAC with `!==`. | `verify-payment-2.js` is correct and lock-tight. Delete v1 or Vercel will happily serve `/api/verify-payment` to whoever calls it. |
| A5 | `redeem-coupon.js:31` | Coupon is marked `used` but has **no per-user limit, no expiry, no attempt counter**. | Coupon codes are 6 chars (`SV-XXXXXX`) — brute-forceable at ~1 in 2 billion, but a scripted loop plus no rate limit makes it a real risk. Add `expiresAt`, `usedBy != uid`, and 5-attempt lockout. |
| A6 | `user-tokens.js:145` | "Fix crazy balances" logic **silently rewrites** balances > 50M to a computed value. | Good intention, terrible UX: a legitimate Ultra+ user can get wiped and will never know why. Replace with a **signed ledger** (every credit movement = one `creditHistory` doc) and reconcile from the ledger, not from a guess. |
| A7 | `create-order.js` vs `verify-payment-2.js` | Prices/credits are duplicated in **three** places (`create-order.js`, `verify-payment-2.js`, `payments.js`). | You already changed the Ultra pack once (2M vs 3M Mega in `dashboard.html:1733`). A price change today requires 4 edits and a prayer. Move to one `plans.js` module **server-side only**. |
| A8 | `dashboard.html:1698` | Says **"Pay once, use forever. No monthly expiry."** while the same page says *"unused pack expires in 30 days"* (line 1870) and `verify-payment-2.js` sets `validity_till = +30 days`. | This is a **consumer-protection problem** in India (CPA 2019 / misleading advertisement). Fix the copy before any paid campaign — one screenshot is all a refund complaint needs. |

### 🟠 B. Reliability + UX problems students will feel

| # | Where | Problem |
|---|---|---|
| B1 | `study.js:37` + `vercel.json:3` | `MESH_TIMEOUT_MS = 90_000` but `maxDuration = 60`. A slow model aborts the function *before* the model timeout — the student sees a generic failure at 60s. Set model timeout to **45s** and `maxDuration` to **60s** with a hard client-side "still working" message. |
| B2 | `study.js` (`PINNED_MODEL = 'amazon/nova-micro-v1'`) | Most users get a **micro** model for a *study* product — the quality ceiling is low for 2,000-word expert notes. Add **plan-aware model routing**: free → micro/flash; paid → a stronger model. Same file, one map. |
| B3 | `dashboard.html` | References **`fixes.js`** and **`/pricing.html`** — neither exists in the upload (404s). `study.js:1127` also sends `upgrade_url: '/pricing.html'`. |
| B4 | `app.js:5711+` area | `redeemCarnivalCode()` at `app.js:5783` is a leftover — there's a working `/api/redeem-coupon`, so this is dead/duplicated logic sitting after the "END OF FILE" banner. |
| B5 | `index.html:718` | A stray **Cloudflare email-decode script** (`/cdn-cgi/scripts/...`) — means the page was saved from a CF-proxied site. Not on Vercel, it 404s on every load. |
| B6 | `.png` `logo.png`, `clogo.png` | No favicon.ico, no `manifest.webmanifest`, **no service worker** — despite `package.json` showing no PWA setup. Students on ₹8k Android phones with 2G need "Add to Home Screen". |
| B7 | `app.js` | No offline/degraded mode. If `/api/study` fails, everything is lost. Cache the last 3 results in IndexedDB and show them read-only when offline. |

### 🟡 C. Product gaps (free wins that competitors charge for)

| # | Gap | Effort | Payoff |
|---|---|---|---|
| C1 | **Anki export (.apkg)** — you generate flashcards but can't export them. `grep anki` → 0 matches. | ~1 day | The single most-requested feature from med students. Instant retention. |
| C2 | **Spaced repetition scheduler** — "reviewed" exists as a word, not a system. No SRS anywhere. | ~3 days | Turns weekly users into daily users. This is the V2.1 headline. |
| C3 | **Doubt-chat** (ask a follow-up on generated notes). `grep chat` → only mentions in comments. | ~2 days | Students finish notes and immediately have questions. Cheap to build on the same SSE pipeline. |
| C4 | **Study plan / exam countdown** — no concept of a syllabus or a date. | ~2 days | Big emotional hook ("Board exam in 38 days"). |
| C5 | **Voice-over (listen mode)** — 0 mentions of voice/TTS. | ~1 day | Commute revision; huge for UPSC/NEET aspirants. |
| C6 | **Image/PDF → notes (OCR)** — no upload path. | ~3 days | "Photo my textbook page" is the #1 use case for a phone-first audience. |
| C7 | **Hindi/Hinglish UI strings** — 10 output languages supported (`app.js:1170`), but the *interface* is English-only. | ~2 days | Your actual market. |
| C8 | **Shareable read-only link** — Share exists, but it likely produces text/PDF only. A `/s/<id>` page = organic growth loop + SEO. | ~2 days | Free acquisition. |

---

## Proposed V2.1 scope — 4 pillars

### Pillar 1 · **Trust & Compliance** (do first, ~1.5 days)
1. Kill `verify-payment.js` (v1), `setup-coupons.js` (route), and dead `redeemCarnivalCode()`.
2. Add `api/_plans.js` — single source of truth for price ↔ credits ↔ validity.
3. Add `api/_ratelimit.js` — Firestore/Upstash token bucket: 20 generations/hour free, 120 paid; 5 coupon attempts/day.
4. Rewrite the pricing copy so all four surfaces agree: **30-day validity, stated once, everywhere** (`dashboard.html:1698` contradicts line 1870 today).
5. Add per-request usage accounting → fix A1.

### Pillar 2 · **Brand v2.1** (~0.5 day, design already done)
The lockup is in `savoire-v2.1/logo-lockup.html`. Keep the V2.0 story (gold scholar face + blue crystal), flatten it so it survives 32px, set the wordmark in type instead of artwork, and add a **version chip** you bump each release. Ship: `favicon.ico`, `icon-192.png`, `icon-512.png`, `og-image.png` (1200×630), `manifest.webmanifest`.

### Pillar 3 · **Revision Engine — the headline feature** (~4 days)
This is what makes v2.1 *feel* new.

- **`/api/review`** + Firestore `users/{uid}/cards/{cardId}` with `{ front, back, topic, tool, ease, interval, dueAt, lapses }`.
- SM-2 lite (3 buttons: Again / Good / Easy) — no algorithm theatre.
- **"Today" home screen** in `dashboard.html`: *"12 cards due · 1 quiz to retry · streak 6 🔥"* — one tap to start.
- Push/email nudge via `resend` (already in `package.json` but **never used** — `grep resend` → 0 matches). Daily 7 PM IST "3 minutes of revision" mail.
- Streak survives the reset — currently streak is client-only maths in `app.js:424`, easy to game; move the source of truth server-side.

### Pillar 4 · **Export & Input** (~3 days)
- **Anki `.apkg` export** for flashcard decks (C1).
- **Copy → Notion / Google Docs** button (cheap, high perceived value).
- **Textbook photo → notes** (C6) via one vision call, capped at 3 images/day on free.
- **Hindi UI toggle** (C7) for dashboard chrome + wizard labels only.

---

## Suggested release sequence

| Build | Contents | Target |
|---|---|---|
| **2.1.0-beta** | Pillars 1 + 2 (trust + brand) | 1 week |
| **2.1.0** | + Revision Engine, "Today" home | 2–3 weeks |
| **2.1.1** | + Anki export, OCR, Hindi UI | +2 weeks |
| **2.2.0** | Doubt-chat, study plans, `/s/` share pages | next month |

Ship beta to your 200 carnival-code users first — they're already in Firestore and they'll tell you which pillar matters.

---

## Metrics to instrument in v2.1 (currently zero analytics)

You have `historyCount`, `savedCount`, `sessions`, `streak` — all client-reported (`user-tokens.js:70`), so all untrustworthy. Add **server-side** events on `/api/study`:

`generation_started` · `generation_completed` · `credits_charged` · `daily_active` · `review_completed` · `pack_viewed` · `pack_purchased`

Then you can finally answer: *what % of free users hit 0 credits before day 7?* That single number sets your whole pricing.

---

## What I'd personally ship first

If you only do three things in v2.1: **(1)** delete the two dangerous endpoints, **(2)** fix the "use forever" copy, **(3)** ship the flatten-the-logo brand sheet. Those cost ~2 days and remove the three ways v2.0 can genuinely hurt you. The Revision Engine is the growth play — but it's worthless if a coupon script or a refund complaint takes the site down first.

---

*Next step: say the word and I'll start writing the actual v2.1 files — `_plans.js`, `_ratelimit.js`, the patched `study.js` billing block, and the `review` API are all straightforward from here.*
