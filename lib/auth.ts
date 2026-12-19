import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { betterAuth } from "better-auth"
import { jwt } from "better-auth/plugins"

import { getDb, isTransientDbError } from "@/lib/db"

// Same structure as fixmate: connect once at startup, then hand Better Auth a
// real MongoDB adapter. getDb() already awaits the shared connection, so no
// second ensureConnected() call is needed here. The resilient Proxy retries
// transient read failures.
const baseAdapter = mongodbAdapter(await getDb())

const READ_METHODS = new Set(["findOne", "findMany", "count"])

const resilientAdapter = new Proxy(baseAdapter, {
  get(target, prop) {
    const value = Reflect.get(target, prop)
    if (typeof value !== "function") return value

    return async (...args: unknown[]) => {
      const run = async () =>
        (value as (...a: unknown[]) => unknown).apply(target, args)

      try {
        return await run()
      } catch (error) {
        if (
          typeof prop === "string" &&
          READ_METHODS.has(prop) &&
          isTransientDbError(error)
        ) {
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
      status: {
        type: "string",
        defaultValue: "active",
        required: false,
        input: false,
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
  database: resilientAdapter,
  databaseHooks: {
    user: {
      create: {
        async before(user) {
          // Public sign-up can never choose a privileged role or a status.
          return { data: { ...user, role: "donor", status: "active" } }
        },
      },
    },
  },
})
