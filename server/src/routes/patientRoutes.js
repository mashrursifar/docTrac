
const express = require("express");

const {
    createPatient,
    getPatients,
    updatePatient,
    deletePatient,
} = require("../controllers/patientController");


const router = express.Router();

// GET /api/patients
router.get("/", getPatients);

// POST /api/patients
router.post("/", createPatient);

// PUT /api/patients/:id
router.put("/:id", updatePatient);

// DELETE /api/patients/:id
router.delete("/:id", deletePatient);

module.exports = router;
