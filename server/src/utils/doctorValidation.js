const { z } = require("zod");

const doctorSchema = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),
    specialization: z.string().trim().min(2, "Specialization is required"),
    hospital: z.string().trim().min(2, "Hospital is required"),
    phone: z.string().trim().min(7, "Enter a valid phone number"),
    email: z.string().trim().email("Enter a valid email"),
});

module.exports = { doctorSchema };
