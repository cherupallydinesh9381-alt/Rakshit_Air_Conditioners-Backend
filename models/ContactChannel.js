const mongoose = require('mongoose');

const contactChannelSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  label: {
    type: String,
    required: [true, 'Please add a channel label'],
    trim: true,
  },
  contactValue: {
    type: String,
    required: [true, 'Please add a contact value'],
    trim: true,
  },
  detail: {
    type: String,
    default: '',
    trim: true,
  },
  theme: {
    type: String,
    default: '#0072bc',
  },
  href: {
    type: String,
    required: [true, 'Please add a contact link'],
    trim: true,
  },
  type: {
    type: String,
    enum: ['phone', 'email'],
    default: 'phone',
  },
  sortOrder: {
    type: Number,
    default: 1,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('ContactChannel', contactChannelSchema);
