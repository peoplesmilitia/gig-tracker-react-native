# Gig Tracker (Mobile App)

A cross-platform mobile app built with React Native and Expo for tracking gig-work shifts, earnings, performance metrics, and photo documentation, paired with a backend API.

## Demo

<p align="center">
  <img src="screenshots/gig-economy-ui.gif" alt="Gig Tracker Demo" width="320" />
</p>

## Screenshots

### Dashboard
View your active record count and quick navigation actions for logging new gigs or capturing proof.

<p align="center">
  <img src="screenshots/Dashboard.png" alt="Gig Tracker Dashboard" width="240" />
</p>

### Add New Gig
Log completed shifts with title, category, earnings, date, rating, and notes, with confirmation feedback on save.

<p align="center">
  <img src="screenshots/Add_New_Gig.png" alt="Add New Gig Form" width="240" />
</p>

### Gig History
Review all saved gig records in a scrollable feed with category badges, ratings, and earnings.

<p align="center">
  <img src="screenshots/Gig_History.png" alt="Gig History" width="240" />
</p>

### Performance Metrics
Live calculations for total gigs, all-time earnings, average rating, and highest single entry.

<p align="center">
  <img src="screenshots/Gig_Metrics.png" alt="Performance Metrics" width="240" />
</p>

### Photo Documentation (Proof)
Manage in-app camera permissions and choose a documentation category (`Delivery Drop-Off`, `Job-Site Condition`, `Item Verification`) before capturing visual proof.

<p align="center">
  <img src="screenshots/Camera_access.png" alt="Camera Access and Proof Screen" width="240" />
</p>

### Login
Authenticate with protected route guards and automatic session-expiry handling on `401` responses.

<p align="center">
  <img src="screenshots/login.png" alt="Gig Tracker Login Screen" width="240" />
</p>

### Register
Create a new account with client-side form validation, including an 8-character password minimum.

<p align="center">
  <img src="screenshots/register.png" alt="Gig Tracker Register Screen" width="240" />
</p>

## Features
- **Authentication & Route Protection:** User login and registration with client-side validation (including an 8-character password minimum), protected routes via Expo Router, and automatic logout with a session-expiry message on `401` responses.
- **Gig Entry & History:** Log completed gigs with title, category, earnings, date, rating, and notes, and review all saved records in a clean scrollable feed.
- **Performance Metrics:** Live calculations for total gigs, all-time earnings, average rating, and highest single gig entry.
- **Photo Documentation (Proof):** In-app camera permission handling (`expo-image-picker`) with categorized work-proof capture (Delivery Drop-Off, Job-Site Condition, Item Verification).
- **Dark Slate-and-Emerald UI:** Consistent dark-mode design system across all screens and shared components with Android gesture-bar-safe bottom tab navigation.

## Development Phases
- **Phase 1 — Core UI & Navigation:** Initial Expo/React Native setup, screen layouts, metric card grid, and navigation structure.
- **Phase 2 — State & API Integration:** Connected gig entries to the backend API via `api.js` and managed app state with React Context (`GigsContext.jsx`, `AuthContext.jsx`).
- **Phase 3 — Authentication & Validation:** Added user registration, login flow, route guards in `_layout.jsx`, and client-side form validation.
- **Phase 4 — Session Handling & Polish:** Tightened password validation in `register.jsx` (8-character minimum), attached HTTP status codes in `api.js` so `GigsContext.jsx` triggers automatic logout with a session-expiry message on `401` responses via `AuthContext.jsx`, and refined route guards.
- **Phase 5 — Dark Theme & UX Overhaul:** Applied a unified dark slate-and-emerald theme across all screens and shared components (`InputField`, `CustomButton`, `MetricCard`), added Ionicons accents, and tuned Android bottom tab bar spacing.

## Structure
- `gig-economy-ui/` — React Native / Expo frontend
  - `src/app/` — Expo Router screens (`index.jsx`, `login.jsx`, `register.jsx`, `gig-entry.jsx`, `gig-list.jsx`, `gig-metrics.jsx`, `gig-documentation.jsx`, `_layout.jsx`)
  - `src/components/` — Reusable UI components (`CustomButton.js`, `InputField.js`, `MetricCard.js`)
  - `src/context/` — App state and session handling (`AuthContext.jsx`, `GigsContext.jsx`)
  - `src/lib/` — API client and HTTP helpers (`api.js`)
- `backend/` — Backend API
- `screenshots/` — App preview images and demo GIF used in this README

## Tech Stack
- **Mobile:** React Native, Expo, Expo Router, `@expo/vector-icons`, `expo-image-picker`
- **State & Networking:** React Context (`AuthContext`, `GigsContext`), Fetch API

## Running Locally
1. **Install dependencies** inside the frontend directory:
   ```bash
   cd gig-economy-ui
   npm install
   ```
2. **Start the Expo dev server:**
   ```bash
   npx expo start
   ```
3. Press `a` to open on an Android emulator or scan the QR code with Expo Go.