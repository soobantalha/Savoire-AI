# Savoiré AI — v2.1

Think less. Know more. · Sooban Talha Technologies · soobantalhatech.xyz

This folder is the complete, drop-in v2.1 build. It is the v2.0 codebase plus the
three things you asked for — coupons removed, voice input everywhere, and a
rebuilt wizard + phone GUI.

---

## 1 · What changed

### Coupons — gone, completely
| Removed | Where it was |
|---|---|
| "Redeem Carnival Code" sidebar card | `dashboard.html` |
| `redeemCarnivalCode()` JS function | `app.js` (dead code after `END OF FILE`) |
| `/api/redeem-coupon.js` | deleted |
| `/api/setup-coupons.js` | deleted — it was a **public GET** that reseeded 200 codes |
| Old `/api/verify-payment.js` | moved to `api/_deprecated/`, route now points at `verify-payment-2` |

Verified: `grep -i "coupon|carnival|redeem"` returns **0 hits** across
`app.js`, `dashboard.html`, `style.css`, `payments.js`.

> Why it mattered: `setup-coupons.js` had no auth. Anyone calling
> `/api/setup-coupons` re-armed all 200 spent codes (20,000,000 credits).

### Voice input — three ways in
1. **Home screen Ask bar** (new) — pick a format chip, tap the mic, speak, hit Generate.
   No wizard at all. This is the one-tap path for phones.
2. **Inside the wizard** — a mic pill floats on the topic field.
3. **Mega-bundle** topic field — same mic, auto-mounted.

Details:
- Recognition language follows the wizard's output language (22 languages mapped,
  `hi-IN`, `ur-PK`, `ar-SA` … from `en-IN` default).
- Live interim transcript, auto-restart on pause, character cap at 4,000.
- Graceful failures: unsupported browser → mic hidden; mic blocked / no mic /
  offline → human-readable toast, never a dead button.
- No permissions are requested until the player taps the mic.

### Wizard GUI — rebuilt chrome
- **Upper rail**: ✕ close · "Step 2 of 6 · Topic" · 6-segment progress bar.
- **Summary strip**: live chips for tool / language / depth / style — tap any chip
  to jump back to that step.
- **⚡ Generate now**: one tap with whatever is already selected.
- Keyboard: `←` `→` to move steps, `Esc` to exit.
- Sticky footer with Back / Continue, safe-area aware.

### Phone GUI
| Fix | Before → after |
|---|---|
| Ask bar position | buried 800px below the fold → first thing under the title |
| Home screen on landscape | 823px tall in a 390px viewport → fits one screen |
| Useless desktop hints on touch | hidden on phones |
| Bottom dock | was invisible (a stale `sv-modal-open` class) → always visible |
| Header icons | Font Awesome tofu boxes → real glyphs via an `sv-no-fa` fallback |
| Header logo | broken image (1024px `clogo.png` unconstrained) → fitted to the mark |
| Touch targets | 44px minimum, iOS 16px input rule applied |
| Safe areas | `env(safe-area-inset-*)` on dock, footer, sheets |

### Also in this build
- `style-v21.css` — the entire v2.1 skin in **one file**. Delete it and v2.0 returns.
- `manifest.webmanifest` + `sw.js` — installable, offline app shell. `/api/*` is
  never cached (credits must stay honest).
- `og-image.png` (1200×630), `clogo-64/192/512.png`.
- `vercel.json` — serves `/` → `site/index.html`, `/dashboard` → `site/dashboard.html`,
  keeps every asset on the same origin so existing paths keep working.

---

## 2 · Deploy (5 minutes)

```bash
# 1. replace the old files with this folder
# 2. set env vars in Vercel (unchanged from v2.0)
#    MESH_API_KEY · RAZORPAY_KEY_ID · RAZORPAY_KEY_SECRET
#    FIREBASE_ADMIN_KEY (or _BASE64) · FIREBASE_API_KEY (optional)
# 3. push
vercel --prod
```

Environment variables are exactly the ones v2.0 already uses — nothing new is
required, because voice runs entirely in the browser (Web Speech API).

### Routing you now get
| URL | Serves |
|---|---|
| `/` | `site/index.html` |
| `/dashboard` · `/dashboard.html` | `site/dashboard.html` |
| `/login` | `site/login.html` |
| `/api/study` | `api/study.js` |
| `/api/verify-payment` | `api/verify-payment-2.js` (safe version) |
| `/api/redeem-coupon` · `/api/setup-coupons` | `410 Gone` |

---

## 3 · Browser support for voice

| Browser | Works | Note |
|---|---|---|
| Chrome Android | ✅ | best; sends audio to Google |
| Safari iOS 14.5+ | ✅ | mic flag shows; requires a tap |
| Chrome / Edge desktop | ✅ | |
| Firefox | ❌ | API missing — mic hides itself cleanly |
| In-app browsers (Instagram, FB) | ⚠️ | often blocked; falls back to typing |

Speech is transcribed by the **browser's** engine (Google/Apple), not by Mesh —
no extra API key, no extra cost.

---

## 4 · Tested

Rendered and scripted in headless Chromium at 844×390 (landscape phone),
390×844 (portrait phone) and 1440×900 (desktop):

- wizard mounts on all 3 → rail, 6 segments, counter, 4 summary chips, quick-generate ✅
- voice transcript lands in the field **and** in `wizardData.topic` ✅
- format chips switch correctly ✅
- **0 page errors, 0 console errors** on all three viewports ✅

Not tested here (needs your env): real Firebase login, real Mesh generation,
Razorpay, Vercel routing.

---

## 5 · Files

```
savoire-v2.1/
├── site/                     ← everything the browser loads
│   ├── dashboard.html        (coupon card removed, v2.1 scripts + manifest)
│   ├── index.html            (og-image, manifest, touch icons)
│   ├── login.html
│   ├── app.js                (v2.1, dead coupon function removed)
│   ├── payments.js
│   ├── style.css             (unchanged v2.0)
│   ├── style-v21.css         ← NEW · all v2.1 styling
│   ├── v21-voice.js          ← NEW · mic on wizard + mega fields
│   ├── v21-wizard.js         ← NEW · wizard chrome
│   ├── v21-ask.js            ← NEW · voice-first home bar + icon probe
│   ├── clogo.png · clogo-64/192/512.png · og-image.png
│   ├── manifest.webmanifest · sw.js
│   ├── privacy.html · terms.html · sitemap.xml
├── api/                      ← Vercel functions
│   ├── study.js · user-tokens.js · create-order.js · verify-payment-2.js
│   ├── credit-history.js · history.js · saved.js · delete-account.js
│   ├── health.js · firebase-config.js · _firebase.js
│   ├── _removed/index.js     (410 for coupon routes)
│   └── _deprecated/verify-payment.v1.deprecated.js
├── vercel.json · package.json · README.md
└── preview-*.png             (screenshots of this build)
```

---

*Built by Sooban Talha Technologies. Free forever for every student on Earth.*
