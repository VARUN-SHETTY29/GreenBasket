// customer-orders.js
document.addEventListener("DOMContentLoaded", () => {
  loadSession();

  const loginWarning = document.getElementById("login-warning");
  const ordersSection = document.getElementById("orders-section");
  const listEl = document.getElementById("orders-list");
  const emptyEl = document.getElementById("orders-empty");
  const statsEl = document.getElementById("orders-stats");

  if (!currentToken || !currentUser || currentUser.role !== "customer") {
    loginWarning.style.display = "block";
    return;
  }

  ordersSection.style.display = "block";

  async function loadOrders() {
    try {
      const orders = await apiRequest("/orders/my", "GET", null, currentToken);
      renderOrders(orders || []);
      renderStats(orders || []);
    } catch (err) {
      emptyEl.textContent =
        "Could not load orders: " + (err.message || "Unknown error");
    }
  }

  function computeStatusProgress(status) {
    if (status === "pending") return 33;
    if (status === "out_for_delivery") return 66;
    if (status === "delivered") return 100;
    return 10;
  }

  function renderStats(orders) {
    statsEl.innerHTML = "";
    if (!orders.length) return;

    const totalSpent = orders.reduce(
      (sum, o) => sum + (o.totalAmount || 0),
      0
    );
    const rewardPoints = Math.round(totalSpent * 0.1); // 10% of amount
    const totalOrders = orders.length;

    // Very simple CO2 calculation:
    // assume each local order saves 1.2 kg CO2 compared to long-distance shipping
    const co2Saved = (totalOrders * 1.2).toFixed(1);

    const block1 = document.createElement("div");
    block1.innerHTML = `<strong>Total spent:</strong> ₹${totalSpent.toFixed(
      2
    )}`;
    const block2 = document.createElement("div");
    block2.innerHTML = `<strong>Reward points:</strong> ${rewardPoints} pts (₹${(
      rewardPoints * 0.1
    ).toFixed(1)} equivalent)`;
    const block3 = document.createElement("div");
    block3.innerHTML = `<strong>CO₂ saved (approx):</strong> ${co2Saved} kg by buying local.`;

    statsEl.appendChild(block1);
    statsEl.appendChild(block2);
    statsEl.appendChild(block3);
  }

  function renderOrders(orders) {
    listEl.innerHTML = "";
    if (!orders.length) {
      emptyEl.textContent = "You have not placed any orders yet.";
      return;
    }
    emptyEl.textContent = "";

    orders.forEach((o) => {
      const card = document.createElement("article");
      card.className = "card";

      const created = new Date(o.createdAt);
      const dateStr = created.toLocaleString();

      const statusLabel =
        o.status === "delivered"
          ? "Delivered"
          : o.status === "out_for_delivery"
          ? "Out for delivery"
          : "Pending";

      const itemsHtml =
        (o.items || [])
          .map((it) => {
            const name = it.product?.name || "Item";
            return `<li>${name} - ${it.quantityKg} kg @ ₹${it.pricePerKg}/kg</li>`;
          })
          .join("") || "<li>No items</li>";

      const feedback = o.feedback || {};
      const hasFb = !!feedback.message || !!feedback.rating;
      const progress = computeStatusProgress(o.status);

      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
          <div>
            <div class="card-title" style="font-size:0.95rem;">
              Order #${o._id.toString().slice(-6)}
            </div>
            <div style="font-size:0.8rem; color:#666;">Placed on ${dateStr}</div>
            <div style="font-size:0.8rem; margin-top:0.2rem;">
              Farmer: <strong>${o.farmer?.name || "N/A"}</strong>
            </div>
          </div>
          <div style="text-align:right; font-size:0.8rem;">
            <div class="order-status-pill">${statusLabel}</div>
            <div style="margin-top:0.3rem;">
              Total: <strong>₹${(o.totalAmount || 0).toFixed(2)}</strong>
            </div>
            <div style="font-size:0.75rem; color:#666;">
              Online payment: <strong>₹0 (demo)</strong>
            </div>
          </div>
        </div>

        <ul class="order-items">
          ${itemsHtml}
        </ul>

        <div class="delivery-track">
          <span style="font-size:0.75rem;">Farmer</span>
          <div class="delivery-track-line">
            <div class="delivery-track-progress" style="width:${progress}%;"></div>
          </div>
          <span style="font-size:0.75rem;">You</span>
        </div>

        <div class="order-feedback-container" style="margin-top:0.4rem;"></div>
      `;

      const fbContainer = card.querySelector(".order-feedback-container");

      if (hasFb) {
        fbContainer.innerHTML = `
          <div style="margin-top:0.2rem; font-size:0.8rem;">
            <strong>Your feedback:</strong>
            <div>Rating: ${feedback.rating || "-"} / 5</div>
            <div>${feedback.message || ""}</div>
          </div>
        `;
      } else {
        const form = document.createElement("form");
        form.className = "order-feedback-form";
        form.innerHTML = `
          <div style="margin-bottom:0.3rem;"><strong>Add feedback</strong></div>
          <div class="form-row">
            <div>
              <div class="label" style="font-size:0.75rem;">Rating (1-5)</div>
              <input type="number" min="1" max="5" value="5"
                     class="input" style="width:70px; font-size:0.8rem;" />
            </div>
            <div style="flex:1;">
              <div class="label" style="font-size:0.75rem;">Comments</div>
              <input type="text" class="input" placeholder="Write a short feedback..." />
            </div>
          </div>
          <div style="margin-top:0.3rem; display:flex; justify-content:flex-end; gap:0.4rem; align-items:center;">
            <span class="fb-msg" style="font-size:0.75rem;"></span>
            <button type="submit" class="btn btn-ghost" style="font-size:0.8rem;">Save feedback</button>
          </div>
        `;

        const ratingInput = form.querySelector("input[type=number]");
        const textInput = form.querySelector("input[type=text]");
        const msgEl = form.querySelector(".fb-msg");

        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          msgEl.textContent = "";
          try {
            await apiRequest(
              `/orders/${o._id}/feedback`,
              "POST",
              {
                rating: ratingInput.value,
                message: textInput.value,
              },
              currentToken
            );
            msgEl.style.color = "green";
            msgEl.textContent = "Feedback saved!";
            setTimeout(loadOrders, 600);
          } catch (err) {
            msgEl.style.color = "red";
            msgEl.textContent =
              err.message || "Could not save feedback";
          }
        });

        fbContainer.appendChild(form);
      }

      listEl.appendChild(card);
    });
  }

  loadOrders();
});
