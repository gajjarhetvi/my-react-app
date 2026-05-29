import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import pkg from 'pg';
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = 'guestbook_secret_123';
const db = new Pool({
  host: 'localhost',
  user: 'postgres',
  password: 'password',
  database: 'guestbook',
  port: 5432,
});

function auth(req,res,next){
    const header = req.headers.authorization || '';
  const token = header.replace('Bearer ', '');
  try {
    req.user = jwt.verify(token, SECRET);   // { id, username }
    next();
  } catch {
    res.status(401).json({ error: 'Not logged In'});
  }
}

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const result  = await db.query('SELECT * FROM users WHERE username = $1', [username]);
  const user = result.rows[0];
    console.log(user);
    console.log(password);
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: 'Wrong username or password' });
  }
  const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, username: user.username } });
});

app.get('/api/contacts', auth, async (req, res) => {
  const result  = await db.query(
    'SELECT * FROM contacts WHERE user_id = $1 ORDER BY name', [req.user.id]
  );
  res.json(result.rows);
  
});

app.post('/api/contacts', auth, async (req, res) => {
  const { name, email, phone, note } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  const result = await db.query(
  'INSERT INTO contacts (user_id, name, email, phone, note) VALUES ($1,$2,$3,$4,$5) RETURNING id',
  [req.user.id, name, email || '', phone || '', note || '']
);

res.status(201).json({ id: result.rows[0].id });
});

app.put('/api/contacts/:id', auth, async (req, res) => {
  const { name, email, phone, note } = req.body;
  await db.query(
    'UPDATE contacts SET name=$1, email=$2, phone=$3, note=$4 WHERE id=$5 AND user_id=$6',
    [name, email, phone, note, req.params.id, req.user.id]
  );
  res.json({ ok: true });
});

app.delete('/api/contacts/:id', auth, async (req, res) => {
  await db.query(
    'DELETE FROM contacts WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]
  );
  res.json({ ok: true });
});

app.listen(4000, () => console.log('API on http://localhost:4000'));
