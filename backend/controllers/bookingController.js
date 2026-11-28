const Booking = require('../models/Booking');
const Service = require('../models/Service');
const asyncHandler = require('../utils/asyncHandler');
const { generateSlots, addMinutes, isValidDate, todayStr, nowTime } = require('../utils/slots');

// Allowed status changes (business rule)
const TRANSITIONS = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['completed', 'cancelled'],
  completed: [],
  cancelled: [],
};

// POST /api/bookings   (user)
exports.createBooking = asyncHandler(async (req, res) => {
  const { service: serviceId, date, startTime, notes } = req.body;
  if (!serviceId || !date || !startTime) {
    res.status(400);
    throw new Error('service, date and startTime are required');
  }
  if (!isValidDate(date)) {
    res.status(400);
    throw new Error('Date must be in YYYY-MM-DD format');
  }
  if (date < todayStr() || (date === todayStr() && startTime <= nowTime())) {
    res.status(400);
    throw new Error('Cannot book a time in the past');
  }
  const service = await Service.findById(serviceId);
  if (!service || !service.isActive) {
    res.status(404);
    throw new Error('Service not found or inactive');
  }
  // slot must be one of the real slots of this service
  if (!generateSlots(service.startTime, service.endTime, service.duration).includes(startTime)) {
    res.status(400);
    throw new Error('Invalid time slot for this service');
  }
  const active = { $in: ['pending', 'confirmed'] };
  // 1) availability check
  if (await Booking.findOne({ service: service._id, date, startTime, status: active })) {
    res.status(409);
    throw new Error('This slot is already booked');
  }
  // 2) user cannot be in two places at once
  if (await Booking.findOne({ user: req.user._id, date, startTime, status: active })) {
    res.status(409);
    throw new Error('You already have another booking at this time');
  }
  const booking = await Booking.create({
    user: req.user._id,
    service: service._id,
    provider: service.provider,
    date,
    startTime,
    endTime: addMinutes(startTime, service.duration),
    notes,
  });
  res.status(201).json({ success: true, data: booking });
});

// GET /api/bookings/my   (user)
exports.getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate('service', 'name price category')
    .populate('provider', 'name')
    .sort('-date -startTime');
  res.json({ success: true, count: bookings.length, data: bookings });
});

// GET /api/bookings   (provider: own services' bookings, admin: all)
exports.getAllBookings = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { provider: req.user._id };
  if (req.query.status) filter.status = req.query.status;
  const bookings = await Booking.find(filter)
    .populate('service', 'name price')
    .populate('user', 'name email phone')
    .sort('-date -startTime');
  res.json({ success: true, count: bookings.length, data: bookings });
});

// PATCH /api/bookings/:id/status   (provider owner / admin)
exports.updateStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const booking = await Booking.findById(req.params.id);
  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }
  if (req.user.role !== 'admin' && booking.provider.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only manage bookings of your own services');
  }
  if (!TRANSITIONS[booking.status].includes(status)) {
    res.status(400);
    throw new Error(`Cannot change status from '${booking.status}' to '${status}'`);
  }
  booking.status = status;
  await booking.save();
  res.json({ success: true, data: booking });
});

// PATCH /api/bookings/:id/cancel   (user, own booking)
exports.cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }
  if (booking.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only cancel your own bookings');
  }
  if (!TRANSITIONS[booking.status].includes('cancelled')) {
    res.status(400);
    throw new Error(`A ${booking.status} booking cannot be cancelled`);
  }
  booking.status = 'cancelled';
  await booking.save();
  res.json({ success: true, data: booking });
});
