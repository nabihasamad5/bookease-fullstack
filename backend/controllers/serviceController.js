const Service = require('../models/Service');
const Booking = require('../models/Booking');
const asyncHandler = require('../utils/asyncHandler');
const { generateSlots, isValidDate, todayStr, nowTime } = require('../utils/slots');

// GET /api/services?search=&category=   (public)
exports.getServices = asyncHandler(async (req, res) => {
  const filter = { isActive: true };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.search) filter.name = { $regex: req.query.search, $options: 'i' };
  const services = await Service.find(filter).populate('provider', 'name').sort('-createdAt');
  res.json({ success: true, count: services.length, data: services });
});

// GET /api/services/mine  (provider/admin)
exports.getMyServices = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { provider: req.user._id };
  const services = await Service.find(filter).sort('-createdAt');
  res.json({ success: true, count: services.length, data: services });
});

// GET /api/services/:id  (public)
exports.getService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id).populate('provider', 'name');
  if (!service) {
    res.status(404);
    throw new Error('Service not found');
  }
  res.json({ success: true, data: service });
});

// POST /api/services  (provider/admin)
exports.createService = asyncHandler(async (req, res) => {
  const { name, description, category, price, duration, startTime, endTime } = req.body;
  if (startTime && endTime && startTime >= endTime) {
    res.status(400);
    throw new Error('End time must be after start time');
  }
  const service = await Service.create({
    name, description, category, price, duration, startTime, endTime, provider: req.user._id,
  });
  res.status(201).json({ success: true, data: service });
});

const findOwned = async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) {
    res.status(404);
    throw new Error('Service not found');
  }
  if (req.user.role !== 'admin' && service.provider.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only modify your own services');
  }
  return service;
};

// PUT /api/services/:id
exports.updateService = asyncHandler(async (req, res) => {
  const service = await findOwned(req, res);
  const fields = ['name', 'description', 'category', 'price', 'duration', 'startTime', 'endTime', 'isActive'];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) service[f] = req.body[f];
  });
  if (service.startTime >= service.endTime) {
    res.status(400);
    throw new Error('End time must be after start time');
  }
  await service.save();
  res.json({ success: true, data: service });
});

// DELETE /api/services/:id
exports.deleteService = asyncHandler(async (req, res) => {
  const service = await findOwned(req, res);
  const active = await Booking.countDocuments({ service: service._id, status: { $in: ['pending', 'confirmed'] } });
  if (active > 0) {
    res.status(400);
    throw new Error('Cannot delete a service that has active bookings');
  }
  await service.deleteOne();
  res.json({ success: true, message: 'Service deleted' });
});

// GET /api/services/:id/availability?date=YYYY-MM-DD   (public)
exports.getAvailability = asyncHandler(async (req, res) => {
  const { date } = req.query;
  if (!date || !isValidDate(date)) {
    res.status(400);
    throw new Error('A valid date (YYYY-MM-DD) is required');
  }
  if (date < todayStr()) {
    res.status(400);
    throw new Error('Cannot check availability for a past date');
  }
  const service = await Service.findById(req.params.id);
  if (!service || !service.isActive) {
    res.status(404);
    throw new Error('Service not found');
  }
  const booked = await Booking.find({
    service: service._id, date, status: { $in: ['pending', 'confirmed'] },
  }).distinct('startTime');

  const slots = generateSlots(service.startTime, service.endTime, service.duration).map((time) => ({
    time,
    available: !booked.includes(time) && !(date === todayStr() && time <= nowTime()),
  }));
  res.json({ success: true, date, data: slots });
});
