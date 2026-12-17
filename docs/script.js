/* =====================================================================
   OWNER-ONLY CONFIGURATION
   Edit this block whenever you add new screenshots or release a build.
   Visitors CANNOT upload or change anything here.
   ===================================================================== */
const SITE_CONFIG = {
  version: "v2.0.0",

  downloads: {
    windows: {
      url: "https://github.com/AlmanUllahKhan/Neon-Vice-2099/releases/download/v2.0.0/Neon.Vice.2099.Setup.2.0.0.exe",
      size: "147 MB",
      sha256: "816644c9379387b1d66470e24ee04c983dc8227137296c6f1c4dac98b07557b9"
    },
    macos: {
      url: "https://github.com/AlmanUllahKhan/Neon-Vice-2099/releases/download/v2.0.0/Neon.Vice.2099-2.0.0-arm64.dmg",
      size: "158 MB",
      sha256: "b81f907135fcd450e78d8e1e257557e6d65bfba2ff0c268bd274b67c1cd2121a"
    }
  },

  // Put your PNG/JPG files inside the /screenshots folder and list them below.
  screenshots: [
    {
      src: "screenshots/shot1.png",
      tag: "NIGHT NEON",
      title: "Cyber Volt X on Neon Streets",
      desc: "Pilot the overhauled Cyber Volt X spaceship across glowing purple neon highways alongside sleek street racers."
    },
    {
      src: "screenshots/shot2.png",
      tag: "MULTI-FLOOR GARAGE",
      title: "Armored Tank & Parking Tower",
      desc: "Roll heavy armored firepower past barrier gates and up spacious multi-level parking decks packed with rides."
    },
    {
      src: "screenshots/shot3.png",
      tag: "GARGANTUA ECLIPSE",
      title: "Rooftop Helipad Launch",
      desc: "Stand atop city skyscrapers beneath the black hole horizon and commandeer helicopters straight from rooftop helipads."
    },
    {
      src: "screenshots/shot4.png",
      tag: "SATURN HORIZON",
      title: "South Ocean & Wooden Docks",
      desc: "Cruise the open water in a futuristic speedboat and pull up to shore docks beneath Saturn’s giant rings."
    }
  ]
};

/* =====================================================================
   APPLICATION LOGIC (No edits required below)
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  detectUserOS();
  renderGallery();
  initSpecTabs();
  initCopyButtons();
  initMobileNav();
  initLightbox();
  initSynthwaveCanvas();
});

function applySiteConfig() {
  document.querySelectorAll(".js-version").forEach((el) => {
    el.textContent = SITE_CONFIG.version;
  });

  const winBtn = document.getElementById("dl-win-btn");
  const macBtn = document.getElementById("dl-mac-btn");

  winBtn.href = SITE_CONFIG.downloads.windows.url;
  macBtn.href = SITE_CONFIG.downloads.macos.url;

  document.getElementById("win-size").textContent = SITE_CONFIG.downloads.windows.size;
  document.getElementById("mac-size").textContent = SITE_CONFIG.downloads.macos.size;
  document.getElementById("win-sha").textContent = SITE_CONFIG.downloads.windows.sha256;
  document.getElementById("mac-sha").textContent = SITE_CONFIG.downloads.macos.sha256;
}

function detectUserOS() {
  const ua = navigator.userAgent.toLowerCase();
  const isMac = ua.includes("mac");
  const isWin = ua.includes("win");

  const primaryBtn = document.getElementById("hero-primary-dl");
  const osHint = document.getElementById("os-detected-text");

  if (isMac) {
    primaryBtn.textContent = "Download for MacBook (.dmg)";
    primaryBtn.href = SITE_CONFIG.downloads.macos.url;
    primaryBtn.setAttribute("download", "");
    osHint.textContent = "Detected macOS • Direct Apple Silicon (.dmg) download • Windows (.exe) also below";
    document.getElementById("card-macos").classList.add("recommended");
    document.getElementById("mac-recommended").classList.remove("hidden");
    switchSpecTab("macos");
  } else if (isWin) {
    primaryBtn.textContent = "Download for Windows (.exe)";
    primaryBtn.href = SITE_CONFIG.downloads.windows.url;
    primaryBtn.setAttribute("download", "");
    osHint.textContent = "Detected Windows • Direct Setup (.exe) download • MacBook (.dmg) also below";
    document.getElementById("card-windows").classList.add("recommended");
    document.getElementById("win-recommended").classList.remove("hidden");
    switchSpecTab("windows");
  }
}

/* --- Read-Only Gallery --- */
let currentLightboxIndex = 0;

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  grid.innerHTML = "";

  SITE_CONFIG.screenshots.forEach((shot, index) => {
    const card = document.createElement("article");
    card.className = "shot-card";
    card.innerHTML = `
      <div class="shot-media">
        <span class="shot-tag">${shot.tag}</span>
        <img src="${shot.src}" alt="${shot.title}" loading="lazy" />
      </div>
      <div class="shot-info">
        <h3>${shot.title}</h3>
        <p>${shot.desc}</p>
      </div>
    `;

    const img = card.querySelector("img");
    img.addEventListener("error", () => {
      img.style.display = "none";
      const placeholder = document.createElement("div");
      placeholder.className = "shot-placeholder";
      placeholder.innerHTML = `
        <strong>Screenshot Missing</strong>
        <code>${shot.src}</code>
      `;
      card.querySelector(".shot-media").appendChild(placeholder);
    });

    card.addEventListener("click", () => openLightbox(index));
    grid.appendChild(card);
  });
}

/* --- Lightbox --- */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}

function openLightbox(index) {
  currentLightboxIndex = index;
  updateLightboxView();
  const lightbox = document.getElementById("lightbox");
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

function stepLightbox(delta) {
  const total = SITE_CONFIG.screenshots.length;
  currentLightboxIndex = (currentLightboxIndex + delta + total) % total;
  updateLightboxView();
}

function updateLightboxView() {
  const shot = SITE_CONFIG.screenshots[currentLightboxIndex];
  document.getElementById("lightbox-img").src = shot.src;
  document.getElementById("lightbox-title").textContent = shot.title;
  document.getElementById("lightbox-desc").textContent = shot.desc;
  document.getElementById("lightbox-counter").textContent =
    `${currentLightboxIndex + 1} / ${SITE_CONFIG.screenshots.length}`;
}

/* --- Specs Tabs --- */
function initSpecTabs() {
  document.querySelectorAll(".spec-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchSpecTab(btn.dataset.os));
  });
}

function switchSpecTab(os) {
  document.querySelectorAll(".spec-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.os === os);
  });
  document.querySelectorAll(".spec-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `specs-${os}`);
  });
}

/* --- Copy SHA-256 --- */
function initCopyButtons() {
  document.querySelectorAll(".copy-sha-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = document.getElementById(btn.dataset.target).textContent;
      try {
        await navigator.clipboard.writeText(text);
        showToast("SHA-256 copied!");
      } catch {
        showToast("Copy failed — select manually.");
      }
    });
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

/* --- Mobile Nav --- */
function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => links.classList.remove("open"));
  });
}

/* --- Animated Synthwave Hero Canvas --- */
function initSynthwaveCanvas() {
  const canvas = document.getElementById("hero-canvas");
  const ctx = canvas.getContext("2d");
  let w, h;
  let offset = 0;

  const stars = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.55,
    r: Math.random() * 1.6 + 0.4
  }));

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  function draw() {
    const horizon = h * 0.58;

    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#050414");
    sky.addColorStop(0.6, "#14092d");
    sky.addColorStop(1, "#330b42");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, horizon);

    ctx.fillStyle = "rgba(255,255,255,0.75)";
    stars.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    const sunR = Math.min(w, h) * 0.16;
    const sunGrad = ctx.createLinearGradient(0, horizon - sunR * 1.4, 0, horizon);
    sunGrad.addColorStop(0, "#ffe600");
    sunGrad.addColorStop(0.55, "#ff3b8d");
    sunGrad.addColorStop(1, "#a100ff");
    ctx.save();
    ctx.beginPath();
    ctx.arc(w / 2, horizon - sunR * 0.35, sunR, 0, Math.PI * 2);
    ctx.fillStyle = sunGrad;
    ctx.shadowColor = "#ff007f";
    ctx.shadowBlur = 35;
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#060612";
    ctx.fillRect(0, horizon, w, h - horizon);

    ctx.strokeStyle = "rgba(0, 245, 255, 0.32)";
    ctx.lineWidth = 1;

    const cols = 18;
    for (let i = -cols; i <= cols; i++) {
      ctx.beginPath();
      ctx.moveTo(w / 2 + i * 28, horizon);
      ctx.lineTo(w / 2 + i * 190, h);
      ctx.stroke();
    }

    offset = (offset + 0.65) % 40;
    for (let i = 0; i < 16; i++) {
      const t = (i * 40 + offset) / (16 * 40);
      const y = horizon + Math.pow(t, 2.2) * (h - horizon);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "#ff007f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    ctx.lineTo(w, horizon);
    ctx.stroke();

    requestAnimationFrame(draw);
  }

  draw();
}
