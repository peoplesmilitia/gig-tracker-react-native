# Gig Economy Auth Backend

A local Node.js and Express backend supporting public sample-data reads, JWT authentication, and persistent user-owned gig-record CRUD operations.

## Overview
* Local development server using JSON file persistence (`src/data/db.json`)
* JWT access-token authentication with `bcrypt` password hashing
* Separate public sample dataset (`/sample-entries`) and protected user-owned records (`/entries`)

## Tech Stack
* Node.js, Express, JavaScript
* `bcrypt`, `jsonwebtoken`, `dotenv`, `cors`, `nodemon`

## Project Structure
```text
backend/
├── package.json
├── .env.example
├── .gitignore
├── README.md
├── server.js
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    │   └── env.js
    ├── controllers/
    │   ├── authController.js
    │   ├── recordController.js
    │   └── sampleController.js
    ├── data/
    │   └── db.json
    ├── middleware/
    │   ├── auth.js
    │   ├── errorHandler.js
    │   └── notFound.js
    ├── routes/
    │   ├── authRoutes.js
    │   ├── recordRoutes.js
    │   └── sampleRoutes.js
    └── utils/
        ├── db.js
        ├── jwt.js
        └── validators.js
```

## Setup
1. Open a terminal in the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   Or run with plain Node:
   ```bash
   npm start
   ```

## Environment Variables
Configure these values in `.env`:
* `PORT` (e.g., `4000`)
* `JWT_SECRET` (e.g., `replace-with-a-long-random-secret`)
* `JWT_EXPIRES_IN` (e.g., `1h`)

## Seed Data
Seed data is stored in `src/data/db.json`, including one demo user, sample protected gig records owned by that user, and a separate public sample dataset.

Demo user credentials:
* **Email:** `student1@example.com`
* **Password:** `Password123!`

## API Summary

### Health
* `GET /`

### Public Sample Data
* `GET /sample-entries`
* `GET /sample-entries/:id`

### Public Auth
* `POST /auth/register`
* `POST /auth/login`

### Protected Auth
* `GET /auth/me`

### Protected Gig Records
* `GET /entries`
* `GET /entries/:id`
* `POST /entries`
* `PUT /entries/:id`
* `DELETE /entries/:id`

Protected routes require the header:
```text
Authorization: Bearer <token>
```

## Gig Record Shape
```json
{
  "id": 1,
  "userId": "user_seed_001",
  "date": "2026-02-10",
  "title": "Downtown lunch delivery",
  "category": "Food Delivery",
  "value": 24.5,
  "rating": 4,
  "notes": "Busy lunch rush and quick handoff",
  "details": {
    "platform": "SwiftDrop",
    "location": "Downtown",
    "durationMinutes": 55
  }
}
```

### Validation Rules
* `date` — required, `YYYY-MM-DD`
* `title` — required
* `category` — required
* `value` — required, non-negative number
* `rating` — required, integer from `1` to `5`
* `notes` — optional string
* `details` — optional object

## Example Requests

Register:
```bash
curl -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Demo User","email":"demo2@example.com","password":"Password123!"}'
```

Login:
```bash
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student1@example.com","password":"Password123!"}'
```

Create record after login:
```bash
curl -X POST http://localhost:4000/entries \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"date":"2026-02-13","title":"Afternoon parcel run","category":"Food Delivery","value":22,"rating":4,"notes":"Good parking near pickup","details":{"platform":"SwiftDrop","durationMinutes":44}}'
```

## Networking Notes for React Native
When connecting from Expo or React Native:
* **Android emulator:** usually needs `http://10.0.2.2:<port>`
* **iOS simulator:** can usually use `http://localhost:<port>`
* **Physical devices:** use your computer's LAN IP

If the Android app blocks HTTP during development, allow cleartext traffic in the Android manifest for local testing.