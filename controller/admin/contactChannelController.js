const ContactChannel = require('../../models/ContactChannel');
const asyncHandler = require('../../middleware/asyncHandler');
const ErrorResponse = require('../../utils/errorResponse');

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

// @desc    Get all contact channels
// @route   GET /api/admin/contact-channels
// @access  Private (Admin)
exports.getContactChannels = asyncHandler(async (req, res) => {
  await ensureDefaultChannels();

  const channels = await ContactChannel.find().sort({ sortOrder: 1 });

  res.status(200).json({
    success: true,
    count: channels.length,
    data: channels,
  });
});

// @desc    Update a contact channel
// @route   PUT /api/admin/contact-channels/:id
// @access  Private (Admin)
exports.updateContactChannel = asyncHandler(async (req, res, next) => {
  let channel = await ContactChannel.findById(req.params.id);

  if (!channel) {
    return next(new ErrorResponse(`Contact channel not found with id of ${req.params.id}`, 404));
  }

  const allowed = ['label', 'contactValue', 'detail', 'theme', 'href', 'type', 'sortOrder'];
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) {
      channel[field] = req.body[field];
    }
  });

  await channel.save();

  res.status(200).json({
    success: true,
    data: channel,
  });
});

// @desc    Bulk update contact channels
// @route   PUT /api/admin/contact-channels
// @access  Private (Admin)
exports.updateContactChannels = asyncHandler(async (req, res, next) => {
  const { channels } = req.body;

  if (!Array.isArray(channels) || channels.length === 0) {
    return next(new ErrorResponse('Please provide an array of channels', 400));
  }

  const updated = [];

  for (const item of channels) {
    if (!item._id) continue;

    const channel = await ContactChannel.findByIdAndUpdate(
      item._id,
      {
        label: item.label,
        contactValue: item.contactValue,
        detail: item.detail,
        theme: item.theme,
        href: item.href,
        type: item.type,
        sortOrder: item.sortOrder,
      },
      { new: true, runValidators: true }
    );

    if (channel) updated.push(channel);
  }

  res.status(200).json({
    success: true,
    data: updated,
  });
});
