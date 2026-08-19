const express = require('express');
const { getServiceTraining } = require('../../controller/website/serviceTraining/serviceTrainingController');

const router = express.Router();

router.get('/service-training', getServiceTraining);

module.exports = router;
