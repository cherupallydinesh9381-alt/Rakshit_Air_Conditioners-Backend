const ServiceApproach = require('../../models/ServiceApproach');
const asyncHandler = require('../../middleware/asyncHandler');
const { DEFAULT_SERVICE_APPROACH } = require('../../utils/serviceApproachDefaults');


const ensureDefaultApproach = async () => {
  const existing = await ServiceApproach.findOne({ slug: 'approach' });
  if (!existing) {
    await ServiceApproach.create(DEFAULT_SERVICE_APPROACH);
  }
};

const applyUploadedImages = (payload, files = []) => {
  files.forEach((file) => {
    const pillarMatch = file.fieldname.match(/^pillarImage_(\d+)$/);
    const stepMatch = file.fieldname.match(/^stepImage_(\d+)$/);
    const uploadedPath = `/uploads/${file.filename}`;

    if (pillarMatch && payload.pillars?.[pillarMatch[1]]) {
      payload.pillars[pillarMatch[1]].image = uploadedPath;
    }

    if (stepMatch && payload.steps?.[stepMatch[1]]) {
      payload.steps[stepMatch[1]].image = uploadedPath;
    }
  });

  return payload;
};

const parsePayload = (body) => {
  if (body.data) {
    return JSON.parse(body.data);
  }
  return body;
};

exports.getServiceApproach = asyncHandler(async (req, res) => {
  await ensureDefaultApproach();

  const approach = await ServiceApproach.findOne({ slug: 'approach' });

  res.status(200).json({
    success: true,
    data: approach,
  });
});

exports.updateServiceApproach = asyncHandler(async (req, res) => {
  await ensureDefaultApproach();

  let payload = parsePayload(req.body);
  payload = applyUploadedImages(payload, req.files || []);

  const approach = await ServiceApproach.findOneAndUpdate(
    { slug: 'approach' },
    {
      hero: payload.hero,
      methodology: payload.methodology,
      pillars: payload.pillars || [],
      roadmap: payload.roadmap,
      steps: payload.steps || [],
      status: payload.status || 'Active',
    },
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    data: approach,
  });
});
