const express = require('express');
const {
  getBranches,
  getBranch,
  createBranch,
  updateBranch,
  deleteBranch,
} = require('../../controller/admin/branchController');

const branchUpload = require('../../middleware/branchUpload');
const { protect } = require('../../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(protect, getBranches)
  .post(protect, branchUpload, createBranch);

router
  .route('/:id')
  .get(protect, getBranch)
  .put(protect, branchUpload, updateBranch)
  .delete(protect, deleteBranch);

module.exports = router;
