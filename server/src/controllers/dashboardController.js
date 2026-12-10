const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");

 /**
 * @description Get dashboard summary statistics
 * @route GET /api/dashboard/stats
 */
const getDashboardStats = async (req, res) => {
    try {
        const now = new Date();

        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        const [totalDoctors, totalPatients, patientsThisMonth] =
            await Promise.all([
                Doctor.countDocuments(),
                Patient.countDocuments(),
                Patient.countDocuments({
                    createdAt: { $gte: startOfMonth },
                }),
            ]);

        res.status(200).json({
            success: true,
            data: {
                totalDoctors,
                totalPatients,
                patientsThisMonth,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics",
            error: error.message,
        });
    }
};

/**
 * @description Get the number of patients per doctor
 * @route GET /api/dashboard/patients-per-doctor
 */
const getPatientsPerDoctor = async (req, res) => {
    try {
        const data = await Patient.aggregate([
            {
                $group: {
                    _id: "$doctor",
                    totalPatients: { $sum: 1 },
                },
            },
            {
                $lookup: {
                    from: "doctors",
                    localField: "_id",
                    foreignField: "_id",
                    as: "doctor",
                },
            },
            {
                $unwind: {
                    path: "$doctor",
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $project: {
                    _id: 0,
                    doctorId: "$_id",
                    doctorName: {
                        $ifNull: ["$doctor.name", "Unassigned"],
                    },
                    specialization: "$doctor.specialization",
                    totalPatients: 1,
                },
            },
            {
                $sort: { totalPatients: -1 },
            },
        ]);

        res.status(200).json({
            success: true,
            data,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch patients per doctor",
            error: error.message,
        });
    }
};

/**
 * @description Get patient registration trends
 * @route GET /api/dashboard/registrations
 */
const getRegistrations = async (req, res) => {
    try {
        const { period = "week" } = req.query;

        const formats = {
            week: "%Y-%m-%d",
            month: "%Y-%m-%d",
            year: "%Y-%m",
        };

        if (!formats[period]) {
            return res.status(400).json({
                success: false,
                message: "Period must be week, month, or year",
            });
        }

        const now = new Date();
        let startDate = new Date(now);

        if (period === "week") {
            startDate.setDate(now.getDate() - 6);
        } else if (period === "month") {
            startDate.setDate(now.getDate() - 29);
        } else {
            startDate = new Date(now.getFullYear(), 0, 1);
        }

        const data = await Patient.aggregate([
            {
                $match: {
                    createdAt: { $gte: startDate, $lte: now },
                },
            },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: formats[period],
                            date: "$createdAt",
                            timezone: "Asia/Dhaka",
                        },
                    },
                    totalPatients: { $sum: 1 },
                },
            },
            {
                $sort: { _id: 1 },
            },
            {
                $project: {
                    _id: 0,
                    date: "$_id",
                    totalPatients: 1,
                },
            },
        ]);

        res.status(200).json({
            success: true,
            period,
            data,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch registration statistics",
            error: error.message,
        });
    }
};

module.exports = {
    getDashboardStats,
    getPatientsPerDoctor,
    getRegistrations,
};
