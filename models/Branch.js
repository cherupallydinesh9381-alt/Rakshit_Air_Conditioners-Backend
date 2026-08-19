const mongoose = require('mongoose');

const branchSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a branch name'],
    trim: true,
  },
  badge: {
    type: String,
    default: 'Operational Node',
    trim: true,
  },
  priority: {
    type: Number,
    default: null
  },
  address: {
    type: String,
    required: [true, 'Please add a branch address'],
    trim: true,
  },
  mapEmbed: {
    type: String,
    required: [true, 'Please add a Google Maps embed URL'],
  },
  navUrl: {
    type: String,
    required: [true, 'Please add a navigation URL'],
  },
  theme: {
    type: String,
    default: '#0072bc',
  },
  mapPosition: {
    type: String,
    enum: ['left', 'right'],
    default: 'right',
  },
  galleryLabel: {
    type: String,
    default: 'Infrastructure Gallery',
  },
  images: [{
    type: String,
  }],
  video: {
    type: String,
    default: null,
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

module.exports = mongoose.model('Branch', branchSchema);
