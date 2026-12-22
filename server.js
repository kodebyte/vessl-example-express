import express from 'express';
import { db, migrate } from './db.js';

const app = express();
app.use(express.json());

app.get('/', async (req, res) => {
  const notes = db ? (await db.query('SELECT count(*)::int AS n FROM notes')).rows[0].n : null;
  res.json({ app: 'express-postgres', database: db ? 'connected' : 'none', notes });
});
app.post('/notes', async (req, res) => {
  if (!db) return res.status(503).json({ error: 'Attach a PostgreSQL database first.' });
  const { rows } = await db.query('INSERT INTO notes (body) VALUES ($1) RETURNING *', [String(req.body?.body ?? 'hello')]);
  res.status(201).json(rows[0]);
});
app.get('/notes', async (req, res) => {
  res.json(db ? (await db.query('SELECT * FROM notes ORDER BY id DESC LIMIT 20')).rows : []);
});

await migrate();
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`listening on ${port}`));
