require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

connectDB();
const app = express();
app.use(async (req, res, next) => {
  const conn = await connectDB();
  if (!conn) return res.status(500).json({ success: false, message: 'Database connection failed' });
  next();
});

const origins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',');
app.use(cors({ origin: origins }));
app.use(express.json());

app.get('/', (req, res) => res.json({ success: true, message: 'BookEase API running' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/services', require('./routes/serviceRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
