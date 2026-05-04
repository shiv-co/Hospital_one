const express = require("express");
const {
  createMedicalRecord,
  getPatientMedicalRecords,
  getMedicalRecordsByPatient,
} = require("../controllers/medicalRecordController");
const { authenticate } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");
const validateRequest = require("../validators/validateRequest");
const medicalRecordValidator = require("../validators/medicalRecordValidator");

const router = express.Router();

router.get("/patient", authenticate, requireRole("patient"), getPatientMedicalRecords);
router.post("/", authenticate, requireRole("admin", "super-admin"), medicalRecordValidator, validateRequest, createMedicalRecord);
router.get("/:patientId", authenticate, requireRole("admin", "super-admin"), getMedicalRecordsByPatient);

module.exports = router;
