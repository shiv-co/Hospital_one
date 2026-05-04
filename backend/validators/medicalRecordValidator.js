const { body } = require("express-validator");
const mongoose = require("mongoose");
const Patient = require("../models/Patient");

const medicalRecordValidator = [
  body("patientId")
    .trim()
    .notEmpty()
    .withMessage("Patient id is required")
    .custom(async (value) => {
      if (!mongoose.Types.ObjectId.isValid(value)) {
        throw new Error("Patient id must be valid");
      }

      const patient = await Patient.findById(value);
      if (!patient) {
        throw new Error("Patient does not exist");
      }

      return true;
    }),
  body("doctorNotes").optional({ checkFalsy: true }).trim().escape(),
  body("diagnosis").trim().notEmpty().withMessage("Diagnosis is required").escape(),
  body("prescription").optional({ checkFalsy: true }).trim().escape(),
  body("visitDate").isISO8601().withMessage("Visit date must be valid"),
];

module.exports = medicalRecordValidator;
