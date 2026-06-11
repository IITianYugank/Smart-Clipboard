const API_URL = "/api/snippets";

// All snippets fetched from the server, kept in memory for local search filtering
let allSnippets = [];

// ── Fetch & Render ──────────────────────────────────────────────────────────

// Fetches all snippets from the backend and stores them, then renders
async function fetchSnippets() {
  try {
    const res = await fetch(API_URL);
    allSnippets = await res.json();
    renderSnippets(allSnippets);
  } catch (err) {
    console.error("Failed to fetch snippets:", err);
  }
}

// Renders a given array of snippet objects into the grid container
function renderSnippets(snippets) {
  const container = document.getElementById("snippets-container");
  container.innerHTML = "";

  snippets.forEach((snippet) => {
    // Build tag badges HTML, or empty string if no tags provided
    const tagBadges = snippet.tags
      ? snippet.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
          .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
          .join("")
      : "";

    // Format the stored timestamp to a readable local date string
    const date = new Date(snippet.created_at).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    // Use data attributes to pass id and content to button handlers safely
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.id = snippet.id;
    card.dataset.title = snippet.title.toLowerCase();
    card.dataset.tags = snippet.tags ? snippet.tags.toLowerCase() : "";

    card.innerHTML = `
      <p class="card-title">${escapeHtml(snippet.title)}</p>
      <pre class="card-content"><code>${escapeHtml(snippet.content)}</code></pre>
      ${tagBadges ? `<div class="card-tags">${tagBadges}</div>` : ""}
      <div class="card-footer">
        <span class="card-date">${date}</span>
        <div style="display:flex; gap:0.4rem;">
          <button class="btn-delete btn-copy">Copy</button>
          <button class="btn-delete btn-delete-action">Delete</button>
        </div>
      </div>
    `;

    // Attach events in JS to avoid inline onclick (prevents code injection risk)
    const copyBtn = card.querySelector(".btn-copy");
    copyBtn.dataset.content = snippet.content;
    copyBtn.addEventListener("click", () => copyToClipboard(copyBtn));

    card.querySelector(".btn-delete-action").addEventListener(
      "click", () => deleteSnippet(snippet.id)
    );

    container.appendChild(card);
  });
}

// ── Add Snippet ─────────────────────────────────────────────────────────────

async function addSnippet(e) {
  e.preventDefault();

  const title   = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();
  const tags    = document.getElementById("tags").value.trim();

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, tags }),
    });

    if (!res.ok) {
      const err = await res.json();
      return console.error("Add failed:", err.error);
    }

    // Clear form fields and refresh the list
    e.target.reset();
    fetchSnippets();
  } catch (err) {
    console.error("Failed to add snippet:", err);
  }
}

// ── Delete Snippet ──────────────────────────────────────────────────────────

async function deleteSnippet(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchSnippets();
  } catch (err) {
    console.error("Failed to delete snippet:", err);
  }
}

// ── Copy to Clipboard ───────────────────────────────────────────────────────

function copyToClipboard(btn) {
  const text = btn.dataset.content;

  navigator.clipboard.writeText(text).then(() => {
    // Give the user temporary visual feedback on the button itself
    btn.textContent = "Copied!";
    setTimeout(() => (btn.textContent = "Copy"), 1500);
  }).catch((err) => {
    console.error("Copy failed:", err);
  });
}

// ── Local Search ────────────────────────────────────────────────────────────

// Filters already-rendered cards by toggling visibility — no extra API call needed
function handleSearch(e) {
  const query = e.target.value.toLowerCase().trim();
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const matchesTitle = card.dataset.title.includes(query);
    const matchesTags  = card.dataset.tags.includes(query);
    card.style.display = matchesTitle || matchesTags ? "" : "none";
  });
}

// ── Helpers ─────────────────────────────────────────────────────────────────

// Prevents injected HTML in snippet content from being executed
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ── Init ─────────────────────────────────────────────────────────────────────

document.getElementById("snippet-form").addEventListener("submit", addSnippet);
document.getElementById("search-input").addEventListener("input", handleSearch);

fetchSnippets();

// ── Animated Background ───────────────────────────────────────────────────────

(function initBackground() {
  const canvas = document.getElementById("bg-canvas");
  const ctx    = canvas.getContext("2d");

  // Orb configuration — tweak count, size, and speed here
  const ORB_COUNT  = 5;
  const BASE_SPEED = 0.18;

  const COLORS = [
    "rgba(124, 92, 252,",   // accent purple
    "rgba(80,  60, 200,",   // deep indigo
    "rgba(60,  80, 220,",   // blue-purple
    "rgba(100, 40, 180,",   // violet
  ];

  let orbs = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createOrb() {
    const radius = 180 + Math.random() * 220;
    return {
      x:      Math.random() * canvas.width,
      y:      Math.random() * canvas.height,
      radius,
      // Each orb drifts in its own direction
      vx:     (Math.random() - 0.5) * BASE_SPEED,
      vy:     (Math.random() - 0.5) * BASE_SPEED,
      color:  COLORS[Math.floor(Math.random() * COLORS.length)],
      // Slow independent pulse: each orb breathes at a different rate
      phase:  Math.random() * Math.PI * 2,
      pulseSpeed: 0.004 + Math.random() * 0.004,
    };
  }

  function drawOrb(orb) {
    // Pulse opacity between 0.06 and 0.13 — subtle, not distracting
    const alpha   = 0.06 + 0.07 * ((Math.sin(orb.phase) + 1) / 2);
    const gradient = ctx.createRadialGradient(
      orb.x, orb.y, 0,
      orb.x, orb.y, orb.radius
    );
    gradient.addColorStop(0,   `${orb.color} ${alpha})`);
    gradient.addColorStop(0.5, `${orb.color} ${alpha * 0.4})`);
    gradient.addColorStop(1,   `${orb.color} 0)`);

    ctx.beginPath();
    ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
  }

  function updateOrb(orb) {
    orb.x     += orb.vx;
    orb.y     += orb.vy;
    orb.phase += orb.pulseSpeed;

    // Bounce softly off edges
    if (orb.x < -orb.radius)              orb.x = canvas.width  + orb.radius;
    if (orb.x >  canvas.width  + orb.radius) orb.x = -orb.radius;
    if (orb.y < -orb.radius)              orb.y = canvas.height + orb.radius;
    if (orb.y >  canvas.height + orb.radius) orb.y = -orb.radius;
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dark base fill so the canvas covers the body background
    ctx.fillStyle = "#0f0f13";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    orbs.forEach((orb) => {
      updateOrb(orb);
      drawOrb(orb);
    });

    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < ORB_COUNT; i++) orbs.push(createOrb());

  animate();
})();
