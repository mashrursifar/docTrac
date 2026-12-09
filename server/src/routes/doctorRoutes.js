const express = require("express");

const {
    createDoctor,
    getDoctors,
    getDoctorById,
    getDoctorPatients,
} = require("../controllers/doctorController");


const router = express.Router();

// All doctor routes require admin authentication
// router.use(protect, adminOnly);

// GET /api/doctors
router.get("/", getDoctors);

// POST /api/doctors
router.post("/", createDoctor);

// GET /api/doctors/:id/patients
router.get("/:id/patients", getDoctorPatients);

// GET /api/doctors/:id
router.get("/:id", getDoctorById);

module.exports = router;
