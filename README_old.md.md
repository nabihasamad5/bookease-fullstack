# BookEase – Appointment Booking System

A full-stack appointment booking platform built with the MERN stack (MongoDB, Express, React, Node.js).
Customers browse services and book time slots; providers manage services and bookings; the admin monitors the platform.

> Status: **Week 3** – Authentication, authorization, business logic and testing completed.
> Deployment (Week 4): _Frontend URL: coming soon · Backend URL: coming soon_

## Features
- Registration & login with **bcrypt** password hashing and **JWT** authentication
- **Role-based access control**: `user`, `provider`, `admin`
- Protected API routes and protected React routes
- Service management (create / update / delete) by providers
- **Slot availability engine** – slots generated from working hours + duration; booked/past slots are blocked
- Booking workflow: `pending → confirmed → completed` (or `cancelled`), invalid transitions rejected
- Double-booking prevention (same service slot and same user at the same time)
- Admin dashboard with platform stats and user list
- Central error handling, backend validation and frontend form validation

## Tech Stack
React 18 (Vite), React Router, Axios · Node.js, Express · MongoDB Atlas, Mongoose · JWT, bcryptjs

## Architecture
```
React (Vite) → Axios → REST API (Express) → Controllers → Mongoose Models → MongoDB Atlas
                         ↑ middleware: protect (JWT) · authorize(roles) · errorHandler
```

## Database
| Collection | Key fields |
|---|---|
| users | name, email (unique), password (hashed), role, phone |
| services | name, category, price, duration, startTime, endTime, provider → users, isActive |
| bookings | user → users, service → services, provider → users, date, startTime, endTime, status, notes |

## API Endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Logged in |
| GET | /api/services | Public |
| GET | /api/services/:id | Public |
| GET | /api/services/:id/availability?date=YYYY-MM-DD | Public |
| GET | /api/services/mine | Provider, Admin |
| POST | /api/services | Provider, Admin |
| PUT / DELETE | /api/services/:id | Owner provider, Admin |
| POST | /api/bookings | User |
| GET | /api/bookings/my | User |
| PATCH | /api/bookings/:id/cancel | User (own booking) |
| GET | /api/bookings | Provider (own), Admin (all) |
| PATCH | /api/bookings/:id/status | Provider (own), Admin |
| GET | /api/admin/stats, /api/admin/users | Admin |

## Run Locally
```bash
# Backend
cd backend
npm install
cp .env.example .env        # fill in MONGO_URI and JWT_SECRET
npm run seed:admin          # creates the admin account
npm run dev                 # http://localhost:5000

# Frontend
cd frontend
npm install
cp .env.example .env
npm run dev                 # http://localhost:5173
```

### Environment variables (backend/.env)
`PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`, `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
Frontend: `VITE_API_URL`. **Never commit `.env`.**

## Testing
Import `docs/BookEase.postman_collection.json` into Postman and run it with the Collection Runner
(54 requests: success, validation errors, 401/403/404/409 cases). Screenshots are in `docs/screenshots/`.

## Known Limitations
- Slot double-booking is checked in application code (no DB-level unique constraint yet)
- No email notifications or online payments

## Future Improvements
Email/SMS reminders, payments, reschedule feature, reviews & ratings, pagination.
