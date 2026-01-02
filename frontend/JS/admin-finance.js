// admin-finance.js
document.addEventListener("DOMContentLoaded", async () => {
  loadSession();

  const warn = document.getElementById("finance-warning");
  const main = document.getElementById("finance-main");

  if (!currentToken || currentUser?.role !== "admin") {
    warn.style.display = "block";
    return;
  }

  main.style.display = "block";

  try {
    const data = await apiRequest("/admin/finance", "GET", null, currentToken);

    // ================= METRICS =================
    document.getElementById("total-revenue").textContent =
      "₹" + data.metrics.totalRevenue.toFixed(2);
    document.getElementById("total-orders").textContent =
      data.metrics.totalOrders;
    document.getElementById("avg-order").textContent =
      "₹" + data.metrics.avgOrderValue.toFixed(2);
    document.getElementById("today-revenue").textContent =
      "₹" + data.metrics.todayRevenue.toFixed(2);

    // ================= ORDERS TABLE =================
    const tbody = document.getElementById("orders-table");
    tbody.innerHTML = "";

    data.orders.forEach(o => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>#${o._id.slice(-6)}</td>
        <td>${o.customer?.name || "N/A"}</td>
        <td>${o.items.map(i => i.product?.name).join(", ")}</td>
        <td>₹${(o.totalAmount || 0).toFixed(2)}</td>
        <td>${new Date(o.createdAt).toLocaleString()}</td>
      `;
      tbody.appendChild(tr);
    });

    // ================= PRODUCT SALES LIST =================
    const ps = document.getElementById("product-sales");
    ps.innerHTML = "";
    Object.entries(data.productSales).forEach(([name, value]) => {
      const li = document.createElement("li");
      li.textContent = `${name}: ₹${value.toFixed(2)}`;
      ps.appendChild(li);
    });

    // ================= FARMER REVENUE LIST =================
    const fr = document.getElementById("farmer-revenue");
    fr.innerHTML = "";
    Object.entries(data.farmerRevenue).forEach(([name, value]) => {
      const li = document.createElement("li");
      li.textContent = `${name}: ₹${value.toFixed(2)}`;
      fr.appendChild(li);
    });

    // ================= CHARTS =================

    // ---- Revenue Growth Line Chart ----
    const revenueByDate = {};
    data.orders.forEach(o => {
      const date = new Date(o.createdAt).toLocaleDateString();
      revenueByDate[date] =
        (revenueByDate[date] || 0) + (o.totalAmount || 0);
    });

    const revenueCtx = document
      .getElementById("revenueChart")
      .getContext("2d");

    new Chart(revenueCtx, {
      type: "line",
      data: {
        labels: Object.keys(revenueByDate),
        datasets: [
          {
            label: "Revenue (₹)",
            data: Object.values(revenueByDate),
            borderColor: "#2e7d32",
            backgroundColor: "rgba(46,125,50,0.15)",
            tension: 0.35,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
      },
    });

    // ---- Product-wise Bar Chart ----
    const productCtx = document
      .getElementById("productChart")
      .getContext("2d");

    new Chart(productCtx, {
      type: "bar",
      data: {
        labels: Object.keys(data.productSales),
        datasets: [
          {
            label: "Sales (₹)",
            data: Object.values(data.productSales),
            backgroundColor: "#66bb6a",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
      },
    });

    // ---- Farmer-wise Doughnut Chart ----
    const farmerCtx = document
      .getElementById("farmerChart")
      .getContext("2d");

    new Chart(farmerCtx, {
      type: "doughnut",
      data: {
        labels: Object.keys(data.farmerRevenue),
        datasets: [
          {
            data: Object.values(data.farmerRevenue),
            backgroundColor: [
              "#81c784",
              "#4caf50",
              "#a5d6a7",
              "#388e3c",
              "#c8e6c9",
            ],
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "bottom" },
        },
      },
    });

  } catch (err) {
    alert("Finance dashboard error: " + err.message);
  }
});
