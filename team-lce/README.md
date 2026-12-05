# Team LCE — Candidate Digital Command Centre

React (Vite) + Tailwind CSS v3

## Run karne ke liye
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
```

## Folder structure
```
team-lce/
├── index.html                 # fonts, title, favicon
├── tailwind.config.js         # 🎨 COLORS (light-blue), fonts, animations, breakpoints
├── public/favicon.svg         # favicon
└── src/
    ├── main.jsx               # entry
    ├── App.jsx                # saare sections yahan jude hain (order badalna ho to yahin)
    ├── index.css              # global css (grain, dots mask, range slider)
    ├── components/ui/Logo.jsx   # navbar + login logo (yahin se badlo)
    │
    ├── context/AuthContext.jsx # 🔐 login / register / logout (localStorage, demo)
    ├── data/rateCard.js       # 💰 saari prices, packages, WhatsApp packs, add-ons, contact email/phone
    ├── utils/
    │   ├── pricing.js         # total calculate karne ka logic
    │   └── format.js          # ₹ formatting
    ├── hooks/
    │   ├── useQuote.js        # quotation ka poora state + actions
    │   ├── useScrollState.js  # nav / side-rail / panel show-hide
    │   ├── useInView.js       # scroll reveal
    │   └── useAnimatedNumber.js
    │
    └── components/
        ├── auth/              # LoginPage.jsx (pehla page), Field.jsx
        ├── layout/            # Nav, Rail, Panel (right side quote), MobileBar, Footer, Background
        ├── sections/          # Hero, About, Packages, Process, Divider,
        │                      # Channels, Field, WhatsApp, Addons, Quotation, arts.jsx
        └── ui/                # Button, Reveal, Check, Toggle, Stepper, Segmented, Mod, Row, Band ...
```

## Common changes
| Kya badalna hai | Kahan |
|---|---|
| Light-blue color | `tailwind.config.js` → `colors.accent` / `accent2` (+ `rgba(90,169,255,…)` wali glow values) |
| Prices / items / text of packages | `src/data/rateCard.js` |
| Email / phone | `src/data/rateCard.js` → `CONTACT` |
| Logo | `src/components/ui/Logo.jsx` (navbar + login) and `public/favicon.svg` (favicon) |
| Hero / About text | `src/components/sections/Hero.jsx`, `About.jsx` |
| Button style | `src/components/ui/Button.jsx` |

Breakpoints (`tailwind.config.js` → `screens`): `lt1180:` = 1180px se chhote, `lt860:` = 860px se chhote, `ge1180:` = 1180px+ ...

## Login
- Site khulte hi pehle `LoginPage` aata hai (`src/App.jsx` mein `user ? <Site/> : <LoginPage/>`).
- Register: Name, Constituency, Email, Password. Sign in: Email + Password.
- Naam + constituency navbar, right-side quotation panel aur Quotation form mein auto-fill hote hain.
- Ye **frontend-only demo** hai: data browser ke localStorage mein rehta hai. Real backend lagana ho to
  `src/context/AuthContext.jsx` ke `register()` / `login()` / `logout()` mein apni API call laga do.
