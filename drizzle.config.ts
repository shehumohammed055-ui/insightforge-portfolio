import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Load local env for migrations (.env.local, then .env).
config({ path: ".env.local" });
config();

/**
 * Drizzle Kit config. Migrations are generated into /db/migrations and
 * committed to Git. Migrations use the direct (unpooled) Neon connection.
 */
export default defineConfig({
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? "",
  },
  strict: true,
  verbose: true,
});
