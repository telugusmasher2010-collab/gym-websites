const express = require('express');
const path = require('path');
const fs = require('fs');

const harden = require('../shared/harden');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Config: env vars (Render) or config.json (local) ───
const configPath = path.join(__dirname, 'config.json');
let config;
if (process.env.ADMIN_EMAIL) {
  config = {
    admin: {
      name: process.env.ADMIN_NAME || 'Admin',
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD
    }
  };
} else {
  const defaultConfig = { admin: { name: '', email: '', password: '' } };
  if (!fs.existsSync(configPath)) {
    fs.writeFileSync(configPath, JSON.stringify(defaultConfig, null, 2));
  }
  config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

// ─── Database: PostgreSQL (Render) or SQLite (local) ───
let db;
const isPostgres = !!process.env.DATABASE_URL;

if (isPostgres) {
  const { Pool } = require('pg');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  db = {
    query: (text, params) => pool.query(text, params),
    run: async (text, params) => pool.query(text, params)
  };
  // Create tables
  (async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contacts (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        interest TEXT,
        message TEXT,
        status TEXT DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS newsletter (
        id SERIAL PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS bookings (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        plan TEXT,
        preferred_time TEXT,
        status TEXT DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('PostgreSQL tables ready');
  })().catch((err) => console.error('Postgres init failed (server keeps running):', err.message));
} else {
  const Database = require('better-sqlite3');
  const dbPath = path.join(__dirname, 'data', 'authority.db');
  if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
  }
  const sqlite = new Database(dbPath);
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      interest TEXT,
      message TEXT,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS newsletter (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      plan TEXT,
      preferred_time TEXT,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
  db = {
    query: (text, params) => {
      const stmt = sqlite.prepare(text);
      if (text.trim().toUpperCase().startsWith('SELECT')) {
        return { rows: stmt.all(...(params || [])) };
      }
      const result = stmt.run(...(params || []));
      return { rows: [], rowCount: result.changes, insertId: result.lastInsertRowid };
    }
  };
  console.log('SQLite tables ready');
}

// ─── Middleware ───
app.use(harden.helmet());
app.use(harden.blockSensitive);
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(express.static(__dirname));

// ─── API: Contact ───
app.post('/api/contact', harden.adminLimiter, harden.validators.contact, harden.handleValidation, async (req, res) => {
  try {
    const { name, email, phone, interest, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }
    await db.query(
      'INSERT INTO contacts (name, email, phone, interest, message) VALUES ($1, $2, $3, $4, $5)',
      [name, email, phone || null, interest || null, message]
    );
    res.json({ success: true, message: 'Thank you! We will contact you soon.' });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
});

// ─── API: Newsletter ───
app.post('/api/newsletter', harden.adminLimiter, harden.validators.newsletter, harden.handleValidation, async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required.' });
    await db.query('INSERT INTO newsletter (email) VALUES ($1) ON CONFLICT DO NOTHING', [email]);
    res.json({ success: true, message: 'Subscribed successfully!' });
  } catch (err) {
    console.error('Newsletter error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
});

// ─── API: Booking ───
app.post('/api/booking', harden.adminLimiter, harden.validators.booking, harden.handleValidation, async (req, res) => {
  try {
    const { name, email, phone, plan, preferred_time } = req.body;
    if (!name || !email) return res.status(400).json({ success: false, message: 'Name and email are required.' });
    await db.query(
      'INSERT INTO bookings (name, email, phone, plan, preferred_time) VALUES ($1, $2, $3, $4, $5)',
      [name, email, phone || null, plan || null, preferred_time || null]
    );
    res.json({ success: true, message: 'Booking request received!' });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
});

// ─── Admin: Status ───
app.get('/api/admin/status', (req, res) => {
  res.json({ setup: !!config.admin.email });
});

// ─── Admin: Setup (only for local — on Render use env vars) ───
app.post('/api/admin/setup', async (req, res) => {
  if (process.env.ADMIN_EMAIL) {
    return res.status(400).json({ success: false, message: 'Admin is configured via environment variables.' });
  }
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'All fields required.' });
  }
  config.admin = { name, email, password: await harden.hashPassword(password) };
  fs.writeFileSync(configPath, JSON.stringify({ admin: config.admin }, null, 2));
  res.json({ success: true, message: 'Admin setup complete!' });
});

// ─── Admin: Login ───
app.post('/api/admin/login', harden.adminLimiter, harden.makeLoginHandler(() => config.admin));

app.use('/api/admin', harden.requireAuth);

// ─── Admin: Get Data ───
app.get('/api/admin/contacts', async (req, res) => {
  const result = await db.query('SELECT * FROM contacts ORDER BY created_at DESC');
  res.json(result.rows);
});

app.get('/api/admin/bookings', async (req, res) => {
  const result = await db.query('SELECT * FROM bookings ORDER BY created_at DESC');
  res.json(result.rows);
});

app.get('/api/admin/newsletter', async (req, res) => {
  const result = await db.query('SELECT * FROM newsletter ORDER BY created_at DESC');
  res.json(result.rows);
});

// ─── Admin: Update Status ───
app.put('/api/admin/contacts/:id', async (req, res) => {
  await db.query('UPDATE contacts SET status = $1 WHERE id = $2', [req.body.status, req.params.id]);
  res.json({ success: true });
});

app.put('/api/admin/bookings/:id', async (req, res) => {
  await db.query('UPDATE bookings SET status = $1 WHERE id = $2', [req.body.status, req.params.id]);
  res.json({ success: true });
});

// ─── Admin: Delete ───
app.delete('/api/admin/contacts/:id', async (req, res) => {
  await db.query('DELETE FROM contacts WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

app.delete('/api/admin/bookings/:id', async (req, res) => {
  await db.query('DELETE FROM bookings WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

app.delete('/api/admin/newsletter/:id', async (req, res) => {
  await db.query('DELETE FROM newsletter WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

// ─── Start ───
app.listen(PORT, () => {
  console.log(`Authority Gym running at http://localhost:${PORT}`);
  console.log(`Admin panel: http://localhost:${PORT}/admin.html`);
});
