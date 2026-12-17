import {
  MongoClient,
  MongoServerSelectionError,
  MongoTopologyClosedError,
} from "mongodb"

// One MongoClient per dev server process. The global cache survives hot reload,
// so we do not open a new connection on every file change.
declare global {
  var _roktochaiMongoClient: MongoClient | undefined
  var _roktochaiMongoConnectPromise: Promise<MongoClient> | undefined
}

function getUri() {
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error("MONGODB_URI environment variable is not defined")
  return uri
}

function getDbName() {
  const name = process.env.DB_NAME
  if (!name) throw new Error("DB_NAME environment variable is not defined")
  return name
}

function createClient() {
  return new MongoClient(getUri(), {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    retryWrites: true,
  })
}

export function getClient(): MongoClient {
  if (!global._roktochaiMongoClient) {
    global._roktochaiMongoClient = createClient()
  }
  return global._roktochaiMongoClient
}

function isConnected() {
  const topology = (
    getClient() as unknown as { topology?: { isConnected(): boolean } }
  ).topology
  return topology?.isConnected() === true
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function connectWithRetry() {
  const client = getClient()
  let lastError: unknown

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await client.connect()
      return client
    } catch (error) {
      lastError = error
      console.warn(
        `[MongoDB] Connection attempt ${attempt + 1}/3 failed: ${
          error instanceof Error ? error.message : String(error)
        }`,
      )
      if (attempt < 2) await sleep(300 * (attempt + 1))
    }
  }

  throw lastError
}

export async function ensureConnected(): Promise<MongoClient> {
  if (isConnected()) return getClient()

  if (!global._roktochaiMongoConnectPromise) {
    global._roktochaiMongoConnectPromise = connectWithRetry().finally(() => {
      global._roktochaiMongoConnectPromise = undefined
    })
  }

  return global._roktochaiMongoConnectPromise
}

export async function getDb() {
  const connected = await ensureConnected()
  return connected.db(getDbName())
}

export function isTransientDbError(error: unknown): boolean {
  if (
    error instanceof MongoTopologyClosedError ||
    error instanceof MongoServerSelectionError
  ) {
    return true
  }

  const code = (error as { code?: number } | null)?.code
  return [
    6, 7, 89, 91, 189, 262, 9001, 10107, 11600, 11602, 13435, 13436,
  ].includes(Number(code))
}
