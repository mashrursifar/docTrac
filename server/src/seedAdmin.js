
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("./config/config");
const User = require("./models/User");

const seedAdmin = async () => {
    try {
        const requiredEnvironment = [
            "MONGODB_URI",
            "ADMIN_NAME",
            "ADMIN_EMAIL",
            "ADMIN_PASSWORD",
        ];
        const missingEnvironment = requiredEnvironment.filter(
            (name) => !process.env[name]?.trim()
        );

        if (missingEnvironment.length > 0) {
            throw new Error(
                `Missing required environment variables: ${missingEnvironment.join(", ")}`
            );
        }

        await connectDB();

        const email = process.env.ADMIN_EMAIL.toLowerCase();

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log("Admin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            12
        );

        await User.create({
            name: process.env.ADMIN_NAME,
            email,
            password: hashedPassword,
            role: "admin",
        });

        console.log("Admin created successfully");
    } catch (error) {
        console.error("Admin seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

seedAdmin();
