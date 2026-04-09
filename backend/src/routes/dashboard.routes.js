// Dashboard API routes
// Access: Analyst and Admin only (Viewer cannot access)

const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboard.controller");
const authenticate = require("../middleware/auth.middleware");
const allowRoles = require("../middleware/role.middleware");

// All dashboard routes require authentication
router.use(authenticate);

// All dashboard routes require analyst or admin role
router.use(allowRoles("analyst", "admin"));

// Financial summary (total income, expenses, net balance)
router.get("/summary", dashboardController.getSummary);

// Category-wise breakdown
router.get("/categories", dashboardController.getCategoryBreakdown);

// Monthly trends
router.get("/trends", dashboardController.getMonthlyTrends);

// Recent activity (optional: ?limit=10)
router.get("/recent", dashboardController.getRecentActivity);

module.exports = router;
