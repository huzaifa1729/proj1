// src/server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const companyRoutes = require("./routes/companyRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Allow frontend (Vite) to call backend
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

// Logger
app.use((req, res, next) => {
  console.log(`➡️  ${req.method} ${req.url}`);
  next();
});

// Health check
app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.status(200).json({
      ok: true,
      message: "Server and DB working 🚀",
      time: result.rows[0],
    });
  } catch (err) {
    console.error("Error in / route:", err);
    res.status(500).json({ ok: false, error: "DB query failed" });
  }
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/company", companyRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
});
