const express = require('express');
const {
  getServiceApproach,
  updateServiceApproach,
} = require('../../controller/admin/serviceApproachController');
const upload = require('../../middleware/upload');
const { protect } = require('../../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(getServiceApproach)
  .put(protect, upload.any(), updateServiceApproach);

module.exports = router;
