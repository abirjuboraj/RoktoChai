# RoktoChai documentation

Status: **project complete** (client `RoktoChai` + server `RoktoChai-server`).

## Docs index

| Document | What it covers |
| --- | --- |
| `planning/requirements-summary.md` | Final requirement mapping, roles/permissions, routes, status lifecycle, delivery checklist |
| `planning/decisions-log.md` | All approved decisions (#1–#38) with rationale |
| `planning/stripe-funding-plan.md` | Funding design, schema, API, and 11-step work log |
| `architecture/backend-setup.md` | Express/TypeScript backend architecture, config, and implemented routes |
| `authentication/better-auth.md` | Better Auth setup, JWT/JWKS relationship, profile fields, quick test logins |
| `api/backend-endpoints.md` | Full `/api/v1` contract, middleware chain, role matrix, collections |
| `design/design-system.md` | Palette, typography, components, hover/cursor/loading conventions |
| `design/navbar.md` | Public navbar and responsive behaviour |
| `design/dashboard.md` | Dashboard shell, role-filtered navigation, route matrix, loading boundaries |
| `design/dashboard-home.md` | Donor, admin, and volunteer home views |

## Quick reference

- **Repos:** `https://github.com/abirjuboraj/RoktoChai` (client),
  `https://github.com/abirjuboraj/RoktoChai-server` (server)
- **Local dev:** client `npm run dev` (`:3000`), server `npm run dev` (`:5000`)
- **Test logins:** one-click Admin, Volunteer, and Donor cards on `/login`
- **Verification:** `npm run typecheck`, `npm run lint`, and `npm run build` pass
  on both repositories.
