# Backend setup — approved decisions

Status: approved. Scope: structure, configuration and server bootstrap only. No feature
implementation is included.

```mermaid
flowchart LR
  C["Next.js Client (App Router)"] -->|"JWT Cookie / Bearer"| A["Express Auth & Role Middleware"]
  A -->|"Verified User"| R["Modular Route Handlers"]
  R -->|"Mongoose / MongoDB"| DB[("MongoDB")]
```

## Repository layout

- The Next.js frontend remains at the root of the `RoktoChai` repository and is unchanged.
- The Express backend lives in a separate repository at `../RoktoChai-server`.
  This matches the requirement document's separate client/server repository links.

## Backend decisions

| Area | Decision | Rationale |
| --- | --- | --- |
| Language | TypeScript | Matches the frontend; type safety; allowed by the requirement document. |
| Module system | ESM (`"type": "module"`) | Matches the frontend; relative imports use explicit `.js` extensions. |
| Development | `nodemon` + `tsx` | Requested setup: auto-restart while executing TypeScript directly. |
| Type checking | `tsc --noEmit` | Separate check from the production build. |
| Production build | `tsc` emitting to `dist/` | Standard compiled JavaScript output. |
| Production start | `npm run build && node dist/server.js` | Builds automatically, then runs the compiled JavaScript with Node — no manual build step. |
| Database driver | Native `mongodb` driver | Keeps the data layer thin, with typed query functions in `src/models/`. |
| JWT verification | `jose` + JWKS from the frontend's `/api/auth/jwks` | No shared secret; satisfies the PDF's JWT challenge. Requires `CLIENT_ORIGIN`. |
| Validation library | None for now | Keep dependencies minimal; add only when a need is approved. |
| Deployment | Vercel serverless | `api/index.ts` entry with a catch-all rewrite in `vercel.json`. |
| Source layout | `src/` with compiled output in `dist/` | Keeps the repository root clean; `api/` holds the serverless entry. |

## Backend folder structure

```
RoktoChai-server/
├── api/index.ts          # Vercel serverless entry point
├── src/
│   ├── app.ts            # Express app: CORS, body parsers, 404 fallback
│   ├── server.ts         # Local entry point: dotenv + listen()
│   ├── config/db.ts      # Cached MongoDB connection + accessors
│   ├── routes/index.ts   # Aggregator mounted at /api/v1
│   ├── routes/health.routes.ts  # GET /api/v1/health status check
│   ├── controllers/      # Reserved for HTTP handlers
│   ├── models/           # Reserved for MongoDB query functions
│   ├── middlewares/      # Reserved for request/response middleware
│   └── utils/            # Reserved for shared helpers
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── vercel.json
```

## Environment variables (`.env.example`)

- `PORT` — local port (default `5000`)
- `NODE_ENV` — `development` locally
- `CLIENT_ORIGIN` — allowed frontend origin(s), comma-separated; also the JWKS base URL
- `MONGODB_URI` — connection string (intentionally blank)
- `DB_NAME` — database name (intentionally blank)

## MongoDB connection infrastructure

`src/config/db.ts` owns one cached `MongoClient` and `Db` instance. It validates
`MONGODB_URI` and `DB_NAME` when connecting, de-duplicates concurrent connection
attempts with a shared promise, throws on failure so startup fails fast, and exposes
`connectToMongoDB()`, `getDB()`, `getClient()`, and `disconnectFromMongoDB()`.

- `src/server.ts` awaits `connectToMongoDB()` before `app.listen()` and closes the
  connection on SIGINT/SIGTERM.
- `src/app.ts` awaits the same (idempotent) connection per request so Vercel
  serverless invocations are connected, and returns JSON errors from its final
  error handler.
- `GET /` returns a root welcome response with a pointer to `/api/v1`. It does not
  require a database connection.
- All feature routes are mounted under `/api/v1` via `src/routes/index.ts`. Currently:
  - `GET /api/v1` → base "API v1 is running" response
  - `GET /api/v1/health` → `{ success, message, timestamp }`

The connection logs `[RoktoChai DB] connected to MongoDB` once on the first successful
connection. `npm run dev` (nodemon + tsx) hot-reloads TypeScript directly with no build;
`npm start` rebuilds automatically before running the compiled output, so neither
workflow requires a manual `npm run build`.

## Current scope boundary

Feature APIs for donation requests, users, and fundings are now implemented.
See `docs/api/backend-endpoints.md` for the endpoint inventory, middleware chain,
and placeholder boundaries. Search donors, the AI chatbot, and payment-gateway
verification are still out of scope.
