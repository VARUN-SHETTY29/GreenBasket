const Product = require("../models/Product");
const Order = require("../models/Order");

exports.getRecommendations = async (req, res) => {
  try {
    // Very simple "AI": sort by recent orders + not expired
    const now = new Date();

    const products = await Product.find({
      $or: [{ expiryDate: null }, { expiryDate: { $gte: now } }],
    }).sort({ createdAt: -1 });

    // if logged-in user is customer, we could use their history later
    // For now, just send top 6 "fresh" products.
    const top = products.slice(0, 6);

    res.json({
      source: "simple-AI",
      message: "Recommended fresh products based on availability & recency.",
      products: top,
    });
  } catch (err) {
    console.error("AI recommendations error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getExpiringSoon = async (req, res) => {
  try {
    const now = new Date();
    const inTwoDays = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);

    const products = await Product.find({
      expiryDate: { $gte: now, $lte: inTwoDays },
    }).sort({ expiryDate: 1 });

    res.json({
      source: "simple-AI",
      message: "Products that may lead to wastage if not sold soon.",
      products,
    });
  } catch (err) {
    console.error("AI expiring soon error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
