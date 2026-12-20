# Stripe funding — implementation plan & work log

Source requirement: `Assignment-10_CAT_0002.pdf` §8 (Funding Page), §4.2 (total funding
stat), Tech Stack (`Stripe/SSLCommerz (recommended)`). Stripe is allowed by the PDF;
SSLCommerz is dropped per project decision.

Reference implementation: `fixmate` (client) + `fixmate-server` (server) — hosted
Stripe Checkout with verification on the success page (no webhook in the first pass).

## Confirmed design decisions

| Area | Decision |
| --- | --- |
| Gateway | Stripe Checkout (hosted), `mode: "payment"` |
| Verification | Verify on `/funding/success` via `GET /verify-session?session_id=`; no webhook yet |
| Storage | Dedicated `fundings` collection in `RoktoChai-server`, Stripe-ready schema; no client-supplied `transactionId` is trusted |
| Currency | BDT (৳) in UI and charge; Stripe `unit_amount` = ৳ × 100 (paisa) |
| Identity | `userId`, `userName`, `userEmail` come from the verified JWT on the server |
| Idempotency | Unique index on `stripeSessionId`; skip insert if already recorded |
| Repos | `RoktoChai` (client) and `RoktoChai-server` (server); separate commits |

### Funding document schema (`fundings` collection)

| Field | Type | Notes |
| --- | --- | --- |
| `userId` | string | immutable id from JWT |
| `userName` | string | from JWT |
| `userEmail` | string | from JWT; used for ownership check |
| `amount` | number | BDT major unit |
| `currency` | string | `"bdt"` |
| `stripeSessionId` | string | Checkout Session id, unique |
| `transactionId` | string | `payment_intent` or session id fallback |
| `paymentStatus` | `"pending" \| "paid"` | `"paid"` on verification |
| `paidAt` | Date \| null | set on verification |
| `createdAt`, `updatedAt` | Date | timestamps |

### Planned API (`/api/v1/fundings`)

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/` | token | All fundings + `total` |
| POST | `/create-checkout-session` | token | Validate `{ amount }`, create Stripe Checkout Session |
| GET | `/verify-session?session_id=` | token | Retrieve session, verify `paid` + email, record funding once |

### Planned client files

- `types/index.ts` — `FundingRecord`
- `lib/api/fundings.ts` — `getFundings()`, `verifyStripeSession()`
- `lib/action/fundings.ts` — `initiateFundingPayment(amount)` (server action)
- `components/funding/funding-client.tsx` — real data + checkout redirect
- `app/(public)/funding/page.tsx` — server-side data load
- `app/(public)/funding/success/page.tsx`, `cancel/page.tsx`, `loading.tsx`

### Environment

- `RoktoChai-server/.env` + `.env.example`: `STRIPE_SECRET_KEY`
- Client needs no new keys; it already uses `NEXT_PUBLIC_API_URL`

## Steps (one review gate per step)

| # | Scope | Work | Verification |
| --- | --- | --- | --- |
| 1 | Docs | Create this plan/work log; change decisions-log #10 to Stripe; update requirements-summary resolved decision | Doc review |
| 2 | Server | Add `stripe` dep; `src/config/stripe.ts`; `STRIPE_SECRET_KEY` env docs | `npm run typecheck` |
| 3 | Server | New `FundingData` type + rewrite `src/models/funding.model.ts` for separate collection + unique index | `npm run typecheck` |
| 4 | Server | `createCheckoutSession` controller + `POST /create-checkout-session` route | `typecheck` + curl |
| 5 | Server | `verifyCheckoutSession` controller + `GET /verify-session` route | `typecheck` + curl |
| 6 | Server | Harden error cases; sync `backend-endpoints.md` funding section | `typecheck` + manual test |
| 7 | Client | Types + `lib/api/fundings.ts` + new `lib/action/fundings.ts` | `npm run typecheck` |
| 8 | Client | Funding page + client component (real data, checkout redirect) | `typecheck`, `lint`, `build` |
| 9 | Client | Success + cancel + loading pages | `typecheck`, `build` |
| 10 | Both | End-to-end Stripe test-mode run (success and cancel paths) | Manual E2E |
| 11 | Docs | Final README updates (both repos) + work log final status | Final review |

## Work log

### Step 1 — Planning docs ✅

- Created `docs/planning/stripe-funding-plan.md` with the confirmed design, schema, API,
  client file map, environment notes, and the 11-step review-gated plan.
- `docs/planning/decisions-log.md`: decision #10 changed from SSLCommerz to Stripe; added
  decisions for the dedicated collection, verification flow, and BDT currency.
- `docs/planning/requirements-summary.md`: resolved-decisions line now names Stripe.
- No runtime code changed. Awaiting review before Step 2 (server Stripe config).

### Step 2 — Server Stripe dependency & config ✅

- `RoktoChai-server/package.json`: added `stripe` (`^23.4.0`, installed via npm; lockfile updated).
- New `RoktoChai-server/src/config/stripe.ts`: lazy `getStripeInstance()` singleton using
  `STRIPE_SECRET_KEY`, pinned to API version `2026-12-16.endive`. Throws a clear error
  only when a payment route is used without the key, so the app still starts.
- `STRIPE_SECRET_KEY` was already present in the server `.env` (user-provided) and
  `.env.example` (user-added) — left untouched.
- Verified: `npm run typecheck` passes in `RoktoChai-server`.
- No runtime endpoints changed yet. Awaiting review before Step 3 (collection + types).

### Step 3 — Server fundings collection & types ✅

- `RoktoChai-server/src/types/index.ts`: `FundingData` now carries `userId`, `userName`,
  `userEmail`, `amount`, `currency`, `stripeSessionId`, `transactionId`,
  `paymentStatus`, `paidAt`; added `FundingPaymentStatus`.
- `RoktoChai-server/src/models/funding.model.ts`: rewritten for the dedicated
  `fundings` collection. Keeps `insertFunding`, `findAllFundings`, `totalFunding`
  (so stats/GET endpoints still work) and adds `findPaymentBySessionId` and
  `findFundingsByUser`. A lazy sparse unique index on `stripeSessionId` enforces
  one record per Checkout Session.
- Only verified payments will be inserted; `totalFunding()` keeps summing
  `paymentStatus === "paid"`.
- Verified: `npm run typecheck` passes in `RoktoChai-server`.
- No routes changed yet. Awaiting review before Step 4 (checkout session endpoint).

### Step 4 — Server checkout session endpoint ✅

- `RoktoChai-server/src/controllers/funding.controller.ts`: added `createCheckoutSession`
  — validates `amount` server-side (whole BDT, 10–1,000,000), reads the contributor
  from the verified JWT, and creates a hosted Checkout Session in `bdt`
  (`unit_amount = ৳ × 100` paisa) with `userId`/`userName`/`userEmail`/amount in
  metadata. Success URL: `/funding/success?session_id={CHECKOUT_SESSION_ID}`,
  cancel URL: `/funding/cancel`, both derived from `CLIENT_ORIGIN`.
- `RoktoChai-server/src/routes/funding.routes.ts`: mounted
  `POST /api/v1/fundings/create-checkout-session` with `verifyToken` only.
  Per user correction (decision #27), blocked users may fund; `verifyActive`
  applies only to donation-request creation.
- Stripe SDK is v23 (`apiVersion 2026-12-16.endive`): `payment_method_types` was
  removed from `sessions.create`, so payment methods are auto-determined. Stripe
  docs confirm BDT is a two-decimal presentment currency (minor unit = paisa).
- MongoDB aggregation is retained in `totalFunding()` (Step 3) and will be used
  for any further total/stat queries.
- Verified: `npm run typecheck` passes in `RoktoChai-server`.
- Awaiting review before Step 5 (verify-session endpoint).

### Step 5 — Server verify session endpoint ✅

- `RoktoChai-server/src/controllers/funding.controller.ts`: added `verifyCheckoutSession`
  — retrieves the Checkout Session from Stripe, checks ownership via
  `customer_email`/`metadata.userEmail` **and** `metadata.userId` against the JWT,
  returns `{ paid: false }` for unpaid sessions, and short-circuits on an existing
  `stripeSessionId`. For new paid sessions it writes one `fundings` document with
  `paymentStatus: "paid"`, `paidAt`, the authoritative `amount_total / 100` (BDT),
  `currency`, and `transactionId` (payment intent). A duplicate-key error from a
  concurrent verification returns the already-stored record.
- `RoktoChai-server/src/routes/funding.routes.ts`: mounted
  `GET /api/v1/fundings/verify-session` with `verifyToken` only — a user blocked
  after paying must still get the payment recorded.
- Verified: `npm run typecheck` passes in `RoktoChai-server`.
- Awaiting review before Step 6 (error hardening + API doc sync).

### Step 6 — Server hardening & API docs ✅

- User correction recorded as decision #27: **blocked users may give funds**;
  `verifyActive` is only for donation-request creation. Removed `verifyActive`
  from `POST /create-checkout-session` (both funding routes now use `verifyToken`
  only), and corrected the plan/API docs to match.
- `verifyCheckoutSession` hardened: requires `session.mode === "payment"` and
  checks `amount_total / 100` against the server-created metadata amount, so a
  foreign or tampered session can't be recorded as a funding.
- `docs/api/backend-endpoints.md`: funding section replaced — real Stripe
  endpoints, request/response shapes, BDT/paisa rule, JWT-sourced identity,
  idempotency, and the updated `fundings` schema. Removed the SSLCommerz
  placeholder and updated the "Not implemented yet" list (webhook still pending).
- Verified: `npm run typecheck` passes in `RoktoChai-server`.
- Awaiting review before Step 7 (client types + data layer).

### Step 7 — Client types & data layer ✅

- `types/index.ts`: added `FundingRecord`, `FundingCheckoutResult`, and
  `FundingVerificationResult`.
- `lib/api/fundings.ts`: `getFundings()` reads all verified fundings + the
  aggregated `total` from `GET /api/v1/fundings`; `getFundingTotal()` now builds
  on it; added `verifyStripeSession(sessionId)` calling
  `GET /api/v1/fundings/verify-session`. Both use `unstable_rethrow` so Next's
  auth redirects from `authFetch` aren't swallowed.
- New `lib/action/fundings.ts` (`"use server"`): `initiateFundingPayment(amount)`
  validates the amount and posts it to `POST /create-checkout-session` via
  `protectedMutation`, returning only `{ success, message, url, sessionId }`.
- Verified: `npm run typecheck` ✅; `npm run lint` ✅ (4 pre-existing warnings in
  unrelated components, 0 errors). No UI changed yet.
- Awaiting review before Step 8 (funding page + give-fund form).

### Step 8 — Client funding page & form ✅

- `app/(public)/funding/page.tsx`: server component now loads real data with
  `getFundings()` and passes `{ fundings, total }` to the client (still guarded
  by `requireDashboardUser("/funding")`).
- `components/funding/funding-client.tsx`: removed `SAMPLE_FUNDS`; table now shows
  verified records (name, ৳ amount, `paidAt`/`createdAt` date) with an empty state.
  Summary strip uses the server's aggregated total. The Give Fund modal calls
  `initiateFundingPayment(amount)` and redirects to the returned Stripe Checkout
  URL via `window.location.assign`, after validating it is an `https:` URL.
  Added submitting state and error toasts.
- Verified: `npm run typecheck` ✅, `npm run lint` ✅ (4 pre-existing warnings),
  `npm run build` ✅ (`/funding` remains dynamic).
- Awaiting review before Step 9 (success/cancel/loading pages).

### Step 9 — Client success & cancel pages ✅

- User update: when there are no fundings, `funding-client.tsx` now hides the
  table entirely (no column headings) and shows a centered "No contributions
  yet" card with a short explanation.
- New `app/(public)/funding/success/page.tsx`: awaits `searchParams`, requires a
  session, calls `verifyStripeSession(session_id)`, and renders a verified
  receipt (contributor, ৳ amount, transaction id, paid date) or a
  "Payment not confirmed" state. Uses `<Link>` with the shared pill-button
  classes — this project's shadcn Button has no `asChild`.
- New `app/(public)/funding/cancel/page.tsx`: signed-in-only, confirms no charge
  was made and links back to `/funding`.
- New shared `components/funding/funding-result-skeleton.tsx` plus dedicated
  `loading.tsx` files under both `success/` and `cancel/` so the parent table
  skeleton isn't shown on those routes.
- Verified: `npm run typecheck` ✅, `npm run lint` ✅ (4 pre-existing warnings),
  `npm run build` ✅ — `/funding/success` and `/funding/cancel` are dynamic.
- Awaiting review before Step 10 (end-to-end Stripe test-mode run).

### Step 10 — End-to-end test (Stripe test mode) ⏳

_Pending._

### Step 11 — Final docs & READMEs ⏳

_Pending._
