# BookEase – Database Schema (MongoDB / Mongoose)

## Entity relationships
```
User (1) ────< Service      (a provider owns many services)
User (1) ────< Booking      (a user makes many bookings)
Service (1) ──< Booking     (a service has many bookings)
User (1) ────< Booking      (a provider receives many bookings)
```

## users
| Field | Type | Rules |
|-------|------|-------|
| name | String | required, max 60 |
| email | String | required, unique, lowercase, valid format |
| password | String | required, min 6, hashed with bcrypt, hidden by default (select: false) |
| role | String | enum: user, provider, admin (default user) |
| phone | String | optional |
| createdAt / updatedAt | Date | automatic timestamps |

## services
| Field | Type | Rules |
|-------|------|-------|
| name | String | required, max 80 |
| description | String | max 500 |
| category | String | required |
| price | Number | required, min 0 |
| duration | Number | minutes, min 15, default 60 |
| startTime / endTime | String | HH:MM, default 09:00 / 17:00 |
| provider | ObjectId → users | required |
| isActive | Boolean | default true |
| createdAt / updatedAt | Date | automatic timestamps |

## bookings
| Field | Type | Rules |
|-------|------|-------|
| user | ObjectId → users | required |
| service | ObjectId → services | required |
| provider | ObjectId → users | required |
| date | String | YYYY-MM-DD, required |
| startTime / endTime | String | HH:MM, required |
| status | String | enum: pending, confirmed, completed, cancelled (default pending) |
| notes | String | max 300 |
| createdAt / updatedAt | Date | automatic timestamps |

Index: `{ service, date, startTime }` for fast availability and double-booking checks.
