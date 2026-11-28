const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Service name is required'], trim: true, maxlength: 80 },
    description: { type: String, trim: true, maxlength: 500, default: '' },
    category: { type: String, required: [true, 'Category is required'], trim: true },
    price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be negative'] },
    duration: { type: Number, required: true, min: [15, 'Minimum duration is 15 minutes'], default: 60 },
    startTime: { type: String, default: '09:00', match: /^\d{2}:\d{2}$/ },
    endTime: { type: String, default: '17:00', match: /^\d{2}:\d{2}$/ },
    provider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
