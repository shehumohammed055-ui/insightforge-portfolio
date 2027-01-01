// Lists contact submissions (counts by status) and optionally deletes test rows.
// Usage: node scripts/verify-submissions.mjs [--clean-e2e]
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local" });
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL missing");
const sql = neon(url);

const byStatus = await sql`
  SELECT status, count(*)::int AS total FROM contact_submissions GROUP BY status ORDER BY status
`;
console.log("rows by status:", byStatus);

const recent = await sql`
  SELECT subject, status, left(name, 20) AS name, (ip_hash IS NOT NULL) AS has_hash, length(ip_hash) AS hash_len
  FROM contact_submissions ORDER BY created_at DESC LIMIT 5
`;
console.log("recent:", recent);

if (process.argv.includes("--clean-e2e")) {
  const deleted = await sql`
    DELETE FROM contact_submissions WHERE email = 'e2e@example.com' OR subject = 'Database smoke test' RETURNING id
  `;
  console.log("deleted test rows:", deleted.length);
}
