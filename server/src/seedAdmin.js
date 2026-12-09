
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("./config/config");
const User = require("./models/User");

const seedAdmin = async () => {
    try {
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
    } finally {
        await mongoose.connection.close();
    }
};

seedAdmin();
