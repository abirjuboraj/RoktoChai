# Decisions log

Only decisions that have been discussed and approved are recorded here.

| # | Area | Decision | Source / detail |
| --- | --- | --- | --- |
| 1 | Repositories | Separate client and server repositories | `RoktoChai` (frontend) and `RoktoChai-server` (backend), matching the PDF's two repository links. |
| 2 | Backend language | TypeScript | See `docs/architecture/backend-setup.md`. |
| 3 | Backend runtime | `nodemon` + `tsx` for dev; `tsc --noEmit` for type checking; `tsc` build to `dist/`; `node dist/server.js` in production | See `docs/architecture/backend-setup.md`. |
| 4 | Database access | Native `mongodb` driver | See `docs/architecture/backend-setup.md`. |
| 5 | JWT verification | `jose` + JWKS from the frontend's `/api/auth/jwks` | See `docs/architecture/backend-setup.md`. |
| 6 | Validation library | None for now | See `docs/architecture/backend-setup.md`. |
| 7 | Backend deployment | Vercel serverless (`api/index.ts` + `vercel.json`) | See `docs/architecture/backend-setup.md`. |
| 8 | Backend source layout | `src/` sources, `dist/` build output | See `docs/architecture/backend-setup.md`. |
| 9 | UI library | ShadCn UI | Keep the already-installed shadcn/ui setup; component source is owned by the project and can be restyled for a unique design. No competing provider/theme system is added. |
| 10 | Payment gateway | SSLCommerz | Recommended by the PDF; supports Bangladeshi payment methods. |
| 11 | Role authority | JWT payload | Better Auth's `jwt()` plugin embeds the role; the backend authorizes from the verified token without a DB lookup. Role changes require a fresh token. |
