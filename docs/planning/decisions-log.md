# Decisions log — final

All discussed and approved decisions are recorded here. The implementation is
complete; see `docs/planning/requirements-summary.md` for the final requirement
mapping and `docs/api/backend-endpoints.md` for the API contract.

| # | Area | Decision | Source / detail |
| --- | --- | --- | --- |
| 1 | Repositories | Separate client and server repositories | `RoktoChai` (frontend) and `RoktoChai-server` (backend), matching the PDF's two repository links. |
| 2 | Backend language | TypeScript | See `docs/architecture/backend-setup.md`. |
| 3 | Backend runtime | `nodemon` + `tsx` for dev; `tsc --noEmit` for type checking; `tsc` build to `dist/`; production start auto-builds then runs `node dist/server.js` | See `docs/architecture/backend-setup.md`. |
| 4 | Database access | Native `mongodb` driver | Thin typed query functions in `src/models/`. |
| 5 | JWT verification | `jose` + JWKS from the frontend's `/api/auth/jwks` | No shared secret; satisfies the PDF's JWT challenge; requires `CLIENT_ORIGIN`. |
| 6 | Validation library | None; hand-written validators | `src/utils/validate.ts` checks required fields, lengths, blood group, `YYYY-MM-DD` date and `HH:mm` time. |
| 7 | Backend deployment | Vercel serverless (`api/index.ts` + `vercel.json`) | See `docs/architecture/backend-setup.md`. |
| 8 | Backend source layout | `src/` sources, `dist/` build output | Keeps the repository root clean. |
| 9 | UI library | ShadCn UI (`base-nova`) | Owned under `components/ui/` and customized with `@base-ui/react` primitives where needed. |
| 10 | Payment gateway | Stripe | PDF allows `Stripe/SSLCommerz (recommended)`; SSLCommerz dropped. Hosted Stripe Checkout + verify-on-success pattern. |
| 11 | Role authority | JWT payload | Better Auth's `jwt()` plugin embeds the role; backend authorizes from the verified token without a DB lookup. Role changes require a fresh token. |
| 12 | MongoDB connection | Cached, fail-fast client | `src/config/db.ts` connects once, de-duplicates concurrent attempts, throws on failure, and is awaited at startup and per serverless request. |
| 13 | API base path | `/api/v1` | All routers registered through `src/routes/index.ts`. |
| 14 | UI colour palette | Warm ivory + crimson + amber | Recorded in `docs/design/design-system.md` and applied to shadcn tokens in `app/globals.css`. |
| 15 | Logo | Hand-built inline SVG | Drop + care cross mark with the brand gradient; no copied asset or external template. |
| 16 | Motion | CSS / `tw-animate-css` only | No framer-motion added; subtle hover/entry transitions throughout. |
| 17 | Auth stack | Better Auth + MongoDB adapter + JWT plugin | Default role `donor`; additional fields match the PDF. |
| 18 | Auth routes | `/login`, `/register` | RoktoChai's own design; protected routes redirect here with `callbackURL` and `reason`. |
| 19 | Registration fields | All PDF fields | ImgBB avatar upload via `lib/uploadImage.ts`; district/upazila selects from `bangladesh-geocode`; `status` defaults to `active`. |
| 20 | Ownership key | Immutable user id from JWT | Donation requests store `requesterId`; client-supplied name/email are ignored. |
| 21 | Frontend write path | Server action with server-side JWT | `lib/server.ts` + `lib/action/*`; the token never reaches browser code. |
| 22 | Shared UI & constants | Centralized constants and styles | `BLOOD_GROUPS` in `lib/constants.ts`; pill recipes in `lib/styles.ts`; shared components in `components/shared/`. |
| 23 | Dashboard layout | Floating sidebar rail + framed workspace | Sticky mobile/tabletop topbar with Menu trigger below `lg`; profile spotlight card, role-filtered links, bottom `Home` + `Logout` dock. |
| 24 | Dashboard auth guard | Server-side `auth.api.getSession` | `app/dashboard/layout.tsx` + `lib/session.ts` prevent login redirects on private-route reloads; `middleware.ts` adds early cookie/role checks. |
| 25 | Dashboard navigation | Single role-filtered list | `DASHBOARD_NAV_ITEMS` + `getDashboardNavLinks(role)` in `lib/navigation.ts` for `donor`, `admin`, and `volunteer`. |
| 26 | Funding storage | Dedicated `fundings` collection | Separate schema in `RoktoChai-server`; identity from JWT; no client-supplied `transactionId`. |
| 27 | Payment verification | Verify on success page | `GET /verify-session?session_id=` from `/funding/success`; idempotent by `stripeSessionId`; webhook not implemented. |
| 28 | Payment currency | BDT (৳) | `unit_amount` = ৳ × 100 (paisa); UI and stored `amount` stay in major BDT units. |
| 29 | Funding access | Any signed-in user | Blocked users may give funds too; `verifyActive` applies to donation-request creation, edits, donations, and status updates. |
| 30 | Result page access | Guard with Stripe session id | Success/cancel URLs carry `{CHECKOUT_SESSION_ID}`; pages require a real, JWT-owned funding session with the correct payment status. |
| 31 | Dashboard home performance | One aggregated stats request | `GET /api/v1/stats/overview` uses a MongoDB `$facet` aggregation for status counts and chart buckets. |
| 32 | Create & My Requests for all roles | All three roles | `DASHBOARD_NAV_ITEMS`, `middleware.ts`, page guards, `GET /mine`, and `POST /` allow `donor`, `admin`, and `volunteer`; blocked users still cannot create. |
| 33 | Dashboard Funding route | Dedicated `/dashboard/funding` page | Shares `FundingClient` and `/api/v1/fundings` with `/funding` but renders inside `DashboardShell`; sidebar Funding link points here while the navbar keeps `/funding`. |
| 34 | Loading boundaries | Leaf-scoped `loading.tsx` via route groups | `(home)`, `(admin)`, `(staff)`, `(list)`, `(index)` prevent parent skeletons from flashing before the destination page's skeleton; root `app/loading.tsx` removed. |
| 35 | Volunteer permission boundary | View details + `inProgress → done/cancelled` only | Volunteer gets View Details in All Blood Requests, status actions only while `inProgress`, no Donate button on request details, and server-side 403 for `pending → inProgress`, donate, edit, or delete. |
| 36 | Quick login cards | One-click role test logins on `/login` | Admin, Volunteer, and Donor cards call `signIn.email` with embedded test credentials and honor `callbackURL`. |
| 37 | Homepage featured section | Live requests + How It Works + teasers | `FeaturedSection` fetches real pending requests (`getPublicDonationRequests()`), adds a 3-step flow; `FundingFaqTeaser` adds compact community/FAQ teasers; all responsive. |
| 38 | Interaction polish | Global pointer cursor and hover feedback | `cursor: pointer` base rule for clickables, `cursor-pointer` on Base UI `Button`/`Select`/`DropdownMenu`, and consistent hover states on buttons, rows, and cards. |
