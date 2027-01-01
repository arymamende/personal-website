const express = require("express");
const getSlots = require("./slots");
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

// Sends my times to the page
app.get("/api/times", (req, res) => {
  res.json(getSlots());
});

// Lets the server read the data the page sends
app.use(express.json());

// Receives a booking from the page and checks it
app.post("/api/bookings", (req, res) => {
  const body = req.body || {};
  const time = body.time;
  const first_name = String(body.first_name || "").trim();
  const last_name = String(body.last_name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").replace(/[\s().-]/g, "");

  const slot = getSlots().find((slot) => slot.time === time);
  if (!slot || !slot.open) {
    return res.status(400).json({ message: "Please pick one of the open times." });
  }
  if (first_name === "" || first_name.length > 100) {
    return res.status(400).json({ message: "Please enter your first name (100 characters at most)." });
  }
  if (last_name === "" || last_name.length > 100) {
    return res.status(400).json({ message: "Please enter your last name (100 characters at most)." });
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Please enter a real email address." });
  }
  if (!/^\+?\d{10,15}$/.test(phone)) {
    return res.status(400).json({ message: "Please enter your phone number with area code." });
  }

  console.log({ time, first_name, last_name, email, phone });
  res.json({ message: "Got it" });
});

app.listen(3000, () => {
  console.log("Open http://localhost:3000");
});