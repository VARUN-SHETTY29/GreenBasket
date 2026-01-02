const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["vegetables", "fruits", "grains", "dairy", "others"],
      required: true,
    },
    pricePerKg: { type: Number, required: true },
    availableQtyKg: { type: Number, required: true },
    isOrganic: { type: Boolean, default: false },
    expiryDate: { type: Date },
    description: String,
    imageUrl: String,
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // seller
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
