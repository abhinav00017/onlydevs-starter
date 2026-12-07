import { neon } from "@neondatabase/serverless";

/**
 * Runs one parameterised statement and returns its rows. In production this is Neon's HTTP driver;
 * tests pass PGlite, so the same SQL runs on a real Postgres engine with no network.
 */
export type Query = (text: string, params?: unknown[]) => Promise<Record<string, unknown>[]>;

type Env = Record<string, string | undefined>;

let cached: { url: string; query: Query } | undefined;

/**
 * The database, or null when DATABASE_URL is not set (local development without a database).
 * Callers decide what "no database" means for them; on Vercel it is usually an error.
 * The client is made on first use, never at import or build.
 */
export function getQuery(env: Env = process.env): Query | null {
  const url = env.DATABASE_URL;
  if (!url) return null;
  if (cached?.url !== url) {
    const sql = neon(url);
    cached = { url, query: async (text, params = []) => (await sql.query(text, params)) as Record<string, unknown>[] };
  }
  return cached.query;
}
