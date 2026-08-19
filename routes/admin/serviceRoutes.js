const express = require('express');
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService
} = require('../../controller/admin/services/serviceController');

const upload = require('../../middleware/upload');
const { protect } = require('../../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(getServices)
  .post(protect, upload.single('image'), createService);

router
  .route('/:id')
  .get(getService)
  .put(protect, upload.single('image'), updateService)
  .delete(protect, deleteService);

module.exports = router;
