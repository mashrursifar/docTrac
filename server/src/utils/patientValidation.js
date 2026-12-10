const { z } = require("zod");

const patientSchema = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),

    age: z
        .number()
        .int("Age must be a whole number")
        .min(0, "Age cannot be negative")
        .max(150, "Enter a valid age"),

    gender: z.enum(["Male", "Female", "Other"]),

    phone: z.string().trim().min(7, "Enter a valid phone number"),

    condition: z.string().trim().min(2, "Patient condition is required"),

    doctor: z.string().regex(/^[a-f\d]{24}$/i, "Invalid doctor ID"),
});

module.exports = { patientSchema };
