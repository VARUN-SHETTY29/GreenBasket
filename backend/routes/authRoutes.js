const express = require("express");
const { getRecommendations, getExpiringSoon } = require("../controllers/aiController");

const router = express.Router();

// NOTE: all /api/ai/* are protected by `protect` in server.js

// Any logged-in user: AI product recommendations
router.get("/recommendations", getRecommendations);

// Only farmer/admin: expiring soon (check role inside handler)
router.get("/expiring-soon", (req, res, next) => {
  if (req.user && (req.user.role === "farmer" || req.user.role === "admin")) {
    return getExpiringSoon(req, res);
  }
  return res.status(403).json({ message: "Forbidden: only farmer or admin can access this" });
});

module.exports = router;
