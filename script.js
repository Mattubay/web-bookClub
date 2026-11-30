// ---------- 1. Meeting data ----------
// Edit this list to change the meetings shown on the page.
const meetings = [
  { date: "2026-12-10T19:00", place: "Café Odeon, Bellevue" },
  { date: "2027-01-14T19:00", place: "Zentralbibliothek, meeting room 2" },
  { date: "2027-02-11T19:00", place: "Café Henrici, Niederdorf" },
];

// ---------- 2. Show upcoming meetings ----------
const list = document.getElementById("meeting-list");
const now = new Date();

// Keep only meetings that haven't happened yet
const upcoming = meetings.filter((m) => new Date(m.date) > now);

upcoming.forEach((m) => {
  const date = new Date(m.date);
  const li = document.createElement("li");
  li.textContent =
    date.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }) +
    ", " +
    date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) +
    " · " +
    m.place;
  list.appendChild(li);
});

// ---------- 3. Countdown to the next meeting ----------
const countdown = document.getElementById("countdown");

if (upcoming.length > 0) {
  const next = new Date(upcoming[0].date);
  const days = Math.ceil((next - now) / (1000 * 60 * 60 * 24));
  countdown.textContent =
    days === 1 ? "Next meeting is tomorrow!" : `Next meeting in ${days} days.`;
} else {
  countdown.textContent = "New dates coming soon.";
}

// ---------- 4. Sign-up form ----------
const form = document.getElementById("join-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  message.textContent = `Thanks, ${name}! We'll email you before the next meeting.`;
  form.reset();
});

// ---------- 5. Current year in the footer ----------
document.getElementById("year").textContent = new Date().getFullYear();
