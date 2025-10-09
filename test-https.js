// test-https.js
import 'win-ca'; // 👈 Import before anything that uses https

fetch("https://www.google.com")
  .then(r => console.log("✅ HTTPS connection OK"))
  .catch(e => console.error("❌ HTTPS failed:", e));