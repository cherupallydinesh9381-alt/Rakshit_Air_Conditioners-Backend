const express = require('express');
const { getErrorCodes } = require('../../controller/website/errorCodes/errorCodeController');

const router = express.Router();

router.get('/error-codes', getErrorCodes);

module.exports = router;
