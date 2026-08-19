const express = require('express');
const { getServiceLocations } = require('../../controller/website/serviceLocations/serviceLocationController');

const router = express.Router();

router.get('/service-locations', getServiceLocations);

module.exports = router;
