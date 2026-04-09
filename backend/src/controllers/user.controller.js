// Handles HTTP requests for User endpoints
const userService = require("../services/user.service");
const { sendSuccess } = require("../utils/apiResponse");

/**
 * POST /api/users
 * Register a new user account.
 * Validation: handled by validateCreateUser middleware
 */
const createUser = async (req, res, next) => {
  try {
    // Destructure specifically required fields from the request body
    const { name, email, password, role, status } = req.body;

    // Call service to perform the business logic/DB operation
    const user = await userService.createUser({
      name,
      email,
      password,
      role,
      status,
    });

    sendSuccess(res, 201, "User created successfully", user);
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/users
 * Retrieve a list of all non-deleted users.
 */
const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    sendSuccess(res, 200, "Users fetched successfully", users);
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/users/:id
 * Retrieve specific user details by ID.
 */
const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    sendSuccess(res, 200, "User fetched successfully", user);
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/users/:id
 * Partially update an existing user's details.
 * Validation: handled by validateUpdateUser middleware
 */
const updateUser = async (req, res, next) => {
  try {
    const { name, email, role, status } = req.body;

    // Build update object with only provided fields
    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (role) updateData.role = role;
    if (status) updateData.status = status;

    const user = await userService.updateUser(req.params.id, updateData);
    sendSuccess(res, 200, "User updated successfully", user);
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/users/:id
 * Perform a soft-delete on a specific user.
 */
const deleteUser = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id);
    sendSuccess(res, 200, "User deleted successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
