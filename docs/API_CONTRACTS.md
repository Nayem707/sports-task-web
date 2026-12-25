# API contracts and assumptions

The live BKSP portal is Django-backed. Response shapes below are **frontend assumptions** for adapter design. Confirm them against the real backend before switching `VITE_API_MODE` to `live`.

## Transport

- Base URL: `VITE_API_BASE_URL` (default `/api`)
- Auth: `Authorization: Bearer <token>`
- JSON request/response
- 401 clears the local session and asks the user to log in again

## Assumed endpoints

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/events` | Query: `status`, `category`, `q` |
| GET | `/events/:id` | Event details, sports, centers, circular |
| GET | `/notices` | Public notices |
| POST | `/applications` | `{ eventId, applicant }` |
| GET | `/applications/:id` | Applicant copy payload |
| POST | `/applications/lookup` | `{ applicationId, birthRegistration }` |
| POST | `/payments` | `{ purpose, referenceId, provider, operator }` returns `redirectUrl` |
| GET | `/payments/:id` | Payment status |
| POST | `/payments/:id/confirm` | Mock-only confirmation hook |
| GET | `/results` | Published result documents |
| POST | `/results/lookup` | `{ registrationNo }` |
| GET | `/media` | Result/guideline files |
| POST | `/auth/login` | `{ userId, password }` returns token + user |
| GET | `/dashboard` | Student summary |
| GET | `/dashboard/fees` | College invoices |
| POST | `/contact` `/complaints` | Public forms |

## Payment

UI never talks to Ekpay, bKash, or Nagad directly. The adapter returns a redirect URL. In mock mode that URL is `/payment/gateway/:paymentId`. A live integration should return the official gateway URL and a return/callback route.

Do not store wallet PINs, OTPs, or card data in the browser.

## Open questions

1. Exact Django URL prefixes and pagination format.
2. Whether applicant copy download requires authentication.
3. Official payment callback and reconciliation statuses.
4. File upload contract for applicant photographs.
5. Role model for student vs applicant accounts.
