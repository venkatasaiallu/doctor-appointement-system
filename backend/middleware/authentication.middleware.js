const jwt = require("jsonwebtoken");
const fs = require("fs");
require("dotenv").config();

const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).send({ message: "Please login again" });
    }

    const token = authHeader.split(" ")[1] || authHeader;

    const blacklistedData = JSON.parse(
        fs.readFileSync("./blacklist.json", "utf-8")
    );

    if (blacklistedData.includes(token)) {
        return res.status(401).send({ message: "Please login again" });
    }

    try {
        const decoded = jwt.verify(token, process.env.key);
        req.body.userID = decoded.patientID || decoded.doctorID;
        next();
    } catch (err) {
        return res.status(401).send({ message: "Invalid or expired token" });
    }
};

module.exports = { authenticate };
