# BookEase – API Documentation

**Base URL (live):** `https://bookease-fullstack-rosy.vercel.app`
**Auth:** JWT in header `Authorization: Bearer <token>`
**Roles:** `user`, `provider`, `admin`

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Public | API health check |
| POST | `/api/auth/register` | Public | Register a new account |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/auth/me` | Logged in | Get current user |
| GET | `/api/services` | Public | List services |
| GET | `/api/services/:id` | Public | Get one service |
| GET | `/api/services/:id/availability` | Public | Available time slots for a service |
| GET | `/api/services/mine` | Provider, Admin | Services created by current provider |
| POST | `/api/services` | Provider, Admin | Create a service |
| PUT | `/api/services/:id` | Provider, Admin | Update a service |
| DELETE | `/api/services/:id` | Provider, Admin | Delete a service |
| POST | `/api/bookings` | User | Create a booking |
| GET | `/api/bookings/my` | User | Current user's bookings |
| GET | `/api/bookings` | Provider, Admin | All bookings |
| PATCH | `/api/bookings/:id/status` | Provider, Admin | Update booking status |
| PATCH | `/api/bookings/:id/cancel` | User | Cancel own booking |
| GET | `/api/admin/users` | Admin | List all users |
| GET | `/api/admin/stats` | Admin | Dashboard statistics |

## Status codes used
| Code | Meaning |
|------|---------|
| 200 / 201 | Success / created |
| 400 | Validation error, duplicate data, or slot already booked |
| 401 | Missing or invalid token |
| 403 | Logged in but role not allowed |
| 404 | Resource or route not found |
| 500 | Server error |

## Postman
Import `BookEase.postman_collection.json`, set `adminPassword` in the collection variables, and run the folders in order (1 Auth → 5 Cleanup). Tokens and IDs are saved automatically by test scripts.

## Request bodies
**POST /api/auth/register**
```json
{ "name": "Test User", "email": "user@test.com", "password": "Test@1234", "role": "user" }
```
Validation: name (max 60), valid email (unique), password (min 6 characters, stored hashed with bcrypt), role: user | provider | admin.

**POST /api/auth/login**
```json
{ "email": "user@test.com", "password": "Test@1234" }
```

**POST /api/services** (Provider/Admin)
```json
{ "name": "Haircut", "description": "Classic haircut", "category": "Salon",
  "price": 900, "duration": 60, "startTime": "09:00", "endTime": "17:00" }
```
Validation: name, category and price are required; price cannot be negative; duration minimum 15 minutes; times in HH:MM format.

**POST /api/bookings** (User)
```json
{ "service": "<serviceId>", "date": "2026-12-15", "startTime": "10:00", "notes": "optional" }
```

**PATCH /api/bookings/:id/status** (Provider/Admin)
```json
{ "status": "confirmed" }
```
Allowed statuses: pending, confirmed, completed, cancelled.
