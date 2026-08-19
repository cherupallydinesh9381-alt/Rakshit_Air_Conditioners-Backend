const express = require('express');
const {
  getBranches,
  getContactChannels,
} = require('../../controller/website/branches/branchController');

const router = express.Router();

router.get('/branches', getBranches);
router.get('/contact-channels', getContactChannels);

module.exports = router;
