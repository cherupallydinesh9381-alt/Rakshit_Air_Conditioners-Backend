const Branch = require('../../models/Branch');
const asyncHandler = require('../../middleware/asyncHandler');
const ErrorResponse = require('../../utils/errorResponse');

const parseBranchBody = (req, existingBranch = null) => {
  const body = { ...req.body };

  if (body.isActive !== undefined) {
    body.isActive = body.isActive === 'true' || body.isActive === true;
  }

  if (body.sortOrder !== undefined) {
    body.sortOrder = parseInt(body.sortOrder, 10) || 1;
  }

  let existingImages = [];
  if (body.existingImages) {
    try {
      existingImages = JSON.parse(body.existingImages);
    } catch {
      existingImages = [];
    }
  }

  const newImages = (req.files?.images || []).map((file) => `/uploads/${file.filename}`);
  body.images = [...existingImages, ...newImages];

  if (req.files?.video?.[0]) {
    body.video = `/uploads/${req.files.video[0].filename}`;
  } else if (body.removeVideo === 'true') {
    body.video = null;
  } else if (existingBranch) {
    body.video = existingBranch.video;
  }

  delete body.existingImages;
  delete body.removeVideo;

  return body;
};

// @desc    Get all branches
// @route   GET /api/admin/branches
// @access  Private (Admin)
exports.getBranches = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 50;
  const startIndex = (page - 1) * limit;

  const total = await Branch.countDocuments();

  const branches = await Branch.find()
    .sort({ sortOrder: 1, createdAt: -1 })
    .skip(startIndex)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: branches.length,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit) || 1,
    },
    data: branches,
  });
});

// @desc    Get single branch
// @route   GET /api/admin/branches/:id
// @access  Private (Admin)
exports.getBranch = asyncHandler(async (req, res, next) => {
  const branch = await Branch.findById(req.params.id);

  if (!branch) {
    return next(new ErrorResponse(`Branch not found with id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: branch,
  });
});

// @desc    Create branch
// @route   POST /api/admin/branches
// @access  Private (Admin)
exports.createBranch = asyncHandler(async (req, res, next) => {
  const body = parseBranchBody(req);

  if (!body.name || !body.address || !body.mapEmbed || !body.navUrl) {
    return next(new ErrorResponse('Name, address, map embed URL and navigation URL are required', 400));
  }

  const branch = await Branch.create(body);

  res.status(201).json({
    success: true,
    data: branch,
  });
});

// @desc    Update branch
// @route   PUT /api/admin/branches/:id
// @access  Private (Admin)
exports.updateBranch = asyncHandler(async (req, res, next) => {
  let branch = await Branch.findById(req.params.id);

  if (!branch) {
    return next(new ErrorResponse(`Branch not found with id of ${req.params.id}`, 404));
  }

  const body = parseBranchBody(req, branch);
  branch = await Branch.findByIdAndUpdate(req.params.id, body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: branch,
  });
});

// @desc    Delete branch
// @route   DELETE /api/admin/branches/:id
// @access  Private (Admin)
exports.deleteBranch = asyncHandler(async (req, res, next) => {
  const branch = await Branch.findById(req.params.id);

  if (!branch) {
    return next(new ErrorResponse(`Branch not found with id of ${req.params.id}`, 404));
  }

  await branch.deleteOne();

  res.status(200).json({
    success: true,
    data: {},
  });
});
