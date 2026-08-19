const ServiceApproach = require('../../../models/ServiceApproach');
const asyncHandler = require('../../../middleware/asyncHandler');
const ErrorResponse = require('../../../utils/errorResponse');
const { DEFAULT_SERVICE_APPROACH } = require('../../../utils/serviceApproachDefaults');

const ensureDefaultApproach = async () => {
  const existing = await ServiceApproach.findOne({ slug: 'approach' });
  if (!existing) {
    await ServiceApproach.create(DEFAULT_SERVICE_APPROACH);
  }
};

exports.getServiceApproach = asyncHandler(async (req, res, next) => {
  await ensureDefaultApproach();

  const approach = await ServiceApproach.findOne({ slug: 'approach', status: 'Active' });

  if (!approach) {
    return next(new ErrorResponse('Service approach content not found', 404));
  }

  res.status(200).json({
    success: true,
    data: approach,
  });
});
