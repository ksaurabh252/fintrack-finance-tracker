// Defines authentication API endpoints (public - no auth needed)

const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const {
  validateRegister,
  validateLogin,
} = require("../middleware/validate.middleware");
/**
 * Public Authentication Routes
 * These routes do not require a JWT token as they are used to gain access.
 */

// POST /api/auth/register
// Endpoint to handle new user sign-ups and initial account creation
router.post("/register", validateRegister, authController.register);

// POST /api/auth/login
// Endpoint to verify credentials and issue a JWT for future requests
router.post("/login", validateLogin, authController.login);

module.exports = router;
