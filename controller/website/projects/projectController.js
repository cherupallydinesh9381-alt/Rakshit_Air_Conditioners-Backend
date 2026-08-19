const Project = require('../../../models/projects');
const Category = require('../../../models/Category');
const mongoose = require('mongoose');
const asyncHandler = require('../../../middleware/asyncHandler');
const ErrorResponse = require('../../../utils/errorResponse');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
exports.getProjects = asyncHandler(async (req, res, next) => {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 100;
    const startIndex = (page - 1) * limit;

    const activeCategories = await Category.find({ status: 'active' }).select('_id');
    const activeCategoryIds = activeCategories.map(c => c._id);

    let query = {};

    // Search filter
    if (req.query.search) {
        const keyword = req.query.search;
        query.$or = [
            { title: { $regex: keyword, $options: 'i' } },
            { location: { $regex: keyword, $options: 'i' } }
        ];
    }

    // Dedicated filters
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

    if (req.query.status && req.query.status !== 'All') {
        query.status = req.query.status;
    }
    if (req.query.branch && req.query.branch.toLowerCase() !== 'all') {
        try {
            query.branch = new mongoose.Types.ObjectId(req.query.branch);
        } catch (err) {
            console.error('Invalid branch ID:', req.query.branch);
        }
    }

    const total = await Project.countDocuments(query);

    const projects = await Project.find(query)
        .populate({ path: 'category', select: 'name' })
        .populate({ path: 'branch', select: 'name' })
        .sort({ priority: 1 })
        .skip(startIndex)
        .limit(limit);

    res.status(200).json({
        success: true,
        count: projects.length,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        },
        data: projects
    });
});

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Public
exports.getProject = asyncHandler(async (req, res, next) => {
    const project = await Project.findById(req.params.id).populate({ path: 'category', select: 'name' })

    if (!project) {
        return next(new ErrorResponse(`Project not found with id of ${req.params.id}`, 404));
    }

    res.status(200).json({
        success: true,
        data: project
    });
});
