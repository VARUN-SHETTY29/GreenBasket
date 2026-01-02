// expired.js
document.addEventListener("DOMContentLoaded", () => {
  loadSession(); // load saved login session

  // UI elements
  const expiredList = document.getElementById("expired-list");
  const compostList = document.getElementById("compost-list");

  // Demo expired products
  const demoExpired = [
    { name: "Tomatoes", farmer: "Ravi Kumar", daysLeft: 1, qtyKg: 20 },
    { name: "Bananas", farmer: "Meera Gowda", daysLeft: 0, qtyKg: 15 },
    { name: "Spinach", farmer: "Selvam", daysLeft: 2, qtyKg: 8 },
  ];

  // Demo compost batches
  const demoCompost = [
    "Batch #C-142 • 80kg compost • Source: Tomato, Banana waste • Sent to Ravi, Meera",
    "Batch #C-143 • 45kg compost • Source: Leafy greens • Sent to community gardens",
  ];

  // Load expired items (backend AI → fallback to demo)
  async function loadExpired() {
    let items = demoExpired;

    try {
      // Try optional backend AI endpoint
      const data = await apiRequest("/ai/expiring-soon", "GET", null, currentToken);

      // If backend gives valid products, convert to format we use
      if (data && Array.isArray(data.products) && data.products.length) {
        items = data.products.map((p) => ({
          name: p.name,
          farmer: p.farmer?.name || "Farmer partner",
          daysLeft: 1,               // default
          qtyKg: p.availableQtyKg || 0,
        }));
      }
    } catch (err) {
      console.warn("AI expiring endpoint failed, using demo:", err.message);
    }

    renderExpired(items);
    renderCompost();
  }

  // Show expired / near expiry products list
  function renderExpired(items) {
    expiredList.innerHTML = "";

    items.forEach((item) => {
      const li = document.createElement("li");

      li.innerHTML = `
        <div>
          <div>
            <strong>${item.name}</strong>
            <span class="badge-expired">
              ${item.daysLeft <= 0 ? "Expired" : "Near expiry"}
            </span>
          </div>
          <div style="font-size:0.75rem; color:#666;">
            Farmer: ${item.farmer} • ${item.qtyKg} kg
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.3rem; align-items:flex-end;">
          <button class="btn btn-ghost" style="font-size:0.75rem;">Send to compost</button>
          <button class="btn btn-ghost" style="font-size:0.75rem;">Flash discount</button>
        </div>
      `;

      // Two action buttons
      const [compostBtn, discountBtn] = li.querySelectorAll("button");

      compostBtn.addEventListener("click", () => {
        compostBtn.textContent = "Sent ✅"; // mark action
      });

      discountBtn.addEventListener("click", () => {
        discountBtn.textContent = "Discounted ✅"; // mark action
      });

      expiredList.appendChild(li);
    });
  }

  // Show existing compost batches
  function renderCompost() {
    compostList.innerHTML = "";
    demoCompost.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      compostList.appendChild(li);
    });
  }

  // Page start
  loadExpired();
});
