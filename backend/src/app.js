// Express application setup - registers middleware and routes
const express = require("express");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const recordRoutes = require("./routes/record.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const errorHandler = require("./middleware/error.middleware");
const cors = require("cors");
// Initialize the Express application instance
const app = express();

// --------- Global Middleware  ---------
app.use(cors());
app.use(express.json());

// Custom middleware for basic request logging (Method and URL)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ---------- Health Check ----------

// Root route to verify the API is alive and reachable
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Finance Dashboard API is running",
  });
});

// ---------- API Routes ----------
app.use("/api/auth", authRoutes); // Public routes (register, login)
app.use("/api/users", userRoutes); // Protected - Admin only
app.use("/api/records", recordRoutes); // Protected - Role based
app.use("/api/dashboard", dashboardRoutes); // Protected - Analyst/Admin only

// ---------- 404 Handler ----------

// Fallback middleware to catch requests that don't match any defined routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// ---------- Central Error Handler ----------

// Global error handling middleware
app.use(errorHandler);

module.exports = app;
