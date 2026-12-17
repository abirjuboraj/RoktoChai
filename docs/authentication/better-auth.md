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
| `app/(auth)/login/page.tsx` | Sign-in page |
| `app/(auth)/register/page.tsx` | Registration page |
| `components/navbar.tsx` | Reads `useSession()` and signs out through `signOut()` |

## Environment variables

`.env.example` is committed; `.env` is local and gitignored. Fill these in `.env`:

- `BETTER_AUTH_SECRET` — random secret used to sign tokens
- `BETTER_AUTH_URL` — auth base URL, e.g. `http://localhost:3000`
- `MONGODB_URI` — same database connection used by `RoktoChai-server`
- `DB_NAME` — database name (default example: `roktochai`)
- `NEXT_PUBLIC_API_URL` — Express backend base URL (used by the API layer later)

Until `BETTER_AUTH_SECRET` is filled, `next build` prints a warning that the default
secret is being used. The build still succeeds. Auth endpoints will not work until
`MONGODB_URI` and `DB_NAME` are filled.

## User fields

Core fields: `name`, `email`, `image` (avatar).
Additional fields defined in `lib/auth.ts`:

- `role` — defaults to `donor` for every new account
- `bloodGroup`, `district`, `upazila` — collected at registration

`databaseHooks.user.create.before` forces `role: "donor"`, so a public sign-up cannot
create an admin or volunteer account. Privileged roles are changed later through the
database/admin flow.

## JWT / backend relationship

The `jwt()` plugin exposes JWKS at `/api/auth/jwks`. `RoktoChai-server` verifies tokens
against that endpoint with `jose`, so no shared secret is needed between repos. A role
change only takes effect after the user gets a fresh token.

## Deferred work

- ImgBB avatar upload on the registration form (currently no avatar field in the UI).
- Real district/upazila selects from `bangladesh-geocode` (currently text inputs).
- Protected route layouts and `requireRole` guards for `/dashboard/*`.
- Email verification, forgot/reset password, and social login (excluded by the PDF).
