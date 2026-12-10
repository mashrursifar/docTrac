const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { z } = require("zod");

const User = require("../models/User");

const loginSchema = z.object({
    email: z.string().trim().email().max(254),
    password: z.string().min(1).max(128),
});
const sameSite = (process.env.COOKIE_SAME_SITE || "lax").toLowerCase();
const cookieSameSite = ["strict", "lax", "none"].includes(sameSite)
    ? sameSite
    : "lax";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" || cookieSameSite === "none",
    sameSite: cookieSameSite,
    maxAge: 24 * 60 * 60 * 1000,
    path: "/",
};

/**
 * @route POST /api/auth/login
 * @desc Login user and return JWT token
 * @access Public
 */
const login = async (req, res) => {
    try {
        const validation = loginSchema.safeParse(req.body);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validation.error.issues,
            });
        }

        const { email, password } = validation.data;

        const user = await User.findOne({
            email: email.toLowerCase().trim(),
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" },
        );

        res.cookie("token", token, cookieOptions);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Login failed",
        });
    }
};

/**
 * @route GET /api/auth/me
 * @desc Get current logged-in user
 * @access Private
 */
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found",
            });
        }

        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to fetch user",
        });
    }
};

/**
 * @route POST /api/auth/logout
 * @desc Logout user
 * @access Private
 */
const logout = (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: cookieOptions.secure,
        sameSite: cookieOptions.sameSite,
        path: "/",
    });

    return res.status(200).json({
        success: true,
        message: "Logout successful",
    });
};

module.exports = { login, getMe, logout };
