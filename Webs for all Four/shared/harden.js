// shared/harden.js — one auth/helpers module reused by all four gym servers.
// Requires (add to each site's package.json): jsonwebtoken, bcryptjs, helmet,
// express-rate-limit, express-validator.

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const { body, validationResult } = require('express-validator');

const JWT_SECRET = process.env.JWT_SECRET || 'gym-harden-dev-secret-change-me';

const signToken = (admin) =>
  jwt.sign({ email: admin.email, name: admin.name }, JWT_SECRET, { expiresIn: '2h' });

// Returns 401 for /api/admin/* requests without a valid Bearer token.
const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ success: false, message: 'Authentication required.' });
  try {
    req.admin = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
  }
};

const hashPassword = (plain) => bcrypt.hash(plain, 10);

// Accepts a bcrypt hash, or a legacy plaintext value (logged as a warning).
const verifyPassword = async (plain, stored) => {
  if (!stored) return false;
  if (stored.startsWith('$2')) {
    try {
      return await bcrypt.compare(plain, stored);
    } catch {
      return false;
    }
  }
  console.warn('[harden] Admin password stored in plaintext — replace with a bcrypt hash.');
  return plain === stored;
};

const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
});

// Admin credentials: env vars ADMIN_EMAIL/ADMIN_PASSWORD win, else file config.
const getAdmin = (fileAdmin) =>
  process.env.ADMIN_EMAIL
    ? { name: process.env.ADMIN_NAME || 'Admin', email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }
    : (fileAdmin || { name: '', email: '', password: '' });

// Shared login handler: validates credentials, issues a JWT carrying admin identity.
const makeLoginHandler = (getAdminFn) => async (req, res) => {
  const admin = getAdminFn();
  const { email, password } = req.body;
  if (!email || !password || email !== admin.email) {
    return res.status(401).json({ success: false, message: 'Invalid credentials.' });
  }
  const ok = await verifyPassword(password, admin.password);
  if (!ok) return res.status(401).json({ success: false, message: 'Invalid credentials.' });
  res.json({ success: true, name: admin.name, token: signToken(admin) });
};

// Blocks requests for sensitive files before express.static gets a chance.
const PROTECTED = [
  /^\/data\//,
  /\.db$/,
  /^\/server\.js$/,
  /^\/config\.json$/,
  /^\/admin-config\.json$/,
  /^\/package(?:-lock)?\.json$/,
];
const blockSensitive = (req, res, next) => {
  if (PROTECTED.some((p) => p.test(req.path))) return res.status(404).send('Not found.');
  next();
};

// Validation chains. Fields are optional so each site's own required-field
// checks (e.g. "name and message are required") still run afterwards.
const vName = body('name').optional({ values: 'falsy' }).trim().escape().isLength({ max: 100 }).withMessage('Name must be 100 characters or fewer.');
const vEmail = body('email').optional({ values: 'falsy' }).trim().normalizeEmail().isEmail().withMessage('A valid email is required.').isLength({ max: 120 });
const vPhone = body('phone').optional({ values: 'falsy' }).trim().escape().isLength({ max: 25 }).withMessage('Phone must be 25 characters or fewer.');
const vMessage = body('message').optional({ values: 'falsy' }).trim().escape().isLength({ max: 2000 }).withMessage('Message must be 2000 characters or fewer.');
const vPlan = body('plan').optional({ values: 'falsy' }).trim().escape().isLength({ max: 50 }).withMessage('Plan must be 50 characters or fewer.');

const validators = {
  contact: [vName, vEmail, vPhone, vMessage],
  booking: [vName, vEmail, vPhone, vPlan],
  newsletter: [vEmail],
  lead: [vName, vPhone, vEmail],
};

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, message: errors.array()[0].msg });
  next();
};

module.exports = {
  JWT_SECRET, signToken, requireAuth, hashPassword, verifyPassword,
  adminLimiter, getAdmin, makeLoginHandler, blockSensitive, helmet,
  validators, handleValidation,
};
