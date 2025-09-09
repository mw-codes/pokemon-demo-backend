// src/models/Leaderboard.js
const mongoose = require("mongoose");

const leaderboardSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
    minLength: 2,
    maxLength: 30,
  },
  score: {
    type: Number,
    required: true,
    min: 0,
  },
  wins: {
    type: Number,
    default: 0,
    min: 0,
  },
  losses: {
    type: Number,
    default: 0,
    min: 0,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const Leaderboard = mongoose.model("Leaderboard", leaderboardSchema);

console.log("✅ Leaderboard Model erstellt");

module.exports = Leaderboard;
