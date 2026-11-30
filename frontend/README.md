# 🚆 IRCTC Next Generation e-Ticketing System (Official Replica)

<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=mui&logoColor=white" alt="MUI v6" />
  <img src="https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap 5" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript ES6+" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
</div>

<br />

<div align="center">
  <h3><strong>भारतीय रेल • INDIAN RAILWAYS</strong></h3>
  <p><em>Safety &nbsp;|&nbsp; Security &nbsp;|&nbsp; Punctuality</em></p>
  <p>An authentic, full-featured, and state-of-the-art web application clone of India's largest online railway booking portal (<a href="https://www.irctc.co.in/nget/train-search">IRCTC</a>). Built for high performance, modern responsiveness, and zero-latency local data persistence.</p>
</div>

---

## 🌟 About The Project

This project is a comprehensive frontend engineering replica of the **Indian Railway Catering and Tourism Corporation (IRCTC)** portal (`www.irctc.co.in/nget/train-search`). Designed with exact institutional aesthetics—featuring the Indian Railways deep navy blue (`#08246c`) and vibrant action orange (`#fb7e15`) palette—this application provides a seamless end-to-end ticket reservation journey, live PNR tracking, and running train status simulations directly inside the browser using React Context and `localStorage`.

---

## ✨ Key Features & Architectural Highlights

### 🏛️ 1. Authentic Institutional UI/UX
- **Dual Header Structure**: Top utility strip (Login, Register, Alerts, Profile) combined with the primary navigation bar featuring the official `भारतीय रेल / INDIAN RAILWAYS` crest and corporate `IR / IRCTC` badge.
- **Vande Bharat Hero Banner**: High-resolution train background overlayed with official Indian Railways typography (`Safety | Security | Punctuality`).
- **Interactive Search Portal**: Left-aligned booking card with dual tabs (`PNR STATUS` | `CHARTS / VACANCY`), station autocomplete swap (`⇄`), multi-class selectors (`1A`, `2A`, `3A`, `SL`, `CC`, `EC`, `2S`), and dynamic quota filters (`GENERAL`, `TATKAL`, `LADIES`, `SR. CITIZEN`, `DIVYAANG`).
- **Official 2x2 Concessions Grid**: Supports all four official checkbox criteria (`Person With Disability`, `Flexible With Date`, `Train with Available Berth`, and `Railway Pass Concession`).
- **AskDISHA 2.0 AI Assistant Widget**: Floating interactive virtual assistant widget at the bottom-right corner.

### 🚂 2. End-to-End Booking Flow
- **Search Results (`/search-results`)**: Lists scheduled trains with departure/arrival timelines, operating days, and class-wise dynamic fare/availability boxes (`Available` vs `Waiting List`). Includes instant filters and sorting.
- **3-Step Booking Wizard (`/booking`)**:
  1. *Passenger Details*: Add up to 6 passengers with Name, Age, Gender, and Berth Preferences (`Lower`, `Upper`, `Side Lower`, etc.).
  2. *Review Booking*: Verify itinerary, travel schedule, and passenger manifests.
  3. *Secure Payment*: Mock checkout supporting UPI (`@upi`), Credit/Debit Cards, and NetBanking with automated tax and reservation fee breakdowns.
- **Booking Confirmation (`/booking-confirmation`)**: Generates an animated confirmation screen, assigns a unique **10-digit PNR number**, and generates a clean **Printable E-Ticket** (`window.print()`).

### 🔍 3. Live Passenger & Train Services
- **PNR Status Lookup (`/pnr-status`)**: Instant verification of any 10-digit PNR number to display live confirmation status (`CNF`, `RAC`, `WL`) and passenger berth positions.
- **Live Running Train Tracker (`/train-status`)**: Simulated station-by-station running status tracker displaying distance (`km`), delay indicators, and real-time station timelines.
- **My Bookings (`/my-bookings`)**: Comprehensive ticket management dashboard supporting instant ticket cancellations and reprint functionality.
- **User Authentication & Profile (`/login`, `/register`, `/profile`)**: Persistent user authentication flows with custom avatar generation and preferred class settings.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Core Framework** | React 19, Vite (Fast HMR & Optimized Bundling) |
| **UI Components** | Material-UI (MUI v6), `@mui/icons-material`, Bootstrap 5 |
| **Routing** | React Router DOM v7 (Declarative Client-Side Routing) |
| **State & Persistence** | React Context API (`AuthContext`, `BookingContext`), `window.localStorage` |
| **Styling & Theme** | Vanilla CSS3, Custom MUI Theme (`#08246c` Navy Blue / `#fb7e15` Orange) |

---

## 🚀 Getting Started (Local Setup)

To run this project locally on your machine:

### 1. Clone the repository
```bash
git clone https://github.com/dev-anushadara/irctc-clone.git
cd irctc-clone
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) or [http://localhost:5174](http://localhost:5174) in your browser to explore the live application.

---

## 📁 Project Structure

```text
irctc-clone/
├── src/
│   ├── assets/
│   │   └── styles/
│   │       └── global.css          # Custom styling and design system tokens
│   ├── components/
│   │   ├── Navbar.jsx              # Dual header & Indian Railways logo bar
│   │   ├── Footer.jsx              # Social networks strip & 10 expandable links
│   │   └── ProtectedRoute.jsx      # Authentication guard for private routes
│   ├── context/
│   │   ├── AuthContext.jsx         # Persistent user session provider
│   │   └── BookingContext.jsx      # Train search & PNR state management
│   ├── data/
│   │   └── stations.js             # Indian Railway station master data (50+ cities)
│   ├── pages/
│   │   ├── Home.jsx                # Search portal, hero background, AskDISHA 2.0
│   │   ├── SearchResults.jsx       # Train list, availability boxes, filters
│   │   ├── Booking.jsx             # 3-step passenger & payment wizard
│   │   ├── BookingConfirmation.jsx # E-ticket generation & print module
│   │   ├── PnrStatus.jsx           # 10-digit PNR live checker
│   │   ├── TrainStatus.jsx         # Station-by-station running status tracker
│   │   ├── MyBookings.jsx          # Ticket history & cancellation management
│   │   ├── Profile.jsx             # User account settings & travel preferences
│   │   ├── Login.jsx               # Split-screen user sign-in
│   │   └── Register.jsx            # Account registration
│   ├── theme/
│   │   └── theme.js                # Custom MUI institutional branding palette
│   ├── utils/
│   │   └── helpers.js              # Date formatting & fare breakdown calculations
│   ├── App.jsx                     # Application router & theme provider
│   └── main.jsx                    # React DOM entry point
├── package.json
└── README.md                       # Comprehensive project documentation
```

---

## 👨‍💻 Author

**Dev Anush Adara**
- GitHub: [@dev-anushadara](https://github.com/dev-anushadara)

---

<div align="center">
  <p>Built with ❤️ for Indian Railways & Web Engineering Excellence</p>
  <p><em>CRIS • Centre for Railway Information Systems (Design Attribution)</em></p>
</div>
