import { MongoClient } from "mongodb"

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI environment variable is not defined")
}

const uri = process.env.MONGODB_URI
let cachedClient: MongoClient | null = null

export async function connectToDatabase() {
  if (cachedClient) {
    return cachedClient
  }

  const client = new MongoClient(uri)
  cachedClient = await client.connect()
  return cachedClient
}

export async function getDatabase(dbName = "pizza_app") {
  const client = await connectToDatabase()
  return client.db(dbName)
}
