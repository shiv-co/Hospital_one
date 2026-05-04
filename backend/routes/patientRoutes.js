const express = require("express");
const { signupPatient, loginPatient, getPatientProfile } = require("../controllers/patientController");
const { authenticate } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");
const validateRequest = require("../validators/validateRequest");
const { patientSignupValidator, patientLoginValidator } = require("../validators/patientValidator");

const router = express.Router();

router.post("/signup", patientSignupValidator, validateRequest, signupPatient);
router.post("/login", patientLoginValidator, validateRequest, loginPatient);
router.get("/profile", authenticate, requireRole("patient"), getPatientProfile);

module.exports = router;
