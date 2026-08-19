const express = require('express');
const {
  getServiceLocations,
  getServiceLocation,
  createServiceLocation,
  updateServiceLocation,
  deleteServiceLocation,
} = require('../../controller/admin/serviceLocationController');
const { protect } = require('../../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(getServiceLocations)
  .post(protect, createServiceLocation);

router
  .route('/:id')
  .get(getServiceLocation)
  .put(protect, updateServiceLocation)
  .delete(protect, deleteServiceLocation);

module.exports = router;
