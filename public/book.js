let pickedTime = "";

// Turns "2027-01-04" into "Mon, Jan 4"
function dayLabel(date) {
  return new Date(date).toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric", timeZone: "UTC"
  });
}

// Turns "2027-01-04 09:00" into "9:00 AM"
function timeLabel(time) {
  return new Date(time.replace(" ", "T") + "Z").toLocaleTimeString("en-US", {
    hour: "numeric", minute: "2-digit", timeZone: "UTC"
  });
}

// Makes one button and puts it in a box on the page
function addButton(boxId, text, whenClicked) {
  const button = document.createElement("button");
  button.textContent = text;
  button.addEventListener("click", whenClicked);
  document.getElementById(boxId).append(button);
  return button;
}

// Asks the server for my times and makes a button for each day
async function showDays() {
  const response = await fetch("/api/times");
  const slots = await response.json();
  const days = new Set(slots.map((slot) => slot.time.slice(0, 10)));

  for (const day of days) {
    addButton("days", dayLabel(day), () => {
      showTimes(slots.filter((slot) => slot.time.startsWith(day)));
    });
  }
}

// Makes a button for each time on the day they picked. Closed times are grayed out
function showTimes(slots) {
  document.getElementById("times").replaceChildren();
  document.getElementById("booking").hidden = true;

  for (const slot of slots) {
    const button = addButton("times", timeLabel(slot.time), () => {
      pickedTime = slot.time;
      document.getElementById("picked").textContent =
        "You picked " + dayLabel(slot.time.slice(0, 10)) + " at " + timeLabel(slot.time);
      document.getElementById("booking").hidden = false;
    });
    button.disabled = !slot.open;
  }
}

// Sends the booking to the server when the form is submitted
const form = document.getElementById("booking");
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      time: pickedTime,
      first_name: form.elements.first_name.value,
      last_name: form.elements.last_name.value,
      email: form.elements.email.value,
      phone: form.elements.phone.value
    })
  });
  const result = await response.json();
  document.getElementById("picked").textContent = result.message;
});

showDays();
