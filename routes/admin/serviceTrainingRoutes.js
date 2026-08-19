const express = require('express');
const {
  getServiceTraining,
  updateServiceTraining,
} = require('../../controller/admin/serviceTrainingController');
const { protect } = require('../../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(getServiceTraining)
  .put(protect, updateServiceTraining);

module.exports = router;
