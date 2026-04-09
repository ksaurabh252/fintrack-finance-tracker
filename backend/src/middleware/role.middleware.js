// Restricts route access based on user role
// Must be used AFTER auth.middleware (needs req.user)

const { sendError } = require("../utils/apiResponse");

/**
 * Higher-Order Function: Creates middleware that only allows specified roles
 * Usage in routes: allowRoles("admin") or allowRoles("admin", "analyst")
 *
 * @param  {...string} roles - Spread operator to capture multiple allowed roles
 * @returns {function} The actual Express middleware function
 */
const allowRoles = (...roles) => {
  return (req, res, next) => {
    // 1. Dependency Check: Ensure the user is already authenticated
    // This middleware fails if auth.middleware wasn't called first
    if (!req.user) {
      return sendError(res, 401, "Authentication required");
    }

    // 2. Authorization Check: Compare user role against the permitted list
    // .includes() checks if the user's role exists in the 'roles' array provided
    if (!roles.includes(req.user.role)) {
      // 3. Rejection: Return 403 Forbidden if the role doesn't match
      return sendError(
        res,
        403,
        `Access denied. Required role: ${roles.join(" or ")}. Your role: ${req.user.role}`,
      );
    }

    // 4. Success: User has the correct clearance, proceed to the controller
    next();
  };
};

module.exports = allowRoles;
