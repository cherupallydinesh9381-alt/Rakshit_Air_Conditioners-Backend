const Product = require('../../../models/products');
const Project = require('../../../models/projects');
const Achievement = require('../../../models/achievements');
const Testimonial = require('../../../models/Testimonial');
const asyncHandler = require('../../../middleware/asyncHandler');

// @desc    Get all home page data in one request
// @route   GET /api/home
// @access  Public
exports.getHomeData = asyncHandler(async (req, res) => {
  const [products, projects, achievements, testimonials] = await Promise.all([
    Product.find({ status: 'Active' })
      .select('name category series image images variants hasPlaceholderImage placeholderText stockStatus stars')
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),
    Project.find({ status: 'Active' })
      .populate({ path: 'category', select: 'name' })
      .sort({ createdAt: -1 })
      .limit(4)
      .lean(),
    Achievement.find({ status: 'Active' })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean(),
    Testimonial.find({ status: 'Active' })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean(),
  ]);

  res.status(200).json({
    success: true,
    data: {
      products,
      projects,
      achievements,
      testimonials,
    },
  });
});
