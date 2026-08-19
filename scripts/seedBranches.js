require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Branch = require('../models/Branch');

const DEFAULT_BRANCHES = [
  {
    name: 'Hyderabad Operations',
    badge: 'Operational Node',
    address: 'Plot no-41, Lakshmi Nagar Colony, Phase-1, Road no: 3R, Near Heritage Fresh, Miyapur, Hyderabad, TS 500049',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3829.954898283918!2d78.36654679999998!3d17.498843400000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9300783092b5%3A0xed084e0674aa10b7!2sRAKSHITH%20AIR%20CONDITION%20%26%20SERVICES!5e1!3m2!1sen!2sin!4v1776410422214!5m2!1sen!2sin',
    navUrl: 'https://maps.google.com/?q=17.4988434,78.3665468',
    theme: '#0072bc',
    mapPosition: 'right',
    galleryLabel: 'Infrastructure Gallery',
    images: [],
    video: null,
    isActive: true,
    sortOrder: 1,
  },
  {
    name: 'Vijayawada Hub',
    badge: 'Logistics Center',
    address: 'D.No. 4-43, 100 Feet Rd, near Hanuman Temple, Beside Bank of Baroda, Poranki Rural, Vijayawada, AP 521137',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.405632009926!2d80.70200257510534!3d16.50083482773909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fb003fb5a211%3A0xe753b764291e5b32!2sDaikin%20Rakshith%20air%20condition%20service%20and%20plaza!5e1!3m2!1sen!2sin!4v1776410519900!5m2!1sen!2sin',
    navUrl: 'https://maps.google.com/?q=16.5008348,80.7020026',
    theme: '#22c55e',
    mapPosition: 'left',
    galleryLabel: 'Operational Assets',
    images: [],
    video: null,
    isActive: true,
    sortOrder: 2,
  },
];

const seedBranches = async () => {
  await connectDB();

  const count = await Branch.countDocuments();
  if (count > 0) {
    console.log('Branches already exist. Skipping seed.');
    process.exit(0);
  }

  await Branch.insertMany(DEFAULT_BRANCHES);
  console.log('Default branches seeded successfully.');
  process.exit(0);
};

seedBranches().catch((err) => {
  console.error(err);
  process.exit(1);
});
