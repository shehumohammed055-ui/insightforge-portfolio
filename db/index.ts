import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/**
 * Neon serverless database client (HTTP driver, pooled connection string).
 *
 * Returns null when DATABASE_URL is not configured so the site still builds
 * and runs without a database (the contact form reports a clear error).
 */
export type Database = NeonHttpDatabase<typeof schema>;

let client: Database | null | undefined;

export function getDb(): Database | null {
  if (client !== undefined) return client;
  const url = process.env.DATABASE_URL;
  if (!url) {
    client = null;
    return client;
  }
  client = drizzle(neon(url), { schema });
  return client;
}
