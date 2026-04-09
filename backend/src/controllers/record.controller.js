// Handles HTTP requests for Financial Record endpoints (Incomes/Expenses)
// Acts as the entry point for record-related API calls

const recordService = require("../services/record.service");
const { sendSuccess } = require("../utils/apiResponse");

/**
 * POST /api/records
 * Create a new financial transaction record.
 * createdBy is automatically set from the authenticated user
 * Validation: handled by validateCreateRecord middleware
 * createdBy is set from authenticated user
 */
const createRecord = async (req, res, next) => {
  try {
    const { amount, type, category, date, notes } = req.body;

    // Delegate creation to the service layer
    const record = await recordService.createRecord({
      amount,
      type,
      category,
      date: date || Date.now(),
      notes: notes || "",
      createdBy: req.user._id, // from auth middleware
    });

    sendSuccess(res, 201, "Record created successfully", record);
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/records
 * Fetch a list of all active financial records.
 */
const getAllRecords = async (req, res, next) => {
  try {
    // Build filters from query params (only include provided ones)
    const filters = {};

    if (req.query.type) filters.type = req.query.type;
    if (req.query.category) filters.category = req.query.category;
    if (req.query.startDate) filters.startDate = req.query.startDate;
    if (req.query.endDate) filters.endDate = req.query.endDate;

    const records = await recordService.getAllRecords(filters);

    sendSuccess(res, 200, "Records fetched successfully", {
      count: records.length,
      records,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/records/:id
 * Fetch a single financial record by its unique ID.
 */
const getRecordById = async (req, res, next) => {
  try {
    const record = await recordService.getRecordById(req.params.id);
    sendSuccess(res, 200, "Record fetched successfully", record);
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/records/:id
 * Update specific fields of an existing financial record.
 */
const updateRecord = async (req, res, next) => {
  try {
    const { amount, type, category, date, notes } = req.body;

    // Construct the update object dynamically based on provided fields
    const updateData = {};
    if (amount !== undefined) updateData.amount = amount;
    if (type) updateData.type = type;
    if (category) updateData.category = category;
    if (date) updateData.date = date;
    if (notes !== undefined) updateData.notes = notes;

    const record = await recordService.updateRecord(req.params.id, updateData);
    sendSuccess(res, 200, "Record updated successfully", record);
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/records/:id
 * Remove a record from active view (Soft Delete).
 */
const deleteRecord = async (req, res, next) => {
  try {
    await recordService.deleteRecord(req.params.id);
    sendSuccess(res, 200, "Record deleted successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
};
