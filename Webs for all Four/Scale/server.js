const express = require('express');
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');
const harden = require('../shared/harden');

const adminConfigPath = path.join(__dirname, 'admin-config.json');
let adminConfig = { admin: { name: '', email: '', password: '' } };
if (fs.existsSync(adminConfigPath)) {
  adminConfig = JSON.parse(fs.readFileSync(adminConfigPath, 'utf8'));
} else {
  fs.writeFileSync(adminConfigPath, JSON.stringify(adminConfig, null, 2));
}

const app = express();
const PORT = process.env.PORT || 3002;

const dbDir = path.join(__dirname, 'data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir);
}
const db = new Database(path.join(dbDir, 'scale.db'));

db.exec(`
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
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    plan TEXT,
    preferred_time TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS newsletter (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

app.use(harden.helmet());
app.use(harden.blockSensitive);
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(express.static(__dirname));

app.post('/api/contact', harden.adminLimiter, harden.validators.contact, harden.handleValidation, (req, res) => {
  try {
    const { name, email, phone, interest, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }
    db.prepare('INSERT INTO contacts (name, email, phone, interest, message) VALUES (?, ?, ?, ?, ?)')
      .run(name, email, phone || null, interest || null, message);
    res.json({ success: true, message: 'Thank you! We will get back to you within 24 hours.' });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
});

app.post('/api/booking', harden.adminLimiter, harden.validators.booking, harden.handleValidation, (req, res) => {
  try {
    const { name, email, phone, plan, preferred_time } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, message: 'Name and email are required.' });
    }
    db.prepare('INSERT INTO bookings (name, email, phone, plan, preferred_time) VALUES (?, ?, ?, ?, ?)')
      .run(name, email, phone || null, plan || null, preferred_time || null);
    res.json({ success: true, message: 'Booking request received!' });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
});

app.post('/api/newsletter', harden.adminLimiter, harden.validators.newsletter, harden.handleValidation, (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email required.' });
    const result = db.prepare('INSERT OR IGNORE INTO newsletter (email) VALUES (?)').run(email);
    res.json({ success: true, message: result.changes === 0 ? 'Already subscribed!' : 'Subscribed successfully!' });
  } catch (err) {
    console.error('Newsletter error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
});

app.get('/api/admin/status', (req, res) => {
  res.json({ setup: !!adminConfig.admin.email });
});

app.post('/api/admin/setup', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'All fields required.' });
  }
  adminConfig.admin = { name, email, password: await harden.hashPassword(password) };
  fs.writeFileSync(adminConfigPath, JSON.stringify(adminConfig, null, 2));
  res.json({ success: true, message: 'Admin setup complete!' });
});

app.post('/api/admin/login', harden.adminLimiter, harden.makeLoginHandler(() => adminConfig.admin));

app.use('/api/admin', harden.requireAuth);

app.get('/api/admin/contacts', (req, res) => {
  res.json(db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all());
});

app.get('/api/admin/bookings', (req, res) => {
  res.json(db.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all());
});

app.get('/api/admin/newsletter', (req, res) => {
  res.json(db.prepare('SELECT * FROM newsletter ORDER BY created_at DESC').all());
});

app.put('/api/admin/contacts/:id', (req, res) => {
  db.prepare('UPDATE contacts SET status = ? WHERE id = ?').run(req.body.status, req.params.id);
  res.json({ success: true });
});

app.put('/api/admin/bookings/:id', (req, res) => {
  db.prepare('UPDATE bookings SET status = ? WHERE id = ?').run(req.body.status, req.params.id);
  res.json({ success: true });
});

app.delete('/api/admin/contacts/:id', (req, res) => {
  db.prepare('DELETE FROM contacts WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.delete('/api/admin/bookings/:id', (req, res) => {
  db.prepare('DELETE FROM bookings WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.delete('/api/admin/newsletter/:id', (req, res) => {
  db.prepare('DELETE FROM newsletter WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// SPA fallback — must come after all API routes.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`SCALE GYM running at http://localhost:${PORT}`);
  console.log(`Admin panel: http://localhost:${PORT}/admin.html`);
});
