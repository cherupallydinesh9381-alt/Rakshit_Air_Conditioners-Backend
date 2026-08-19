const mongoose = require('mongoose');

const statSchema = new mongoose.Schema({
  num: { type: String, trim: true },
  label: { type: String, trim: true },
  order: { type: Number, default: 0 },
});

const courseSchema = new mongoose.Schema({
  title: { type: String, trim: true },
  category: { type: String, trim: true },
  duration: { type: String, trim: true },
  description: String,
  highlights: { type: [String], default: [] },
  order: { type: Number, default: 0 },
});

const serviceTrainingSchema = new mongoose.Schema({
  slug: {
    type: String,
    unique: true,
    default: 'training',
  },
  pageHero: {
    pre: String,
    title: String,
    subtitle: String,
    description: String,
  },
  hero: {
    eyebrow: String,
    title: String,
    description: String,
    ctaText: String,
  },
  stats: [statSchema],
  catalog: {
    title: String,
    description: String,
  },
  courses: [courseSchema],
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('ServiceTraining', serviceTrainingSchema);
