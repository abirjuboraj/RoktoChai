# Backend API — RoktoChai server

Base URL: `/api/v1` (plus `GET /` welcome and `GET /api/v1/health`).
All responses use `{ success, message?, data? }`; errors use
`{ success: false, statusCode, message, errors, stack? (dev only) }`.

## Authentication

- JWTs are minted by the Next.js frontend's Better Auth `jwt()` plugin.
- `src/middlewares/auth.middleware.ts` verifies them with `jose` against
  `<CLIENT_ORIGIN first entry>/api/auth/jwks` — no shared secret.
- `req.user` is built from the verified payload: `id`, `name`, `email`,
  `role`, `status`, `image`. Roles and status come from the JWT payload.
- Blocked users are rejected by `verifyActive` on donation-request creation,
  edits, donations, and status updates. A role/status change takes effect when
  the user gets a fresh token.

## Middleware chain

| Middleware | Purpose |
| --- | --- |
| `verifyToken` | Requires a valid Bearer JWT (401 otherwise) |
| `requireRoles(...roles)` / `verifyDonor` / `verifyVolunteer` / `verifyAdmin` / `verifyStaff` | Role checks (403 otherwise) |
| `verifyActive` | Blocks users whose JWT status is `blocked` (403) |
| `optionalAuth` | Populates `req.user` when a token is present |
| `asyncHandler` | Forwards rejected async handlers to the error middleware |
| `notFoundMiddleware` / `errorMiddleware` | Consistent JSON 404/500 responses |

## Donation requests — `/api/v1/donation-requests`

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/public` | none | Only `pending` requests |
| GET | `/mine` | token | Own requests; `?status=pending\|inProgress\|done\|cancelled` |
| GET | `/all` | admin/volunteer | All requests; same status filter |
| GET | `/donated` | token | Requests where `donorId` is the signed-in user (giving journey) |
| GET | `/:id` | token | Private details page data |
| POST | `/` | token, active (all roles) | Create request; status forced to `pending` |
| PATCH | `/:id` | owner/admin, active | Edit pending request |
| DELETE | `/:id` | owner/admin | Delete request |
| PATCH | `/:id/donate` | donor/admin, active | `pending → inProgress`; stores donor name/email/id from JWT; the requester cannot donate to their own request (403) |
| PATCH | `/:id/status` | token, active | Donor: own `inProgress → done/cancelled`; volunteer: any `inProgress → done/cancelled`; admin: any `pending/inProgress` status change |

**Volunteer boundary:** volunteers can view any request's details and only mark
`inProgress` requests as `done` or `cancelled`. They cannot move `pending →
inProgress`, donate to a request, edit, or delete requests. Donors and admins can
confirm donations via `PATCH /:id/donate` (a requester cannot donate to their own
request).

Create payload (from `CreateDonationRequestPayload` on the client):
`recipientName`, `recipientDistrict`, `recipientUpazila`, `hospitalName`,
`fullAddressLine`, `bloodGroup`, `donationDate` (`YYYY-MM-DD`),
`donationTime` (`HH:mm`), `requestMessage`.
`requesterName`/`requesterEmail` from the client are **ignored** — the server
uses the verified JWT identity. `donationStatus` is always forced to `pending`.

Ownership is stored as `requesterId` (immutable user id from the JWT), resolving
the previously open "id vs email" decision.

## Users — `/api/v1/users`

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/donors` | none | Public active donor search; `?bloodGroup=&district=&upazila=` |
| GET | `/me` | token | Current profile |
| PATCH | `/me` | token | Update name/image/blood group/district/upazila; email/role/status never accepted |
| GET | `/` | admin | All users; `?status=active\|blocked`, `?search=` |
| PATCH | `/:id/role` | admin | `donor`/`volunteer`/`admin`; cannot change self |
| PATCH | `/:id/status` | admin | `active`/`blocked`; cannot block self |

## Stats — `/api/v1/stats`

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/` | admin/volunteer | Returns `{ totalDonors, totalFunding, totalRequests }` |
| GET | `/overview` | admin/volunteer | Single aggregated payload for the dashboard home: the three totals, `statusCounts`, and `charts` (daily/weekly/monthly buckets) |

## Funding — `/api/v1/fundings`

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/` | token | All funds + `total` (aggregated over `paymentStatus: "paid"`) |
| POST | `/create-checkout-session` | token | Validate `{ amount }` (whole BDT, 50–1,000,000) and create a Stripe Checkout Session |
| GET | `/verify-session?session_id=` | token | Retrieve the session from Stripe, verify payment + ownership, record the funding once |
| GET | `/checkout-status?session_id=` | token | Lightweight guard for result pages: `{ exists, owned, isFundingSession, paymentStatus }` |

Stripe Checkout runs in `bdt` with `unit_amount = ৳ × 100` (paisa). Identity
(`userId`, `userName`, `userEmail`) comes from the verified JWT, never from the
client body. `createCheckoutSession` returns `{ url, sessionId }`;
`verifyCheckoutSession` returns `{ paid, funding }` and is idempotent on
`stripeSessionId`. Both endpoints require only a valid token — blocked users may
give funds; `verifyActive` applies to donation-request writes.
Success/cancel URLs are derived from the first `CLIENT_ORIGIN` entry; both carry
`{CHECKOUT_SESSION_ID}` so the result pages can reject direct URL visits.

## Collections

- `donationRequests` — request fields, `donationStatus`, donor info, timestamps
- `user` — Better Auth collection (`role`, `status`, blood group, district, upazila)
- `fundings` — `userId`, `userName`, `userEmail`, `amount` (BDT), `currency`,
  `stripeSessionId` (unique sparse index), `transactionId`, `paymentStatus`,
  `paidAt`, timestamps

## Frontend wiring

The create-donation-request form calls a server action in
`lib/action/donation-requests.ts`. The action uses `protectedMutation` from
`lib/server.ts`, which reads the Better Auth JWT server-side via
`auth.api.getToken({ headers })` and attaches it as a Bearer token. `lib/api/`
remains for read-side helpers (for example `locations.ts`).

## Final status

All endpoints listed above are implemented and wired to the client. Stripe
webhook handling is intentionally not implemented — payment verification happens
on `/funding/success` via `GET /verify-session?session_id=` and is idempotent by
`stripeSessionId`.
