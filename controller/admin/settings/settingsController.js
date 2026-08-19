const Setting = require('../../../models/Settings');
const asyncHandler = require('../../../middleware/asyncHandler');

// @desc    Get all settings
// @route   GET /api/admin/settings
// @access  Private/Admin
exports.getSettings = asyncHandler(async (req, res, next) => {
    const settings = await Setting.find();
    res.status(200).json({
        success: true,
        count: settings.length,
        data: settings
    });
});

// @desc    Update or create multiple settings
// @route   POST /api/admin/settings
// @access  Private/Admin
exports.saveSettings = asyncHandler(async (req, res, next) => {
    const { settings } = req.body; // Expecting an array of { key, value, category, label }

    if (!Array.isArray(settings)) {
        return res.status(400).json({ success: false, message: 'Settings must be an array' });
    }

    const updatedSettings = [];
    for (const item of settings) {
        if (!item.key) continue;
        
        const updated = await Setting.findOneAndUpdate(
            { key: item.key },
            { 
                value: item.value, 
                category: item.category || 'general',
                label: item.label || item.key
            },
            { new: true, upsert: true }
        );
        updatedSettings.push(updated);
    }

    res.status(200).json({
        success: true,
        data: updatedSettings
    });
});

// @desc    Delete a setting by key
// @route   DELETE /api/admin/settings/:key
// @access  Private/Admin
exports.deleteSetting = asyncHandler(async (req, res, next) => {
    const { key } = req.params;
    await Setting.findOneAndDelete({ key });
    
    res.status(200).json({
        success: true,
        message: 'Setting deleted successfully'
    });
});
