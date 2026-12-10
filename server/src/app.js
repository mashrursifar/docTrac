const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const patientRoutes = require("./routes/patientRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const { protect, adminOnly } = require("./middleware/authMiddleware");

// Middleware
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:3000",
        credentials: true,
    }),
);

// API responses can contain private patient and account data. Keep intermediaries
// and browsers from caching them, including when Vercel proxies requests to Render.
app.use("/api", (req, res, next) => {
    res.set("Cache-Control", "private, no-store");
    next();
});

app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//Auth Routes
app.use("/api/auth", authRoutes);

// Doctor  & All doctor routes require admin authentication
app.use("/api/doctors", protect, adminOnly, doctorRoutes);

// Patients & All doctor routes require admin authentication
app.use("/api/patients", protect, adminOnly, patientRoutes);

// Dashboard routes require admin authentication
app.use("/api/dashboard", protect, adminOnly, dashboardRoutes);

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Doctor Tracker API is running",
    });
});

// Keep unknown paths and unsupported HTTP methods on the API's JSON response format.
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

module.exports = app;
