// backend/route/adminRoute.js
const express = require("express");
const bcrypt = require("bcrypt");
const { AdminModel } = require("../model/AdminModel");

const adminRoute = express.Router();
adminRoute.use(express.json());

// Register admin
adminRoute.post("/register", async (req, res) => {
    const { name, email, password, image } = req.body;

    try {
        const existingAdmin = await AdminModel.findOne({ email: email.trim().toLowerCase() });
        if (existingAdmin) return res.status(409).send({ message: "Admin already registered" });

        const hash = await bcrypt.hash(password, 5);
        const admin = new AdminModel({
            name,
            email: email.trim().toLowerCase(),
            password: hash,
            image
        });
        await admin.save();
        res.status(201).send({ message: "Admin registered successfully" });
    } catch (err) {
        res.status(500).send({ ERROR: err });
    }
});

// Login admin
adminRoute.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        const admin = await AdminModel.findOne({ email: email.trim().toLowerCase() });
        if (!admin) return res.status(404).send({ message: "No user found" });

        const match = await bcrypt.compare(password, admin.password);
        if (!match) return res.status(401).send({ message: "Invalid credentials" });

        res.status(200).send({
            message: "Login successful",
            name: admin.name,
            email: admin.email,
            id: admin._id
        });
    } catch (err) {
        res.status(500).send({ ERROR: err });
    }
});

module.exports = { adminRoute };
