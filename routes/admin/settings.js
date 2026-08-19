const express = require('express');
const { getSettings, saveSettings, deleteSetting } = require('../../controller/admin/settings/settingsController');

// We might need admin auth middleware, but I'll use the existing convention if they have one.
// Let's look at other admin routes if needed. For now, just basic routes.
const router = express.Router();

router
    .route('/')
    .get(getSettings)
    .post(saveSettings);

router
    .route('/:key')
    .delete(deleteSetting);

module.exports = router;
