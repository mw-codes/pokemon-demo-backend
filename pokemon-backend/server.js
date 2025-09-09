// server.js
require("dotenv").config();
console.log("✅ Dotenv geladen");

const app = require("./src/app");
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("=================================");
  console.log(`🚀 Server läuft auf Port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
  console.log(`🧪 Teste: http://localhost:${PORT}/api/health`);
  console.log("=================================");
});
