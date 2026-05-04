const express = require("express");
const { signupAdmin, loginAdmin } = require("../controllers/adminController");
const validateRequest = require("../validators/validateRequest");
const { adminSignupValidator, adminLoginValidator } = require("../validators/adminValidator");

const router = express.Router();

router.post("/signup", adminSignupValidator, validateRequest, signupAdmin);
router.post("/login", adminLoginValidator, validateRequest, loginAdmin);

module.exports = router;
