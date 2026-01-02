const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const User = require("./models/User");

connectDB();

const seed = async () => {
  try {
    console.log("Clearing old products...");
    await Product.deleteMany({});

    let farmer = await User.findOne({ role: "farmer" });
    if (!farmer) {
      console.log("No farmer found. Creating demo farmer...");
      farmer = await User.create({
        name: "Demo Farmer",
        email: "farmer@demo.com",
        passwordHash:
          "$2b$10$PNtE1h0D5ws0Pp6vP8cHwe3SnAaeoZ7OUCwYp9Y38nSxrdbidK4w2", // 123456
        role: "farmer",
      });
    }

    const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    const base = [
      // (same base list as before - truncated for brevity)
      { name: "Tomatoes", category: "vegetables", price: 35, qty: 80, organic: true, img: "https://i.ibb.co/z6gyH9s/tomato.jpg" },
      { name: "Potatoes", category: "vegetables", price: 28, qty: 120, organic: false, img: "https://i.ibb.co/4V1t92f/potato.jpg" },
      { name: "Onions", category: "vegetables", price: 30, qty: 100, organic: false, img: "https://i.ibb.co/ysmV5B9/onion.jpg" },
      { name: "Carrots", category: "vegetables", price: 40, qty: 70, organic: true, img: "https://i.ibb.co/Z8XJ5fp/carrots.jpg" },
      { name: "Beans", category: "vegetables", price: 55, qty: 50, organic: true, img: "https://i.ibb.co/W6qxp2P/beans.jpg" },
      { name: "Mango", category: "fruits", price: 120, qty: 40, organic: true, img: "https://i.ibb.co/fM7YQgJ/mango.jpg" },
      { name: "Banana", category: "fruits", price: 55, qty: 90, organic: false, img: "https://i.ibb.co/3NCzWZT/banana.jpg" },
      { name: "Apple", category: "fruits", price: 150, qty: 60, organic: true, img: "https://i.ibb.co/TgLzm0m/apple.jpg" },
      { name: "Brown Rice", category: "grains", price: 55, qty: 200, organic: true, img: "https://i.ibb.co/7SLvzzV/brownrice.jpg" },
      { name: "White Rice", category: "grains", price: 48, qty: 220, organic: false, img: "https://i.ibb.co/NLBSbMs/whiterice.jpg" },
      { name: "Cow Milk (A2)", category: "dairy", price: 60, qty: 50, organic: true, img: "https://i.ibb.co/HYrgP2M/cowmilk.jpg" },
      { name: "Paneer", category: "dairy", price: 320, qty: 20, organic: true, img: "https://i.ibb.co/1J7c6tt/paneer.jpg" },
      { name: "Honey (Pure)", category: "others", price: 350, qty: 25, organic: true, img: "https://i.ibb.co/6Nyv51n/honey.jpg" },
      { name: "Jaggery", category: "others", price: 90, qty: 60, organic: true, img: "https://i.ibb.co/3vpBB1Z/jaggery.jpg" },
      // ...you can keep the rest of your previous list here...
    ];

    const baseDocs = base.map((p) => ({
      name: p.name,
      category: p.category,
      pricePerKg: p.price,
      availableQtyKg: p.qty,
      isOrganic: p.organic,
      expiryDate: nextWeek,
      description: p.name + " fresh from local farms.",
      imageUrl: p.img,
      farmer: farmer._id,
    }));

    const randomClones = [];
    const targetTotal = 110; // ~100+ items
    while (baseDocs.length + randomClones.length < targetTotal) {
      const b = base[Math.floor(Math.random() * base.length)];
      const priceVar = (Math.random() * 0.2 - 0.1) * b.price; // ±10%
      const qtyVar = Math.round((Math.random() * 0.3 - 0.1) * b.qty); // ±10–30%

      randomClones.push({
        name: b.name + " (" + randomLabel() + ")",
        category: b.category,
        pricePerKg: Math.max(5, b.price + priceVar),
        availableQtyKg: Math.max(10, b.qty + qtyVar),
        isOrganic: Math.random() > 0.5 ? b.organic : !b.organic,
        expiryDate: nextWeek,
        description: b.name + " variant from nearby farm.",
        imageUrl: b.img,
        farmer: farmer._id,
      });
    }

    await Product.insertMany([...baseDocs, ...randomClones]);

    console.log("🌱 " + (baseDocs.length + randomClones.length) + " products added successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

function randomLabel() {
  const labels = ["Village Harvest", "Premium", "Seasonal", "Local Farm", "Family Pack"];
  return labels[Math.floor(Math.random() * labels.length)];
}

seed();
