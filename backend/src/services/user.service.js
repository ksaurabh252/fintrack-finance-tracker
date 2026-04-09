const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// ==================== AUTH FUNCTIONS ====================

/**
 * Generate JWT token for a user
 * Token contains user id, role, and status
 * Expires in 24 hours
 */
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
      status: user.status,
    },
    process.env.JWT_SECRET,
    { expiresIn: "24h" },
  );
};

/**
 * Register a new user
 * - Checks if email already exists
 * - Creates user in database
 * - Returns user data + JWT token
 */
const registerUser = async (userData) => {
  // Check if email is already registered
  const existingUser = await User.findOne({
    email: userData.email,
    isDeleted: false,
  });

  if (existingUser) {
    const error = new Error("Email already registered");
    error.statusCode = 409;
    throw error;
  }

  // Create the user (password hashing happens in pre-save hook)
  const user = await User.create(userData);

  // Generate token for immediate login after registration
  const token = generateToken(user);

  return { user, token };
};

/**
 * Login an existing user
 * - Finds user by email
 * - Compares password
 * - Checks if user is active
 * - Returns user data + JWT token
 */
const loginUser = async (email, password) => {
  // Find user by email (include password for comparison)
  const user = await User.findOne({
    email,
    isDeleted: false,
  });

  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Check if user account is active
  if (user.status === "inactive") {
    const error = new Error("Account is inactive. Contact admin.");
    error.statusCode = 403;
    throw error;
  }

  // Compare entered password with stored hashed password
  const isPasswordMatch = await user.comparePassword(password);

  if (!isPasswordMatch) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Generate token
  const token = generateToken(user);

  return { user, token };
};

// ==================== USER CRUD FUNCTIONS ====================

/**
 * Create a new user (by admin)
 * Checks for duplicate email before creating
 */
const createUser = async (userData) => {
  // Check if email already exists
  const existingUser = await User.findOne({
    email: userData.email,
    isDeleted: false,
  });

  if (existingUser) {
    const error = new Error("Email already registered");
    error.statusCode = 409;
    throw error;
  }

  const user = await User.create(userData);
  return user;
};

/**
 * Get all users that are not soft-deleted
 */
const getAllUsers = async () => {
  const users = await User.find({ isDeleted: false }).select("-password");
  return users;
};

/**
 * Get a single user by ID
 */
const getUserById = async (userId) => {
  const user = await User.findOne({
    _id: userId,
    isDeleted: false,
  }).select("-password");

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

/**
 * Update user details
 * Does not allow email to be changed to an already existing email
 */
const updateUser = async (userId, updateData) => {
  // Don't allow password updates through this function
  delete updateData.password;

  // If email is being updated, check it's not already taken
  if (updateData.email) {
    const existingUser = await User.findOne({
      email: updateData.email,
      _id: { $ne: userId },
      isDeleted: false,
    });

    if (existingUser) {
      const error = new Error("Email already in use by another user");
      error.statusCode = 409;
      throw error;
    }
  }

  const user = await User.findOneAndUpdate(
    { _id: userId, isDeleted: false },
    updateData,
    {
      new: true,
      runValidators: true,
    },
  ).select("-password");

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

/**
 * Soft delete a user
 * Sets isDeleted flag to true instead of removing from database
 */
const deleteUser = async (userId) => {
  const user = await User.findOneAndUpdate(
    { _id: userId, isDeleted: false },
    { isDeleted: true },
    { new: true },
  );

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

module.exports = {
  registerUser,
  loginUser,
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
