# Backend setup & architecture — final

Status: implemented and deployed (Vercel serverless). The backend lives in its own
repository at `../RoktoChai-server`; all APIs are mounted under `/api/v1`.

```mermaid
flowchart LR
  C["Next.js Client (App Router)"] -->|"Bearer JWT"| A["Express Auth & Role Middleware"]
  A -->|"Verified User"| R["Modular Route Handlers"]
  R --> CT["Controllers / Validation"]
  CT --> M["Typed MongoDB Model Functions"]
  M --> DB[("MongoDB")]
  R -->|"AI chat (JWT-scoped knowledge + Gemini generation)"| G["Google GenAI"]
  R -->|"Hosted Checkout"| S["Stripe"]
```

## Repositories

- `RoktoChai` — Next.js 16 App Router frontend at the repository root.
- `RoktoChai-server` — Express + TypeScript backend in a separate repository,
  matching the PDF's separate client/server links.

## Backend decisions

| Area | Decision | Rationale |
| --- | --- | --- |
| Language | TypeScript | Matches the frontend; type safety; allowed by the PDF. |
| Module system | ESM (`"type": "module"`) | Relative imports use explicit `.js` extensions. |
| Development | `nodemon` + `tsx` | Auto-restart while executing TypeScript directly. |
| Type checking | `tsc --noEmit` | Separate check from the production build. |
| Production build | `tsc` emitting to `dist/` | Standard compiled JavaScript output. |
| Production start | `npm run build && node dist/server.js` | Builds automatically before running compiled JS. |
| Database driver | Native `mongodb` driver | Thin typed query functions in `src/models/`. |
| JWT verification | `jose` + JWKS from `/api/auth/jwks` | No shared secret; satisfies the PDF's JWT challenge. Requires `CLIENT_ORIGIN`. |
| Validation | Hand-written validators in `src/utils/validate.ts` | Minimal dependencies; explicit field/length/date/time checks. |
| Deployment | Vercel serverless | `api/index.ts` entry with a catch-all rewrite in `vercel.json`. |
| Source layout | `src/` sources, `dist/` output | `api/` holds the serverless entry. |

## Folder structure

```
RoktoChai-server/
├── api/index.ts                 # Vercel serverless entry point
├── src/
│   ├── app.ts                   # Express app: CORS, parsers, DB connect, 404 + error middleware
│   ├── server.ts                # Local entry: dotenv + listen() + graceful shutdown
│   ├── config/
│   │   ├── db.ts                # Cached MongoClient / Db accessors
│   │   ├── env.ts               # Environment helpers (Gemini key/model)
│   │   ├── stripe.ts            # Lazy Stripe singleton
│   │   ├── chat-fallback.ts     # Service-unavailable status notice only
│   │   ├── chat-knowledge.ts    # Role-scoped factual knowledge (no canned answers)
│   │   └── chat-prompt.ts       # Access-aware system instructions + knowledge
│   ├── routes/index.ts          # Aggregator mounted at /api/v1
│   ├── routes/                  # health, donation-request, user, stats, chat, funding
│   ├── controllers/             # HTTP handlers and request validation
│   ├── models/                  # Typed MongoDB query/aggregation functions
│   ├── middlewares/             # verifyToken, requireRoles, verifyActive, optionalAuth, errors
│   ├── scripts/                 # migrate-donation-status, test-chat-knowledge
│   ├── types/index.ts           # Shared backend types
│   └── utils/                   # ApiError, asyncHandler, ids, validate
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── vercel.json
```

## Environment variables (`.env.example`)

| Variable | Purpose |
| --- | --- |
| `PORT` | Local port (default `5000`) |
| `NODE_ENV` | `development` / `production` |
| `CLIENT_ORIGIN` | Comma-separated frontend origins; the first is the JWKS base and Stripe return-URL base |
| `MONGODB_URI` | Connection string |
| `DB_NAME` | Database name |
| `STRIPE_SECRET_KEY` | Stripe test/live secret key |
| `GEMINI_API_KEY`, `GEMINI_AI_MODEL` | AI assistant model configuration |

## Connection & bootstrap

`src/config/db.ts` owns one cached `MongoClient` and `Db` instance: validates
`MONGODB_URI`/`DB_NAME`, de-duplicates concurrent connection attempts with a shared
promise, throws on failure so startup fails fast, and exposes
`connectToMongoDB()`, `getDB()`, `getClient()`, and `disconnectFromMongoDB()`.

- `src/server.ts` awaits `connectToMongoDB()` before `app.listen()` and closes the
  connection on SIGINT/SIGTERM.
- `src/app.ts` awaits the same (idempotent) connection per request so Vercel
  serverless invocations are connected, and returns JSON errors from its final
  error handler.
- `GET /` returns a root welcome response with a pointer to `/api/v1` without
  requiring a database connection.

## Implemented routes (`/api/v1`)

| Router | Endpoints |
| --- | --- |
| `health` | `GET /api/v1`, `GET /api/v1/health` |
| `donation-requests` | `/public`, `/mine`, `/all`, `/donated`, `/:id`, `POST /`, `PATCH /:id`, `DELETE /:id`, `PATCH /:id/donate`, `PATCH /:id/status` |
| `users` | `/donors`, `/me`, `GET /`, `PATCH /:id/role`, `PATCH /:id/status` |
| `stats` | `GET /`, `GET /overview` |
| `chat` | `POST /` |
| `fundings` | `GET /`, `POST /create-checkout-session`, `GET /verify-session`, `GET /checkout-status` |

See `docs/api/backend-endpoints.md` for the full contract, role matrix, and
payload shapes.
