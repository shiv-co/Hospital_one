const { body } = require("express-validator");

const serviceValidator = [
  body("name").trim().notEmpty().withMessage("Service name is required").escape(),
  body("description").trim().notEmpty().withMessage("Service description is required").escape(),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("duration").isInt({ min: 1 }).withMessage("Duration must be at least 1 minute"),
];

module.exports = serviceValidator;
