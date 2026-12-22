# Gig Tracker (Mobile App)

A cross-platform mobile app built with React Native and Expo for tracking gig-work entries, paired with a backend API.

## Development Phases
* **Phase 1 — Core UI & Navigation:** Initial Expo/React Native setup, screen layouts, metric card grid, and navigation structure.
* **Phase 2 — State & API Integration:** Connected gig entries to the backend API via `api.js` and managed app state with React Context (`GigsContext.jsx`, `AuthContext.jsx`).
* **Phase 3 — Authentication & Validation:** Added user registration, login flow, route guards in `_layout.jsx`, and client-side form validation.
* **Phase 4 — Session Handling & Polish:** Tightened password validation in `register.jsx` (8-character minimum), attached HTTP status codes in `api.js` so `GigsContext.jsx` triggers automatic logout with a session-expiry message on `401` responses via `AuthContext.jsx`, and refined route guards.

## Structure
* `gig-economy-ui/` — React Native / Expo frontend
* `backend/` — Backend API

## Tech Stack
* **Mobile:** React Native, Expo
* **State & Networking:** React Context, Fetch API