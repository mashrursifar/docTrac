const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const { patientSchema } = require("../utils/patientValidation");
const { parseDhakaDate } = require("../utils/dateUtils");

// CREATE PATIENT
const createPatient = async (req, res) => {
    try {
        const validatedData = patientSchema.parse(req.body);

        // Check whether the doctor exists
        const doctorExists = await Doctor.findById(validatedData.doctor);

        if (!doctorExists) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        const patient = await Patient.create(validatedData);

        return res.status(201).json({
            success: true,
            message: "Patient created successfully",
            data: patient,
        });
    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: error.issues,
            });
        }

        console.error("Create patient error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to create patient",
        });
    }
};

// GET ALL PATIENTS
const getPatients = async (req, res) => {
    try {
        const {
            search,
            condition,
            doctor,
            startDate,
            endDate,
            page = 1,
            limit = 10,
        } = req.query;

        const currentPage = Number(page);
        if (!Number.isSafeInteger(currentPage) || currentPage < 1 || currentPage > 10000) {
            return res.status(400).json({
                success: false,
                message: "Page must be an integer between 1 and 10000",
            });
        }
        const requestedLimit = Number(limit);
        if (!Number.isSafeInteger(requestedLimit) || requestedLimit < 1) {
            return res.status(400).json({
                success: false,
                message: "Limit must be a positive integer",
            });
        }
        const pageSize = Math.min(100, requestedLimit);

        const query = {};

        // Search by patient name or phone
        if (search?.trim()) {
            const escapedSearch = search
                .trim()
                .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            const searchRegex = new RegExp(escapedSearch, "i");

            query.$or = [
                { name: searchRegex },
                { phone: searchRegex },
                { condition: searchRegex },
            ];
        }

        // Filter by condition
        if (condition) {
            query.condition = {
                $regex: condition.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                $options: "i",
            };
        }

        // Filter by doctor
        if (doctor) {
            if (!/^[a-f\d]{24}$/i.test(doctor)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid doctor ID",
                });
            }

            query.doctor = doctor;
        }

        // Date-wise filtering
        if (startDate || endDate) {
            query.createdAt = {};

            if (startDate) {
                const start = parseDhakaDate(startDate);

                if (!start) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid start date",
                    });
                }

                query.createdAt.$gte = start;
            }

            if (endDate) {
                const end = parseDhakaDate(endDate, true);

                if (!end) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid end date",
                    });
                }

                query.createdAt.$lte = end;
            }

            if (
                query.createdAt.$gte &&
                query.createdAt.$lte &&
                query.createdAt.$gte > query.createdAt.$lte
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Start date cannot be after end date",
                });
            }
        }

        const skip = (currentPage - 1) * pageSize;

        const [patients, totalRecords] = await Promise.all([
            Patient.find(query)
                .populate("doctor", "name specialization hospital")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(pageSize)
                .lean(),

            Patient.countDocuments(query),
        ]);

        return res.status(200).json({
            success: true,
            data: patients,
            pagination: {
                currentPage,
                totalPages: Math.ceil(totalRecords / pageSize),
                totalRecords,
                limit: pageSize,
            },
        });
    } catch (error) {
        console.error("Get patients error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch patients",
        });
    }
};


// UPDATE PATIENT
const updatePatient = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[a-f\d]{24}$/i.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid patient ID",
            });
        }

        // Validate updated data
        const validatedData = patientSchema.parse(req.body);

        // Check whether the assigned doctor exists
        const doctorExists = await Doctor.findById(validatedData.doctor);

        if (!doctorExists) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        const patient = await Patient.findByIdAndUpdate(
            id,
            validatedData,
            {
                new: true,
                runValidators: true,
            }
        ).populate("doctor", "name specialization hospital");

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Patient updated successfully",
            data: patient,
        });
    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: error.issues,
            });
        }

        console.error("Update patient error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to update patient",
        });
    }
};


// DELETE PATIENT
const deletePatient = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[a-f\d]{24}$/i.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid patient ID",
            });
        }

        const patient = await Patient.findByIdAndDelete(id);

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Patient deleted successfully",
        });
    } catch (error) {
        console.error("Delete patient error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete patient",
        });
    }
};


module.exports = {
    createPatient,
    getPatients,
    updatePatient,
    deletePatient
};
