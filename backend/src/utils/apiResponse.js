// Utility functions to standardize the JSON structure of all API responses

/**
 * Send a success response
 * Formats a standardized JSON object for successful operations.
 * * @param {object} res - Express response object
 * @param {number} statusCode - HTTP status code (e.g., 200, 201)
 * @param {string} message - Human-readable success message
 * @param {object|array} data - The actual payload to send to the client
 */
const sendSuccess = (res, statusCode, message, data = null) => {
  const response = {
    success: true,
    message,
  };

  // Only attach the data property if there is actual content to send
  if (data !== null) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
};

/**
 * Send an error response
 * Formats a standardized JSON object for failed operations.
 * * @param {object} res - Express response object
 * @param {number} statusCode - HTTP status code (e.g., 400, 404, 500)
 * @param {string} message - Explanation of why the request failed
 */
const sendError = (res, statusCode, message) => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = {
  sendSuccess,
  sendError,
};
