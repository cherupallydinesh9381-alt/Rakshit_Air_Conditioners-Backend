const mongoose = require('mongoose');

const errorCodeSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Please add an error code'],
    trim: true,
    uppercase: true,
  },
  unit: {
    type: String,
    enum: ['Indoor Unit', 'Outdoor Unit', 'System'],
    required: [true, 'Please select a unit category'],
  },
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    trim: true,
  },
  action: {
    type: String,
    required: [true, 'Please add a recommended action'],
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

errorCodeSchema.index({ code: 1 });
errorCodeSchema.index({ unit: 1, sortOrder: 1 });

module.exports = mongoose.model('ErrorCode', errorCodeSchema);
