# Backend setup — approved decisions

Status: approved. Scope: structure, configuration and server bootstrap only. No feature
implementation is included.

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
| Production start | `node dist/server.js` | Runs the compiled JavaScript with Node. |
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
│   ├── config/           # Reserved for configuration modules
│   ├── routes/           # Reserved for route definitions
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

## Current scope boundary

The scaffold contains no API endpoints, business logic, authentication/authorization,
JWT handling, database connection or models, queries, repositories, payments, or chatbot
functionality. Those are implemented only after their designs are discussed and approved.
