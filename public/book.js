let pickedTime = "";

// Asks the server for the open times and makes a button for each one
async function showTimes() {
  const response = await fetch("/api/times");
  const times = await response.json();

  for (const time of times) {
    const button = document.createElement("button");
    button.textContent = time;
    button.addEventListener("click", () => {
      pickedTime = time;
      document.getElementById("picked").textContent = "You picked " + time;
      document.getElementById("booking").hidden = false;
    });
    document.getElementById("times").append(button);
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
      name: form.elements.name.value,
      email: form.elements.email.value
    })
  });
  const result = await response.json();
  document.getElementById("picked").textContent = result.message;
});

showTimes();
