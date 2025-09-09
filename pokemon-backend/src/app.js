// src/app.js
const express = require("express");
const cors = require("cors");

console.log("🚀 Starte App Setup...");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
console.log("✅ Middleware geladen");

// Test Route (funktioniert ohne DB)
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Pokemon Battle API läuft!",
    timestamp: new Date().toISOString(),
  });
});

// Database verbinden (optional für Test)
const connectDB = require("./config/database");
connectDB();

// Routes laden
try {
  console.log("📍 Lade Leaderboard Routes...");
  const leaderboardRoutes = require("./routes/leaderboard");
  app.use("/api/leaderboard", leaderboardRoutes);
  console.log("✅ Routes geladen");
} catch (error) {
  console.error("❌ Fehler beim Laden der Routes:", error.message);
}

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route nicht gefunden",
  });
});

console.log("✅ App Setup komplett");

module.exports = app;
