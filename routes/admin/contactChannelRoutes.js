const express = require('express');
const {
  getContactChannels,
  updateContactChannel,
  updateContactChannels,
} = require('../../controller/admin/contactChannelController');

const { protect } = require('../../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(protect, getContactChannels)
  .put(protect, updateContactChannels);

router
  .route('/:id')
  .put(protect, updateContactChannel);

module.exports = router;
