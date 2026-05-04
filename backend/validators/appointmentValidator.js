const { body } = require("express-validator");
const mongoose = require("mongoose");
const Service = require("../models/Service");

const appointmentValidator = [
  body("serviceId")
    .trim()
    .notEmpty()
    .withMessage("Service is required")
    .custom(async (value) => {
      if (!mongoose.Types.ObjectId.isValid(value)) {
        throw new Error("Service id must be valid");
      }

      const service = await Service.findById(value);
      if (!service) {
        throw new Error("Selected service does not exist");
      }

      return true;
    }),
  body("appointmentDate").isISO8601().withMessage("Appointment date must be valid"),
  body("appointmentTime").trim().notEmpty().withMessage("Appointment time is required").escape(),
  body("symptoms").optional({ checkFalsy: true }).trim().escape(),
];

const appointmentStatusValidator = [
  body("status")
    .trim()
    .isIn(["pending", "approved", "completed"])
    .withMessage("Status must be pending, approved, or completed"),
];

module.exports = {
  appointmentValidator,
  appointmentStatusValidator,
};
