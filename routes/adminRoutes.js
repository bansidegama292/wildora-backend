
import express from "express";
import Admin from "../models/admins.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// ADD ADMIN API
router.post("/register", async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        if (!name || !email || !password || !phone) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingAdmin = await Admin.findOne({
            email: normalizedEmail
        });

        if (existingAdmin) {
            return res.status(400).json({
                message: "Admin already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newAdmin = new Admin({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            phone
        });

        await newAdmin.save();

        res.status(201).json({
            message: "Admin Added Successfully"
        });

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            message: "Server Error"
        });
    }
});

export default router;
