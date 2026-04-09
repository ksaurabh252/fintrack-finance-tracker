// Handles HTTP requests for authentication (register + login)

const authService = require("../services/user.service");
const { sendSuccess } = require("../utils/apiResponse");

/**
 * POST /api/auth/register
 * Register a new user account
 */
const register = async (req, res, next) => {
  try {
    // Destructure user input from the request body
    const { name, email, password, role } = req.body;

    // Hand off data to the service layer for DB operations
    const { user, token } = await authService.registerUser({
      name,
      email,
      password,
      role: role || "viewer",
    });

    // Send status 201 (Created) and the generated JWT
    sendSuccess(res, 201, "User registered successfully", { user, token });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/login
 * Login with email and password
 * Validation: handled by validateLogin middleware
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Verify credentials and generate session token via service layer
    const { user, token } = await authService.loginUser(email, password);

    // Send status 200 (OK) with user data and access token
    sendSuccess(res, 200, "Login successful", { user, token });
  } catch (error) {
    // If login fails (wrong password/user not found), pass to error handler
    next(error);
  }
};

module.exports = {
  register,
  login,
};
