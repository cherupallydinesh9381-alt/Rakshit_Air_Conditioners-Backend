const ServiceLocation = require('../../../models/ServiceLocation');
const asyncHandler = require('../../../middleware/asyncHandler');
const { DEFAULT_SERVICE_LOCATIONS } = require('../../../utils/serviceLocationDefaults');

const ensureDefaultLocations = async () => {
  const count = await ServiceLocation.countDocuments();
  if (count === 0) {
    await ServiceLocation.insertMany(DEFAULT_SERVICE_LOCATIONS);
  }
};

// @desc    Get active service locations for website
// @route   GET /api/service-locations
// @access  Public
exports.getServiceLocations = asyncHandler(async (req, res) => {
  await ensureDefaultLocations();

  const query = { isActive: true };

  const locations = await ServiceLocation.find(query)
    .sort({ sortOrder: 1, createdAt: -1 })
    .select('-__v');

  res.status(200).json({
    success: true,
    count: locations.length,
    data: locations,
  });
});
