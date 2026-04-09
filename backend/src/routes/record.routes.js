// Financial record routes with role-based access control
//
// Access Rules:
//   Viewer  → can only view records
//   Analyst → can only view records
//   Admin   → can create, view, update, delete records

const express = require("express");
const router = express.Router();
const recordController = require("../controllers/record.controller");
const authenticate = require("../middleware/auth.middleware");
const allowRoles = require("../middleware/role.middleware");
const {
  validateCreateRecord,
  validateUpdateRecord,
} = require("../middleware/validate.middleware");

// All record routes require authentication
router.use(authenticate);

// ---------- Viewer + Analyst + Admin (Read Access) ----------

// Get all records (with optional filters)
router.get(
  "/",
  allowRoles("viewer", "analyst", "admin"),
  recordController.getAllRecords,
);

// Get single record by ID
router.get(
  "/:id",
  allowRoles("viewer", "analyst", "admin"),
  recordController.getRecordById,
);

// ---------- Admin Only (Write Access) ----------

// Create a new record
router.post(
  "/",
  allowRoles("admin"),
  validateCreateRecord,
  recordController.createRecord,
);

// Update a record
router.patch(
  "/:id",
  allowRoles("admin"),
  validateUpdateRecord,
  recordController.updateRecord,
);

// Delete a record (soft delete)
router.delete("/:id", allowRoles("admin"), recordController.deleteRecord);

module.exports = router;
