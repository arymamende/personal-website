// Asks the server for the open times and makes a button for each one
async function showTimes() {
  const response = await fetch("/api/times");
  const times = await response.json();

  for (const time of times) {
    const button = document.createElement("button");
    button.textContent = time;
    button.addEventListener("click", () => {
      alert("You picked " + time);
    });
    document.getElementById("times").append(button);
  }
}

showTimes();
