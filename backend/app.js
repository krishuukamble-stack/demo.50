require('dotenv').config();
require('express-async-errors');

const express = require('express');
const cors    = require('cors');
const connectDB    = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const authRoutes       = require('./routes/auth');
const userRoutes       = require('./routes/users');
const attendanceRoutes = require('./routes/attendance');
const homeworkRoutes   = require('./routes/homework');
const notesRoutes      = require('./routes/notes');
const featureRoutes    = require('./routes/features');

const app = express();

// ── CORS ─────────────────────────────────────────────
const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'http://localhost:4173',
].filter(Boolean);

app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (allowedOrigins.includes(origin)) return cb(null, true);
    cb(null, true); // Vercel preview URLs change — be permissive, JWT still protects routes
  },
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Ensure DB connects before any route handles a request ──
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ message: 'Database connection failed' });
  }
});

// ── Routes ───────────────────────────────────────────
app.use('/api/auth',       authRoutes);
app.use('/api',            userRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/homework',   homeworkRoutes);
app.use('/api/notes',      notesRoutes);
app.use('/api',            featureRoutes);

app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', env: process.env.NODE_ENV, time: new Date().toISOString() })
);

app.use((req, res) =>
  res.status(404).json({ message: `Route ${req.originalUrl} not found` })
);

app.use(errorHandler);

module.exports = app;
