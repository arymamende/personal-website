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

app.get("/", (req, res) => {
  res.send("My booking app works!");
});

// Practice page: /hello?name=Sam
app.get("/hello", (req, res) => {
  const name = String(req.query.name || "");
  res.send("Hello " + escapeHtml(name));
});

app.listen(3000, () => {
  console.log("Open http://localhost:3000");
});