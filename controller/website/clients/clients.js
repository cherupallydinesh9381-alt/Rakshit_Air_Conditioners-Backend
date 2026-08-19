const mongoose = require('mongoose');
const Client = require('../../../models/Client');
const asyncHandler = require('../../../middleware/asyncHandler');
const ErrorResponse = require('../../../utils/errorResponse');
const Category = require('../../../models/Category');


exports.getClients = asyncHandler(async (req, res, next) => {
  let page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 100; // Increased limit for website
  const startIndex = (page - 1) * limit;
  const activeCategories = await Category.find({ status: 'active' }).select('_id');
  const activeCategoryIds = activeCategories.map(c => c._id);

  let query = {};

  // Category filter (support both 'category' and 'categoryId')
  const categoryParam = req.query.category || req.query.categoryId;
  if (categoryParam && categoryParam.toLowerCase() !== 'all') {
    try {
      const catId = new mongoose.Types.ObjectId(categoryParam);
      if (activeCategoryIds.some(id => id.equals(catId))) {
        query.category = catId;
      } else {
        return res.status(200).json({
          success: true,
          count: 0,
          pagination: { page, limit, total: 0, pages: 0 },
          data: []
        });
      }
    } catch (err) {
      console.error('Invalid category ID:', categoryParam);
    }
  } else {
    query.category = { $in: activeCategoryIds };
  }

  // Branch filter
  const branchParam = req.query.branch;
  if (branchParam && branchParam.toLowerCase() !== 'all') {
    try {
      query.branch = new mongoose.Types.ObjectId(branchParam);
    } catch (err) {
      console.error('Invalid branch ID:', branchParam);
    }
  }


  // Search filter
  if (req.query.search) {
    const keyword = req.query.search;
    page = 1;
    query.$or = [
      { name: { $regex: keyword, $options: 'i' } },
      { location: { $regex: keyword, $options: 'i' } }
    ];
  }

  const total = await Client.countDocuments(query);

  const clients = await Client.find(query)
    .populate({ path: 'category', select: 'name' })
    .populate({ path: 'branch', select: 'name' })
    .sort({ priority: 1 })
    .skip(startIndex)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: clients.length,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    },
    data: clients
  });
});

// @desc    Get single client
// @route   GET /api/clients/:id
// @access  Public
exports.getClient = asyncHandler(async (req, res, next) => {
  const client = await Client.findById(req.params.id).populate({ path: 'category', select: 'name' });

  if (!client) {
    return next(new ErrorResponse(`Client not found with id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: client
  });
});


exports.getCategories = asyncHandler(async (req, res, next) => {
  const categories = await Category.find({ status: 'active' })

  res.status(200).json({
    success: true,
    data: categories
  });
});

