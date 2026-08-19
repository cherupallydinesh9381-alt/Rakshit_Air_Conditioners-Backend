const Branch = require('../../../models/Branch');
const ContactChannel = require('../../../models/ContactChannel');
const asyncHandler = require('../../../middleware/asyncHandler');

const DEFAULT_CHANNELS = [
  {
    key: 'sales',
    label: 'Sales Operations',
    contactValue: '+91 90300 64466',
    detail: 'Enterprise & Industrial',
    theme: '#0072bc',
    href: 'tel:+919030064466',
    type: 'phone',
    sortOrder: 1,
  },
  {
    key: 'technical',
    label: 'Technical Service',
    contactValue: '+91 91000 90150',
    detail: 'Authorized Assistance',
    theme: '#22c55e',
    href: 'tel:+919100090150',
    type: 'phone',
    sortOrder: 2,
  },
  {
    key: 'email',
    label: 'Corporate Email',
    contactValue: 'info@rakshithaircondition.com',
    detail: 'Consultancy',
    theme: '#c667ce',
    href: 'mailto:info@rakshithaircondition.com',
    type: 'email',
    sortOrder: 3,
  },
];

const ensureDefaultChannels = async () => {
  const count = await ContactChannel.countDocuments();
  if (count === 0) {
    await ContactChannel.insertMany(DEFAULT_CHANNELS);
  }
};

// @desc    Get active branches for website
// @route   GET /api/branches
// @access  Public
exports.getBranches = asyncHandler(async (req, res) => {
  const query = req.query.active === 'false' ? {} : { isActive: true };

  const branches = await Branch.find(query)
    .sort({ priority: 1 })
    .select('-__v');

  res.status(200).json({
    success: true,
    count: branches.length,
    data: branches,
  });
});

// @desc    Get contact channels for website
// @route   GET /api/contact-channels
// @access  Public
exports.getContactChannels = asyncHandler(async (req, res) => {
  await ensureDefaultChannels();

  const channels = await ContactChannel.find()
    .sort({ sortOrder: 1 })
    .select('-__v');

  res.status(200).json({
    success: true,
    count: channels.length,
    data: channels,
  });
});
