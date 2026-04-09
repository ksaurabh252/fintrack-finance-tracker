const Record = require("../models/record.model");
const User = require("../models/user.model");
const mongoose = require("mongoose");

// ==================== RECORD CRUD FUNCTIONS ====================

/**
 * Create a new financial record
 * Validates that the createdBy user exists
 */
const createRecord = async (recordData) => {
  // Verify the creating user exists
  const userExists = await User.findOne({
    _id: recordData.createdBy,
    isDeleted: false,
  });

  if (!userExists) {
    const error = new Error("Referenced user does not exist");
    error.statusCode = 400;
    throw error;
  }

  const record = await Record.create(recordData);
  return record;
};

/**
 * Get all records with optional filtering
 *
 * Supported filters:
 *   - type: "income" or "expense"
 *   - category: any valid category string
 *   - startDate: records from this date onwards
 *   - endDate: records up to this date
 */
const getAllRecords = async (filters = {}) => {
  const query = { isDeleted: false };

  // Filter by type
  if (filters.type) {
    const validTypes = ["income", "expense"];
    if (!validTypes.includes(filters.type.toLowerCase())) {
      const error = new Error("Type must be 'income' or 'expense'");
      error.statusCode = 400;
      throw error;
    }
    query.type = filters.type.toLowerCase();
  }

  // Filter by category
  if (filters.category) {
    query.category = filters.category.toLowerCase();
  }

  // Filter by date range
  if (filters.startDate || filters.endDate) {
    query.date = {};

    if (filters.startDate) {
      const start = new Date(filters.startDate);
      if (isNaN(start.getTime())) {
        const error = new Error("Invalid startDate format. Use YYYY-MM-DD");
        error.statusCode = 400;
        throw error;
      }
      query.date.$gte = start;
    }

    if (filters.endDate) {
      const end = new Date(filters.endDate);
      if (isNaN(end.getTime())) {
        const error = new Error("Invalid endDate format. Use YYYY-MM-DD");
        error.statusCode = 400;
        throw error;
      }
      end.setHours(23, 59, 59, 999);
      query.date.$lte = end;
    }
  }

  const records = await Record.find(query)
    .populate("createdBy", "name email")
    .sort({ date: -1 });

  return records;
};

/**
 * Get a single record by ID
 */
const getRecordById = async (recordId) => {
  if (!mongoose.Types.ObjectId.isValid(recordId)) {
    const error = new Error("Invalid record ID format");
    error.statusCode = 400;
    throw error;
  }

  const record = await Record.findOne({
    _id: recordId,
    isDeleted: false,
  }).populate("createdBy", "name email");

  if (!record) {
    const error = new Error("Record not found");
    error.statusCode = 404;
    throw error;
  }

  return record;
};

/**
 * Update a financial record
 */
const updateRecord = async (recordId, updateData) => {
  delete updateData.createdBy;
  delete updateData.isDeleted;

  if (!mongoose.Types.ObjectId.isValid(recordId)) {
    const error = new Error("Invalid record ID format");
    error.statusCode = 400;
    throw error;
  }

  const record = await Record.findOneAndUpdate(
    { _id: recordId, isDeleted: false },
    updateData,
    {
      new: true,
      runValidators: true,
    },
  ).populate("createdBy", "name email");

  if (!record) {
    const error = new Error("Record not found");
    error.statusCode = 404;
    throw error;
  }

  return record;
};

/**
 * Soft delete a record
 */
const deleteRecord = async (recordId) => {
  if (!mongoose.Types.ObjectId.isValid(recordId)) {
    const error = new Error("Invalid record ID format");
    error.statusCode = 400;
    throw error;
  }

  const record = await Record.findOneAndUpdate(
    { _id: recordId, isDeleted: false },
    { isDeleted: true },
    { new: true },
  );

  if (!record) {
    const error = new Error("Record not found");
    error.statusCode = 404;
    throw error;
  }

  return record;
};

// ==================== DASHBOARD FUNCTIONS ====================

/**
 * Get financial summary
 * Returns total income, total expenses, net balance, and record count
 */
const getSummary = async () => {
  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
  ]);

  let totalIncome = 0;
  let totalExpenses = 0;
  let recordCount = 0;

  result.forEach((item) => {
    if (item._id === "income") {
      totalIncome = item.total;
    } else if (item._id === "expense") {
      totalExpenses = item.total;
    }
    recordCount += item.count;
  });

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
    recordCount,
  };
};

/**
 * Get category-wise breakdown
 * Groups records by category and type
 */
const getCategoryBreakdown = async () => {
  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: { category: "$category", type: "$type" },
        total: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        category: "$_id.category",
        type: "$_id.type",
        total: 1,
        count: 1,
      },
    },
    { $sort: { total: -1 } },
  ]);

  return result;
};

/**
 * Get monthly trends
 * Groups records by year and month
 */
const getMonthlyTrends = async () => {
  const monthNames = [
    "",
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
        },
        income: {
          $sum: {
            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
          },
        },
        expense: {
          $sum: {
            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
          },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
    {
      $project: {
        _id: 0,
        year: "$_id.year",
        month: "$_id.month",
        income: 1,
        expense: 1,
        net: { $subtract: ["$income", "$expense"] },
        count: 1,
      },
    },
  ]);

  const trendsWithMonthNames = result.map((item) => ({
    ...item,
    monthName: monthNames[item.month],
  }));

  return trendsWithMonthNames;
};

/**
 * Get recent activity
 * Returns the most recent records
 */
const getRecentActivity = async (limit = 10) => {
  const records = await Record.find({ isDeleted: false })
    .populate("createdBy", "name email")
    .sort({ date: -1, createdAt: -1 })
    .limit(limit);

  return records;
};

module.exports = {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrends,
  getRecentActivity,
};
