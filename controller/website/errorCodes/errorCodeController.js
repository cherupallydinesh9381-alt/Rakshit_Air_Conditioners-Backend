const ErrorCode = require('../../../models/ErrorCode');
const asyncHandler = require('../../../middleware/asyncHandler');
const { DEFAULT_ERROR_CODES } = require('../../../utils/errorCodeDefaults');

const ensureDefaultErrorCodes = async () => {
  const count = await ErrorCode.countDocuments();
  if (count === 0) {
    await ErrorCode.insertMany(DEFAULT_ERROR_CODES);
  }
};

// @desc    Get active error codes for website
// @route   GET /api/error-codes
// @access  Public
exports.getErrorCodes = asyncHandler(async (req, res) => {
  await ensureDefaultErrorCodes();

  const query = req.query.active === 'false' ? {} : { isActive: true };

  if (req.query.unit && req.query.unit !== 'All') {
    query.unit = req.query.unit;
  }

  if (req.query.search) {
    const keyword = req.query.search;
    query.$or = [
      { code: { $regex: keyword, $options: 'i' } },
      { title: { $regex: keyword, $options: 'i' } },
      { description: { $regex: keyword, $options: 'i' } },
    ];
  }

  const errorCodes = await ErrorCode.find(query)
    .sort({ createdAt: -1 })
    .select('-__v');

  res.status(200).json({
    success: true,
    count: errorCodes.length,
    data: errorCodes,
  });
});
