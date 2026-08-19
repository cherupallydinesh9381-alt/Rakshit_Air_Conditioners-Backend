const express = require('express');
const { getServiceApproach } = require('../../controller/website/serviceApproach/serviceApproachController');

const router = express.Router();

router.get('/service-approach', getServiceApproach);

module.exports = router;
