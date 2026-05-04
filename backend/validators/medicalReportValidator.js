const { body } = require("express-validator");

const medicalReportValidator = [
  body("reportTitle").trim().notEmpty().withMessage("Report title is required").escape(),
];

module.exports = medicalReportValidator;
