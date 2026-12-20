# Decisions log

Only decisions that have been discussed and approved are recorded here.

| # | Area | Decision | Source / detail |
| --- | --- | --- | --- |
| 1 | Repositories | Separate client and server repositories | `RoktoChai` (frontend) and `RoktoChai-server` (backend), matching the PDF's two repository links. |
| 2 | Backend language | TypeScript | See `docs/architecture/backend-setup.md`. |
| 3 | Backend runtime | `nodemon` + `tsx` for dev; `tsc --noEmit` for type checking; `tsc` build to `dist/`; production start auto-builds then runs `node dist/server.js` | See `docs/architecture/backend-setup.md`. |
| 4 | Database access | Native `mongodb` driver | See `docs/architecture/backend-setup.md`. |
| 5 | JWT verification | `jose` + JWKS from the frontend's `/api/auth/jwks` | See `docs/architecture/backend-setup.md`. |
| 6 | Validation library | None for now | See `docs/architecture/backend-setup.md`. |
| 7 | Backend deployment | Vercel serverless (`api/index.ts` + `vercel.json`) | See `docs/architecture/backend-setup.md`. |
| 8 | Backend source layout | `src/` sources, `dist/` build output | See `docs/architecture/backend-setup.md`. |
| 9 | UI library | ShadCn UI | Keep the already-installed shadcn/ui setup; component source is owned by the project and can be restyled for a unique design. No competing provider/theme system is added. |
| 10 | Payment gateway | Stripe | PDF allows `Stripe/SSLCommerz (recommended)`; SSLCommerz dropped. Stripe Checkout (hosted) + verify-on-success pattern from fixmate. |
| 11 | Role authority | JWT payload | Better Auth's `jwt()` plugin embeds the role; the backend authorizes from the verified token without a DB lookup. Role changes require a fresh token. |
| 12 | MongoDB connection | Cached, fail-fast client | `src/config/db.ts` connects once, de-duplicates concurrent attempts, throws on failure, and is awaited at startup and per serverless request. |
| 13 | API base path | `/api/v1` | All routers are registered through `src/routes/index.ts`, mounted at `/api/v1`. |
| 20 | Ownership key | Immutable user id from JWT | Donation requests store `requesterId`; name/email from the client payload are ignored. |
| 21 | Frontend write path | Server action with server-side JWT | `lib/server.ts` + `lib/action/donation-requests.ts`, following fixmate's split; the token never reaches browser code. |
| 14 | UI colour palette | Warm ivory + crimson + amber | Recorded in `docs/design/design-system.md` and applied to shadcn tokens in `app/globals.css`. |
| 15 | Logo | Hand-built inline SVG | Drop + care cross mark with the brand gradient; no copied asset or external template. |
| 16 | Navbar motion | CSS / `tw-animate-css` only | No framer-motion added yet; can be introduced later for sections that benefit from it. |
| 17 | Auth stack | Better Auth + MongoDB adapter + JWT plugin | Same structure as fixmate; default role changed to `donor`, and the extra user fields match the PDF. |
| 18 | Auth routes | `/login`, `/register` | Pages use RoktoChai's own design, not fixmate's UI. |
| 19 | Registration fields | All PDF fields | ImgBB avatar upload via `lib/uploadImage.ts`; district/upazila selects from `bangladesh-geocode`; `status` defaults to `active`; documented in `docs/authentication/better-auth.md`. |
| 20 | Shared UI & constants | Centralized constants and styles | `BLOOD_GROUPS` in `lib/constants.ts`; pill button recipes in `lib/styles.ts`; reusable `SectionContainer`, `SectionHeading`, and `BloodGroupBadge` in `components/shared/`. |
| 21 | Dashboard layout | Floating sidebar rail + framed workspace | No top navbar; user profile spotlight card near top of sidebar, role-filtered icon-badged links, and bottom `Home` + `Logout` dock (`docs/design/dashboard.md`). |
| 22 | Dashboard auth guard | Server-side `auth.api.getSession` | `app/dashboard/layout.tsx` checks session on the server with `headers()`, preventing login redirects on private-route reloads. |
| 23 | Dashboard navigation | Single role-filtered list | `DASHBOARD_NAV_ITEMS` + `getDashboardNavLinks(role)` in `lib/navigation.ts` controls sidebar links for `donor`, `admin`, and `volunteer`. |
| 24 | Funding storage | Dedicated `fundings` collection | Separate Stripe-ready schema in `RoktoChai-server`; identity from JWT; no client-supplied `transactionId`. |
| 25 | Payment verification | Verify on success page | `GET /verify-session?session_id=` from `/funding/success`; idempotent by `stripeSessionId`. Webhook can be added later. |
| 26 | Payment currency | BDT (৳) | `unit_amount` = ৳ × 100 (paisa); UI and stored `amount` stay in major BDT units. |
| 27 | Funding access | Any signed-in user | Blocked users may give funds too; `verifyActive` applies only to donation-request creation. |
| 28 | Result page access | Guard with Stripe session id | Success/cancel URLs carry `{CHECKOUT_SESSION_ID}`; pages require a real, JWT-owned funding session with the correct payment status, otherwise redirect to `/funding`. |
| 29 | Dashboard home performance | One aggregated stats request | `GET /api/v1/stats/overview` uses a MongoDB `$facet` aggregation for status counts and chart buckets; home views no longer fetch full user/request collections or compute buckets in the browser. |
