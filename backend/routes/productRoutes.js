const express = require("express");
const Product = require("../models/Product");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * POST /api/products
 * Create product – requires logged-in farmer
 */
router.post("/", protect, async (req, res) => {
  try {
    const {
      name,
      category,
      pricePerKg,
      availableQtyKg,
      isOrganic,
      expiryDate,
      description,
      imageUrl,
    } = req.body;

    if (!name || !category || !pricePerKg || !availableQtyKg) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const product = await Product.create({
      name,
      category,
      pricePerKg,
      availableQtyKg,
      isOrganic: isOrganic === true || isOrganic === "true",
      expiryDate: expiryDate || null,
      description,
      imageUrl,
      farmer: req.user ? req.user._id : null,
    });

    res.status(201).json(product);
  } catch (err) {
    console.error("Create product error:", err);
    res.status(500).json({ message: "Server error creating product" });
  }
});

/**
 * GET /api/products
 * Public – list all products
 */
router.get("/", async (req, res) => {
  try {
    const products = await Product.find()
      .populate("farmer", "name")
      .sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error("Get products error:", err);
    res.status(500).json({ message: "Server error fetching products" });
  }
});

/**
 * GET /api/products/mine
 * Logged-in farmer – list own products
 */
router.get("/mine", protect, async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(products);
  } catch (err) {
    console.error("Get my products error:", err);
    res.status(500).json({ message: "Server error fetching farmer products" });
  }
});

module.exports = router;
