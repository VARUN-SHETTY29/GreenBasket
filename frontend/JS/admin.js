// admin.js
document.addEventListener("DOMContentLoaded", () => {
  // Load current logged-in user (session)
  loadSession();

  // Top stats elements
  const usersEl = document.getElementById("stat-users");
  const farmersEl = document.getElementById("stat-farmers");
  const ordersEl = document.getElementById("stat-orders");
  const wasteEl = document.getElementById("stat-waste");

  // Bar graph elements
  const barUsers = document.getElementById("bar-users");
  const barFarmers = document.getElementById("bar-farmers");
  const barOrders = document.getElementById("bar-orders");
  const barWaste = document.getElementById("bar-waste");

  // Tables and delivery summary
  const ordersTableBody = document.querySelector("#orders-table tbody");
  const farmersTableBody = document.querySelector("#farmers-table tbody");
  const deliverySummary = document.getElementById("delivery-summary");

  // Demo numbers for dashboard (used if no backend)
  const demoStats = {
    users: 320,
    farmers: 48,
    openOrders: 27,
    wastePercent: 76, // diverted from landfill
  };

  // Demo orders list
  const demoOrders = [
    {
      id: "ORD-1012",
      customer: "Priya",
      farmer: "Ravi Kumar",
      total: 430,
      status: "pending",
    },
    {
      id: "ORD-1013",
      customer: "Karthik",
      farmer: "Meera Gowda",
      total: 620,
      status: "out_for_delivery",
    },
    {
      id: "ORD-1014",
      customer: "Leena",
      farmer: "Selvam",
      total: 210,
      status: "delivered",
    },
  ];

  // Demo farmers list
  const demoFarmers = [
    {
      name: "Ravi Kumar",
      region: "Coimbatore",
      weeklyOrders: 120,
      wastage: "0.5%",
    },
    {
      name: "Meera Gowda",
      region: "Mysuru",
      weeklyOrders: 80,
      wastage: "0.8%",
    },
    {
      name: "Selvam",
      region: "Erode",
      weeklyOrders: 60,
      wastage: "1.2%",
    },
  ];

  // Demo delivery summary points
  const demoDelivery = [
    "Today’s slots: 18 deliveries scheduled.",
    "Cluster 1 (North): 7 orders within 5km radius.",
    "Cluster 2 (Central): 6 orders, shared route.",
    "Cluster 3 (South): 5 orders, mostly dairy.",
  ];

  // Load stats and tables on admin dashboard
  async function loadStats() {
    // Show demo stats on cards
    usersEl.textContent = demoStats.users;
    farmersEl.textContent = demoStats.farmers;
    ordersEl.textContent = demoStats.openOrders;
    wasteEl.textContent = demoStats.wastePercent + "%";

    // Animate the bars
    setTimeout(() => {
      barUsers.style.width = "80%";
      barFarmers.style.width = "60%";
      barOrders.style.width = "50%";
      barWaste.style.width = demoStats.wastePercent + "%";
    }, 100);

    // Fill tables with demo data
    renderDemoTables();

    // If logged in as admin, try real backend data for orders
    if (currentToken && currentUser && currentUser.role === "admin") {
      try {
        const data = await apiRequest("/orders/admin", "GET", null, currentToken);
        if (Array.isArray(data) && data.length) {
          ordersTableBody.innerHTML = "";
          data.slice(0, 5).forEach((o) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
              <td>${o._id.slice(-6)}</td>
              <td>${o.customer?.name || "Customer"}</td>
              <td>${o.farmer?.name || "Farmer"}</td>
              <td>${o.totalAmount}</td>
              <td><span class="pill">${o.status}</span></td>
            `;
            ordersTableBody.appendChild(tr);
          });
        }
      } catch (err) {
        console.warn("Admin orders API failed, using demo:", err.message);
      }
    }
  }

  // Render demo tables and delivery summary
  function renderDemoTables() {
    // Orders table (demo)
    ordersTableBody.innerHTML = "";
    demoOrders.forEach((o) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${o.id}</td>
        <td>${o.customer}</td>
        <td>${o.farmer}</td>
        <td>${o.total}</td>
        <td><span class="pill">${o.status}</span></td>
      `;
      ordersTableBody.appendChild(tr);
    });

    // Farmers table (demo)
    farmersTableBody.innerHTML = "";
    demoFarmers.forEach((f) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${f.name}</td>
        <td>${f.region}</td>
        <td>${f.weeklyOrders}</td>
        <td>${f.wastage}</td>
      `;
      farmersTableBody.appendChild(tr);
    });

    // Delivery summary list (demo)
    deliverySummary.innerHTML = "";
    demoDelivery.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      deliverySummary.appendChild(li);
    });
  }

  // Start loading everything when admin page opens
  loadStats();
});
