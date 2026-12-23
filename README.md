# RoktoChai

A blood-donation platform that connects voluntary donors with people in need of
blood. RoktoChai covers donor registration, blood donation requests, donor
search, role-based dashboards, profile management, and an AI assistant.

- **Live site:** [RoktoChai](https://rokto-chai-nu.vercel.app/)
- **Client repository:** [RoktoChai-client](https://github.com/abirjuboraj/RoktoChai)
- **Server repository:** [Roktochai-server](https://github.com/abirjuboraj/RoktoChai-server)

## Key features

- **Authentication:** Email/password with Better Auth, MongoDB adapter, and a
  JWT plugin — roles (`donor`, `volunteer`, `admin`) and account status come
  from the verified token. The login page includes one-click quick login cards
  for each role to make testing easy.
- **Home page:** Hero banner with registration and donor-search actions, a live
  **Featured Requests** section showing open requests with blood-group badges,
  a **How It Works** guide, community & FAQ teasers, a contact form, and a
  themed footer. Fully responsive with light/dark theme support.
- **Donation requests:** Public pending-requests listing with blood-group
  filter, card/table view switcher and pagination; private details page with
  a donor confirmation modal. Every signed-in role can create a request
  (read-only requester info, status always `pending`) and track their own in
  **My Donation Requests** with status filters.
- **Donor search:** Filter donors by blood group, district and upazila; no
  results are shown until a search is submitted.
- **Donor dashboard:** Welcome band, recent own requests, "Your Donation
  Journey" (requests confirmed as donor), and district-matched open requests
  ranked by blood group and upazila.
- **Admin & volunteer dashboards:** All Users (admin: block/unblock and change
  roles), All Blood Requests (view details, filter, update status; volunteers
  can only complete/cancel `inProgress` requests, while admins can also edit
  and delete), and dashboard overview stats with charts.
- **Profile:** View/edit toggle form for name, avatar, district, upazila and
  blood group. Email is never editable; avatars use ImgBB uploads and
  locations use Bangladesh district/upazila selectors.
- **AI assistant:** Floating chatbot with curated RoktoChai answers and
  Gemini-backed responses.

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

## Project layout

- `app/` — App Router pages and route groups (`(public)`, `(auth)`, `dashboard`, `api/auth`)
- `components/` — UI primitives, shared components, home sections, and dashboards
- `lib/action/` — Server Actions (mutations with server-side JWT)
- `lib/api/` — Server-only read helpers
- `data/` — Bangladesh location data, FAQs, and home content
- `docs/` — requirements, decisions, design, and API documentation
