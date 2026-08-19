const ErrorCode = require('../../models/ErrorCode');
const asyncHandler = require('../../middleware/asyncHandler');
const ErrorResponse = require('../../utils/errorResponse');
const { DEFAULT_ERROR_CODES } = require('../../utils/errorCodeDefaults');

const ensureDefaultErrorCodes = async () => {
  const count = await ErrorCode.countDocuments();
  if (count === 0) {
    await ErrorCode.insertMany(DEFAULT_ERROR_CODES);
  }
};

// @desc    Get all error codes
// @route   GET /api/admin/error-codes
// @access  Private (Admin)
exports.getErrorCodes = asyncHandler(async (req, res) => {
  await ensureDefaultErrorCodes();

  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 100;
  const startIndex = (page - 1) * limit;

  let query = {};

  if (req.query.search) {
    const keyword = req.query.search;
    query.$or = [
      { code: { $regex: keyword, $options: 'i' } },
      { title: { $regex: keyword, $options: 'i' } },
      { description: { $regex: keyword, $options: 'i' } },
      { action: { $regex: keyword, $options: 'i' } },
    ];
  }

  if (req.query.unit && req.query.unit !== 'All') {
    query.unit = req.query.unit;
  }

  const total = await ErrorCode.countDocuments(query);

  const errorCodes = await ErrorCode.find(query)
    .sort({ createdAt: -1 })
    .skip(startIndex)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: errorCodes.length,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit) || 1,
    },
    data: errorCodes,
  });
});

// @desc    Get single error code
// @route   GET /api/admin/error-codes/:id
// @access  Private (Admin)
exports.getErrorCode = asyncHandler(async (req, res, next) => {
  const errorCode = await ErrorCode.findById(req.params.id);

  if (!errorCode) {
    return next(new ErrorResponse(`Error code not found with id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: errorCode,
  });
});

// @desc    Create error code
// @route   POST /api/admin/error-codes
// @access  Private (Admin)
exports.createErrorCode = asyncHandler(async (req, res) => {
  if (req.body.code) {
    req.body.code = req.body.code.toUpperCase().trim();
  }

  const errorCode = await ErrorCode.create(req.body);

  res.status(201).json({
    success: true,
    data: errorCode,
  });
});

// @desc    Update error code
// @route   PUT /api/admin/error-codes/:id
// @access  Private (Admin)
exports.updateErrorCode = asyncHandler(async (req, res, next) => {
  let errorCode = await ErrorCode.findById(req.params.id);

  if (!errorCode) {
    return next(new ErrorResponse(`Error code not found with id of ${req.params.id}`, 404));
  }

  const allowed = ['code', 'unit', 'title', 'description', 'action', 'isActive', 'sortOrder'];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) {
      errorCode[field] = field === 'code'
        ? String(req.body[field]).toUpperCase().trim()
        : req.body[field];
    }
  });

  await errorCode.save();

  res.status(200).json({
    success: true,
    data: errorCode,
  });
});

// @desc    Delete error code
// @route   DELETE /api/admin/error-codes/:id
// @access  Private (Admin)
exports.deleteErrorCode = asyncHandler(async (req, res, next) => {
  const errorCode = await ErrorCode.findById(req.params.id);

  if (!errorCode) {
    return next(new ErrorResponse(`Error code not found with id of ${req.params.id}`, 404));
  }

  await errorCode.deleteOne();

  res.status(200).json({
    success: true,
    data: {},
  });
});
