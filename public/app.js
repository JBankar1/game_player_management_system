/* ---------- Utilities ---------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function formatMoney(n) {
  return "$" + Number(n).toLocaleString();
}
function nowStr() {
  const d = new Date();
  return d.toLocaleString();
}

/* ---------- Data ---------- */
let DATA = {
  players: [],
  matches: [],
  items: [],
  transactions: [],
  nextIds: { player: 1, match: 1, item: 1, txn: 1 },
};

async function fetchPlayers() {
  try {
    const res = await fetch("/api/players");
    if (res.ok) {
      DATA.players = await res.json();
    } else {
      console.error("Failed to fetch players:", res.status);
      DATA.players = [];
    }
  } catch (e) {
    console.error("Error fetching players:", e);
    DATA.players = [];
  }
  renderPlayers();
}

/* ---------- Render Functions ---------- */
function renderPlayers() {
  const tbody = $("#playersTable tbody");
  const q = $("#playerSearch")
    ? $("#playerSearch").value.trim().toLowerCase()
    : "";
  const rows = DATA.players.filter(
    (p) =>
      !q ||
      (p.username + " " + p.email + " " + p.country).toLowerCase().includes(q)
  );
  $("#playersCount").textContent = rows.length;
  tbody.innerHTML = rows
    .map(
      (p) => `
    <tr data-id="${p._id}">
      <td><span class="id-badge">${p._id}</span></td>
      <td class="player-name">${escapeHtml(p.username)}</td>
      <td>${escapeHtml(p.email)}</td>
      <td><span class="tag">${escapeHtml(p.country)}</span></td>
      <td>${p.score ?? 0}</td>
      <td>${p.matches ?? 0}</td>
      <td>
        <button class="btn small invite-player" data-id="${
          p._id
        }">Invite to Match</button>
      </td>
    </tr>
  `
    )
    .join("");

  // Optionally initialize event listeners for invite buttons here
}

/* ---------- Navigation and Page Handling ---------- */
const navlinks = $$(".navlink");
const pages = $$(".page");

function setActive(page) {
  navlinks.forEach((a) =>
    a.classList.toggle("active", a.dataset.page === page)
  );
  pages.forEach((p) => p.classList.toggle("hidden", p.id !== page));
  if (page === "dashboard") {
    // renderDashboard(); // Your existing function
  }
  if (page === "players") {
    fetchPlayers();
  }
  // other pages rendering logic here...
}

navlinks.forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    setActive(a.dataset.page);
  })
);

/* ---------- Initial Load ---------- */
setActive("dashboard"); // or whichever page you want loaded first
