const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("🔄 Verbinde mit MongoDB...");
    console.log("📍 URI:", process.env.MONGODB_URI?.substring(0, 30) + "...");

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB verbunden");
    console.log("📍 Database:", mongoose.connection.name);
  } catch (error) {
    console.error("❌ MongoDB Verbindungsfehler:", error.message);
    // Nicht sofort beenden - Server kann ohne DB laufen für Tests
    console.log("⚠️  Server läuft ohne Datenbank-Verbindung");
  }
};

module.exports = connectDB;
