const mongoose = require('mongoose');

const pillarSchema = new mongoose.Schema({
  title: { type: String, trim: true },
  description: String,
  image: String,
  order: { type: Number, default: 0 },
});

const stepSchema = new mongoose.Schema({
  number: { type: String, trim: true },
  title: { type: String, trim: true },
  description: String,
  image: String,
  order: { type: Number, default: 0 },
});

const serviceApproachSchema = new mongoose.Schema({
  slug: {
    type: String,
    unique: true,
    default: 'approach',
  },
  hero: {
    pre: String,
    title: String,
    subtitle: String,
    description: String,
  },
  methodology: {
    title: String,
    highlight: String,
    description: String,
  },
  pillars: [pillarSchema],
  roadmap: {
    title: String,
    description: String,
  },
  steps: [stepSchema],
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('ServiceApproach', serviceApproachSchema);
