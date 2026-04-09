// Request body validation middleware for all endpoints
// Validates input BEFORE it reaches the controller
// Collects all errors and returns them together

const {
  ROLES,
  USER_STATUS,
  RECORD_TYPES,
  CATEGORIES,
} = require("../utils/constants");
const { sendError } = require("../utils/apiResponse");

// ---------- Helper Functions ----------

/**
 * Check if email format is valid
 */
const isValidEmail = (email) => {
  const regex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return regex.test(email);
};

/**
 * Check if a date string is valid
 */
const isValidDate = (dateString) => {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};

// ---------- Auth Validators ----------

/**
 * Validate register request body
 * Required: name, email, password
 * Optional: role
 */
const validateRegister = (req, res, next) => {
  const errors = [];
  const { name, email, password, role } = req.body;

  // Name validation
  if (!name || name.trim() === "") {
    errors.push("Name is required");
  } else if (name.trim().length < 2) {
    errors.push("Name must be at least 2 characters");
  } else if (name.trim().length > 50) {
    errors.push("Name cannot exceed 50 characters");
  }

  // Email validation
  if (!email || email.trim() === "") {
    errors.push("Email is required");
  } else if (!isValidEmail(email)) {
    errors.push("Please enter a valid email");
  }

  // Password validation
  if (!password) {
    errors.push("Password is required");
  } else if (password.length < 6) {
    errors.push("Password must be at least 6 characters");
  }

  // Role validation (optional field)
  if (role && !Object.values(ROLES).includes(role)) {
    errors.push(`Invalid role. Allowed: ${Object.values(ROLES).join(", ")}`);
  }

  if (errors.length > 0) {
    return sendError(res, 400, errors.join(". "));
  }

  next();
};

/**
 * Validate login request body
 * Required: email, password
 */
const validateLogin = (req, res, next) => {
  const errors = [];
  const { email, password } = req.body;

  if (!email || email.trim() === "") {
    errors.push("Email is required");
  }

  if (!password) {
    errors.push("Password is required");
  }

  if (errors.length > 0) {
    return sendError(res, 400, errors.join(". "));
  }

  next();
};

// ---------- User Validators ----------

/**
 * Validate create user request body
 * Required: name, email, password
 * Optional: role, status
 */
const validateCreateUser = (req, res, next) => {
  const errors = [];
  const { name, email, password, role, status } = req.body;

  // Name validation
  if (!name || name.trim() === "") {
    errors.push("Name is required");
  } else if (name.trim().length < 2) {
    errors.push("Name must be at least 2 characters");
  } else if (name.trim().length > 50) {
    errors.push("Name cannot exceed 50 characters");
  }

  // Email validation
  if (!email || email.trim() === "") {
    errors.push("Email is required");
  } else if (!isValidEmail(email)) {
    errors.push("Please enter a valid email");
  }

  // Password validation
  if (!password) {
    errors.push("Password is required");
  } else if (password.length < 6) {
    errors.push("Password must be at least 6 characters");
  }

  // Role validation (optional)
  if (role && !Object.values(ROLES).includes(role)) {
    errors.push(`Invalid role. Allowed: ${Object.values(ROLES).join(", ")}`);
  }

  // Status validation (optional)
  if (status && !Object.values(USER_STATUS).includes(status)) {
    errors.push(
      `Invalid status. Allowed: ${Object.values(USER_STATUS).join(", ")}`,
    );
  }

  if (errors.length > 0) {
    return sendError(res, 400, errors.join(". "));
  }

  next();
};

/**
 * Validate update user request body
 * At least one field required: name, email, role, status
 */
const validateUpdateUser = (req, res, next) => {
  const errors = [];
  const { name, email, role, status } = req.body;

  // Check at least one field is provided
  if (!name && !email && !role && !status) {
    return sendError(
      res,
      400,
      "At least one field (name, email, role, status) is required to update",
    );
  }

  // Validate individual fields if provided
  if (name !== undefined) {
    if (name.trim() === "") {
      errors.push("Name cannot be empty");
    } else if (name.trim().length < 2) {
      errors.push("Name must be at least 2 characters");
    } else if (name.trim().length > 50) {
      errors.push("Name cannot exceed 50 characters");
    }
  }

  if (email !== undefined) {
    if (email.trim() === "") {
      errors.push("Email cannot be empty");
    } else if (!isValidEmail(email)) {
      errors.push("Please enter a valid email");
    }
  }

  if (role && !Object.values(ROLES).includes(role)) {
    errors.push(`Invalid role. Allowed: ${Object.values(ROLES).join(", ")}`);
  }

  if (status && !Object.values(USER_STATUS).includes(status)) {
    errors.push(
      `Invalid status. Allowed: ${Object.values(USER_STATUS).join(", ")}`,
    );
  }

  if (errors.length > 0) {
    return sendError(res, 400, errors.join(". "));
  }

  next();
};

// ---------- Record Validators ----------

/**
 * Validate create record request body
 * Required: amount, type, category
 * Optional: date, notes
 */
const validateCreateRecord = (req, res, next) => {
  const errors = [];
  const { amount, type, category, date, notes } = req.body;

  // Amount validation
  if (amount === undefined || amount === null) {
    errors.push("Amount is required");
  } else if (typeof amount !== "number") {
    errors.push("Amount must be a number");
  } else if (amount <= 0) {
    errors.push("Amount must be greater than 0");
  }

  // Type validation
  if (!type) {
    errors.push("Type is required");
  } else if (!Object.values(RECORD_TYPES).includes(type.toLowerCase())) {
    errors.push(`Type must be ${Object.values(RECORD_TYPES).join(" or ")}`);
  }

  // Category validation
  if (!category) {
    errors.push("Category is required");
  } else if (!CATEGORIES.includes(category.toLowerCase())) {
    errors.push(`Invalid category. Allowed: ${CATEGORIES.join(", ")}`);
  }

  // Date validation (optional)
  if (date && !isValidDate(date)) {
    errors.push("Invalid date format. Use YYYY-MM-DD");
  }

  // Notes validation (optional)
  if (notes && notes.length > 200) {
    errors.push("Notes cannot exceed 200 characters");
  }

  if (errors.length > 0) {
    return sendError(res, 400, errors.join(". "));
  }

  next();
};

/**
 * Validate update record request body
 * At least one field required: amount, type, category, date, notes
 */
const validateUpdateRecord = (req, res, next) => {
  const errors = [];
  const { amount, type, category, date, notes } = req.body;

  // Check at least one field is provided
  if (
    amount === undefined &&
    !type &&
    !category &&
    !date &&
    notes === undefined
  ) {
    return sendError(res, 400, "At least one field is required to update");
  }

  // Validate individual fields if provided
  if (amount !== undefined) {
    if (typeof amount !== "number") {
      errors.push("Amount must be a number");
    } else if (amount <= 0) {
      errors.push("Amount must be greater than 0");
    }
  }

  if (type && !Object.values(RECORD_TYPES).includes(type.toLowerCase())) {
    errors.push(`Type must be ${Object.values(RECORD_TYPES).join(" or ")}`);
  }

  if (category && !CATEGORIES.includes(category.toLowerCase())) {
    errors.push(`Invalid category. Allowed: ${CATEGORIES.join(", ")}`);
  }

  if (date && !isValidDate(date)) {
    errors.push("Invalid date format. Use YYYY-MM-DD");
  }

  if (notes !== undefined && notes.length > 200) {
    errors.push("Notes cannot exceed 200 characters");
  }

  if (errors.length > 0) {
    return sendError(res, 400, errors.join(". "));
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateCreateUser,
  validateUpdateUser,
  validateCreateRecord,
  validateUpdateRecord,
};
