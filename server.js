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

app.listen(3000, () => {
  console.log("Open http://localhost:3000");
});