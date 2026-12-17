import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { betterAuth } from "better-auth"
import { jwt } from "better-auth/plugins"

import { getClient, getDb, isTransientDbError } from "@/lib/db"

type BetterAuthDatabase = NonNullable<
  Parameters<typeof betterAuth>[0]["database"]
>

const READ_METHODS = new Set(["findOne", "findMany", "count"])

async function createAdapter() {
  const [db, client] = await Promise.all([getDb(), Promise.resolve(getClient())])
  return mongodbAdapter(db, { client })
}

// Better Auth needs an adapter object at startup. This proxy delays the actual
// MongoDB connection until the first request, so the app can still build when
// environment values have not been filled in yet.
// `schemaName` is a PostgreSQL-only option. Better Auth probes for it, so the
// proxy must not pretend it exists — every other string key is an adapter method.
const lazyAdapter = new Proxy({} as Record<string, unknown>, {
  has: (_target, prop) => prop !== "schemaName",
  get(_target, prop) {
    if (typeof prop !== "string" || prop === "schemaName") return undefined

    return async (...args: unknown[]) => {
      const run = async () => {
        const adapter = await createAdapter()
        const method = (adapter as unknown as Record<string, unknown>)[prop]
        if (typeof method !== "function") {
          throw new Error(`Unsupported database adapter method: ${prop}`)
        }
        return (method as (...a: unknown[]) => unknown).apply(adapter, args)
      }

      try {
        return await run()
      } catch (error) {
        if (READ_METHODS.has(prop) && isTransientDbError(error)) {
          console.warn(`[MongoDB] Retrying ${prop} after transient error`)
          return run()
        }
        throw error
      }
    }
  },
})

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  plugins: [jwt()],
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 2 * 24 * 60 * 60,
    },
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "donor",
        required: false,
        input: true,
      },
      bloodGroup: {
        type: "string",
        required: false,
        input: true,
      },
      district: {
        type: "string",
        required: false,
        input: true,
      },
      upazila: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },
  database: lazyAdapter as unknown as BetterAuthDatabase,
  databaseHooks: {
    user: {
      create: {
        async before(user) {
          // Only the database/admin flow may assign privileged roles.
          return { data: { ...user, role: "donor" } }
        },
      },
    },
  },
})
