const Order = require("../models/Order");
const Product = require("../models/Product");

exports.createOrder = async (req, res) => {
  try {
    const customerId = req.user._id;
    const { items, address } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Order items required" });
    }

    // assume all items belong to same farmer (simplify)
    const firstProduct = await Product.findById(items[0].productId);
    if (!firstProduct) return res.status(400).json({ message: "Invalid product" });

    const farmerId = firstProduct.farmer;

    let total = 0;
    const orderItems = [];

    for (const it of items) {
      const prod = await Product.findById(it.productId);
      if (!prod) continue;

      const qty = Number(it.quantityKg);
      total += prod.pricePerKg * qty;

      orderItems.push({
        product: prod._id,
        quantityKg: qty,
        priceAtOrder: prod.pricePerKg,
      });
    }

    const order = await Order.create({
      customer: customerId,
      farmer: farmerId,
      items: orderItems,
      totalAmount: total,
      paymentStatus: "paid", // dummy success
      status: "pending",
      address,
    });

    res.status(201).json({ message: "Order placed (dummy paid)", order });
  } catch (err) {
    console.error("Create order error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .populate("items.product", "name")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.error("Get my orders error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAllOrdersAdmin = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("customer", "name email")
      .populate("farmer", "name email")
      .populate("items.product", "name")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.error("Admin orders error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
