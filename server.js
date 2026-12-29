const express = require("express");
const app = express();

// Makes text safe to show on a page, like htmlspecialchars() in PHP
function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

app.use(express.static("public"));

// Sends the open times to the page. Made up for now, from the database later
app.get("/api/times", (req, res) => {
  res.json(["10:00 AM", "10:30 AM", "11:00 AM"]);
});

app.listen(3000, () => {
  console.log("Open http://localhost:3000");
});