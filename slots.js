// My schedule. Change these to change my hours
const WEEKDAY_HOURS = { open: 9, close: 19 };  // 9 AM to 7 PM
const WEEKEND_HOURS = { open: 10, close: 16 }; // 10 AM to 4 PM
const SLOT_MINUTES = 30;
const DAYS_AHEAD = 14;
const NOTICE_DAYS = 2; // Nobody can book today or tomorrow
const TIME_ZONE = "America/Toronto";

// Makes a list of all my times, like { time: "2027-01-04 09:00", open: true }
function getSlots(now = new Date()) {
  // The time in Toronto right now, like "2027-01-04 09:12:30"
  const nowText = now.toLocaleString("sv-SE", { timeZone: TIME_ZONE });
  const day = new Date(nowText.slice(0, 10));
  const slots = [];

  for (let i = 0; i < DAYS_AHEAD; i++) {
    const weekday = day.getUTCDay(); // 0 is Sunday, 6 is Saturday
    const isWeekend = weekday === 0 || weekday === 6;
    const myHours = isWeekend ? WEEKEND_HOURS : WEEKDAY_HOURS;
    const date = day.toISOString().slice(0, 10);

    for (let minute = myHours.open * 60; minute < myHours.close * 60; minute += SLOT_MINUTES) {
      const hours = String(Math.floor(minute / 60)).padStart(2, "0");
      const minutes = String(minute % 60).padStart(2, "0");
      const time = `${date} ${hours}:${minutes}`;

      // Open only if it's far enough ahead and hasn't passed
      slots.push({ time: time, open: i >= NOTICE_DAYS && time > nowText });
    }
    day.setUTCDate(day.getUTCDate() + 1);
  }
  return slots;
}

module.exports = getSlots;
