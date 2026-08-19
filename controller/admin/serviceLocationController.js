const ServiceLocation = require('../../models/ServiceLocation');
const asyncHandler = require('../../middleware/asyncHandler');
const ErrorResponse = require('../../utils/errorResponse');
const { DEFAULT_SERVICE_LOCATIONS } = require('../../utils/serviceLocationDefaults');

const ensureDefaultLocations = async () => {
  const count = await ServiceLocation.countDocuments();
  if (count === 0) {
    await ServiceLocation.insertMany(DEFAULT_SERVICE_LOCATIONS);
  }
};

// @desc    Get all service locations
// @route   GET /api/admin/service-locations
// @access  Private (Admin)
exports.getServiceLocations = asyncHandler(async (req, res) => {
  await ensureDefaultLocations();

  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 50;
  const startIndex = (page - 1) * limit;

  let query = {};

  if (req.query.search) {
    const keyword = req.query.search;
    query.$or = [
      { state: { $regex: keyword, $options: 'i' } },
      { name: { $regex: keyword, $options: 'i' } },
      { address: { $regex: keyword, $options: 'i' } },
      { phone: { $regex: keyword, $options: 'i' } },
      { email: { $regex: keyword, $options: 'i' } },
    ];
  }

  if (req.query.state && req.query.state !== 'All') {
    query.state = req.query.state;
  }

  const total = await ServiceLocation.countDocuments(query);

  const locations = await ServiceLocation.find(query)
    .sort({ sortOrder: 1, createdAt: -1 })
    .skip(startIndex)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: locations.length,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit) || 1,
    },
    data: locations,
  });
});

// @desc    Get single service location
// @route   GET /api/admin/service-locations/:id
// @access  Private (Admin)
exports.getServiceLocation = asyncHandler(async (req, res, next) => {
  const location = await ServiceLocation.findById(req.params.id);

  if (!location) {
    return next(new ErrorResponse(`Service location not found with id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: location,
  });
});

// @desc    Create service location
// @route   POST /api/admin/service-locations
// @access  Private (Admin)
exports.createServiceLocation = asyncHandler(async (req, res) => {
  const location = await ServiceLocation.create(req.body);

  res.status(201).json({
    success: true,
    data: location,
  });
});

// @desc    Update service location
// @route   PUT /api/admin/service-locations/:id
// @access  Private (Admin)
exports.updateServiceLocation = asyncHandler(async (req, res, next) => {
  let location = await ServiceLocation.findById(req.params.id);

  if (!location) {
    return next(new ErrorResponse(`Service location not found with id of ${req.params.id}`, 404));
  }

  const allowed = ['state', 'name', 'address', 'phone', 'email', 'timing', 'isActive', 'sortOrder'];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) {
      location[field] = req.body[field];
    }
  });

  await location.save();

  res.status(200).json({
    success: true,
    data: location,
  });
});

// @desc    Delete service location
// @route   DELETE /api/admin/service-locations/:id
// @access  Private (Admin)
exports.deleteServiceLocation = asyncHandler(async (req, res, next) => {
  const location = await ServiceLocation.findById(req.params.id);

  if (!location) {
    return next(new ErrorResponse(`Service location not found with id of ${req.params.id}`, 404));
  }

  await location.deleteOne();

  res.status(200).json({
    success: true,
    data: {},
  });
});
