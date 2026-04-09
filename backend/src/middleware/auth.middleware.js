// Verifies JWT token from Authorization header
// Attaches decoded user info to req.user for downstream use

const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const { sendError } = require("../utils/apiResponse");
require("dotenv").config();

/**
 * Authentication Middleware
 * 1. Checks for a Bearer token in the Authorization header
 * 2. Decodes and verifies the JWT
 * 3. Validates the user exists and is active in the DB
 */
const authenticate = async (req, res, next) => {
  try {
    // 1. Get token from Authorization header (Format: Bearer <token>)
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return sendError(res, 401, "Access denied. No token provided.");
    }

    // Extract the actual string after "Bearer "
    const token = authHeader.split(" ")[1];

    if (!token) {
      return sendError(res, 401, "Access denied. No token provided.");
    }

    // 2. Verify the token using the secret key
    // This throws an error if the token is tampered with or expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Database Check: Ensure the user linked to this token wasn't deleted
    // .select("-password") ensures we don't carry the hashed password in the request object
    const user = await User.findOne({
      _id: decoded.id,
      isDeleted: false,
    }).select("-password");

    if (!user) {
      return sendError(res, 401, "User not found. Token is invalid.");
    }

    // 4. Status Check: Block users who have been deactivated by an admin
    if (user.status === "inactive") {
      return sendError(res, 403, "Account is inactive. Contact admin.");
    }

    // 5. Success: Attach the full user document to the request object (req.user)
    // This allows subsequent controllers to know exactly who is making the request
    req.user = user;
    next();
  } catch (error) {
    // Handle specific JWT library errors for better client-side feedback
    if (error.name === "JsonWebTokenError") {
      return sendError(res, 401, "Invalid token.");
    }

    if (error.name === "TokenExpiredError") {
      return sendError(res, 401, "Token has expired. Please login again.");
    }

    // Pass unexpected technical errors to the global error handler
    next(error);
  }
};

module.exports = authenticate;
