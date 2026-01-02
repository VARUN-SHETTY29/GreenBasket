const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const adminRoutes = require("./routes/adminRoutes");


const connectDB = require("./config/db");
const User = require("./models/User");
const { protect, JWT_SECRET } = require("./middleware/authMiddleware");

dotenv.config();
connectDB();

const app = express();

// CORS: allow all origins for demo (simplest)
app.use(
  cors({
    origin: true,
    credentials: false, // we use Authorization header, not cookies
  })
);

app.use(express.json());
app.use(cookieParser());

// Helper to create JWT
const createToken = (userId) =>
  jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: "7d" });

/* ========= AUTH ROUTES ========= */

// POST /api/auth/register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password, role, phone, address } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email, and password are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      passwordHash: hash,
      role: role || "customer",
      phone,
      address,
    });

    const token = createToken(user._id);

    res.status(201).json({
      message: "Registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error during register" });
  }
});

// POST /api/auth/login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ message: "Invalid credentials" });

    const token = createToken(user._id);

    res.json({
      message: "Logged in",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error during login" });
  }
});

// GET /api/auth/me
app.get("/api/auth/me", protect, (req, res) => {
  res.json({ user: req.user });
});

/* ========= FEATURE ROUTES ========= */

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const aiRoutes = require("./routes/aiRoutes");

app.use("/api/products", productRoutes); // mixed public + protected
app.use("/api/orders", orderRoutes);     // protected inside file
app.use("/api/ai", aiRoutes);            // simple public AI endpoints
app.use("/api/admin", adminRoutes);


/* ========= BASIC ROUTES ========= */

app.get("/", (req, res) => {
  res.send("GreenBasket backend running");
});

app.get("/debug/ping", (req, res) => {
  res.json({ ok: true, message: "pong" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
