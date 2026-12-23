# Requirements summary — final implementation

Source: `Assignment-10_CAT_0002.pdf` (12 pages). This document is a working summary
of the assignment brief; the PDF remains the authoritative source when details
differ. Status: **implemented** across `RoktoChai` (client) and `RoktoChai-server`.

## Objective

A user-friendly platform that connects blood donors with people in need of blood,
covering donor registration, blood donation requests, donor management, content
management, funding, role-based access control, search, and an AI chatbot.

## Roles and permissions (as implemented)

| Role | Permissions |
| --- | --- |
| Admin | All features: user management (block/unblock, role changes), create and view own requests, view/edit/delete/status-manage every user's donation requests, confirm donations, stats and charts. |
| Donor (default) | Register, browse pending requests, view details, confirm donations to others' requests, maintain own profile, create own requests, and edit/delete/manage status of own requests. |
| Volunteer | View all requests with filtering and details, update status of `inProgress` requests to `done` or `cancelled`, plus create and view own requests under My Donation Requests. Cannot move `pending → inProgress`, donate, edit, delete, or manage users. |

Resolved conflicts:
- Section 2.1 says volunteers "can create and manage donation requests", while
  section 4.3 is stricter. Creation and My Donation Requests are open to every
  role; all other volunteer restrictions follow section 4.3.
- Admins can change roles through **All Users** in the UI (section 4.2), in
  addition to direct database edits (section 2.1).
- The Guidelines section mentions a "Polling and Survey application" — leftover
  text from another assignment; the rest of the document is clearly blood donation.

## Page and route matrix

### Public

| Page | Route | Implementation |
| --- | --- | --- |
| Home | `/` | Navbar (Donation Requests, FAQs, Login/Register before auth; Donation Requests, Funding, FAQs, avatar dropdown after auth). Hero banner with "Join as a Donor" and "Search Donors", live Featured Requests + How It Works, expandable inline FAQ answers + community teaser, contact form + helpline, themed footer. |
| Blood donation requests | `/donation-requests` | Pending requests only; blood-group filter, card/table view switcher, pagination, View → private details page. Uses `(list)/loading.tsx` so `[id]` never shows the list skeleton. |
| Request details | `/donation-requests/[id]` | Signed-in only; full request data, donor confirmation modal for donors/admins (read-only name/email), view-only state for volunteers. |
| Registration | `/register` | Email, name, avatar (ImgBB), blood group, district, upazila, password, confirm_password. Default role `donor`, status `active`. No email verification, password reset or social login. |
| Login | `/login` | Email + password, `callbackURL` support, plus three one-click quick test login cards (Admin, Volunteer, Donor). |
| Search (challenge) | `/search` | Blood group, district, upazila selectors + search button; no donor data before searching. |
| FAQs / Policy / Privacy | `/faqs`, `/policy`, `/privacy` | Static informational pages. |
| Funding | `/funding` | Verified contributions table and Give Fund modal; dedicated guarded success/cancel result pages. |

### Private

| Page | Route | Implementation |
| --- | --- | --- |
| Dashboard layout | `/dashboard/*` | Floating sidebar on desktop; sticky topbar + slide-over drawer on mobile/tablet; role-filtered links, profile spotlight, dark/light theme, leaf-scoped loading skeletons. |
| Dashboard home | `/dashboard` | Donor: welcome + up to 3 recent own requests (hidden if none), "View my all request", giving journey, smart-ranked nearby requests. Admin/volunteer: welcome + 3 stat cards, Daily/Weekly/Monthly area chart, request status breakdown. |
| Profile | `/dashboard/profile` | View/edit toggle for name, avatar, district, upazila, blood group; email never editable; Better Auth session sync. |
| My donation requests | `/dashboard/my-donation-requests` | All roles; own requests with status filter and pagination. |
| Create donation request | `/dashboard/create-donation-request` | All roles; read-only requester name/email, status forced to `pending`, blocked users rejected. |
| Edit donation request | `/dashboard/edit-donation-request/[id]` | Donor (own) or admin (any); `pending` only. |
| All users (admin) | `/dashboard/all-users` | Active/blocked filter, block/unblock, make volunteer, make admin, self-protection. |
| All requests (admin/volunteer) | `/dashboard/all-blood-donation-request` | Status filter + pagination; admin: view/edit/delete/status; volunteer: view details + Done/Cancel only while `inProgress`. |
| Dashboard funding | `/dashboard/funding` | Rendered inside the dashboard layout for all roles, sharing the same `FundingClient` and data as `/funding`. |

All PDF-unnamed routes above were proposed in earlier decisions and are recorded
in `docs/planning/decisions-log.md`.

## Donation status lifecycle

`pending` → (donor/admin donates) `inProgress` → `done` or `cancelled`.
Done/cancel buttons appear only while the status is `inProgress`; tables filter on
all four statuses. Volunteers can only perform `inProgress → done/cancelled`.

```mermaid
flowchart LR
  P["pending"] -->|"Donor/admin confirms donation"| I["inProgress"]
  I -->|"Requester, admin, or volunteer completes"| D["done"]
  I -->|"Requester, admin, or volunteer cancels"| C["cancelled"]
```

## Technology stack

- Frontend: Next.js 16 (App Router), React 19, TypeScript, ShadCn UI + Base UI, Tailwind CSS 4, `tw-animate-css`.
- Auth: Better Auth + MongoDB adapter + JWT plugin + JWKS.
- Backend: Express.js + MongoDB (native driver) + TypeScript, modular routes/controllers/models/middlewares.
- Search & location: `bangladesh-geocode` district/upazila data (64 districts).
- Challenges implemented: donor search, JWT verification on private APIs, AI-powered chatbot (eligibility, preparation, donation process, aftercare, with a medical disclaimer), Stripe Checkout funding.
- Optional task implemented: daily/weekly/monthly donation charts via `/api/v1/stats/overview`.

## Delivery requirements

- Separate client and server repositories: `RoktoChai` and `RoktoChai-server`.
- READMEs in both repos with purpose, key features, setup, scripts, and packages.
- Secrets and MongoDB credentials stored in environment variables (`.env` gitignored).
- Server-side session guards plus `middleware.ts` ensure private routes reload cleanly
  without redirecting logged-in users to `/login`.
- Unique warm ivory/crimson/amber design, equal-height cards, responsive mobile,
  tablet and desktop layouts, consistent headings/buttons, global `cursor-pointer`
  and hover feedback on all clickable controls.

## Further reading

- `docs/planning/decisions-log.md` — all approved decisions (#1–#38)
- `docs/architecture/backend-setup.md` — backend architecture and setup
- `docs/authentication/better-auth.md` — auth, JWT, and quick test logins
- `docs/api/backend-endpoints.md` — full API contract
- `docs/design/*` — design system, navbar, dashboard, and dashboard home
- `docs/planning/stripe-funding-plan.md` — funding plan and work log
