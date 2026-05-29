const express = require("express");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const AppError = require("./utils/AppError");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Security and Utility Middlewares
app.use(helmet()); // sets secure HTTP Headers
app.use(express.json({ limit: "10kb" })); // parse JSON body, limit size
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health Check
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "Job Board API is running!" });
});

// Routes
app.use("/api/v1/auth", authRoutes);

// Unmatched Routes
app.all("*splat", (req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

// Global Error Handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({ message: err.message });
});

module.exports = app;
