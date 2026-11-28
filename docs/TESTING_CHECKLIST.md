# BookEase – Final Testing Checklist
Mark each item ✅ Pass / ❌ Fail and note the date. Keep screenshots as evidence.

## Frontend (Desktop + Mobile)
| # | Test | Result |
|---|------|--------|
| 1 | Register form shows validation errors for empty/invalid input | |
| 2 | Register with new email succeeds | |
| 3 | Login with correct credentials works | |
| 4 | Login with wrong password shows error | |
| 5 | Navbar changes after login/logout | |
| 6 | Protected pages redirect to login when logged out | |
| 7 | Services list loads | |
| 8 | Booking form works and shows success message | |
| 9 | My appointments list shows booked items | |
| 10 | Cancel appointment works | |
| 11 | Layout fine on mobile width (375px) | |
| 12 | Loading and error states appear | |

## Backend / API (Postman)
| # | Test | Expected | Result |
|---|------|----------|--------|
| 1 | POST /auth/register valid | 201 | |
| 2 | POST /auth/register duplicate email | 400 | |
| 3 | POST /auth/register missing fields | 400 | |
| 4 | POST /auth/login valid | 200 + token | |
| 5 | POST /auth/login wrong password | 401 | |
| 6 | GET protected route without token | 401 | |
| 7 | GET protected route with invalid token | 401 | |
| 8 | User calls admin-only route | 403 | |
| 9 | POST /appointments valid | 201 | |
| 10 | POST /appointments same slot twice | 400/409 | |
| 11 | GET /appointments/:wrongId | 404 | |
| 12 | PUT /appointments/:id | 200 | |
| 13 | DELETE /appointments/:id | 200 | |
| 14 | User tries to edit another user's appointment | 403 | |

## Database (check in Atlas)
| # | Test | Result |
|---|------|--------|
| 1 | Password stored hashed (not plain text) | |
| 2 | New user/appointment document is created | |
| 3 | Update reflects in Atlas | |
| 4 | Delete removes document | |
| 5 | appointment.user and appointment.service references are valid | |

## Integration (Deployed)
| # | Test | Result |
|---|------|--------|
| 1 | Live frontend opens | |
| 2 | Register + login on live site | |
| 3 | Booking from live frontend appears in Atlas | |
| 4 | No CORS errors in browser console | |
| 5 | No localhost URLs left in the code | |

## Security
| # | Test | Result |
|---|------|--------|
| 1 | .env is in .gitignore and not on GitHub | |
| 2 | No JWT secret / Mongo URI in the repo or commit history | |
| 3 | .env.example exists with fake values | |
