// customer.js
document.addEventListener("DOMContentLoaded", () => {
  loadSession();

  const productGrid = document.getElementById("product-grid");
  const aiRecoList = document.getElementById("ai-reco-list");
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const filterChips = document.querySelectorAll(".chip");
  const emptyMsg = document.getElementById("product-empty-msg");

  const cartList = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");
  const checkoutMsg = document.getElementById("checkout-msg");

  const trendingTrack = document.getElementById("trending-track");
  const trendLeftBtn = document.getElementById("trend-left");
  const trendRightBtn = document.getElementById("trend-right");

  let allProducts = [];
  let filteredProducts = [];
  let trendingProducts = [];
  const cart = [];

  // ---- FALLBACK IMAGES (category based) ----
  const FALLBACK_IMAGES = {
    vegetables:
      "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=400",
    fruits:
      "https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=400",
    grains:
      "https://images.pexels.com/photos/4194626/pexels-photo-4194626.jpeg?auto=compress&cs=tinysrgb&w=400",
    dairy:
      "https://images.pexels.com/photos/4109951/pexels-photo-4109951.jpeg?auto=compress&cs=tinysrgb&w=400",
    others:
      "https://images.pexels.com/photos/3735170/pexels-photo-3735170.jpeg?auto=compress&cs=tinysrgb&w=400",
    generic:
      "https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=400",
  };

  function getImageForProduct(p) {
    if (p.imageUrl) return p.imageUrl;
    const byCategory = FALLBACK_IMAGES[p.category];
    return byCategory || FALLBACK_IMAGES.generic;
  }

  // --- Simple demo data fallback ---
  const demoProducts = [
    {
      id: "demo1",
      name: "Tomatoes (Nattu Thakkali)",
      category: "vegetables",
      pricePerKg: 35,
      availableQtyKg: 80,
      isOrganic: true,
      farmerName: "Ravi Kumar",
      freshnessScore: 0.95,
    },
    {
      id: "demo2",
      name: "Organic Mangoes",
      category: "fruits",
      pricePerKg: 120,
      availableQtyKg: 40,
      isOrganic: true,
      farmerName: "Meera Gowda",
      freshnessScore: 0.9,
    },
    {
      id: "demo3",
      name: "Brown Rice",
      category: "grains",
      pricePerKg: 55,
      availableQtyKg: 200,
      isOrganic: false,
      farmerName: "Selvam",
      freshnessScore: 0.8,
    },
    {
      id: "demo4",
      name: "Cow Milk (A2)",
      category: "dairy",
      pricePerKg: 60,
      availableQtyKg: 50,
      isOrganic: false,
      farmerName: "Local Dairy Collective",
      freshnessScore: 0.92,
    },
  ].map((p) => ({
    ...p,
    imageUrl: getImageForProduct(p),
  }));

  // ------------------ MOOD AI (Feature 8) ------------------
  let currentMood = "neutral";

  function moodMatchesProduct(mood, p) {
    const cat = (p.category || "").toLowerCase();
    if (mood === "happy") return cat === "fruits" || cat === "dairy";
    if (mood === "tired") return cat === "fruits" || cat === "dairy";
    if (mood === "sleepy") return cat === "dairy";
    if (mood === "energetic") return cat === "grains" || cat === "fruits";
    return true; // neutral
  }

  // --- Load products from backend or fallback ---
  async function loadProductsFromBackend() {
    try {
      const data = await apiRequest("/products", "GET", null, currentToken);
      allProducts = (data || []).map((p, idx) => {
        const base = {
          id: p._id,
          name: p.name,
          category: p.category,
          pricePerKg: p.pricePerKg,
          availableQtyKg: p.availableQtyKg,
          isOrganic: p.isOrganic,
          farmerName: p.farmer?.name || "Farmer partner",
          // pseudo freshness & popularity
          freshnessScore: 0.7 + ((idx % 10) / 100),
          popularityScore: Math.random(),
          imageUrl: p.imageUrl,
        };
        return { ...base, imageUrl: getImageForProduct(base) };
      });

      if (!allProducts.length) {
        throw new Error("Empty list");
      }
      emptyMsg.textContent = "";
    } catch (err) {
      // fallback to demo data
      allProducts = demoProducts;
      emptyMsg.textContent =
        "Showing demo products (could not load from backend).";
    }

    // compute trending: top 8 by popularityScore & freshness
    trendingProducts = [...allProducts]
      .map((p) => ({
        ...p,
        trendScore: p.popularityScore * 0.6 + p.freshnessScore * 0.4,
      }))
      .sort((a, b) => b.trendScore - a.trendScore)
      .slice(0, 8);

    filteredProducts = [...allProducts];
    renderProducts();
    renderAiRecommendations();
    renderTrending();
  }

  // --- Render normal product grid ---
  function renderProducts() {
    productGrid.innerHTML = "";
    if (!filteredProducts.length) {
      emptyMsg.textContent = "No products match your filters.";
      return;
    }

    filteredProducts.forEach((p) => {
      const card = document.createElement("article");
      card.className = "card product-card";

      const organicTag = p.isOrganic
        ? '<span class="product-tag">Organic</span>'
        : "";
      const imageUrl = getImageForProduct(p);

      card.innerHTML = `
        <img src="${imageUrl}" alt="${p.name}" class="product-image" />
        <div>
          <div class="product-meta-top">
            <strong>${p.name}</strong>
            <span class="pill-status">${p.category}</span>
          </div>
          <div class="product-meta-row">
            <span>₹${p.pricePerKg.toFixed(2)} / kg</span>
            <span>${p.availableQtyKg} kg available</span>
          </div>
          <div class="product-meta-row">
            <span style="font-size:0.8rem;">Farmer: <strong>${p.farmerName}</strong></span>
            <span style="font-size:0.8rem;">Freshness: ${(p.freshnessScore * 100).toFixed(0)}%</span>
          </div>
          <div class="product-tags">
            ${organicTag}
            <span class="product-tag">Low food miles</span>
          </div>
          <div style="margin-top:0.5rem; display:flex; gap:0.4rem; align-items:center;">
            <input type="number" min="0.5" step="0.5" value="1"
                   class="input" style="width:70px; font-size:0.8rem;" />
            <button class="btn btn-ghost" style="font-size:0.8rem;">Add to basket</button>
          </div>
        </div>
      `;

      const qtyInput = card.querySelector("input");
      const addBtn = card.querySelector("button");

      addBtn.addEventListener("click", () => {
        const qty = parseFloat(qtyInput.value) || 0;
        if (qty <= 0) return;
        addToCart(p, qty);
      });

      productGrid.appendChild(card);
    });
  }

  // --- AI recommendations (top 3 by freshness + mood) ---
  function renderAiRecommendations() {
    aiRecoList.innerHTML = "";
    let sorted = [...allProducts].sort(
      (a, b) => b.freshnessScore - a.freshnessScore
    );

    sorted = sorted.filter((p) => moodMatchesProduct(currentMood, p));

    const top = sorted.slice(0, 3);
    if (!top.length) {
      aiRecoList.innerHTML =
        "<p style='font-size:0.8rem;'>No products match this mood yet.</p>";
      return;
    }

    top.forEach((p) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="product-meta-top">
          <strong>${p.name}</strong>
          <span style="font-size:0.75rem;">${p.category}</span>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-top:0.3rem;">
          <span>₹${p.pricePerKg.toFixed(2)}/kg</span>
          <span>Freshness ${(p.freshnessScore * 100).toFixed(0)}%</span>
        </div>
        <p style="font-size:0.75rem; margin-top:0.3rem;">
          Suggested for your mood: <strong>${currentMood}</strong>.
        </p>
      `;
      aiRecoList.appendChild(card);
    });
  }

  // Mood button handlers (IMPORTANT: must be inside DOMContentLoaded)
  document.querySelectorAll(".chip[data-mood]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".chip[data-mood]")
        .forEach((b) => b.classList.remove("chip-active"));
      btn.classList.add("chip-active");
      currentMood = btn.dataset.mood || "neutral";
      renderAiRecommendations();
    });
  });

  // --- Trending carousel ---
  function renderTrending() {
    trendingTrack.innerHTML = "";
    trendingProducts.forEach((p) => {
      const item = document.createElement("div");
      item.className = "card carousel-item ai-card";
      const img = getImageForProduct(p);
      item.innerHTML = `
        <img src="${img}" alt="${p.name}" class="product-image"
             style="width:100%; height:110px; margin-bottom:0.4rem;" />
        <div style="font-size:0.8rem; display:flex; justify-content:space-between; gap:0.4rem;">
          <strong>${p.name}</strong>
          <span style="font-size:0.7rem;">₹${p.pricePerKg.toFixed(0)}/kg</span>
        </div>
        <div style="font-size:0.75rem; margin-top:0.2rem;">
          <span>${p.farmerName}</span>
        </div>
        <div class="product-tags" style="margin-top:0.3rem;">
          <span class="product-tag">Trending</span>
          ${
            p.isOrganic
              ? '<span class="product-tag">Organic</span>'
              : '<span class="product-tag">Fresh</span>'
          }
        </div>
      `;
      trendingTrack.appendChild(item);
    });
  }

  // Carousel scroll buttons
  if (trendLeftBtn && trendRightBtn && trendingTrack) {
    trendLeftBtn.addEventListener("click", () => {
      trendingTrack.scrollBy({ left: -200, behavior: "smooth" });
    });
    trendRightBtn.addEventListener("click", () => {
      trendingTrack.scrollBy({ left: 200, behavior: "smooth" });
    });
  }

  // --- CART ---
  function addToCart(product, qty) {
    const existing = cart.find((c) => c.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ ...product, qty });
    }
    renderCart();
  }

  function renderCart() {
    cartList.innerHTML = "";
    let total = 0;
    cart.forEach((item, idx) => {
      const li = document.createElement("li");
      const itemTotal = item.qty * item.pricePerKg;
      total += itemTotal;
      li.innerHTML = `
        <span>${item.name} (${item.qty.toFixed(1)}kg)</span>
        <span>₹${itemTotal.toFixed(2)}</span>
      `;
      li.addEventListener("click", () => {
        cart.splice(idx, 1);
        renderCart();
      });
      cartList.appendChild(li);
    });
    cartTotalEl.textContent = total.toFixed(2);
  }

  // ✅ Checkout → go to payment.html (Dummy gateway)
  checkoutBtn.addEventListener("click", () => {
    checkoutMsg.textContent = "";
    if (!cart.length) {
      checkoutMsg.style.color = "red";
      checkoutMsg.textContent = "Your basket is empty.";
      return;
    }

    // Save cart for payment page
    localStorage.setItem("greenbasket_cart", JSON.stringify(cart));

    // Redirect to payment gateway page
    window.location.href = "payment.html";
  });

  // --- FILTERING & SEARCH ---
  function applyFilters() {
    const q = (searchInput.value || "").toLowerCase();
    const sort = sortSelect.value;
    const activeChip = document.querySelector(".chip.chip-active");
    const filter = activeChip ? activeChip.dataset.filter : "all";

    filteredProducts = allProducts.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(q) ||
        p.farmerName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      if (!matchesSearch) return false;

      if (filter === "all") return true;
      if (filter === "organic") return p.isOrganic;
      return p.category === filter;
    });

    if (sort === "price-asc") {
      filteredProducts.sort((a, b) => a.pricePerKg - b.pricePerKg);
    } else if (sort === "price-desc") {
      filteredProducts.sort((a, b) => b.pricePerKg - a.pricePerKg);
    } else if (sort === "fresh") {
      filteredProducts.sort((a, b) => b.freshnessScore - a.freshnessScore);
    }

    renderProducts();
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("chip-active"));
      chip.classList.add("chip-active");
      applyFilters();
    });
  });

  searchInput.addEventListener("input", () => applyFilters());
  sortSelect.addEventListener("change", () => applyFilters());

  // init
  loadProductsFromBackend();
});
