// Quick database smoke test: insert, read, delete one row with the same
// driver + schema the contact form uses. Run: node scripts/smoke-db.mjs
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import { contactSubmissions } from "../db/schema.ts";

config({ path: ".env.local" });
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL missing");

const db = drizzle(neon(url));
const inserted = await db
  .insert(contactSubmissions)
  .values({
    name: "Smoke Test",
    email: "smoke@example.com",
    subject: "Database smoke test",
    message: "This row was created by scripts/smoke-db.mjs and will be deleted.",
    consent: true,
    status: "spam",
    ipHash: "smoke-test",
  })
  .returning({ id: contactSubmissions.id });

const id = inserted[0].id;
const rows = await db
  .select({ id: contactSubmissions.id, status: contactSubmissions.status })
  .from(contactSubmissions)
  .where(eq(contactSubmissions.id, id));
console.log("inserted + selected:", rows.length === 1 ? "ok" : "FAILED", "status:", rows[0]?.status);

await db.delete(contactSubmissions).where(eq(contactSubmissions.id, id));
const after = await db
  .select({ id: contactSubmissions.id })
  .from(contactSubmissions)
  .where(eq(contactSubmissions.id, id));
console.log("deleted:", after.length === 0 ? "ok" : "FAILED");
