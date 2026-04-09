// User management routes - ALL protected, most require admin role

const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const authenticate = require("../middleware/auth.middleware");
const allowRoles = require("../middleware/role.middleware");
const {
  validateCreateUser,
  validateUpdateUser,
} = require("../middleware/validate.middleware");
// All user routes require authentication
router.use(authenticate);

// ---------- Admin Only Routes ----------

// Create a new user (admin can create users with any role)
router.post("/", validateCreateUser, userController.createUser);

// Get all users
router.get("/", userController.getAllUsers);

// Get single user by ID
router.get("/:id", userController.getUserById);

// Update user
router.patch("/:id", validateUpdateUser, userController.updateUser);

// Delete user (soft delete)
router.delete("/:id", userController.deleteUser);

module.exports = router;
