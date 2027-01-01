// Deletes contact submissions older than the retention period (12 months).
// Usage: npm run cleanup:submissions            (deletes)
//        npm run cleanup:submissions -- --dry-run (counts only)
// Needs DATABASE_URL (or DATABASE_URL_UNPOOLED) in .env.local or the environment.
import "dotenv/config";
import { neon } from "@neondatabase/serverless";

const dryRun = process.argv.includes("--dry-run");
const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!url) {
  console.error("Missing DATABASE_URL. Set it in .env.local or in the environment.");
  process.exit(1);
}

const sql = neon(url);
const retentionMonths = 12;

if (dryRun) {
  const rows = await sql`
    SELECT count(*)::int AS total
    FROM contact_submissions
    WHERE created_at < now() - (${retentionMonths} * interval '1 month')
  `;
  console.log(`Dry run: ${rows[0]?.total ?? 0} submission(s) are older than ${retentionMonths} months.`);
} else {
  const rows = await sql`
    DELETE FROM contact_submissions
    WHERE created_at < now() - (${retentionMonths} * interval '1 month')
    RETURNING id
  `;
  console.log(`Deleted ${rows.length} submission(s) older than ${retentionMonths} months.`);
}
