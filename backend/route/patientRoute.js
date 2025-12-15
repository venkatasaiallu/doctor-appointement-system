const express = require("express");
const moment = require("moment");

const { PatientModel } = require("../model/PatientModel");

const patientRoute = express.Router();
patientRoute.use(express.json());

// ================= REGISTER =================
patientRoute.post("/register", async (req, res) => {
    const { name, email, password, role, image } = req.body;

    const existingPatient = await PatientModel.findOne({ email: email.toLowerCase() });
    if (existingPatient) {
        return res.status(409).send({ message: "Already patient registered" });
    }

    try {
        const dateFormat = moment().format("D-MM-YYYY");
        const newPatient = new PatientModel({
            name,
            email: email.toLowerCase(),
            password,   // store plain text
            role,
            image,
            registeredDate: dateFormat
        });
        await newPatient.save();
        res.status(201).send({ message: "Patient Registered" });
    } catch (err) {
        res.status(500).send({ ERROR: err });
    }
});

// ================= LOGIN =================
patientRoute.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const patient = await PatientModel.findOne({ email: email.toLowerCase(), password });
    if (!patient) {
        return res.status(404).send({ message: "No user found" });
    }

    return res.status(200).send({
        message: "Login successful",
        name: patient.name,
        email: patient.email,
        id: patient._id
    });
    
});

module.exports = { patientRoute };
