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
| POST | `/create-checkout-session` | token, active | Validate `{ amount }`, create Stripe Checkout Session |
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

### Step 3 — Server fundings collection & types ⏳

_Pending._

### Step 4 — Server checkout session endpoint ⏳

_Pending._

### Step 5 — Server verify session endpoint ⏳

_Pending._

### Step 6 — Server hardening & API docs ⏳

_Pending._

### Step 7 — Client types & data layer ⏳

_Pending._

### Step 8 — Client funding page & form ⏳

_Pending._

### Step 9 — Client success & cancel pages ⏳

_Pending._

### Step 10 — End-to-end test (Stripe test mode) ⏳

_Pending._

### Step 11 — Final docs & READMEs ⏳

_Pending._
