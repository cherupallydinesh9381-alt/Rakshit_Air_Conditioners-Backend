const express = require('express');
const {
  getErrorCodes,
  getErrorCode,
  createErrorCode,
  updateErrorCode,
  deleteErrorCode,
} = require('../../controller/admin/errorCodeController');
const { protect } = require('../../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(getErrorCodes)
  .post(protect, createErrorCode);

router
  .route('/:id')
  .get(getErrorCode)
  .put(protect, updateErrorCode)
  .delete(protect, deleteErrorCode);

module.exports = router;
