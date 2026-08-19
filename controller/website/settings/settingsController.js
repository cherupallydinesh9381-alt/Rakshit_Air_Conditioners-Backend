const Setting = require('../../../models/Settings');
const asyncHandler = require('../../../middleware/asyncHandler');

// @desc    Get all public settings (usually formatted as a key-value object)
// @route   GET /api/settings
// @access  Public
exports.getSettings = asyncHandler(async (req, res, next) => {
    const settings = await Setting.find();
    
    // Format settings as a simple key-value object for easier consumption on frontend
    const formattedSettings = {};
    settings.forEach(setting => {
        formattedSettings[setting.key] = setting.value;
    });

    res.status(200).json({
        success: true,
        data: formattedSettings
    });
});
