const mongoose = require('mongoose');

const serviceLocationSchema = new mongoose.Schema({
  state: {
    type: String,
    required: [true, 'Please add a state/region'],
    trim: true,
  },
  name: {
    type: String,
    required: [true, 'Please add a location name'],
    trim: true,
  },
  address: {
    type: String,
    required: [true, 'Please add an address'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    trim: true,
  },
  timing: {
    type: String,
    default: '9:30 AM - 6:30 PM (Mon - Sat)',
    trim: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  sortOrder: {
    type: Number,
    default: 1,
  },
}, {
  timestamps: true,
});

serviceLocationSchema.index({ state: 1, sortOrder: 1 });

module.exports = mongoose.model('ServiceLocation', serviceLocationSchema);
