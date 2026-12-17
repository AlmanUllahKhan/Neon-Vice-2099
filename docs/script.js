const SITE_CONFIG = {
  version: "v2.1.1",
  repoBase: "https://github.com/AlmanUllahKhan/Neon-Vice-2099",
  counterNamespace: "neon-vice-2099-alman",
  downloads: {
    windows: {
      url: "https://github.com/AlmanUllahKhan/Neon-Vice-2099/releases/download/v2.1.1/Neon.Vice.2099.Setup.2.1.1.exe",
      size: "147 MB",
      sha256: "dba6bdf589c2ce769dd427f5fa3e51f2311b9c350a8d09d853fbc47826977229"
    },
    macos: {
      url: "https://github.com/AlmanUllahKhan/Neon-Vice-2099/releases/download/v2.1.1/Neon.Vice.2099-2.1.1-arm64.dmg",
      size: "158 MB",
      sha256: "83070eca05c4d55f643dca5281558a10a2fccac86092d6504696616e55b687d3"
    }
  },
  screenshots: [
    {
      src: "screenshots/shot1.png",
      tag: "SPACE & HOVER",
      title: "Gargantua Eclipse & Cyber Volt X",
      desc: "Flagship spaceship hovering with dynamic world lighting and live shadows."
    },
    {
      src: "screenshots/shot2.png",
      tag: "GRAND PRIX",
      title: "Neon Vice Grand Prix",
      desc: "High-speed circuit with multi-biome trackside landmarks and rival racers."
    },
    {
      src: "screenshots/shot3.png",
      tag: "AIRPORT & JETS",
      title: "International Airport & Hangars",
      desc: "Fighter jets, taxi trail to Runway 01, and smooth high-altitude flight."
    },
    {
      src: "screenshots/shot4.png",
      tag: "HQ & OCEAN BAY",
      title: "Neon Vice HQ & South Bay",
      desc: "HQ estate, multi-floor parking towers, and 5-island ocean run."
    }
  ]
};

document.querySelectorAll(".js-version").forEach((el) => {
  el.textContent = SITE_CONFIG.version;
});

const winSizeEl = document.getElementById("win-size");
const macSizeEl = document.getElementById("mac-size");
const winShaEl = document.getElementById("win-sha");
const macShaEl = document.getElementById("mac-sha");
const dlWinBtn = document.getElementById("dl-win-btn");
const dlMacBtn = document.getElementById("dl-mac-btn");

if (winSizeEl) winSizeEl.textContent = SITE_CONFIG.downloads.windows.size;
if (macSizeEl) macSizeEl.textContent = SITE_CONFIG.downloads.macos.size;
if (winShaEl) winShaEl.textContent = SITE_CONFIG.downloads.windows.sha256;
if (macShaEl) macShaEl.textContent = SITE_CONFIG.downloads.macos.sha256;
if (dlWinBtn) dlWinBtn.href = SITE_CONFIG.downloads.windows.url;
if (dlMacBtn) dlMacBtn.href = SITE_CONFIG.downloads.macos.url;

const galleryGrid = document.getElementById("gallery-grid");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbTitle = document.getElementById("lightbox-title");
const lbDesc = document.getElementById("lightbox-desc");
const lbCounter = document.getElementById("lightbox-counter");
let currentShotIdx = 0;

if (galleryGrid) {
  SITE_CONFIG.screenshots.forEach((shot, idx) => {
    const card = document.createElement("div");
    card.className = "shot-card";
    card.setAttribute("role", "button");
    card.tabIndex = 0;
    card.setAttribute("aria-label", `Inspect ${shot.title}`);
    card.innerHTML = `
      <div class="shot-media">
        <span class="shot-tag">${shot.tag || "CAPTURE"}</span>
        <img src="${shot.src}" alt="NEON VICE 2099 — ${shot.title}" loading="lazy" />
      </div>
      <div class="shot-info">
        <h3>${shot.title}</h3>
        <p>${shot.desc}</p>
      </div>
    `;
    card.addEventListener("click", () => openLightbox(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
    galleryGrid.appendChild(card);
  });
}

function openLightbox(idx) {
  currentShotIdx = ((idx % SITE_CONFIG.screenshots.length) + SITE_CONFIG.screenshots.length) % SITE_CONFIG.screenshots.length;
  const shot = SITE_CONFIG.screenshots[currentShotIdx];
  if (lbImg) {
    lbImg.src = shot.src;
    lbImg.alt = `NEON VICE 2099 — ${shot.title}`;
  }
  if (lbTitle) lbTitle.textContent = shot.title;
  if (lbDesc) lbDesc.textContent = shot.desc;
  if (lbCounter) lbCounter.textContent = `${currentShotIdx + 1} / ${SITE_CONFIG.screenshots.length}`;
  if (lightbox) {
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }
}

function closeLightbox() {
  if (lightbox) {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
}

document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
document.getElementById("lb-prev")?.addEventListener("click", () => openLightbox(currentShotIdx - 1));
document.getElementById("lb-next")?.addEventListener("click", () => openLightbox(currentShotIdx + 1));
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const statsBox = document.getElementById("secret-stats-box");
    if (statsBox && statsBox.style.display === "block") {
      statsBox.style.display = "none";
    }
  }
  if (!lightbox || !lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(currentShotIdx - 1);
  if (e.key === "ArrowRight") openLightbox(currentShotIdx + 1);
});

document.querySelectorAll(".spec-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const os = tab.dataset.os;
    document.querySelectorAll(".spec-tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".spec-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `specs-${os}`);
    });
  });
});

(function detectOS() {
  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";
  const isMac = /Mac/i.test(platform) || /Macintosh|Mac OS X/i.test(ua);
  const isWin = /Win/i.test(platform) || /Windows/i.test(ua);

  const osText = document.getElementById("os-detected-text");
  const winRec = document.getElementById("win-recommended");
  const macRec = document.getElementById("mac-recommended");
  const winCard = document.getElementById("card-windows");
  const macCard = document.getElementById("card-macos");

  if (isMac) {
    if (osText) osText.textContent = `Detected macOS • Apple Silicon (${SITE_CONFIG.downloads.macos.size}) build ready on the Download page`;
    if (macRec) macRec.classList.remove("hidden");
    if (macCard) macCard.classList.add("recommended");
    document.querySelectorAll('.spec-tab[data-os="macos"]').forEach((t) => t.click());
  } else if (isWin) {
    if (osText) osText.textContent = `Detected Windows • 64-bit Installer (${SITE_CONFIG.downloads.windows.size}) ready on the Download page`;
    if (winRec) winRec.classList.remove("hidden");
    if (winCard) winCard.classList.add("recommended");
  }
})();

const toast = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".copy-sha-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const targetId = btn.dataset.target;
    const targetEl = targetId ? document.getElementById(targetId) : null;
    const text = targetEl ? targetEl.textContent.trim() : "";
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const helper = document.createElement("textarea");
      helper.value = text;
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
    }
    showToast("Copied to clipboard!");
  });
});

const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
navToggle?.addEventListener("click", () => {
  navLinks?.classList.toggle("open");
});

/* Secret Lifetime Visitor Counter (Invisible Button Next to Specs) */
(function initSecretVisitorStats() {
  const ns = SITE_CONFIG.counterNamespace;
  const API_BASE = `https://api.counterapi.dev/v1/${ns}`;
  const btn = document.getElementById("secret-stats-btn");
  const box = document.getElementById("secret-stats-box");
  const uniqueEl = document.getElementById("stat-unique");
  const totalEl = document.getElementById("stat-total");

  const cache = { unique: null, total: null };

  function safeGet(storage, key) {
    try { return storage.getItem(key); } catch (_) { return null; }
  }

  function safeSet(storage, key, val) {
    try { storage.setItem(key, val); } catch (_) {}
  }

  async function callCounter(key, increment) {
    const endpoint = increment ? `${API_BASE}/${key}/up` : `${API_BASE}/${key}`;
    try {
      const res = await fetch(endpoint, { cache: "no-store" });
      if (!res.ok) return increment ? null : 0;
      const data = await res.json();
      if (typeof data?.count === "number") return data.count;
      if (typeof data?.value === "number") return data.value;
      return null;
    } catch (_) {
      return null;
    }
  }

  function formatCount(val) {
    return typeof val === "number" ? val.toLocaleString() : "Offline";
  }

  function renderStats() {
    if (uniqueEl) uniqueEl.textContent = cache.unique === null ? "..." : formatCount(cache.unique);
    if (totalEl) totalEl.textContent = cache.total === null ? "..." : formatCount(cache.total);
  }

  async function trackVisitOnLoad() {
    const alreadyUnique = Boolean(safeGet(localStorage, "nv2099_unique_v1"));
    const alreadySession = Boolean(safeGet(sessionStorage, "nv2099_session_v1"));

    const [u, t] = await Promise.all([
      callCounter("unique-visitors", !alreadyUnique),
      callCounter("total-visits", !alreadySession)
    ]);

    if (!alreadyUnique && typeof u === "number") safeSet(localStorage, "nv2099_unique_v1", "1");
    if (!alreadySession && typeof t === "number") safeSet(sessionStorage, "nv2099_session_v1", "1");

    if (typeof u === "number") cache.unique = u;
    if (typeof t === "number") cache.total = t;
  }

  async function refreshLiveStats() {
    renderStats();
    const [u, t] = await Promise.all([
      callCounter("unique-visitors", false),
      callCounter("total-visits", false)
    ]);
    cache.unique = typeof u === "number" ? u : cache.unique;
    cache.total = typeof t === "number" ? t : cache.total;
    if (uniqueEl) uniqueEl.textContent = formatCount(cache.unique);
    if (totalEl) totalEl.textContent = formatCount(cache.total);
  }

  trackVisitOnLoad();

  btn?.addEventListener("click", () => {
    if (!box) return;
    const isOpen = box.style.display === "block";
    if (isOpen) {
      box.style.display = "none";
    } else {
      box.style.display = "block";
      refreshLiveStats();
    }
  });

  box?.addEventListener("click", () => {
    box.style.display = "none";
  });
})();

/* Synthwave Hero Canvas */
let resizeHeroCanvas = () => {};

(function initHeroCanvas() {
  const heroCanvas = document.getElementById("hero-canvas");
  if (!heroCanvas) return;
  const ctx = heroCanvas.getContext("2d");
  let w = 0, h = 0;

  const stars = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.52,
    r: Math.random() * 1.5 + 0.5,
    a: Math.random() * 0.7 + 0.25
  }));

  function resize() {
    const nextW = heroCanvas.offsetWidth;
    const nextH = heroCanvas.offsetHeight;
    if (!nextW || !nextH) return;
    w = heroCanvas.width = nextW;
    h = heroCanvas.height = nextH;
  }
  resizeHeroCanvas = resize;
  resize();
  window.addEventListener("resize", resize);

  let offset = 0;
  function tick() {
    if (w > 0 && h > 0 && heroCanvas.offsetParent !== null) {
      offset = (offset + 0.65) % 36;
      ctx.clearRect(0, 0, w, h);

      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.62);
      skyGrad.addColorStop(0, "#050510");
      skyGrad.addColorStop(0.55, "#120929");
      skyGrad.addColorStop(1, "#2b0a3d");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h * 0.62);

      for (const s of stars) {
        ctx.fillStyle = `rgba(238, 242, 255, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const sunY = h * 0.43;
      const sunR = Math.min(w, h) * 0.14;
      const sunGrad = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
      sunGrad.addColorStop(0, "#ffe600");
      sunGrad.addColorStop(0.55, "#ff007f");
      sunGrad.addColorStop(1, "#7928ca");
      ctx.save();
      ctx.beginPath();
      ctx.arc(w / 2, sunY, sunR, 0, Math.PI * 2);
      ctx.fillStyle = sunGrad;
      ctx.fill();

      ctx.fillStyle = "#16082e";
      for (let i = 1; i <= 5; i++) {
        const bandH = i * 2.2;
        const bandY = sunY + sunR * (0.12 + i * 0.14);
        ctx.fillRect(w / 2 - sunR, bandY, sunR * 2, bandH);
      }
      ctx.restore();

      const horizonY = h * 0.6;
      ctx.fillStyle = "#060612";
      ctx.fillRect(0, horizonY, w, h - horizonY);

      ctx.strokeStyle = "rgba(0, 245, 255, 0.28)";
      ctx.lineWidth = 1;

      for (let i = -14; i <= 14; i++) {
        const topX = w / 2 + i * 32;
        const botX = w / 2 + i * 150;
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(botX, h);
        ctx.stroke();
      }

      for (let j = 0; j < 11; j++) {
        const progress = ((j * 36 + offset) % (h - horizonY)) / (h - horizonY);
        const y = horizonY + Math.pow(progress, 1.55) * (h - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    requestAnimationFrame(tick);
  }
  tick();
})();

/* Multipage Hash Router */
const PAGE_TITLES = {
  home: "NEON VICE 2099 — Official Desktop Download (Windows & Mac)",
  features: "World & Features — NEON VICE 2099",
  screenshots: "Official Screenshots — NEON VICE 2099",
  changelog: `${SITE_CONFIG.version} Patch Notes — NEON VICE 2099`,
  download: `Download ${SITE_CONFIG.version} — NEON VICE 2099`,
  specs: "System Requirements — NEON VICE 2099"
};

const VALID_PAGES = Object.keys(PAGE_TITLES);
const pageViews = document.querySelectorAll(".page-view");
const navRouteLinks = document.querySelectorAll("a[data-nav]");

function normalizePage(raw) {
  const clean = (raw || "").replace(/^#/, "").toLowerCase();
  if (!clean || clean === "top" || clean === "home") return "home";
  return VALID_PAGES.includes(clean) ? clean : "home";
}

function showPage(pageName, updateHash = true) {
  const page = normalizePage(pageName);

  pageViews.forEach((view) => {
    view.classList.toggle("active", view.dataset.page === page);
  });

  navRouteLinks.forEach((link) => {
    link.classList.toggle("active-link", link.dataset.nav === page);
  });

  document.title = PAGE_TITLES[page];
  navLinks?.classList.remove("open");
  closeLightbox();

  if (updateHash) {
    const targetHash = `#${page}`;
    if (window.location.hash !== targetHash) {
      history.pushState(null, "", targetHash);
    }
  }

  try {
    window.scrollTo({ top: 0, behavior: "instant" });
  } catch (_) {
    window.scrollTo(0, 0);
  }

  if (page === "home") {
    requestAnimationFrame(() => resizeHeroCanvas());
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href || href === "#") return;
  const key = href.slice(1).toLowerCase();
  if (key === "top" || VALID_PAGES.includes(key)) {
    e.preventDefault();
    showPage(key, true);
  }
});

window.addEventListener("hashchange", () => {
  showPage(window.location.hash, false);
});

showPage(window.location.hash, false);
