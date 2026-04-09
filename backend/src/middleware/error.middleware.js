// Central error handling middleware
// Catches all errors thrown in controllers/services and sends consistent response

const errorHandler = (err, req, res, next) => {
  // Log error for debugging (only in development)
  if (process.env.NODE_ENV === "development") {
    console.error("Error:", err.message);
    console.error("Stack:", err.stack);
  }

  // ---------- Mongoose Validation Error ----------
  // Happens when schema validation fails (e.g., required fields, enum mismatch)
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({
      success: false,
      message: messages.join(". "),
    });
  }

  // ---------- Mongoose Duplicate Key Error ----------
  // Happens when unique field (like email) already exists
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      success: false,
      message: `${field} already exists`,
    });
  }

  // ---------- Mongoose Cast Error ----------
  // Happens when an invalid ObjectId is passed
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: `Invalid ${err.path}: ${err.value}`,
    });
  }

  // ---------- Custom Errors from Services ----------
  // Errors we throw manually with a statusCode property
  if (err.statusCode) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  // ---------- Default Server Error ----------
  // Anything unexpected
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

module.exports = errorHandler;
