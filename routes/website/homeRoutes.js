const express = require('express');
const { getHomeData } = require('../../controller/website/home/homeController');

const router = express.Router();

router.get('/', getHomeData);

module.exports = router;
