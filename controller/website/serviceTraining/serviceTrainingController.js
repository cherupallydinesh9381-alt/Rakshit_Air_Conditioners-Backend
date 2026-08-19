const ServiceTraining = require('../../../models/ServiceTraining');
const asyncHandler = require('../../../middleware/asyncHandler');
const ErrorResponse = require('../../../utils/errorResponse');
const { DEFAULT_SERVICE_TRAINING } = require('../../../utils/serviceTrainingDefaults');

const ensureDefaultTraining = async () => {
  const existing = await ServiceTraining.findOne({ slug: 'training' });
  if (!existing) {
    await ServiceTraining.create(DEFAULT_SERVICE_TRAINING);
  }
};

exports.getServiceTraining = asyncHandler(async (req, res, next) => {
  await ensureDefaultTraining();

  const training = await ServiceTraining.findOne({ slug: 'training', status: 'Active' });

  if (!training) {
    return next(new ErrorResponse('Service training content not found', 404));
  }

  res.status(200).json({
    success: true,
    data: training,
  });
});
