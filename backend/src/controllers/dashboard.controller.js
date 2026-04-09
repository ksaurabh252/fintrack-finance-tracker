// Handles HTTP requests for Dashboard endpoints
// All endpoints require analyst or admin role

const dashboardService = require("../services/record.service");
const { sendSuccess } = require("../utils/apiResponse");

/**
 * GET /api/dashboard/summary
 * Returns total income, total expenses, net balance
 */
const getSummary = async (req, res, next) => {
  try {
    const summary = await dashboardService.getSummary();
    sendSuccess(res, 200, "Summary fetched successfully", summary);
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/dashboard/categories
 * Returns category-wise breakdown of income and expenses
 */
const getCategoryBreakdown = async (req, res, next) => {
  try {
    const categories = await dashboardService.getCategoryBreakdown();
    sendSuccess(
      res,
      200,
      "Category breakdown fetched successfully",
      categories,
    );
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/dashboard/trends
 * Returns monthly income and expense trends
 */
const getMonthlyTrends = async (req, res, next) => {
  try {
    const trends = await dashboardService.getMonthlyTrends();
    sendSuccess(res, 200, "Monthly trends fetched successfully", trends);
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/dashboard/recent
 * Returns recent financial activity
 * Accepts optional query param: ?limit=10
 */
const getRecentActivity = async (req, res, next) => {
  try {
    // Parse limit from query params, default to 10
    let limit = parseInt(req.query.limit) || 10;

    // Keep limit within reasonable bounds
    if (limit < 1) limit = 1;
    if (limit > 50) limit = 50;

    const records = await dashboardService.getRecentActivity(limit);
    sendSuccess(res, 200, "Recent activity fetched successfully", {
      count: records.length,
      records,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrends,
  getRecentActivity,
};
