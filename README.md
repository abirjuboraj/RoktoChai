# RoktoChai

A blood-donation platform that connects donors with people in need of blood.
RoktoChai covers donor registration, blood donation requests, donor search,
role-based dashboards, community funding, and an AI-chatbot challenge item.

- **Live site:** _add the deployed URL before submission_
- **Client repository:** this repository
- **Server repository:** `RoktoChai-server` (Express + TypeScript API)

## Key features

- Email/password auth with Better Auth, MongoDB adapter, and a JWT plugin —
  roles (`donor`, `admin`, `volunteer`) come from the verified token.
- Public home page, donation-request listings, request details (private), and
  donor search with blood-group/district/upazila filters.
- Donor dashboard: welcome + recent requests, create/edit/delete requests,
  donate to a request, and update a request's status.
- Admin/volunteer dashboards: users, all requests, and stats (total donors,
  total funding, total requests).
- Profile page with edit-toggle form (email is never editable). ImgBB avatar
  uploads, Bangladesh district/upazila selectors.
- **Funding page:** verified Stripe Checkout contributions in BDT (৳), a
  contributor table, aggregated totals, and dedicated success/cancel pages.
  Blocked users may also give funds.

## Funding flow (Stripe)

1. The Give Fund modal calls the `initiateFundingPayment(amount)` server action.
2. The server validates the amount and creates a Stripe Checkout Session on the
   backend (`POST /api/v1/fundings/create-checkout-session`); the JWT supplies
   the contributor identity, never the browser.
3. Stripe redirects to `/funding/success?session_id=…` or
   `/funding/cancel?session_id=…`.
4. Both result pages verify the session is real, owned by the signed-in user,
   and from the funding flow via `GET /api/v1/fundings/checkout-status`. The
   success page then calls `GET /api/v1/fundings/verify-session`, which records
   one document in the `fundings` collection (idempotent by `stripeSessionId`).

Stripe is used instead of SSLCommerz: the assignment allows either. See
`docs/planning/stripe-funding-plan.md` for the full plan and step-by-step work
log, and `docs/api/backend-endpoints.md` for the API contract.

## Getting started

```bash
npm install
cp .env.example .env   # fill in the values below
npm run dev            # http://localhost:3000
```

Environment variables:

| Variable | Purpose |
| --- | --- |
| `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` | Better Auth signing secret and base URL |
| `MONGODB_URI`, `DB_NAME` | MongoDB (same values as the server) |
| `IMGBB_API_KEY` | Avatar uploads |
| `NEXT_PUBLIC_API_URL` | Backend base URL (default `http://localhost:5000`) |

The client needs no Stripe key — all Stripe SDK calls happen on the backend.
The JWT never reaches browser code; `lib/server.ts` reads it via
`auth.api.getToken({ headers })` and attaches it as a Bearer token.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server (Turbopack) |
| `npm run build` / `npm run start` | Production build / serve |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

## npm packages

`next` (16.4.6), `react`/`react-dom` (19.3.1), `better-auth`,
`@better-auth/mongo-adapter`, `mongodb`, `@base-ui/react`, `shadcn`, `lucide-react`,
`sonner`, `next-themes`, `class-variance-authority`, `cn`, `tw-animate-css`.
Dev tooling: `tailwindcss` 4, `@tailwindcss/postcss`, `typescript`, `eslint`,
`eslint-config-next`, `prettier`, `prettier-plugin-tailwindcss`.

## Project layout

- `app/` — App Router pages and route groups (`(public)`, `(auth)`, `dashboard`, `api/auth`)
- `components/` — UI primitives, shared components, dashboards, funding
- `lib/action/` — Server Actions (mutations with server-side JWT)
- `lib/api/` — Server-only read helpers
- `data/` — Bangladesh location data and home content
- `docs/` — requirements, decisions, design, and API documentation
