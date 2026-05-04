const { body } = require("express-validator");

const patientSignupValidator = [
  body("name").trim().notEmpty().withMessage("Patient name is required").escape(),
  body("email").trim().isEmail().withMessage("Valid patient email is required").normalizeEmail(),
  body("phone").trim().isMobilePhone("any").withMessage("Valid phone number is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
  body("dateOfBirth").isISO8601().withMessage("Date of birth must be a valid date"),
  body("gender").isIn(["male", "female", "other", "prefer-not-to-say"]).withMessage("Gender must be valid"),
];

const patientLoginValidator = [
  body("email").trim().isEmail().withMessage("Valid patient email is required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
];

module.exports = {
  patientSignupValidator,
  patientLoginValidator,
};
