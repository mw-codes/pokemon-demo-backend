// src/routes/leaderboard.js
const express = require("express");
const router = express.Router();

console.log("📍 Lade Controller...");
const controller = require("../controllers/leaderboardController");
console.log("✅ Controller geladen:", controller);

// Prüfe ob Funktionen existieren
if (
  !controller.getAllScores ||
  !controller.createScore ||
  !controller.getTopPlayers
) {
  console.error("❌ Controller-Funktionen fehlen!");
  console.error("Verfügbare Funktionen:", Object.keys(controller));
}

// Routes mit den Controller-Funktionen
router.get("/", controller.getAllScores);
router.post("/", controller.createScore);
router.get("/top", controller.getTopPlayers);

console.log("✅ Routes definiert");

module.exports = router;
