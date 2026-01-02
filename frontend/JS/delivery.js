// delivery.js
document.addEventListener("DOMContentLoaded", () => {
  loadSession();

  const warning = document.getElementById("delivery-warning");
  const mainEl = document.getElementById("delivery-main");
  const routesList = document.getElementById("routes-list");
  const overviewList = document.getElementById("delivery-overview");
  const emptyEl = document.getElementById("delivery-empty");

  const notesTextarea = document.getElementById("rider-notes");
  const saveNotesBtn = document.getElementById("save-notes-btn");
  const notesMsg = document.getElementById("notes-msg");

  // --- Access control: only admin (delivery partner) can see this ---
  if (!currentToken || !currentUser || currentUser.role !== "admin") {
    if (warning) warning.style.display = "block";
    if (mainEl) mainEl.style.display = "none";
    return;
  }

  if (warning) warning.style.display = "none";
  if (mainEl) mainEl.style.display = "block";

  // --- Load / save rider notes (localStorage only) ---
  const NOTES_KEY = "greenbasket_delivery_notes";
  if (notesTextarea) {
    const saved = localStorage.getItem(NOTES_KEY);
    if (saved) notesTextarea.value = saved;

    saveNotesBtn.addEventListener("click", () => {
      localStorage.setItem(NOTES_KEY, notesTextarea.value || "");
      notesMsg.style.color = "green";
      notesMsg.textContent = "Notes saved on this device.";
      setTimeout(() => (notesMsg.textContent = ""), 1500);
    });
  }

  // --- Fetch orders from backend and compute simple "routes" ---
  async function loadOrders() {
    try {
      const orders = await apiRequest(
        "/orders/delivery",
        "GET",
        null,
        currentToken
      );
      renderRoutes(orders || []);
      renderOverview(orders || []);
    } catch (err) {
      console.error("Load delivery orders error:", err);
      if (emptyEl) {
        emptyEl.textContent =
          "Could not load delivery orders: " + (err.message || "Unknown error");
      }
    }
  }

  function renderOverview(orders) {
    if (!overviewList) return;
    overviewList.innerHTML = "";

    const total = orders.length;
    const pending = orders.filter((o) => o.status === "pending").length;
    const out = orders.filter((o) => o.status === "out_for_delivery").length;
    const delivered = orders.filter((o) => o.status === "delivered").length;

    const li1 = document.createElement("li");
    li1.textContent = `Total orders today: ${total}`;
    const li2 = document.createElement("li");
    li2.textContent = `Pending: ${pending}, Out for delivery: ${out}, Delivered: ${delivered}`;
    const li3 = document.createElement("li");
    li3.textContent =
      "Approx. distance (demo): " + Math.max(5, total * 2) + " km across all routes.";

    overviewList.appendChild(li1);
    overviewList.appendChild(li2);
    overviewList.appendChild(li3);
  }

  function renderRoutes(orders) {
    if (!routesList) return;
    routesList.innerHTML = "";

    if (!orders.length) {
      if (emptyEl) emptyEl.textContent = "No orders yet.";
      return;
    }
    if (emptyEl) emptyEl.textContent = "";

    // For demo: each order = one stop; group by farmer name (rough "routes")
    const routesByFarmer = new Map();
    orders.forEach((o) => {
      const key = o.farmer?.name || "Mixed route";
      if (!routesByFarmer.has(key)) routesByFarmer.set(key, []);
      routesByFarmer.get(key).push(o);
    });

    let routeIndex = 1;
    routesByFarmer.forEach((routeOrders, farmerName) => {
      const li = document.createElement("li");
      li.className = "route-card";

      const stopsHtml = routeOrders
        .map((o) => {
          const customer = o.customer?.name || "Customer";
          const status = o.status || "pending";
          const idShort = o._id.toString().slice(-6);
          const itemsText =
            (o.items || [])
              .map((it) => (it.product ? it.product.name : "Item"))
              .join(", ") || "Items";

          return `
            <div style="display:flex; justify-content:space-between; gap:0.4rem; margin-top:0.35rem;">
              <div>
                <div><strong>Stop:</strong> ${customer}</div>
                <div style="font-size:0.75rem; color:#666;">
                  Order #${idShort} • ${itemsText}
                </div>
              </div>
              <div style="text-align:right; font-size:0.75rem;">
                <div>₹${(o.totalAmount || 0).toFixed(2)}</div>
                <span class="status-pill" data-order-id="${o._id}" data-status="${status}">
                  ${status === "delivered"
                    ? "Delivered"
                    : status === "out_for_delivery"
                    ? "Out for delivery"
                    : "Pending"}
                </span>
              </div>
            </div>
          `;
        })
        .join("");

      li.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong>Route ${routeIndex}</strong>
            <span style="font-size:0.8rem; color:#666;"> • Farmer: ${farmerName}</span>
          </div>
          <div style="font-size:0.75rem; color:#666;">
            Stops: ${routeOrders.length}
          </div>
        </div>
        ${stopsHtml}
      `;

      routesList.appendChild(li);
      routeIndex++;
    });

    // attach click handler to status pills
    routesList.querySelectorAll(".status-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const orderId = pill.getAttribute("data-order-id");
        const currentStatus = pill.getAttribute("data-status");
        const nextStatus = getNextStatus(currentStatus);
        if (!orderId || !nextStatus) return;
        updateStatus(orderId, nextStatus, pill);
      });
    });
  }

  function getNextStatus(current) {
    const states = ["pending", "out_for_delivery", "delivered"];
    const idx = states.indexOf(current);
    if (idx === -1) return states[0];
    return states[(idx + 1) % states.length];
  }

  async function updateStatus(orderId, newStatus, pillEl) {
    try {
      await apiRequest(
        `/orders/${orderId}/status`,
        "PATCH",
        { status: newStatus },
        currentToken
      );
      // update pill text & data
      pillEl.setAttribute("data-status", newStatus);
      if (newStatus === "pending") {
        pillEl.textContent = "Pending";
      } else if (newStatus === "out_for_delivery") {
        pillEl.textContent = "Out for delivery";
      } else {
        pillEl.textContent = "Delivered";
      }
      // re-render overview numbers
      loadOrders();
    } catch (err) {
      alert("Could not update status: " + (err.message || "Unknown error"));
    }
  }

  // initial load
  loadOrders();
});
