const express = require('express');
const { getSettings } = require('../../controller/website/settings/settingsController');

const router = express.Router();

router.get('/', getSettings);

module.exports = router;
