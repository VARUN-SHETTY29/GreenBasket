const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    quantityKg: Number,
    pricePerKg: Number,
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    items: [orderItemSchema],
    totalAmount: Number,

    // pending → out_for_delivery → delivered
    status: {
      type: String,
      enum: ["pending", "out_for_delivery", "delivered"],
      default: "pending",
    },

    // For your requirement: payment is 0 / only demo
    paymentStatus: {
      type: String,
      enum: ["not_required", "pending", "paid"],
      default: "not_required", // means ₹0 online payment
    },

    // Simple per-order feedback
    feedback: {
      rating: { type: Number, min: 1, max: 5 },
      message: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
