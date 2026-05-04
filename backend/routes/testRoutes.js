const express = require("express");
const { renderDashboard, runApiTests } = require("../controllers/testController");

const router = express.Router();

router.get("/run", runApiTests);
router.get("/dashboard", renderDashboard);

module.exports = router;
