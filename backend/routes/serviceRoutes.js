const express = require("express");
const { getServices, createService, updateService, deleteService } = require("../controllers/serviceController");
const { authenticate } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");
const validateRequest = require("../validators/validateRequest");
const serviceValidator = require("../validators/serviceValidator");

const router = express.Router();

router.get("/", getServices);
router.post("/", authenticate, requireRole("admin", "super-admin"), serviceValidator, validateRequest, createService);
router.put("/:id", authenticate, requireRole("admin", "super-admin"), serviceValidator, validateRequest, updateService);
router.delete("/:id", authenticate, requireRole("admin", "super-admin"), deleteService);

module.exports = router;
