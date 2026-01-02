// farmer.js
document.addEventListener("DOMContentLoaded", () => {
  loadSession();

  const form = document.getElementById("product-form");
  const msgEl = document.getElementById("product-message");
  const tbody = document.getElementById("farmer-products-body");
  const emptyEl = document.getElementById("farmer-products-empty");

  const harvestList = document.getElementById("harvest-suggestions");
  const priceList = document.getElementById("price-predictions");
  const expirySummary = document.getElementById("expiry-summary");

  const voiceBtn = document.getElementById("voice-btn");

  if (!currentToken || !currentUser || currentUser.role !== "farmer") {
    msgEl.style.color = "red";
    msgEl.textContent = "Please login as a FARMER to use this panel.";
    if (form) form.querySelectorAll("input,select,button").forEach(el => el.disabled = true);
    return;
  }

  // ---------- VOICE INPUT (Feature 13) ----------
  let recognition = null;
  let listening = false;

  function initVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Speech recognition is not supported in this browser.");
      return null;
    }
    const rec = new SR();
    rec.lang = "en-IN";
    rec.continuous = false;
    rec.interimResults = false;
    return rec;
  }

  if (voiceBtn) {
    voiceBtn.addEventListener("click", () => {
      if (!recognition) recognition = initVoice();
      if (!recognition) return;

      if (!listening) {
        listening = true;
        voiceBtn.classList.add("active");
        voiceBtn.textContent = "🎤 Listening...";
        recognition.start();

        recognition.onresult = (e) => {
          const text = e.results[0][0].transcript.toLowerCase();
          fillFormFromSpeech(text);
          stopListening();
        };

        recognition.onerror = () => {
          stopListening();
        };
      } else {
        stopListening();
      }
    });
  }

  function stopListening() {
    listening = false;
    voiceBtn.classList.remove("active");
    voiceBtn.textContent = "🎤 Voice input";
    if (recognition) recognition.stop();
  }

  /**
   * Very simple parser:
   * "add tomatoes 20 kg price 30"
   * "tomatoes 20 kilos at 25 rupees"
   */
  function fillFormFromSpeech(text) {
    const nameInput = form.elements["name"];
    const qtyInput = form.elements["availableQtyKg"];
    const priceInput = form.elements["pricePerKg"];

    // product name = first word or phrase before numbers
    const words = text.split(" ");
    const nums = words.filter(w => !isNaN(parseFloat(w)));
    if (words.length && nameInput.value === "") {
      nameInput.value = words[0].charAt(0).toUpperCase() + words[0].slice(1);
    }
    if (nums.length) {
      const n1 = parseFloat(nums[0]);
      const n2 = parseFloat(nums[1] || 0);
      if (n1 && !qtyInput.value) qtyInput.value = n1;
      if (n2 && !priceInput.value) priceInput.value = n2;
    }

    msgEl.style.color = "green";
    msgEl.textContent = `Heard: "${text}". You can edit the fields and press Save.`;
    setTimeout(() => (msgEl.textContent = ""), 3000);
  }

  // ---------- LOAD PRODUCTS ----------
  async function loadMyProducts() {
    try {
      const data = await apiRequest("/products/mine", "GET", null, currentToken);
      renderProducts(data || []);
      computeSmartSuggestions(data || []);
    } catch (err) {
      emptyEl.textContent = "Could not load your products: " + err.message;
    }
  }

  function renderProducts(list) {
    tbody.innerHTML = "";
    if (!list.length) {
      emptyEl.textContent = "No products yet. Add your first harvest.";
      return;
    }
    emptyEl.textContent = "";

    let soonCount = 0;
    let expiredCount = 0;

    const today = new Date();

    list.forEach(p => {
      const tr = document.createElement("tr");
      const expiry = p.expiryDate ? new Date(p.expiryDate) : null;
      let daysLeft = null;
      let expiryClass = "expiry-ok";
      let expiryText = "No expiry set";

      if (expiry) {
        const diffMs = expiry - today;
        daysLeft = Math.round(diffMs / (1000 * 60 * 60 * 24));
        if (daysLeft < 0) {
          expiryClass = "expiry-expired";
          expiryText = `Expired ${Math.abs(daysLeft)}d ago`;
          expiredCount++;
        } else if (daysLeft <= 2) {
          expiryClass = "expiry-soon";
          expiryText = `Expiring in ${daysLeft}d`;
          soonCount++;
        } else {
          expiryClass = "expiry-ok";
          expiryText = `In ${daysLeft}d`;
        }
      }

      const discountInfo = calcDiscountSuggestion(p.pricePerKg, daysLeft);
      const tomorrowPrice = predictPrice(p.pricePerKg);

      tr.innerHTML = `
        <td>${p.name}</td>
        <td>${p.category}</td>
        <td>₹${p.pricePerKg.toFixed(2)}<br/>
            <span style="font-size:0.7rem;">Next day: ₹${tomorrowPrice.toFixed(2)}</span></td>
        <td>${p.availableQtyKg}</td>
        <td><span class="expiry-badge ${expiryClass}">${expiryText}</span></td>
        <td style="font-size:0.7rem;">
          ${discountInfo
            ? `Suggest discount to ₹${discountInfo.toFixed(2)} /kg`
            : "Price OK"}
        </td>
      `;

      tbody.appendChild(tr);
    });

    if (expirySummary) {
      if (!soonCount && !expiredCount) {
        expirySummary.textContent = "All items are fresh. No urgent actions.";
      } else {
        expirySummary.textContent =
          `Expiring soon: ${soonCount} item(s). Already expired: ` +
          `${expiredCount} item(s). Consider discounts or moving to fertilizer center.`;
      }
    }
  }

  function calcDiscountSuggestion(price, daysLeft) {
    if (daysLeft === null || daysLeft === undefined) return null;
    if (daysLeft <= 0) {
      return Math.max(1, price * 0.5); // 50% for expired stock
    }
    if (daysLeft <= 2) {
      return Math.max(1, price * 0.7); // 30% discount if 1–2 days
    }
    if (daysLeft <= 4) {
      return Math.max(1, price * 0.85); // 15% discount
    }
    return null;
  }

  // Simple prediction ±5–10%
  function predictPrice(price) {
    const change = (Math.random() * 0.1 + 0.05); // 5–15%
    const direction = Math.random() > 0.5 ? 1 : -1;
    return price + direction * price * change;
  }

  // ---------- SMART SUGGESTIONS (Features 1 & 2 & 4 & 5) ----------
  function computeSmartSuggestions(list) {
    if (!list.length) {
      harvestList.innerHTML = "<li>Add some products to see suggestions.</li>";
      priceList.innerHTML = "";
      return;
    }

    // Extract by category & quantity
    const categoryTotals = {};
    list.forEach(p => {
      if (!categoryTotals[p.category]) categoryTotals[p.category] = 0;
      categoryTotals[p.category] += p.availableQtyKg;
    });

    const sortedCategories = Object.entries(categoryTotals)
      .sort((a,b) => a[1] - b[1]); // low qty first

    harvestList.innerHTML = "";
    const top = sortedCategories.slice(0, 3);
    top.forEach(([cat, qty]) => {
      const li = document.createElement("li");
      li.textContent =
        `Demand high for ${cat}. Your stock is only ${qty} kg. ` +
        `Suggested: harvest or list more ${cat} items.`;
      harvestList.appendChild(li);
    });

    // Price prediction cards for some items
    priceList.innerHTML = "";
    list.slice(0, 4).forEach(p => {
      const li = document.createElement("li");
      const tomorrow = predictPrice(p.pricePerKg);
      li.innerHTML =
        `<strong>${p.name}</strong>: Today ₹${p.pricePerKg.toFixed(2)}/kg → ` +
        `Tomorrow ~₹${tomorrow.toFixed(2)}/kg (demo prediction).`;
      priceList.appendChild(li);
    });
  }

  // ---------- FORM SUBMIT ----------
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      msgEl.textContent = "";

      const fd = new FormData(form);
      const payload = {
        name: fd.get("name"),
        category: fd.get("category"),
        pricePerKg: Number(fd.get("pricePerKg")),
        availableQtyKg: Number(fd.get("availableQtyKg")),
        isOrganic: fd.get("isOrganic") === "on",
        expiryDate: fd.get("expiryDate"),
        imageUrl: fd.get("imageUrl") || undefined,
      };

      try {
        await apiRequest("/products", "POST", payload, currentToken);
        msgEl.style.color = "green";
        msgEl.textContent = "Product saved. It will appear in the Shop immediately.";
        form.reset();
        setTimeout(() => (msgEl.textContent = ""), 2000);
        loadMyProducts();
      } catch (err) {
        msgEl.style.color = "red";
        msgEl.textContent = err.message || "Could not save product.";
      }
    });
  }

  loadMyProducts();
});
