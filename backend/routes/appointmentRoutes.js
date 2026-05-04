const express = require("express");
const {
  createAppointment,
  getPatientAppointments,
  getAdminAppointments,
  updateAppointmentStatus,
} = require("../controllers/appointmentController");
const { authenticate } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");
const validateRequest = require("../validators/validateRequest");
const { appointmentValidator, appointmentStatusValidator } = require("../validators/appointmentValidator");

const router = express.Router();

router.post("/", authenticate, requireRole("patient"), appointmentValidator, validateRequest, createAppointment);
router.get("/patient", authenticate, requireRole("patient"), getPatientAppointments);
router.get("/admin", authenticate, requireRole("admin", "super-admin"), getAdminAppointments);
router.patch("/:id/status", authenticate, requireRole("admin", "super-admin"), appointmentStatusValidator, validateRequest, updateAppointmentStatus);

module.exports = router;
