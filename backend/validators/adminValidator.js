const { body } = require("express-validator");

const adminSignupValidator = [
  body("name").trim().notEmpty().withMessage("Admin name is required").escape(),
  body("email").trim().isEmail().withMessage("Valid admin email is required").normalizeEmail(),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
  body("role").optional().isIn(["admin", "super-admin"]).withMessage("Role must be admin or super-admin"),
];

const adminLoginValidator = [
  body("email").trim().isEmail().withMessage("Valid admin email is required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
];

module.exports = {
  adminSignupValidator,
  adminLoginValidator,
};
