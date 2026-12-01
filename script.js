// ---------- 1. Meeting data ----------
// Edit this list to change the meetings shown on the page.
const meetings = [
  { date: "2026-12-10T19:00", place: "Café Odeon, Bellevue" },
  { date: "2027-01-14T19:00", place: "Zentralbibliothek, meeting room 2" },
  { date: "2027-02-11T19:00", place: "Café Henrici, Niederdorf" },
];

// ---------- 2. Suggested books ----------
// From the old WordPress book list. "goodreads" links straight to the book page. A book needs 4 votes to be chosen.
const VOTES_NEEDED = 4;
const books = [
  { title: "Kim Jiyoung, Born 1982", author: "Cho Nam-Joo", pages: 176, suggested: "June 2020", votes: ["Martin", "Martin D.", "Nicole M."], goodreads: "https://www.goodreads.com/book/show/46041199-kim-jiyoung-born-1982" },
  { title: "10% Happier", author: "Dan Harris", pages: 256, suggested: "Sept 2020", votes: ["Nadine", "Richie"], goodreads: "https://www.goodreads.com/book/show/18505796-10-happier" },
  { title: "Milkman", author: "Anna Burns", pages: 352, suggested: "Sept 2020", votes: ["Nadine", "Nela", "Nicole M."], goodreads: "https://www.goodreads.com/book/show/40106338-milkman" },
  { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", pages: 498, suggested: "Sept 2020", votes: ["Matthias", "Richie"], goodreads: "https://www.goodreads.com/book/show/23692271-sapiens" },
  { title: "Shuggie Bain", author: "Douglas Stuart", pages: 430, suggested: "Sept 2020", votes: ["Nela", "Nicole M."], goodreads: "https://www.goodreads.com/book/show/50684054-shuggie-bain" },
  { title: "The Moon Is a Harsh Mistress", author: "Robert A. Heinlein", pages: 288, suggested: "Oct 2020", votes: ["Martin D.", "Uli"], goodreads: "https://www.goodreads.com/book/show/16690" },
  { title: "The Midnight Library", author: "Matt Haig", pages: 288, suggested: "Jan 2021", votes: ["Nela", "Richie"], goodreads: "https://www.goodreads.com/book/show/54789601-the-midnight-library" },
  { title: "Temporary", author: "Hilary Leichter", pages: 208, suggested: "Jan 2021", votes: ["Richie", "Nela"], goodreads: "https://www.goodreads.com/book/show/45011012-temporary" },
  { title: "The Unreality of Memory", author: "Elisa Gabbert", pages: 272, suggested: "Jan 2021", votes: ["Richie", "Nela"], goodreads: "https://www.goodreads.com/book/show/51541459-the-unreality-of-memory" },
  { title: "Ulysses from Bagdad", author: "Eric-Emmanuel Schmitt", pages: 280, suggested: "Jan 2021", votes: ["Rayna", "Uli"], goodreads: "https://www.goodreads.com/book/show/18689321-ulysse-from-bagdad" },
  { title: "Anxious People", author: "Fredrik Backman", pages: 341, suggested: "Jan 2021", votes: ["Rayna"], goodreads: "https://www.goodreads.com/book/show/50272752-anxious-people" },
  { title: "Beijing Coma", author: "Ma Jian", pages: 586, suggested: "Feb 2021", votes: ["Rene"], goodreads: "https://www.goodreads.com/book/show/23351543" },
  { title: "x + y: A Mathematician's Manifesto for Rethinking Gender", author: "Eugenia Cheng", pages: 272, suggested: "Feb 2021", votes: ["Rene"], goodreads: "https://www.goodreads.com/book/show/53054836" },
];

// Colours for the top edge of each book card, like book spines on a shelf
const spineColours = ["#1f3a5f", "#c8553d", "#2f6b4f", "#d9b46a", "#6b3a5f", "#2c5a7a"];

// ---------- 3. Show upcoming meetings ----------
const list = document.getElementById("meeting-list");
const now = new Date();
const upcoming = meetings.filter((m) => new Date(m.date) > now);

upcoming.forEach((m, i) => {
  const date = new Date(m.date);
  const li = document.createElement("li");
  li.className = i === 0 ? "meeting next" : "meeting";

  const badge = document.createElement("div");
  badge.className = "meeting-date";
  badge.innerHTML = `<span class="day">${date.getDate()}</span><span class="month">${date.toLocaleDateString("en-GB", { month: "short" })}</span>`;

  const info = document.createElement("div");
  info.className = "meeting-info";
  const when = document.createElement("strong");
  when.textContent =
    date.toLocaleDateString("en-GB", { weekday: "long", year: "numeric" }) +
    " · " +
    date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const where = document.createElement("span");
  where.textContent = m.place;
  info.append(when, where);

  li.append(badge, info);
  list.appendChild(li);
});

// ---------- 4. Countdown to the next meeting ----------
const countdown = document.getElementById("countdown");
if (upcoming.length > 0) {
  const days = Math.ceil((new Date(upcoming[0].date) - now) / (1000 * 60 * 60 * 24));
  countdown.textContent =
    days === 1 ? "Next meeting is tomorrow!" : `Next meeting in ${days} days`;
} else {
  countdown.textContent = "New dates coming soon.";
}

// ---------- 5. Show the book list ----------
const grid = document.getElementById("book-grid");

books.forEach((b, i) => {
  const card = document.createElement("article");
  card.className = "book";
  card.style.setProperty("--spine", spineColours[i % spineColours.length]);

  const h3 = document.createElement("h3");
  const link = document.createElement("a");
  link.href = b.goodreads;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = b.title;
  h3.appendChild(link);

  const by = document.createElement("p");
  by.className = "by";
  by.textContent = "by " + b.author;

  const meta = document.createElement("div");
  meta.className = "book-meta";
  meta.innerHTML = `<span>${b.pages} pages</span><span>since ${b.suggested}</span>`;

  const bar = document.createElement("div");
  bar.className = "vote-bar";
  bar.title = `${b.votes.length} of ${VOTES_NEEDED} votes`;
  const fill = document.createElement("div");
  fill.style.width = Math.min(100, (b.votes.length / VOTES_NEEDED) * 100) + "%";
  bar.appendChild(fill);

  const votes = document.createElement("p");
  votes.className = "votes";
  b.votes.forEach((name) => {
    const chip = document.createElement("span");
    chip.textContent = name;
    votes.appendChild(chip);
  });

  card.append(h3, by, meta, bar, votes);
  grid.appendChild(card);
});

// ---------- 6. Sign-up form ----------
const form = document.getElementById("join-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  const name = document.getElementById("name").value.trim();
  message.textContent = `Thanks, ${name}! Unfortunately this site is not finalized. Please email us directly.`;
  form.reset();
});

// ---------- 7. Navigation: solid on scroll, mobile menu ----------
const nav = document.getElementById("site-nav");
const toggle = document.getElementById("menu-toggle");
const links = document.getElementById("nav-links");

const updateNav = () => nav.classList.toggle("scrolled", window.scrollY > 60);
window.addEventListener("scroll", updateNav, { passive: true });
updateNav();

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
  if (open) nav.classList.add("scrolled");
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// ---------- 8. Fade sections in as you scroll ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ---------- 9. Current year in the footer ----------
document.getElementById("year").textContent = new Date().getFullYear();
