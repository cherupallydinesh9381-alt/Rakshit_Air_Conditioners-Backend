const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  image: {
    type: String,
    required: [true, 'Please add a testimonial image']
  },
  priority: {
    type: Number,
    default: null
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Testimonial', testimonialSchema);
