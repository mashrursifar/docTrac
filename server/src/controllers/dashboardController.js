const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const {
    addCalendarDays,
    formatDateKey,
    formatMonthKey,
    getDhakaDateParts,
    getDhakaMidnightUtc,
} = require("../utils/dateUtils");

const getDashboardStats = async (req, res) => {
    try {
        const now = new Date();
        const today = getDhakaDateParts(now);
        const startOfMonth = getDhakaMidnightUtc({
            year: today.year,
            month: today.month,
            day: 1,
        });

        const [totalDoctors, totalPatients, patientsThisMonth] =
            await Promise.all([
                Doctor.countDocuments(),
                Patient.countDocuments(),
                Patient.countDocuments({ createdAt: { $gte: startOfMonth } }),
            ]);

        return res.status(200).json({
            success: true,
            data: { totalDoctors, totalPatients, patientsThisMonth },
        });
    } catch (error) {
        console.error("Get dashboard stats error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics",
        });
    }
};

const getPatientsPerDoctor = async (req, res) => {
    try {
        const data = await Doctor.aggregate([
            {
                $lookup: {
                    from: "patients",
                    localField: "_id",
                    foreignField: "doctor",
                    pipeline: [{ $count: "totalPatients" }],
                    as: "patientCount",
                },
            },
            {
                $project: {
                    _id: 0,
                    doctorId: "$_id",
                    doctorName: "$name",
                    specialization: 1,
                    totalPatients: {
                        $ifNull: [
                            { $arrayElemAt: ["$patientCount.totalPatients", 0] },
                            0,
                        ],
                    },
                },
            },
            { $sort: { totalPatients: -1, doctorName: 1 } },
        ]);

        return res.status(200).json({ success: true, data });
    } catch (error) {
        console.error("Get patients per doctor error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch patients per doctor",
        });
    }
};

const getRegistrations = async (req, res) => {
    try {
        const { period = "week" } = req.query;
        if (!["week", "month", "year"].includes(period)) {
            return res.status(400).json({
                success: false,
                message: "Period must be week, month, or year",
            });
        }

        const now = new Date();
        const today = getDhakaDateParts(now);
        const firstDay = period === "week" ? -6 : period === "month" ? -29 : 0;
        const startDate = period === "year"
            ? getDhakaMidnightUtc({ year: today.year, month: 1, day: 1 })
            : getDhakaMidnightUtc(addCalendarDays(today, firstDay));
        const dateFormat = period === "year" ? "%Y-%m" : "%Y-%m-%d";

        const grouped = await Patient.aggregate([
            { $match: { createdAt: { $gte: startDate, $lte: now } } },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: dateFormat,
                            date: "$createdAt",
                            timezone: "Asia/Dhaka",
                        },
                    },
                    totalPatients: { $sum: 1 },
                },
            },
            { $sort: { _id: 1 } },
            { $project: { _id: 0, date: "$_id", totalPatients: 1 } },
        ]);

        const totalsByDate = new Map(
            grouped.map(({ date, totalPatients }) => [date, totalPatients])
        );
        const buckets = [];

        if (period === "year") {
            for (let month = 1; month <= today.month; month += 1) {
                const date = formatMonthKey({ year: today.year, month });
                buckets.push({ date, totalPatients: totalsByDate.get(date) || 0 });
            }
        } else {
            const numberOfDays = period === "week" ? 7 : 30;
            for (let offset = -(numberOfDays - 1); offset <= 0; offset += 1) {
                const date = formatDateKey(addCalendarDays(today, offset));
                buckets.push({ date, totalPatients: totalsByDate.get(date) || 0 });
            }
        }

        return res.status(200).json({ success: true, period, data: buckets });
    } catch (error) {
        console.error("Get registration statistics error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch registration statistics",
        });
    }
};

module.exports = {
    getDashboardStats,
    getPatientsPerDoctor,
    getRegistrations,
};
