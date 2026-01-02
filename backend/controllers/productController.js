const Product = require("../models/Product");

exports.createProduct = async (req, res) => {
  try {
    const farmerId = req.user._id;
    const { name, category, pricePerKg, availableQtyKg, isOrganic, expiryDate, description } =
      req.body;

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
      farmer: farmerId,
    });

    res.status(201).json({ message: "Product created", product });
  } catch (err) {
    console.error("Create product error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getFarmerProducts = async (req, res) => {
  try {
    const farmerId = req.user._id;
    const products = await Product.find({ farmer: farmerId }).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error("Get farmer products error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("farmer", "name").sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error("Get all products error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
