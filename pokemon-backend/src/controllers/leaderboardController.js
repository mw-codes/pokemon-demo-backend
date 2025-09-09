// src/controllers/leaderboardController.js
const Leaderboard = require("../models/Leaderboard");

// GET - Alle Scores abrufen
const getAllScores = async (req, res) => {
  try {
    console.log("📍 GET /api/leaderboard aufgerufen");

    const scores = await Leaderboard.find().sort({ score: -1 }).limit(100);

    res.json({
      success: true,
      count: scores.length,
      data: scores,
    });
  } catch (error) {
    console.error("❌ getAllScores Error:", error);
    res.status(500).json({
      success: false,
      error: "Server Error beim Abrufen der Scores",
    });
  }
};

// POST - Neuen Score erstellen
const createScore = async (req, res) => {
  try {
    console.log("📍 POST /api/leaderboard aufgerufen");
    console.log("📦 Body:", req.body);

    const { username, score, wins, losses } = req.body;

    if (!username || score === undefined) {
      return res.status(400).json({
        success: false,
        error: "Username und Score sind erforderlich",
      });
    }

    const newScore = await Leaderboard.create({
      username,
      score,
      wins: wins || 0,
      losses: losses || 0,
    });

    res.status(201).json({
      success: true,
      data: newScore,
    });
  } catch (error) {
    console.error("❌ createScore Error:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// GET - Top 10 Spieler
const getTopPlayers = async (req, res) => {
  try {
    console.log("📍 GET /api/leaderboard/top aufgerufen");

    const topPlayers = await Leaderboard.find().sort({ score: -1 }).limit(10);

    res.json({
      success: true,
      data: topPlayers,
    });
  } catch (error) {
    console.error("❌ getTopPlayers Error:", error);
    res.status(500).json({
      success: false,
      error: "Server Error beim Abrufen der Top Spieler",
    });
  }
};

// WICHTIG: Export überprüfen!
module.exports = {
  getAllScores,
  createScore,
  getTopPlayers,
};

console.log("✅ Controller geladen mit:", Object.keys(module.exports));
