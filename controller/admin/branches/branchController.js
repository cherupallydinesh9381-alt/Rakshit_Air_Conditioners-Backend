const Branch = require('../../../models/Branch');
const asyncHandler = require('../../../middleware/asyncHandler');
const ErrorResponse = require('../../../utils/errorResponse');

const applyUploads = (body, files = []) => {
  const newImages = [];

  files.forEach((file) => {
    const uploadedPath = `/uploads/${file.filename}`;
    if (file.fieldname === 'video') {
      body.video = uploadedPath;
    } else {
      newImages.push(uploadedPath);
    }
  });

  if (body.existingImages !== undefined) {
    try {
      const existing = JSON.parse(body.existingImages);
      body.images = Array.isArray(existing) ? [...existing, ...newImages] : newImages;
    } catch {
      if (newImages.length) body.images = newImages;
    }
    delete body.existingImages;
  } else if (newImages.length) {
    body.images = newImages;
  }

  if (body.removeVideo === 'true') {
    body.video = null;
    delete body.removeVideo;
  }

  if (body.mapOnRight !== undefined) {
    body.mapOnRight = body.mapOnRight === 'true' || body.mapOnRight === true;
  }

  if (body.order !== undefined) {
    body.order = Number(body.order) || 0;
  }

  return body;
};

exports.getBranches = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 12;
  const startIndex = (page - 1) * limit;

  let query = {};
  if (req.query.search) {
    query.$or = [
      { name: { $regex: req.query.search, $options: 'i' } },
      { address: { $regex: req.query.search, $options: 'i' } },
      { badgeLabel: { $regex: req.query.search, $options: 'i' } },
    ];
  }
  if (req.query.status && req.query.status !== 'All') {
    query.status = req.query.status;
  }

  const total = await Branch.countDocuments(query);
  const branches = await Branch.find(query)
    .sort({ order: 1, createdAt: -1 })
    .skip(startIndex)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: branches.length,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
    data: branches,
  });
});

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

exports.createBranch = asyncHandler(async (req, res) => {
  const payload = applyUploads({ ...req.body }, req.files || []);
  const branch = await Branch.create(payload);

  res.status(201).json({
    success: true,
    data: branch,
  });
});

exports.updateBranch = asyncHandler(async (req, res, next) => {
  let branch = await Branch.findById(req.params.id);

  if (!branch) {
    return next(new ErrorResponse(`Branch not found with id of ${req.params.id}`, 404));
  }

  const payload = applyUploads({ ...req.body }, req.files || []);
  branch = await Branch.findByIdAndUpdate(req.params.id, payload, {
    returnDocument: 'after',
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: branch,
  });
});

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
