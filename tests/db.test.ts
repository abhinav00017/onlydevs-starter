// @vitest-environment node
/**
 * db/schema.sql on a real Postgres engine: PGlite (Postgres compiled to WebAssembly, in process).
 * No network and no Neon. Add tests for the project's own SQL here, the same way.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { describe, expect, it } from "vitest";
import { getQuery } from "@/lib/db";
import { schemaStatements } from "@/lib/db/schema";

const schemaFile = readFileSync(path.join(process.cwd(), "db/schema.sql"), "utf8");

describe("schemaStatements", () => {
  it("drops comments and splits on line-ending semicolons", () => {
    const text = "-- a comment\nCREATE TABLE a (id int);\n\nCREATE INDEX a_idx ON a (id);\n";
    expect(schemaStatements(text)).toEqual(["CREATE TABLE a (id int)", "CREATE INDEX a_idx ON a (id)"]);
  });

  it("keeps a dollar-quoted block as one statement", () => {
    const text = "DO $$\nBEGIN\n  -- kept inside the block;\n  PERFORM 1;\nEND\n$$;\n";
    const statements = schemaStatements(text);
    expect(statements).toHaveLength(1);
    expect(statements[0]).toContain("PERFORM 1;");
  });
});

describe("db/schema.sql", () => {
  it("runs twice on Postgres without error", async () => {
    const db = new PGlite();
    for (let i = 0; i < 2; i++) {
      for (const s of schemaStatements(schemaFile)) await db.query(s);
    }
    const { rows } = await db.query<{ ok: number }>("SELECT 1 AS ok");
    expect(rows[0].ok).toBe(1);
    await db.close();
  });
});

describe("getQuery", () => {
  it("returns null with no DATABASE_URL", () => {
    expect(getQuery({})).toBeNull();
  });
});
