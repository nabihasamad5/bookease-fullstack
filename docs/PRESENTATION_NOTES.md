# BookEase – Presentation / Demo Script (5–7 minutes)

## 1. Introduction (30 sec)
"I built BookEase, a full-stack appointment booking system using React, Node/Express and MongoDB. It lets users book appointments and lets admins/providers manage services and bookings."

## 2. Problem (30 sec)
Manual appointment booking causes double bookings and missed appointments. BookEase automates it and blocks conflicting slots.

## 3. Live Demo (2–3 min) – follow this order
1. Open live frontend URL
2. Register a new user, then log in
3. Browse services, book an appointment
4. Try booking the same slot again → show error
5. View and cancel appointment
6. Log in as admin → show dashboard/management
7. Show a user failing to open an admin route (RBAC)

## 4. Technical Explanation (1–2 min)
- React frontend → Axios → Express REST API → Mongoose → MongoDB Atlas
- Passwords hashed with bcrypt; login returns a JWT; auth middleware verifies the token; role middleware checks permissions
- Validation + centralized error handler return proper status codes (400, 401, 403, 404)
- Secrets live in .env, not on GitHub

## 5. Challenges and Solutions
| Challenge | Solution |
|-----------|----------|
| CORS errors after deployment | Set CLIENT_URL and configured cors() with the Vercel domain |
| Env variables not working on Vite | Prefixed with VITE_ and rebuilt |
| Preventing double booking | Checked existing appointment for same service/date/slot before saving |
| Token handling on frontend | Stored token and attached it via Axios header |

> Replace with the challenges YOU actually faced.

## 6. Future Improvements
Email reminders, payments, calendar view, automated tests.

## 7. Likely Questions
- What is JWT and how does your auth middleware work?
- Why bcrypt, and what is a salt?
- How do you stop a user from accessing admin routes?
- What does the Mongoose reference/populate do?
- How did you prevent double booking?
- What env variables are needed and why are they not on GitHub?
