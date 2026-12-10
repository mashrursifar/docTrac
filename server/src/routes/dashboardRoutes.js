const express = require("express");
const router = express.Router();

const {
    getDashboardStats,
    getPatientsPerDoctor,
    getRegistrations,
} = require("../controllers/dashboardController");

router.get("/stats", getDashboardStats);
router.get("/patients-per-doctor", getPatientsPerDoctor);
router.get("/registrations", getRegistrations);

module.exports = router;
