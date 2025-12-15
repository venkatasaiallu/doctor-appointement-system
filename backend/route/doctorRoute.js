const express = require("express");
const moment = require("moment");

const { DoctorModel } = require("../model/DoctorModel");

const doctorRoute = express.Router();
doctorRoute.use(express.json());

// ================= REGISTER =================
doctorRoute.post("/register", async (req, res) => {
    const { name, email, password, role, specialization, image } = req.body;

    const existingDoctor = await DoctorModel.findOne({ email: email.toLowerCase() });
    if (existingDoctor) {
        return res.status(409).send({ message: "Already doctor registered" });
    }

    try {
        const dateFormat = moment().format("D-MM-YYYY");
        const newDoctor = new DoctorModel({
            name,
            email: email.toLowerCase(),
            password, // store plain text
            role,
            specialization,
            image,
            registeredDate: dateFormat
        });
        await newDoctor.save();
        res.status(201).send({ message: "Doctor Registered" });
    } catch (err) {
        res.status(500).send({ ERROR: err });
    }
});

// ================= LOGIN =================
doctorRoute.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const doctor = await DoctorModel.findOne({ email: email.toLowerCase(), password });
    if (!doctor) {
        return res.status(404).send({ message: "No user found" });
    }

    res.status(200).send({
        message: "Login successful",
        name: doctor.name,
        email: doctor.email,
        id: doctor._id
    });
});
doctorRoute.get("/all", async (req, res) => {
    try {
        const doctors = await DoctorModel.find();
        res.status(200).send({ Doctors: doctors });
    } catch (err) {
        res.status(500).send({ ERROR: err });
    }
});

module.exports = { doctorRoute };
