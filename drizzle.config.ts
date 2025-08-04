import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./libs/db/schema.ts",
  driver: "pg",
  out: "./migrations",
  dialect: "postgresql",
  dbCredentials: {
    connectionString: process.env.SUPABASE_DB_URL!,
  },
});
