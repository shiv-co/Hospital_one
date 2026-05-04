const express = require("express");
const {
  uploadMedicalReport,
  getPatientReports,
  getAdminReports,
  accessMedicalReportFile,
} = require("../controllers/medicalReportController");
const { authenticate } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");
const { reportUpload } = require("../middleware/uploadMiddleware");
const validateRequest = require("../validators/validateRequest");
const medicalReportValidator = require("../validators/medicalReportValidator");

const router = express.Router();

router.post("/upload", authenticate, requireRole("patient"), reportUpload.single("report"), medicalReportValidator, validateRequest, uploadMedicalReport);
router.get("/patient", authenticate, requireRole("patient"), getPatientReports);
router.get("/admin", authenticate, requireRole("admin", "super-admin"), getAdminReports);
router.get("/file/:filename", authenticate, accessMedicalReportFile);

module.exports = router;
