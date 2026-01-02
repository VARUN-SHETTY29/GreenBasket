const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

/**
 * GET /api/ai/recommendations
 * Simple AI-ish recommendation: newest + organic first
 */
router.get("/recommendations", async (req, res) => {
  try {
    const products = await Product.find()
      .sort({ isOrganic: -1, createdAt: -1 })
      .limit(10)
      .populate("farmer", "name");
    res.json({ products });
  } catch (err) {
    console.error("AI recommendations error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * GET /api/ai/expiring-soon
 * Products where expiryDate is within next 3 days (or past)
 */
router.get("/expiring-soon", async (req, res) => {
  try {
    const now = new Date();
    const soon = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

    const products = await Product.find({
      expiryDate: { $ne: null, $lte: soon },
    })
      .sort({ expiryDate: 1 })
      .populate("farmer", "name");

    res.json({ products });
  } catch (err) {
    console.error("AI expiring error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
