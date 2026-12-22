import { db, migrate } from './db.js';

// Marks notes as done, one second apart. Run it as a daemon: npm run worker
if (!db) throw new Error('DATABASE_URL is not set');
await migrate();
console.log('worker started');
while (true) {
  const { rows } = await db.query(`UPDATE notes SET done_at = now() WHERE id =
    (SELECT id FROM notes WHERE done_at IS NULL ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED) RETURNING id`);
  if (rows[0]) console.log(`note ${rows[0].id} done`);
  await new Promise((r) => setTimeout(r, 1000));
}
