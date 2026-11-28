# BookEase – Week 3 Guide (Roman Urdu)

**Week 3 theme:** Authentication + Authorization + Business Logic + Testing
**Deadline:** Saturday submission

---

## 1. Week 3 mein kya kya karna hai (Checklist)

| # | Kaam | Is project mein kahan hai |
|---|------|---------------------------|
| 1 | Registration + Login | `backend/controllers/authController.js`, `frontend/src/pages/Login.jsx`, `Register.jsx` |
| 2 | Password hashing (bcrypt) | `backend/models/User.js` (pre-save hook) |
| 3 | JWT token banana / verify karna | `utils/generateToken.js`, `middleware/authMiddleware.js` (`protect`) |
| 4 | Protected API routes | `routes/*.js` mein `protect` |
| 5 | Role-based access (RBAC) | `authorize('provider','admin')` in routes |
| 6 | Frontend auth state | `frontend/src/context/AuthContext.jsx` |
| 7 | Protected frontend routes | `components/ProtectedRoute.jsx` + `App.jsx` |
| 8 | Logout + unauthorized handling | `Navbar.jsx`, `/unauthorized` page, `api.js` interceptor |
| 9 | Business logic (booking) | `controllers/bookingController.js`, `utils/slots.js` |
| 10 | Validation + error handling | `middleware/errorMiddleware.js`, forms ki validation |
| 11 | Postman testing | `docs/BookEase.postman_collection.json` |
| 12 | README update | `README.md` |

---

## 2. Concepts samajh lo (mentor yehi poochega)

- **Authentication** = "Tum kaun ho?" → login, JWT token.
- **Authorization** = "Tumhein kya karne ki ijazat hai?" → role check (`authorize`).
- **bcrypt**: password ko one-way hash karta hai. Database mein asli password kabhi save nahi hota. Login pe `bcrypt.compare(plain, hash)` hota hai.
- **JWT**: login ke baad server ek token deta hai (`{id}` + secret se signed). Frontend usay `localStorage` mein rakhta hai aur har request ke header mein bhejta hai: `Authorization: Bearer <token>`.
- **protect middleware**: header se token nikalta hai → `jwt.verify` → user DB se laata hai → `req.user` set karta hai.
- **authorize middleware**: `req.user.role` dekhta hai; role allowed nahi to **403**.
- **Status codes**: 400 galat data · 401 login/token nahi ya galat · 403 role allowed nahi · 404 nahi mila · 409 conflict (slot pehle se book / email duplicate).

### Request ka poora flow (example: booking)
```
Slot click → ServiceDetail.jsx → api.post('/bookings')
 → axios interceptor token lagata hai
 → Express: protect (JWT verify) → authorize('user') → createBooking controller
 → validation + availability check → Booking.create (Mongoose) → MongoDB
 → 201 response → React /my-bookings pe redirect
```

---

## 3. Business logic jo implement hai

1. **Slots generate**: service ke `startTime`, `endTime`, `duration` se (e.g. 09:00–17:00, 60 min → 09:00, 10:00 … 16:00).
2. **Availability check**: jo slot `pending/confirmed` booking mein hai wo unavailable. Aaj ka guzra hua time bhi block.
3. **Double booking rok**: same service+date+time dobara book nahi ho sakta (409). Same user ek time pe 2 jagah book nahi kar sakta.
4. **Past date block**.
5. **Status workflow**: `pending → confirmed → completed`, aur `pending/confirmed → cancelled`. Galat transition (e.g. completed → pending) 400.
6. **Ownership**: provider sirf apni services/bookings manage kare; user sirf apni booking cancel kare.
7. Service delete tab nahi hogi jab uski active bookings hon.
8. Public register se koi admin nahi ban sakta (role forced `user`/`provider`). Admin sirf seed script se.

---

## 4. Setup – step by step (PowerShell)

> Agar aapka Week 2 ka code `D:\BookEase` mein hai: pehle backup/commit kar lein. Phir is zip ke files apne project mein merge karein. Jo file aapke project mein pehle se hai (e.g. models) usay is version se compare karke update karein — agar aapke Week 2 ke schema alag hain to unhi ko rakh kar sirf auth/booking logic add karein.

### 4.1 Files copy karna
```powershell
# zip extract karne ke baad (maan lo C:\Users\HP\Downloads\bookease-week3 mein hai)
Copy-Item C:\Users\HP\Downloads\bookease-week3\backend\*  D:\BookEase\backend\  -Recurse -Force
Copy-Item C:\Users\HP\Downloads\bookease-week3\frontend\* D:\BookEase\frontend\ -Recurse -Force
Copy-Item C:\Users\HP\Downloads\bookease-week3\docs      D:\BookEase\docs      -Recurse -Force
Copy-Item C:\Users\HP\Downloads\bookease-week3\README.md D:\BookEase\README.md -Force
```
(Path apne hisaab se badal lein. `-Force` aapki purani files overwrite karega, isliye pehle commit zaroor kar lein.)

### 4.2 Backend chalana
```powershell
cd D:\BookEase\backend
npm install
copy .env.example .env
notepad .env
```
`.env` mein ye bharein:
- `MONGO_URI` = Atlas connection string (database name `bookease` end mein)
- `JWT_SECRET` = koi lambi random string (kisi ko na dikhayen, GitHub pe na jaye)
- `CLIENT_URL=http://localhost:5173`

```powershell
npm run seed:admin    # admin account banata hai (admin@bookease.com / Admin@12345)
npm run dev           # "Server running on port 5000" + "MongoDB connected" aana chahiye
```
Browser mein `http://localhost:5000` kholen → `BookEase API running` aana chahiye.

### 4.3 Frontend chalana (naya PowerShell window)
```powershell
cd D:\BookEase\frontend
npm install
copy .env.example .env
npm run dev           # http://localhost:5173
```

---

## 5. Manual (functional) testing – ye sab khud karein aur screenshots lein

| # | Test | Expected |
|---|------|----------|
| 1 | Provider register karein | `/manage-services` pe redirect |
| 2 | Provider: service add karein (Haircut, 800, 60 min) | list mein nazar aaye |
| 3 | Logout → User register karein | home pe redirect |
| 4 | Service kholein → kal ki date → slot select → Confirm | `/my-bookings` mein `pending` |
| 5 | Same slot dobara book karein (doosra user ya wahi) | Error "slot already booked", slot disabled |
| 6 | User `/dashboard` URL manually kholein | `/unauthorized` (403 page) |
| 7 | Logout karke `/my-bookings` kholein | `/login` pe redirect |
| 8 | Provider login → Bookings → Confirm | status `confirmed` |
| 9 | User: Cancel | status `cancelled`, slot wapas free |
| 10 | Admin login (seed wala) → `/admin` | stats + users table |
| 11 | Galat password se login | "Invalid email or password" |
| 12 | Register mein password mismatch / chhota password | form error |

---

## 6. Postman testing (marks ka 10%)

1. Postman kholein → **Import** → `docs/BookEase.postman_collection.json`.
2. Backend chal raha ho (`npm run dev`) aur admin seed ho chuka ho.
3. Collection ke **Variables** tab mein `baseUrl` check karein (`http://localhost:5000/api`).
4. Collection pe right-click → **Run collection** → Run. Saari 54 requests order mein chalengi; har request ka test (status code) pass/fail dikhega.
5. **Screenshots lein:** Runner ka final result (Passed count), aur 2-3 individual requests (login response mein token, 401 wali, 403 wali).
6. Agar koi fail ho: error message parhein, code/DB state check karein (e.g. admin seed nahi kiya to "Login admin" fail hoga).

Folders: `1. Auth` → `2. Services` → `3. Bookings` → `4. Admin & Misc`. Order mat badlein (tokens/IDs pehli requests save karti hain).

> Note: Collection dobara chalane se pehle Postman mein collection variable `runId` khali kar dein (ya collection dobara import karein), warna same email se register 409 aayega.

---

## 7. GitHub pe push (meaningful commits)

```powershell
cd D:\BookEase
git checkout -b week3-auth          # optional branch
git add backend/models backend/middleware backend/utils backend/controllers/authController.js backend/routes/authRoutes.js
git commit -m "feat(auth): add JWT authentication with bcrypt password hashing"

git add backend/routes backend/controllers/serviceController.js backend/controllers/adminController.js
git commit -m "feat(rbac): role-based access control for user, provider and admin"

git add backend/controllers/bookingController.js
git commit -m "feat(booking): slot availability, double-booking prevention and status workflow"

git add frontend/src/context frontend/src/components frontend/src/api.js frontend/src/App.jsx
git commit -m "feat(frontend): auth context, protected routes and navbar"

git add frontend/src/pages
git commit -m "feat(frontend): login, register, booking and dashboard pages"

git add docs README.md
git commit -m "test(docs): add Postman collection and update README"

git status                           # .env NAHI dikhna chahiye
git push origin week3-auth           # ya main pe: git push origin main
```
**Zaroori:** `.env` kabhi commit na ho. Check: `git ls-files | findstr .env` → sirf `.env.example` aana chahiye. Agar galti se `.env` push ho gayi to Atlas password aur `JWT_SECRET` foran badal dein.

---

## 8. Saturday submission checklist

- [ ] Updated GitHub repository link
- [ ] Authentication (register/login/hashing/JWT) – screenshot ya short video
- [ ] Role-based access – user ko dashboard pe 403/unauthorized, admin page
- [ ] Major business feature – booking flow (slot select → booking → confirm/cancel)
- [ ] Postman collection (`docs/…json`) + Runner results screenshot
- [ ] Testing evidence – section 5 ki table ke screenshots
- [ ] Updated README
- [ ] Known bugs/issues (honestly likhein, e.g. "DB-level unique index for slots abhi nahi")

---

## 9. Mentor ko explain kaise karein (viva points)

1. "Password `User.js` ke pre-save hook mein bcrypt se hash hota hai (10 salt rounds); DB mein plain password nahi."
2. "Login pe `matchPassword` hash compare karta hai, phir JWT banta hai jis mein sirf user id hai, 7 din expiry."
3. "`protect` token verify karke `req.user` set karta hai; `authorize(roles)` role check karta hai → warna 403."
4. "Frontend mein `AuthContext` token localStorage mein rakhta hai; refresh pe `/auth/me` se user restore hota hai; `ProtectedRoute` login/role check karta hai."
5. "Slots service ki working hours aur duration se generate hote hain; booked slots DB se nikal kar disable hote hain."
6. "Admin role public register se nahi ban sakti — seed script se banta hai (privilege escalation se bachne ke liye)."
7. "Limitation: do users ek hi waqt mein ek hi slot click karein to race condition ka chance hai; fix = MongoDB unique index (Week 4 improvement)."

> Dhyan: AUREX policy kehti hai ke aap apna code explain kar sakein. Is code ko ek baar poora parh lein, har file ke comments dekhein, aur kuch cheezein khud tweak karke dekhein (e.g. status transition ka naya rule, slot duration badal kar) taake viva mein asaani ho.

---

## 10. Aam errors aur hal

| Error | Wajah / Hal |
|-------|-------------|
| `MongoDB connection error` | `MONGO_URI` galat, password mein special char (URL-encode karein), Atlas IP access (0.0.0.0/0) |
| `secretOrPrivateKey must have a value` | `.env` mein `JWT_SECRET` nahi / server restart nahi kiya |
| CORS error browser mein | `CLIENT_URL` backend `.env` mein frontend ka sahi URL ho |
| `Network Error` frontend pe | backend band hai ya `VITE_API_URL` galat; `.env` badalne ke baad frontend restart |
| Login ke baad refresh pe logout | `/auth/me` fail ho raha — token/secret check karein |
| 401 "token missing" | header `Authorization: Bearer <token>` (Postman: Auth tab → Bearer) |
| 403 "Role ... not allowed" | route us role ke liye nahi — sahi account se login karein |
| Slot buttons sab disabled | date guzri hui, ya service ke working hours/duration galat |
