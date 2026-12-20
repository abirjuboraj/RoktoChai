# RoktoChai

A blood-donation platform that connects donors with people in need of blood.
RoktoChai covers donor registration, blood donation requests, donor search,
role-based dashboards, community funding, and an AI-chatbot challenge item.

- **Live site:** [RoktoChai](https://rokto-chai-nu.vercel.app/)
- **Client repository:** [RoktoChai-client](https://github.com/abirjuboraj/RoktoChai)
- **Server repository:** [Roktochai-server](https://github.com/abirjuboraj/RoktoChai-server)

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


## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server (Turbopack) |
| `npm run build` / `npm run start` | Production build / serve |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

## npm packages

Runtime dependencies:

| Package | Version |
| --- | --- |
| `next` | 16.4.6 |
| `react`, `react-dom` | 19.3.1 |
| `better-auth`, `@better-auth/mongo-adapter` | ^1.7.30 |
| `mongodb` | ^7.10.1 |
| `@base-ui/react` | ^1.9.0 |
| `shadcn` | ^4.24.1 |
| `lucide-react` | ^1.93.0 |
| `sonner` | ^2.0.8 |
| `next-themes` | ^0.4.6 |
| `class-variance-authority` | ^0.7.1 |
| `cn` | ^0.5.2 |
| `tw-animate-css` | ^1.5.0 |

Development dependencies: `typescript` ^5, `tailwindcss` ^4,
`@tailwindcss/postcss` ^4, `eslint` ^10, `eslint-config-next` 16.4.6,
`prettier` ^3.10.1, `prettier-plugin-tailwindcss` ^0.8.1, `@types/node` ^20,
`@types/react` ^19, `@types/react-dom` ^19.

No Stripe package is installed on the client — payments use Stripe's hosted
Checkout, and all Stripe SDK calls happen on the backend.

## Project layout

- `app/` — App Router pages and route groups (`(public)`, `(auth)`, `dashboard`, `api/auth`)
- `components/` — UI primitives, shared components, dashboards, funding
- `lib/action/` — Server Actions (mutations with server-side JWT)
- `lib/api/` — Server-only read helpers
- `data/` — Bangladesh location data and home content
- `docs/` — requirements, decisions, design, and API documentation
