const User = require('../models/User');
const Service = require('../models/Service');
const Booking = require('../models/Booking');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/admin/users
exports.getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort('-createdAt');
  res.json({ success: true, count: users.length, data: users });
});

// GET /api/admin/stats
exports.getStats = asyncHandler(async (req, res) => {
  const [users, providers, services, bookings, pending] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    User.countDocuments({ role: 'provider' }),
    Service.countDocuments(),
    Booking.countDocuments(),
    Booking.countDocuments({ status: 'pending' }),
  ]);
  res.json({ success: true, data: { users, providers, services, bookings, pending } });
});
