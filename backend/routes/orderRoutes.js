const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * POST /api/orders
 * Customer places order (dummy payment = 0)
 */
router.post("/", protect, async (req, res) => {
  try {
    const { items, address } = req.body;
    if (!items || !items.length) {
      return res.status(400).json({ message: "No items provided" });
    }

    const orderItems = [];
    let total = 0;
    let farmerId = null;

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) continue;
      const qty = Number(item.quantityKg || 0);
      const price = product.pricePerKg;
      total += qty * price;
      orderItems.push({
        product: product._id,
        quantityKg: qty,
        pricePerKg: price,
      });
      farmerId = farmerId || product.farmer;
    }

    const order = await Order.create({
      customer: req.user._id,
      farmer: farmerId,
      items: orderItems,
      totalAmount: total,
      status: "pending",
      paymentStatus: "not_required", // online payment = 0 (demo)
    });

    res.status(201).json({
      message: "Order created (no online payment).",
      orderId: order._id,
      totalAmount: total,
      address,
    });
  } catch (err) {
    console.error("Create order error:", err);
    res.status(500).json({ message: "Server error creating order" });
  }
});

/**
 * GET /api/orders/my
 * Customer sees OWN orders
 */
router.get("/my", protect, async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .populate("farmer", "name")
      .populate("items.product", "name category")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error("Get my orders error:", err);
    res.status(500).json({ message: "Server error fetching orders" });
  }
});

/**
 * GET /api/orders/delivery
 * Delivery partner view – for simplicity, use role "admin"
 */
router.get("/delivery", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only delivery/admin can view this" });
    }
    const orders = await Order.find()
      .populate("customer", "name")
      .populate("farmer", "name")
      .populate("items.product", "name category")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error("Delivery orders error:", err);
    res.status(500).json({ message: "Server error fetching delivery orders" });
  }
});

/**
 * PATCH /api/orders/:id/status
 * Delivery partner updates status (pending → out_for_delivery → delivered)
 */
router.patch("/:id/status", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only delivery/admin can update status" });
    }
    const { status } = req.body;
    const allowed = ["pending", "out_for_delivery", "delivered"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json({ message: "Status updated", order });
  } catch (err) {
    console.error("Update status error:", err);
    res.status(500).json({ message: "Server error updating status" });
  }
});

/**
 * POST /api/orders/:id/feedback
 * Customer adds feedback (rating + message)
 */
router.post("/:id/feedback", protect, async (req, res) => {
  try {
    const { rating, message } = req.body;

    const order = await Order.findOne({
      _id: req.params.id,
      customer: req.user._id,
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found for this user" });
    }

    order.feedback = {
      rating: rating ? Number(rating) : undefined,
      message: message || "",
    };

    await order.save();
    res.json({ message: "Feedback saved", order });
  } catch (err) {
    console.error("Feedback error:", err);
    res.status(500).json({ message: "Server error saving feedback" });
  }
});

module.exports = router;
