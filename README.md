# ⚔ WAR PULSE
### Real-Time Global Conflict Tracker

> A full-stack web application that visualizes active global conflicts on an interactive 3D globe.

![WAR PULSE](https://img.shields.io/badge/Status-In%20Development-red?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb)

---

## 📌 Overview

WAR PULSE is a real-time global conflict tracking dashboard that displays ongoing wars and armed conflicts on an interactive 3D globe. Each conflict is represented by color-coded pulsing dots based on severity, with detailed information accessible via a sliding sidebar panel.

---

## ✨ Features

- 🌍 **Interactive 3D Globe** — Powered by Globe.GL and Three.js with auto-rotation
- 🔴 **Severity Color System** — Critical / High / Medium / Low color-coded conflict zones
- 💀 **Live Fatality Data** — Real-time fatality counts per conflict zone
- 📰 **Latest Events Feed** — Floating panel showing most recent global conflict events
- 📊 **Stats Bar** — Live count of active conflicts, total fatalities, and severity breakdown
- 🗂 **Conflict Sidebar** — Detailed conflict info slides in on dot click
- 📱 **Fully Responsive** — Works on desktop and mobile
- ⚡ **30-Min Cache** — Smart caching to avoid excessive API calls

---

## 🖥 Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js + Vite | UI framework |
| Globe.GL | 3D interactive globe |
| Framer Motion | Animations & transitions |
| React Query | Data fetching & caching |
| Axios | HTTP client |
| Leaflet.js | 2D map fallback (no WebGL) |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express | REST API server |
| MongoDB + Mongoose | Database & persistence |
| node-cache | In-memory caching (30 min TTL) |
| Axios | External API calls |

---

## 📁 Project Structure

```
war-pulse/
│
├── war/                          # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Globe.jsx         # 3D globe with dots & rings
│   │   │   ├── StatsBar.jsx      # Floating stats overlay
│   │   │   ├── ConflictSidebar.jsx
│   │   │   ├── LatestEvents.jsx
│   │   │   ├── MapFallback.jsx   # Leaflet 2D fallback
│   │   │   └── Loader.jsx
│   │   ├── hooks/
│   │   │   └── useConflicts.js   # React Query hooks
│   │   ├── utils/
│   │   │   └── conflictHelpers.js
│   │   ├── styles/               # Separate CSS per component
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
│
└── warbackend/                   # Backend (Node.js + Express)
    ├── server.js                 # Entry point
    ├── .env
    ├── package.json
    └── src/
        ├── config/
        │   └── db.js             # MongoDB connection
        ├── models/
        │   └── Conflict.js       # Mongoose schema
        ├── services/
        │   └── conflictService.js
        ├── controllers/
        │   ├── conflictController.js
        │   └── eventController.js
        ├── routes/
        │   ├── conflicts.js
        │   └── events.js
        ├── middleware/
        │   └── errorHandler.js
        └── cache/
            └── index.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (optional — runs in cache-only mode without it)

---

### Frontend Setup

```bash
# Navigate to frontend
cd war

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

Frontend runs at: `http://localhost:5173`

**.env (Frontend)**
```env
VITE_API_BASE_URL=http://localhost:5000
```

---

### Backend Setup

```bash
# Navigate to backend
cd warbackend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

Backend runs at: `http://localhost:5000`

**.env (Backend)**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/warpulse
CACHE_TTL=1800
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Server health check |
| GET | `/api/conflicts` | All active conflicts |
| GET | `/api/conflicts/stats` | Totals & severity counts |
| GET | `/api/conflicts/:country` | Single conflict by country |
| POST | `/api/conflicts/refresh` | Force cache refresh |
| GET | `/api/events/latest` | Latest 30 global events |

---

## 🎨 Severity Color System

| Color | Level | Severity | Fatalities |
|---|---|---|---|
| 🔴 Red `#ff1a1a` | Critical | 8–10 | 5,000+ |
| 🟠 Orange `#ff6600` | High | 5–7 | 500–4,999 |
| 🟡 Yellow `#ffcc00` | Medium | 2–4 | 10–499 |
| 🟢 Green `#4aaa4a` | Low | 1 | < 10 |

---

## 🌍 Tracked Conflicts

| # | Country | Conflict | Since |
|---|---|---|---|
| 1 | 🇺🇦 Ukraine | Russo-Ukrainian War | 2022 |
| 2 | 🇵🇸 Palestine | Israel-Gaza War | 2023 |
| 3 | 🇸🇩 Sudan | Sudan Civil War | 2023 |
| 4 | 🇲🇲 Myanmar | Myanmar Civil War | 2021 |
| 5 | 🇾🇪 Yemen | Yemeni Civil War | 2014 |
| 6 | 🇸🇴 Somalia | Al-Shabaab Insurgency | 2006 |
| 7 | 🇪🇹 Ethiopia | Amhara & Oromo Conflicts | 2020 |
| 8 | 🇲🇱 Mali | Sahel Insurgency | 2012 |
| 9 | 🇨🇩 DRC | Eastern DRC Conflict | 1996 |
| 10 | 🇭🇹 Haiti | Haiti Gang Crisis | 2021 |
| 11 | 🇨🇴 Colombia | ELN Insurgency | 1964 |
| 12 | 🇧🇫 Burkina Faso | Burkina Faso Insurgency | 2015 |

---

## 🔮 Roadmap

- [x] 3D Globe with conflict dots and pulsing rings
- [x] Conflict sidebar with detailed info
- [x] Stats bar with live counts
- [x] Latest events feed
- [x] Backend with Express + caching
- [ ] MongoDB persistence
- [ ] Deployment (Vercel + Railway)
- [ ] Historical conflict timeline
- [ ] News feed per conflict
- [ ] Email alerts for new conflicts

---

## 👨‍💻 Developer

**Kartikey**
BCA Student — School of Management Science, Varanasi
Skills: React, Node.js, Data Analytics

---

## ⚠️ Disclaimer

Data presented in WAR PULSE is for educational and informational purposes only. Fatality figures are estimates and may not reflect official counts.

---

*Built with ❤️ and ⚔️ by Kartikey*
