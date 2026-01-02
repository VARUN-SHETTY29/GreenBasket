const Order = require("../models/Order");

exports.getFinanceDashboard = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("customer", "name email")
      .populate("farmer", "name")
      .populate("items.product", "name category pricePerKg")
      .sort({ createdAt: -1 });

    let totalRevenue = 0;
    let todayRevenue = 0;
    let productSales = {};
    let farmerRevenue = {};

    const today = new Date().toDateString();

    orders.forEach(order => {
      const amount = order.totalAmount || 0;
      totalRevenue += amount;

      if (new Date(order.createdAt).toDateString() === today) {
        todayRevenue += amount;
      }

      // product-wise
      order.items.forEach(it => {
        const name = it.product?.name || "Unknown";
        const value = it.quantityKg * it.pricePerKg;
        productSales[name] = (productSales[name] || 0) + value;
      });

      // farmer-wise
      const farmerName = order.farmer?.name || "Unknown Farmer";
      farmerRevenue[farmerName] =
        (farmerRevenue[farmerName] || 0) + amount;
    });

    res.json({
      metrics: {
        totalOrders: orders.length,
        totalRevenue,
        todayRevenue,
        avgOrderValue:
          orders.length ? totalRevenue / orders.length : 0,
      },
      orders,
      productSales,
      farmerRevenue,
    });
  } catch (err) {
    res.status(500).json({ message: "Admin finance error", error: err.message });
  }
};
