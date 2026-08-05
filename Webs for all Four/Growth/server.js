const express = require('express');
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');
const harden = require('../shared/harden');

// ─── Admin Config ───
const configPath = path.join(__dirname, 'config.json');
let adminConfig = { admin: { name: '', email: '', password: '' }, port: 3001 };
if (fs.existsSync(configPath)) {
  adminConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
} else {
  fs.writeFileSync(configPath, JSON.stringify(adminConfig, null, 2));
}

const app = express();
const PORT = process.env.PORT || adminConfig.port || 3000;

// ─── Database Setup ───
const dbPath = path.join(__dirname, 'data', 'growth.db');
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}
const db = new Database(dbPath);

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

// ─── Middleware ───
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(harden.helmet());
app.use(harden.blockSensitive);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Load gym data
const gymData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'gym.json'), 'utf8'));
app.use((req, res, next) => {
  res.locals.gym = gymData;
  next();
});

// ─── Admin Panel ───
app.get('/admin.html', (req, res) => res.sendFile(path.join(__dirname, 'admin.html')));

// ─── Page Routes ───
app.get('/', (req, res) => res.render('index'));
app.get('/about', (req, res) => res.render('about'));
app.get('/programs', (req, res) => res.render('programs'));
app.get('/trainers', (req, res) => res.render('trainers'));
app.get('/pricing', (req, res) => res.render('pricing'));
app.get('/transformations', (req, res) => res.render('transformations'));
app.get('/gallery', (req, res) => res.render('gallery'));
app.get('/reviews', (req, res) => res.render('reviews'));
app.get('/contact', (req, res) => res.render('contact'));

// ─── API: Contact Form ───
app.post('/api/contact', harden.adminLimiter, harden.validators.contact, harden.handleValidation, (req, res) => {
  try {
    const { name, email, phone, interest, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }
    db.prepare('INSERT INTO contacts (name, email, phone, interest, message) VALUES (?, ?, ?, ?, ?)')
      .run(name, email, phone || null, interest || null, message);
    res.json({ success: true, message: 'Thank you! We will contact you soon.' });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
});

// ─── API: Newsletter ───
app.post('/api/newsletter', harden.adminLimiter, harden.validators.newsletter, harden.handleValidation, (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email required.' });
    const result = db.prepare('INSERT OR IGNORE INTO newsletter (email) VALUES (?)').run(email);
    if (result.changes === 0) {
      return res.json({ success: true, message: 'You are already subscribed!' });
    }
    res.json({ success: true, message: 'Subscribed successfully!' });
  } catch (err) {
    console.error('Newsletter error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
});

// ─── API: Booking ───
app.post('/api/booking', harden.adminLimiter, harden.validators.booking, harden.handleValidation, (req, res) => {
  try {
    const { name, email, phone, plan, preferred_time } = req.body;
    if (!name || !email) return res.status(400).json({ success: false, message: 'Name and email required.' });
    db.prepare('INSERT INTO bookings (name, email, phone, plan, preferred_time) VALUES (?, ?, ?, ?, ?)')
      .run(name, email, phone || null, plan || null, preferred_time || null);
    res.json({ success: true, message: 'Booking request received!' });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
});

// ─── Admin: Check Setup Status ───
app.get('/api/admin/status', (req, res) => {
  res.json({ setup: !!adminConfig.admin.email });
});

// ─── Admin: First-time Setup ───
app.post('/api/admin/setup', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'All fields required.' });
  }
  adminConfig.admin = { name, email, password: await harden.hashPassword(password) };
  fs.writeFileSync(configPath, JSON.stringify(adminConfig, null, 2));
  res.json({ success: true, message: 'Admin setup complete!' });
});

// ─── Admin: Login ───
app.post('/api/admin/login', harden.adminLimiter, harden.makeLoginHandler(() => adminConfig.admin));

app.use('/api/admin', harden.requireAuth);

// ─── Admin: Get Data ───
app.get('/api/admin/contacts', (req, res) => {
  res.json(db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all());
});

app.get('/api/admin/bookings', (req, res) => {
  res.json(db.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all());
});

app.get('/api/admin/newsletter', (req, res) => {
  res.json(db.prepare('SELECT * FROM newsletter ORDER BY created_at DESC').all());
});

// ─── Admin: Update Status ───
app.put('/api/admin/contacts/:id', (req, res) => {
  db.prepare('UPDATE contacts SET status = ? WHERE id = ?').run(req.body.status, req.params.id);
  res.json({ success: true });
});

app.put('/api/admin/bookings/:id', (req, res) => {
  db.prepare('UPDATE bookings SET status = ? WHERE id = ?').run(req.body.status, req.params.id);
  res.json({ success: true });
});

// ─── Admin: Delete ───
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

// ─── Start Server ───
app.listen(PORT, () => {
  console.log(`Growth Gym running at http://localhost:${PORT}`);
  console.log(`Admin panel: http://localhost:${PORT}/admin.html`);
});
