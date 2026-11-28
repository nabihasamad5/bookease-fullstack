# BookEase – Appointment Booking System

> Full-stack MERN application for booking and managing appointments with role-based access.
> **Live Frontend:** [PASTE VERCEL URL]  |  **Live API:** [PASTE RENDER URL]

## 1. Project Overview
BookEase lets users browse services/providers, book available time slots, and track their appointments. Admins and providers manage services, schedules and bookings.

## 2. Problem Statement
Small clinics, salons and service providers often manage appointments by phone or paper, causing double bookings, missed appointments and no booking history. BookEase gives a single online system where slots are checked automatically and conflicts are prevented.

## 3. Features
- User registration and login (JWT + bcrypt)
- Role-based access control (RBAC)
- Browse services and available slots
- Book, view, reschedule and cancel appointments
- Double-booking prevention (business logic)
- Admin/provider dashboard to manage services and bookings
- Input validation and centralized error handling
- Responsive UI (desktop + mobile)

> Edit this list so it matches exactly what YOUR project does.

## 4. User Roles
| Role | Permissions |
|------|-------------|
| User | Register, login, book/cancel own appointments, view own history |
| Provider | Manage own services and schedule, view own bookings |
| Admin | Manage all users, services and appointments |

> Keep only the roles you actually implemented.

## 5. Technology Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React (Vite), React Router, Axios, Tailwind/CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT, bcryptjs |
| Testing | Postman |
| Deployment | Vercel (frontend), Render (backend), MongoDB Atlas |

## 6. System Architecture
```
React Frontend (Vercel)
        │  HTTPS / REST (JSON)
        ▼
Express.js API (Render)
  routes → middleware (auth, role, validation) → controllers
        │  Mongoose
        ▼
MongoDB Atlas
```
Add your architecture diagram image here: `![Architecture](docs/architecture.png)`

## 7. Database Structure
| Collection | Key Fields | Relations |
|-----------|-----------|-----------|
| users | name, email (unique), password (hashed), role | – |
| services | title, description, duration, price, provider | provider → users |
| appointments | user, service, date, timeSlot, status | user → users, service → services |

Add schema diagram: `![Schema](docs/database-schema.png)`

## 8. API Documentation
Base URL: `https://[YOUR-BACKEND].onrender.com/api`

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /auth/register | Public | Register user |
| POST | /auth/login | Public | Login, returns JWT |
| GET | /auth/me | Private | Current user |
| GET | /services | Public | List services |
| POST | /services | Admin/Provider | Create service |
| PUT | /services/:id | Admin/Provider | Update service |
| DELETE | /services/:id | Admin | Delete service |
| POST | /appointments | User | Book appointment |
| GET | /appointments | Private | Own (or all for admin) |
| PUT | /appointments/:id | Private | Update/cancel |
| DELETE | /appointments/:id | Private | Delete appointment |

> Replace with YOUR real routes (check your `/backend/routes` folder). Postman collection: `docs/BookEase.postman_collection.json`

## 9. Installation
```bash
git clone https://github.com/nabihasamad5/bookease-appointment-system.git
cd bookease-appointment-system
```

## 10. Environment Variables
**backend/.env**
```
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_long_random_secret
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```
**frontend/.env**
```
VITE_API_URL=http://localhost:5000/api
```
Copy `.env.example` files and fill in your own values. Never commit real `.env` files.

## 11. Running Locally
```bash
# backend
cd backend && npm install && npm run dev
# frontend (new terminal)
cd frontend && npm install && npm run dev
```
Frontend: http://localhost:5173 · Backend: http://localhost:5000

## 12. Deployment
- **Database:** MongoDB Atlas (Network Access allows 0.0.0.0/0 for Render)
- **Backend:** Render Web Service, root `backend`, build `npm install`, start `node server.js`, env vars set in dashboard
- **Frontend:** Vercel, root `frontend`, env `VITE_API_URL` = Render URL + `/api`

## 13. Screenshots
| Page | Screenshot |
|------|-----------|
| Login | `![Login](screenshots/login.png)` |
| Register | `![Register](screenshots/register.png)` |
| Services | `![Services](screenshots/services.png)` |
| Booking | `![Booking](screenshots/booking.png)` |
| My Appointments | `![Appointments](screenshots/appointments.png)` |
| Admin Dashboard | `![Admin](screenshots/admin.png)` |

## 14. Known Limitations
- No email/SMS notifications
- No online payment
- Free-tier backend may take ~30–50 seconds to wake after inactivity
- [Add your own real limitations]

## 15. Future Improvements
- Email/SMS reminders
- Payment integration
- Calendar view and provider availability rules
- Automated tests (Jest/Supertest)
- Reviews and ratings

## Author
Nabiha Samad – AUREX Full-Stack Engineering Internship, Month 3
