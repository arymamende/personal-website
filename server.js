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

// Made up for now, from the database later
const openTimes = ["10:00 AM", "10:30 AM", "11:00 AM"];

// Sends the open times to the page
app.get("/api/times", (req, res) => {
  res.json(openTimes);
});

// Lets the server read the data the page sends
app.use(express.json());

// Receives a booking from the page and checks it
app.post("/api/bookings", (req, res) => {
  const body = req.body || {};
  const time = body.time;
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();

  if (!openTimes.includes(time)) {
    return res.status(400).json({ message: "Please pick one of the open times." });
  }
  if (name === "" || name.length > 100) {
    return res.status(400).json({ message: "Please enter your name (100 characters at most)." });
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Please enter a real email address." });
  }

  console.log({ time, name, email });
  res.json({ message: "Got it" });
});

app.listen(3000, () => {
  console.log("Open http://localhost:3000");
});