/**
 * Access levels for users
 * Used for Authorization middleware and Role-Based Access Control (RBAC)
 */
const ROLES = {
  VIEWER: "viewer", // Read-only access
  ANALYST: "analyst", // Can create/edit records
  ADMIN: "admin", // Full system access
};

/**
 * Account lifecycle states
 */
const USER_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
};

/**
 * Transaction classification
 */
const RECORD_TYPES = {
  INCOME: "income",
  EXPENSE: "expense",
};

/**
 * Default categories for financial records
 * These are used to validate incoming record data and for frontend dropdowns
 */
const CATEGORIES = [
  "salary",
  "freelance",
  "investment",
  "food",
  "transport",
  "utilities",
  "entertainment",
  "healthcare",
  "education",
  "shopping",
  "rent",
  "other",
];

module.exports = {
  ROLES,
  USER_STATUS,
  RECORD_TYPES,
  CATEGORIES,
};
