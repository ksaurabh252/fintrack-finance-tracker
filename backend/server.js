// Import the required file
const app = require("./src/app");
const connectDB = require("./src/config/db");
// Load environment variables from .env file into process.env
require("dotenv").config();

const PORT = process.env.PORT || 5000;

/**
 * Initialization Logic:
 * 1. Attempt to connect to the MongoDB database.
 * 2. If successful, start the Express server and listen for requests.
 * 3. If connection fails, log the error and terminate the process.
 */
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    // Log the error and exit with a 'failure' status code (1)
    console.error("Failed to connect to database:", err.message);
    process.exit(1);
  });
