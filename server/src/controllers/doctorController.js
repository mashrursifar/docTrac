
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const { doctorSchema } = require("../utils/doctorValidation");
const { parseDhakaDate } = require("../utils/dateUtils");

// CREATE DOCTOR
const createDoctor = async (req, res) => {
    try {
        const validatedData = doctorSchema.parse(req.body);

        const doctor = await Doctor.create(validatedData);

        return res.status(201).json({
            success: true,
            message: "Doctor created successfully",
            data: doctor,
        });
    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: error.issues,
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A doctor with this email already exists",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create doctor",
        });
    }
};

// GET ALL DOCTORS
const getDoctors = async (req, res) => {
    try {
        const {
            search,
            specialization,
            hospital,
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

        // Search by name, email, hospital or specialization
        if (search?.trim()) {
            const escapedSearch = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            const searchRegex = new RegExp(escapedSearch, "i");

            query.$or = [
                { name: searchRegex },
                { email: searchRegex },
                { hospital: searchRegex },
                { specialization: searchRegex },
            ];
        }

        // Specialization filter
        if (specialization) {
            query.specialization = specialization;
        }

        // Hospital filter
        if (hospital) {
            query.hospital = hospital;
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

        // Fetch records and count in parallel
        const [doctors, totalRecords] = await Promise.all([
            Doctor.find(query)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(pageSize)
                .lean(),

            Doctor.countDocuments(query),
        ]);

        return res.status(200).json({
            success: true,
            data: doctors,
            pagination: {
                currentPage,
                totalPages: Math.ceil(totalRecords / pageSize),
                totalRecords,
                limit: pageSize,
            },
        });
    } catch (error) {
        console.error("Get doctors error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch doctors",
        });
    }
};

// GET SINGLE DOCTOR
const getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id).lean();

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: doctor,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid doctor ID",
        });
    }
};

// GET PATIENTS BELONGING TO A DOCTOR
const getDoctorPatients = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[a-f\d]{24}$/i.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid doctor ID",
            });
        }

        const currentPage = Number(req.query.page || 1);
        const requestedLimit = Number(req.query.limit || 10);
        if (
            !Number.isSafeInteger(currentPage) ||
            currentPage < 1 ||
            currentPage > 10000
        ) {
            return res.status(400).json({
                success: false,
                message: "Page must be an integer between 1 and 10000",
            });
        }
        if (!Number.isSafeInteger(requestedLimit) || requestedLimit < 1) {
            return res.status(400).json({
                success: false,
                message: "Limit must be a positive integer",
            });
        }
        const pageSize = Math.min(100, requestedLimit);

        const doctor = await Doctor.findById(id).select("_id name");
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        const [patients, totalRecords] = await Promise.all([
            Patient.find({ doctor: id })
                .populate("doctor", "name specialization")
                .sort({ createdAt: -1 })
                .skip((currentPage - 1) * pageSize)
                .limit(pageSize)
                .lean(),
            Patient.countDocuments({ doctor: id }),
        ]);

        return res.status(200).json({
            success: true,
            doctor,
            data: patients,
            pagination: {
                currentPage,
                totalPages: Math.ceil(totalRecords / pageSize),
                totalRecords,
                limit: pageSize,
            },
        });
    } catch (error) {
        console.error("Get doctor patients error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch doctor patients",
        });
    }
};

// UPDATE DOCTOR
const updateDoctor = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[a-f\d]{24}$/i.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid doctor ID",
            });
        }

        const validatedData = doctorSchema.parse(req.body);

        const doctor = await Doctor.findByIdAndUpdate(id, validatedData, {
            new: true,
            runValidators: true,
        });

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Doctor updated successfully",
            data: doctor,
        });
    } catch (error) {
        if (error.name === "ZodError") {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: error.issues,
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A doctor with this email already exists",
            });
        }

        console.error("Update doctor error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to update doctor",
        });
    }
};

// DELETE DOCTOR
const deleteDoctor = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[a-f\d]{24}$/i.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid doctor ID",
            });
        }

        const doctor = await Doctor.findById(id);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            });
        }

        const assignedPatientsCount = await Patient.countDocuments({ doctor: id });

        if (assignedPatientsCount > 0) {
            return res.status(409).json({
                success: false,
                message: `Cannot delete doctor with ${assignedPatientsCount} assigned patient(s). Please reassign or remove them first.`,
            });
        }

        await Doctor.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Doctor deleted successfully",
        });
    } catch (error) {
        console.error("Delete doctor error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete doctor",
        });
    }
};

module.exports = {
    createDoctor,
    getDoctors,
    getDoctorById,
    getDoctorPatients,
    updateDoctor,
    deleteDoctor,
};
