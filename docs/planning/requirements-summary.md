# Requirements summary — Blood Donation Application

Source: `Assignment-10_CAT_0002.pdf` (12 pages). This document is a working summary of
the assignment brief; the PDF remains the authoritative source when details differ.

## Objective

A user-friendly platform that connects blood donors with people in need of blood,
covering donor registration, blood donation requests, donor management, content
management, funding, role-based access control, search, and an AI chatbot.

## Roles and permissions

| Role | Permissions |
| --- | --- |
| Admin | Access to all features: user management, donation requests, content management. Can block/unblock users, change roles, and manage every user's donation requests. |
| Donor (default) | Register, view donation requests, respond to them, maintain own profile, and create/edit/delete only own donation requests. |
| Volunteer | Per section 4.3: may view all donation requests with filtering and update donation status. All signed-in roles (donor, volunteer, admin) can also create donation requests and view their own requests under My Donation Requests. |

Notes to resolve:
- Section 2.1 says volunteers "can create and manage donation requests", which
  conflicts with section 4.3. Section 4.3 is the stricter, more specific rule;
  creation and My Donation Requests are now open to every role, while the other
  restrictions remain unchanged.
- Section 2.1 says to make an admin by editing the database, while section 4.2
  gives admins a "make admin" button in the UI.
- The Guidelines section mentions a "Polling and Survey application" — leftover
  text from another assignment; the rest of the document is clearly blood donation.

## Page and route matrix

### Public

| Page | Route | Requirements |
| --- | --- | --- |
| Home | `/` | Navbar (logo, donation requests, login before auth; logo, donation requests, funding, avatar dropdown with dashboard/logout after auth). Banner with "Join as a donor" → registration and "Search Donors" → search. Featured section, contact form + contact number, themed footer with useful links. |
| Blood donation requests | `/donation-requests` | Only pending requests; card or tabular view (with switcher + blood group filter); recipient name, location, blood group, date, time, view button. View leads to the private details page. |
| Registration | `/register` | email, name, avatar (ImgBB), blood group, district, upazila, password, confirm_password. Default role `donor`/`user`, default status `active`. No email verification, no forgot/reset password, no social login. |
| Login | `/login` | Email + password; navigation to/from registration. |
| Search (challenge) | `/search` | Blood group, district, upazila selectors + search button. No donor data before searching; results shown below after submit. |

### Private

| Page | Route | Requirements |
| --- | --- | --- |
| Request details | not stated | All data from the create form; donate button opens a modal (donor name/email read-only) and confirming changes status `pending → inProgress`. Logged-out users are redirected to login. |
| Funding | `/funding` | Tabular list of funds (user name, amount, date), "Give Fund" button/modal (Stripe payment integration planned). Total funds on admin/volunteer dashboards is a challenge item. |
| Dashboard layout | — | Sidebar instead of top navbar; fully responsive; full-width; consistent color theme; charts/graphs; user profile section. |
| Dashboard home | `/dashboard` | Donor: welcome message + up to 3 recent own requests (hidden if none), with recipient, location, date, time, blood group, status, donor info when inProgress, and edit/delete/view actions; "view my all request" button below. Admin/volunteer: welcome + 3 stat cards (total donors, total funding, total requests). |
| Profile | `/dashboard/profile` | View/update name, avatar, address (district, upazila), blood group via edit-toggle form; email never editable; returns to read-only after save. |
| My donation requests | `/dashboard/my-donation-requests` | All own requests in tabular form; filter by pending/inProgress/done/cancelled; pagination (challenge, otherwise show all). |
| Create donation request | `/dashboard/create-donation-request` | Requester name/email read-only; recipient name/district/upazila; hospital; address; blood group; date; time; message. Status defaults to `pending` with no input field. Blocked users cannot create requests. |
| Edit donation request | `/dashboard/edit-donation-request/[id]` | Reached from edit buttons in donor/admin tables; donor (own) or admin (any) can edit `pending` requests. |
| All users (admin) | `/dashboard/all-users` | Tabular users with active/blocked filter; avatar, email, name, role, status; block/unblock, make volunteer, make admin; three-dot menu suggested. |
| All requests (admin/volunteer) | `/dashboard/all-blood-donation-request` | Same as My Donation Requests, but admin manages all users' requests. Volunteer restricted to filtering + status update only. |

Routes not named in the PDF need to be proposed and approved before implementation.

## Donation status lifecycle

`pending` → (donate confirmation) `inProgress` → `done` or `cancelled`.
Done/cancel buttons are visible only while the status is `inProgress`, and are hidden
afterward. Tables filter on all four values.

```mermaid
flowchart LR
  P["pending"] -->|"Donor confirms donation"| I["inProgress"]
  I -->|"Donation completed"| D["done"]
  I -->|"Donation cancelled"| C["cancelled"]
```

## Technology stack (from the PDF)

- Frontend: Next.js (App Router), one of Hero UI / Daisy UI / ShadCn UI, TypeScript/JavaScript
- Auth: BetterAuth + MongoDB Adapter + JWT with role-based authentication
- Backend: Express.js + MongoDB + TypeScript/JavaScript, modular pattern
- Payment: Stripe or SSLCommerz (recommended)
- District/upazila data: `https://github.com/nuhil/bangladesh-geocode`
- Challenges: search page, JWT verification on private APIs, AI-powered chatbot
  (eligibility, preparation, donation process, aftercare, plus a disclaimer to
  consult a healthcare professional)
- Optional: animations (framer-motion/aos), download search results as PDF,
  daily/weekly/monthly donation charts on the admin dashboard

## Delivery requirements

- Separate client and server repositories (resolved: `RoktoChai` and `RoktoChai-server`).
- At least 20 meaningful client commits and 12 meaningful server commits.
- README with project name, purpose, live URL, key features, and npm packages used.
- Frontend config keys and MongoDB credentials secured via environment variables.
- Deployment must be error-free (no CORS/404/504 errors), routes must reload cleanly,
  and logged-in users must not be redirected to login on private-route reload.
- UI must be unique — not similar to module, conceptual, or prior assignment projects.
  Consistent headings, spacing, buttons, image sizes, equal card heights, new X logo,
  and full responsiveness across mobile/tablet/desktop.

## Resolved decisions

See `docs/planning/decisions-log.md` for the full log. The UI library is **ShadCn UI**
(already installed in the project), the payment gateway is **Stripe** (Stripe or
SSLCommerz are allowed by the PDF; SSLCommerz was dropped), and role checks read the
**JWT payload**. See `docs/planning/stripe-funding-plan.md` for the step-by-step plan.

## Open decisions

1. Exact routes for the pages the PDF does not name.
2. The role/permission conflicts listed above.

Resolved: ownership uses the immutable user id from the verified JWT
(`requesterId`), not the client-supplied email.
