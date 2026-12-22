import dns from "node:dns";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI is not set in .env.local");
}

// Some local networks fail Atlas SRV lookups; use public DNS locally only
if (!process.env.VERCEL) {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
  dns.promises.setServers(["8.8.8.8", "8.8.4.4"]);
}

// Reuse one client across hot reloads and serverless calls
const globalCache = globalThis as typeof globalThis & { mongoClient?: MongoClient };

export const mongoClient = globalCache.mongoClient ?? new MongoClient(uri);
globalCache.mongoClient = mongoClient;

// Same database as odommo-server
export const db = mongoClient.db(process.env.DB_NAME || "odommo");

// A failed first connect leaves the client closed; connect() reopens it (no-op when healthy)
export const connectMongo = () => mongoClient.connect();
