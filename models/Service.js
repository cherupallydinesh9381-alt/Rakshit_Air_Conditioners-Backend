const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true
  },
  description: String,
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  },
  priority: {
    type: Number,
    default: null
  },
  image: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
