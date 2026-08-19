const ServiceTraining = require('../../models/ServiceTraining');
const asyncHandler = require('../../middleware/asyncHandler');
const { DEFAULT_SERVICE_TRAINING } = require('../../utils/serviceTrainingDefaults');

const ensureDefaultTraining = async () => {
  const existing = await ServiceTraining.findOne({ slug: 'training' });
  if (!existing) {
    await ServiceTraining.create(DEFAULT_SERVICE_TRAINING);
  }
};

const parsePayload = (body) => {
  if (body.data) {
    return JSON.parse(body.data);
  }
  return body;
};

exports.getServiceTraining = asyncHandler(async (req, res) => {
  await ensureDefaultTraining();

  const training = await ServiceTraining.findOne({ slug: 'training' });

  res.status(200).json({
    success: true,
    data: training,
  });
});

exports.updateServiceTraining = asyncHandler(async (req, res) => {
  await ensureDefaultTraining();

  const payload = parsePayload(req.body);

  const training = await ServiceTraining.findOneAndUpdate(
    { slug: 'training' },
    {
      pageHero: payload.pageHero,
      hero: payload.hero,
      stats: payload.stats || [],
      catalog: payload.catalog,
      courses: payload.courses || [],
      status: payload.status || 'Active',
    },
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    data: training,
  });
});
