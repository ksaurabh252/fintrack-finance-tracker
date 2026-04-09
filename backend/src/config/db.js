const mongoose = require("mongoose");

// Load environment variables
require("dotenv").config();

/**
 * Establishes a connection to MongoDB.
 * Uses the MONGODB_URI defined in the .env file.
 */
const connectDB = async () => {
  try {
    // Connect to the database using the URI from environment variables
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`MongoDB Connected`);
  } catch (error) {
    // Log the specific error message if the connection fails
    console.error(`MongoDB connection error: ${error.message}`);
    throw error;
  }
};

// Export the function to be used in the main server entry point
module.exports = connectDB;
