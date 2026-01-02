const express = require("express");
const router = express.Router();

const { getFinanceDashboard } = require("../controllers/adminController");
const { protect, requireRole } = require("../middleware/authMiddleware");

router.get("/finance", protect, requireRole("admin"), getFinanceDashboard);

module.exports = router;
