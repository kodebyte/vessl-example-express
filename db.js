import pg from 'pg';

// Vessl sets DATABASE_URL when you attach a PostgreSQL database.
export const db = process.env.DATABASE_URL
  ? new pg.Pool({ connectionString: process.env.DATABASE_URL })
  : null;

export async function migrate() {
  await db?.query(`CREATE TABLE IF NOT EXISTS notes (
    id bigserial PRIMARY KEY, body text NOT NULL, done_at timestamptz, created_at timestamptz NOT NULL DEFAULT now()
  )`);
}
