# 🛡️ CyberShield — Threat Intelligence Dashboard

A production-ready React + Vite cybersecurity threat monitoring dashboard.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Visit: http://localhost:5173

**Login with any email + password (6+ chars)** — auth uses localStorage by default.

---

## 📁 Project Structure

```
cyber-threat-dashboard/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── App.jsx                    # Router + providers
    ├── main.jsx                   # Entry point
    ├── components/
    │   ├── Navbar.jsx             # Top nav with search + clock
    │   ├── Sidebar.jsx            # Left nav + user info
    │   ├── ThreatCard.jsx         # Individual threat item
    │   ├── AlertBox.jsx           # Alert notifications
    │   └── Charts.jsx             # Area, Bar, Pie charts
    ├── pages/
    │   ├── Login.jsx              # Auth login page
    │   ├── Register.jsx           # Account registration
    │   ├── Dashboard.jsx          # Main overview
    │   └── Feed.jsx               # Filterable threat list
    ├── context/
    │   ├── AuthContext.jsx        # User auth state
    │   └── ThreatContext.jsx      # Threat data + filters
    ├── routes/
    │   └── ProtectedRoute.jsx     # Auth guard
    ├── data/
    │   └── threats.js             # Mock threat data + chart data
    ├── firebase/
    │   └── firebaseConfig.js      # Firebase setup (fill in credentials)
    └── styles/
        ├── global.css             # CSS variables + base styles
        ├── login.css              # Auth page styles
        └── dashboard.css          # Dashboard + component styles
```

---

## 🔧 Technologies

| Tech | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool |
| React Router 6 | Client-side routing |
| Recharts | Charts & visualizations |
| React Icons | Icon library |
| Firebase (optional) | Auth + database |

## 🔥 Features

- ✅ Login & Register pages with validation
- ✅ Protected routes (auth guard)
- ✅ Sidebar navigation with active states
- ✅ Top navbar with live clock + search
- ✅ Dashboard with stat cards, threat list, alerts, charts
- ✅ Live Feed page with severity filters
- ✅ Fully custom dark cyber UI (no UI library)
- ✅ CSS variables for easy theming

## 🔑 Adding Firebase Auth

1. Go to https://console.firebase.google.com
2. Create a project → Add web app
3. Copy credentials into `src/firebase/firebaseConfig.js`
4. Enable Email/Password auth in Firebase Console
5. Update `AuthContext.jsx` to use `signInWithEmailAndPassword`

## 🎨 Theming

All colors are in `src/styles/global.css` under `:root { }`.
Change `--accent-cyan` to any color to retheme the whole app.
