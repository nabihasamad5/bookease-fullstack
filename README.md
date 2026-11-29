# BookEase – Appointment Booking System

Full-stack MERN application where customers book appointments with service providers, providers manage their services and bookings, and admins oversee the platform.

- **Live Frontend:** https://bookease-fullstack-wk4r.vercel.app
- **Live Backend API:** https://bookease-fullstack-rosy.vercel.app
- **GitHub:** https://github.com/nabihasamad5/bookease-fullstack

## 1. Project Overview
BookEase is a role-based booking platform built for the AUREX Full-Stack Engineering Internship (Month 3). It has a React frontend, an Express REST API and a MongoDB Atlas database, with JWT authentication and role-based access control.

## 2. Problem Statement
Many small service businesses (salons, tutors, clinics) still take appointments by phone or chat. This causes double bookings, missed appointments and no booking history. BookEase gives customers a single place to see services and available time slots, and gives providers and admins one place to manage bookings, while preventing two people from booking the same slot.

## 3. Features
- Register and login with JWT authentication; passwords hashed with bcrypt
- Role-based access control: user, provider, admin
- Browse, search and filter services; view a service's available time slots
- Providers create, update and delete their own services
- Users create bookings and cancel their own bookings
- Providers/admins view all bookings and update status (pending, confirmed, completed, cancelled)
- Double-booking prevention for the same service, date and time slot
- Admin dashboard: list of users and platform statistics
- Validation and centralized error handling (400, 401, 403, 404)

## 4. User Roles
| Role | Permissions |
|------|-------------|
| User | Register, login, browse services, create bookings, view and cancel own bookings |
| Provider | Create/update/delete own services, view bookings, update booking status |
| Admin | All provider permissions plus view all users and platform statistics |

## 5. Technology Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React (Vite), React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |
| Other | cors, dotenv |
| Testing | Postman |
| Deployment | Vercel (frontend and backend), MongoDB Atlas |

## 6. System Architecture
![Architecture](docs/architecture.png)

Request flow: React frontend → REST API (Express) → auth middleware (JWT) → role check → controller → Mongoose → MongoDB Atlas.

## 7. Database Structure
![Database schema](docs/database-schema.png)

| Collection | Key fields | Relations |
|-----------|-----------|-----------|
| users | name, email (unique), password (hashed), role, phone | – |
| services | name, description, category, price, duration, startTime, endTime, isActive | provider → users |
| bookings | date, startTime, endTime, status, notes | user → users, service → services, provider → users |

Full details: [docs/DATABASE_SCHEMA.md](docs/DATABASE_SCHEMA.md)

## 8. API Documentation
Base URL: `https://bookease-fullstack-rosy.vercel.app`

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register |
| POST | /api/auth/login | Public | Login, returns JWT |
| GET | /api/auth/me | Logged in | Current user |
| GET | /api/services | Public | List services |
| GET | /api/services/:id | Public | Service details |
| GET | /api/services/:id/availability | Public | Available time slots |
| GET | /api/services/mine | Provider, Admin | Own services |
| POST | /api/services | Provider, Admin | Create service |
| PUT | /api/services/:id | Provider, Admin | Update service |
| DELETE | /api/services/:id | Provider, Admin | Delete service |
| POST | /api/bookings | User | Create booking |
| GET | /api/bookings/my | User | Own bookings |
| GET | /api/bookings | Provider, Admin | All bookings |
| PATCH | /api/bookings/:id/status | Provider, Admin | Update status |
| PATCH | /api/bookings/:id/cancel | User | Cancel booking |
| GET | /api/admin/users | Admin | List users |
| GET | /api/admin/stats | Admin | Statistics |

Full details and request bodies: [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) · Postman collection: [docs/BookEase.postman_collection.json](docs/BookEase.postman_collection.json)

## 9. Installation
```bash
git clone https://github.com/nabihasamad5/bookease-fullstack.git
cd bookease-fullstack
cd backend && npm install
cd ../frontend && npm install
```

## 10. Environment Variables
**backend/.env** (see `backend/.env.example`)
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/bookease
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@bookease.com
ADMIN_PASSWORD=choose_a_strong_password
```
**frontend/.env** (see `frontend/.env.example`)
```
VITE_API_URL=http://localhost:5000/api
```
Real `.env` files are never committed (listed in `.gitignore`).

## 11. Running Locally
```bash
# Terminal 1 – backend
cd backend
npm run dev

# Terminal 2 – frontend
cd frontend
npm run dev
```
Optional: create the admin account with `npm run seed:admin` (in `/backend`).
Frontend: http://localhost:5173 · Backend: http://localhost:5000

## 12. Deployment
- **Database:** MongoDB Atlas (network access allows Vercel)
- **Backend:** Vercel, Root Directory `backend`, configured with `backend/vercel.json`; environment variables set in the Vercel dashboard
- **Frontend:** Vercel, Root Directory `frontend` (Vite preset), `VITE_API_URL` set to the backend URL + `/api`
- `CLIENT_URL` on the backend is set to the frontend URL to allow CORS

## 13. Screenshots
| Page | Screenshot |
|------|-----------|
| Services list | ![Services](screenshots/services.png) |
| Register | ![Register](screenshots/register.png) |
| Login | ![Login](screenshots/login.png) |
| Booking | ![Booking](screenshots/booking.png) |
| My bookings | ![My bookings](screenshots/my-bookings.png) |
| Provider dashboard | ![Provider](screenshots/provider-dashboard.png) |
| Admin dashboard | ![Admin](screenshots/admin-dashboard.png) |
| Postman test run | ![Postman](screenshots/postman-run.png) |

## 14. Known Limitations
- No email or SMS notifications for bookings
- No online payment integration
- Time slots are stored as text (HH:MM) and assume a single time zone
- Backend runs as a serverless function on Vercel, so the first request after inactivity can be slower

## 15. Future Improvements
- Email/SMS reminders
- Payment integration
- Calendar view for providers and rescheduling
- Ratings and reviews
- Automated tests (Jest and Supertest)

## Author
Nabiha Samad – AUREX Full-Stack Engineering Internship, Month 3
