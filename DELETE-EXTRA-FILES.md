# Purani files hi update — kya delete karna hai

Sab kuch **purani files ke andar** hai. Koi nayi `.js` / `.css` file nahi chahiye.

## 1 · Sirf ye 5 files replace karo (baaki chhedne ki zaroorat nahi)

| File | Kya badla |
|---|---|
| `app.js` | voice engine + wizard GUI + ask bar andar add (Section v2.1 A/B/C) |
| `style.css` | v2.1 styles neeche append |
| `dashboard.html` | coupon card hataya, ask bar inline, dock emoji, v2.1 tag |
| `vercel.json` | same routes, kuch nahi toota |
| `package.json` | version 2.1.0 |

`index.html`, `login.html`, `payments.js`, `clogo.png`, `logo.png`, `privacy.html`,
`terms.html`, `sitemap.xml`, aur `api/` ka baaki sab **bilkul waisa hi** hai.

## 2 · Ye 2 files DELETE karo (coupon system)

```
del api\redeem-coupon.js
del api\setup-coupons.js
```

PowerShell:

```powershell
cd C:\Users\Sooban Talha\Desktop\savoireai-main
Remove-Item .\api\redeem-coupon.js  -Force
Remove-Item .\api\setup-coupons.js  -Force
```

> `setup-coupons.js` ek **public GET** tha — koi bhi call karke 200 coupon
> (20,000,000 credits) wapas "unused" kar sakta tha. Isliye delete zaroori hai.

## 3 · Agar pichhle v2.1 folder se ye 5 nayi files aa gayi hain to DELETE

```
del style-v21.css
del v21-voice.js
del v21-wizard.js
del v21-ask.js
del sw.js
del manifest.webmanifest
```

PowerShell (line by line):

```powershell
Remove-Item .\style-v21.css        -Force -ErrorAction SilentlyContinue
Remove-Item .\v21-voice.js         -Force -ErrorAction SilentlyContinue
Remove-Item .\v21-wizard.js        -Force -ErrorAction SilentlyContinue
Remove-Item .\v21-ask.js           -Force -ErrorAction SilentlyContinue
Remove-Item .\sw.js                -Force -ErrorAction SilentlyContinue
Remove-Item .\manifest.webmanifest -Force -ErrorAction SilentlyContinue
```

Ek hi line me (copy-paste):

```powershell
Remove-Item .\style-v21.css, .\v21-voice.js, .\v21-wizard.js, .\v21-ask.js, .\sw.js, .\manifest.webmanifest -Force -ErrorAction SilentlyContinue
```

Aur agar `clogo-64.png`, `clogo-192.png`, `clogo-512.png`, `og-image.png` bhi
ban gaye the:

```powershell
Remove-Item .\clogo-64.png, .\clogo-192.png, .\clogo-512.png, .\og-image.png -Force -ErrorAction SilentlyContinue
```

## 4 · Ye 2 files bhi delete (purana + khatarnak)

```
del api\verify-payment.js
```

Ye v1 tha — `plan` aur `uid` **browser se** leta tha, isliye koi bhi fake
"payment success" bhej kar free credits le sakta tha. v2.1 me
`verify-payment-2.js` hi use hota hai.

```powershell
Remove-Item .\api\verify-payment.js -Force -ErrorAction SilentlyContinue
```

## 5 · Confirm karo ki clean hai

```powershell
cd C:\Users\Sooban Talha\Desktop\savoireai-main
Get-ChildItem -Recurse -File | Select-Object FullName
Select-String -Path *.html,*.js,*.css,api\*.js -Pattern "coupon|carnival|redeem" -SimpleMatch
```

Doosri command ka output **khaali** hona chahiye = coupon system poora gaya. ✅

## 6 · Deploy

```powershell
npm install
vercel --prod
```

Env vars purane hi rahenge: `MESH_API_KEY`, `RAZORPAY_KEY_ID`,
`RAZORPAY_KEY_SECRET`, `FIREBASE_ADMIN_KEY`.
Voice ke liye koi naya key nahi chahiye — browser ka speech engine use hota hai.
