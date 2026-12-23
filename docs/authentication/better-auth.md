# Better Auth integration

Status: implemented. Structure follows fixmate, with RoktoChai's own roles and
registration fields. No social login, email verification, or password reset — the PDF
explicitly says those are not required for the assessment.

## Files

| File | Purpose |
| --- | --- |
| `lib/db.ts` | Cached `MongoClient`, connection retry, transient-error detection, `getDb()` |
| `lib/auth.ts` | `betterAuth()` config: email/password, `jwt()` plugin, additional user fields, role guard hook, MongoDB adapter |
| `lib/auth-client.ts` | Browser client with `inferAdditionalFields` and `jwtClient`; exports `signIn`, `signUp`, `signOut`, `useSession` |
| `app/api/auth/[...all]/route.ts` | Better Auth request handler (`GET`, `POST`) |
| `app/(auth)/login/page.tsx` | Sign-in page with one-click quick test logins for Admin, Volunteer and Donor |
| `lib/session.ts` | Server-side `requireDashboardUser` / `requireDashboardRole` guards |
| `lib/server.ts` | Cached `getSession`, `getToken`, `authFetch`, and `protectedMutation` |
| `middleware.ts` | Session-cookie check and role rules for protected routes |
| `app/(auth)/register/page.tsx` | Registration page |
| `components/navbar.tsx` | Reads `useSession()` and signs out through `signOut()` |

## Environment variables

`.env.example` is committed; `.env` is local and gitignored. Fill these in `.env`:

- `BETTER_AUTH_SECRET` — random secret used to sign tokens
- `BETTER_AUTH_URL` — auth base URL, e.g. `http://localhost:3000`
- `MONGODB_URI` — same database connection used by `RoktoChai-server`
- `DB_NAME` — database name (default example: `roktochai`)
- `NEXT_PUBLIC_API_URL` — Express backend base URL for `lib/api/*` and `lib/action/*`

Auth endpoints require `BETTER_AUTH_SECRET`, `MONGODB_URI`, and `DB_NAME` to be set.
`lib/auth.ts` connects to MongoDB at startup and hands Better Auth a real
`mongodbAdapter`; a small resilient Proxy only retries transient read failures.
A lazy Proxy adapter was tried first but made Better Auth treat the database as a
Kysely adapter (`db.selectFrom is not a function`), so it was removed.

## User fields

Core fields: `name`, `email`, `image` (avatar).
Additional fields defined in `lib/auth.ts`:

- `role` — defaults to `donor` for every new account
- `status` — defaults to `active`; not editable from the registration form
  (admin blocking changes it later)
- `bloodGroup`, `district`, `upazila` — collected at registration
- `image` (avatar) — uploaded to ImgBB before sign-up and passed as Better Auth's
  built-in `image` field

`databaseHooks.user.create.before` forces `role: "donor"`, so a public sign-up cannot
create an admin or volunteer account. Privileged roles are changed later through the
database/admin flow.

## JWT / backend relationship

The `jwt()` plugin exposes JWKS at `/api/auth/jwks`. `RoktoChai-server` verifies tokens
against that endpoint with `jose`, so no shared secret is needed between repos. A role
change only takes effect after the user gets a fresh token.

`lib/server.ts` wraps `auth.api.getToken()` for server-side reads (`authFetch`) and
mutations (`protectedMutation`), so the JWT never reaches browser code. Server
Components call the cached `getSession()` through `lib/session.ts`; `middleware.ts`
performs an early cookie check and role-rule redirect, and `requireDashboardRole()`
provides the authoritative Server Component guard.

## Quick test logins

`/login` includes three one-click test cards that call `signIn.email` with the same
`callbackURL` handling as the main form:

| Role | Email |
| --- | --- |
| Admin | `admin@gmail.com` |
| Volunteer | `volunteerru@gmail.com` |
| Donor | `donorshafiq@gmail.com` |

Passwords are embedded in `app/(auth)/login/page.tsx`; these cards exist only to make
role-based testing fast.

## Registration details

- `app/(auth)/register/page.tsx` contains every field the PDF lists: email, name,
  avatar, blood group, district, upazila, password, confirm_password.
- `lib/uploadImage.ts` is a server action that uploads to ImgBB using
  `IMGBB_API_KEY` and returns only the public URL to the client — the same
  single-place API pattern used in fixmate.
- `data/bangladesh-locations.ts` is generated from the PDF's
  `bangladesh-geocode` resource (64 districts and their upazilas).
  `lib/api/locations.ts` exposes `getDistricts()` and `getUpazilasByDistrict()`;
  the upazila select is disabled until a district is chosen.
- Selecting a file shows only a local preview. The ImgBB upload runs when the
  user clicks **Create account**, then the returned URL is passed to
  `signUp.email`.
- The avatar field is required. Registration stops with a toast when no file is
  chosen, and `IMGBB_API_KEY` must be set for the upload to succeed. ImgBB itself
  rejects very small/transparent test PNGs with error 103 — use a normal photo.
- After a profile update, `components/dashboard/shared/profile-client.tsx` also
  calls `authClient.updateUser` with the new name/image. The Express API writes
  to MongoDB, but the navbar and sidebar read the avatar from Better Auth's
  cached session, so this extra call keeps the avatar consistent everywhere.

## Out of scope (per the PDF)

- Email verification, forgot/reset password, and social login are intentionally not
  implemented.
