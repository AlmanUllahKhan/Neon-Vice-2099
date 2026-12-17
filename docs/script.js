const SITE_CONFIG = {
  version: "v2.1.0",
  repoBase: "https://github.com/AlmanUllahKhan/Neon-Vice-2099",
  downloads: {
    windows: {
      url: "https://github.com/AlmanUllahKhan/Neon-Vice-2099/releases/download/v2.1.0/Neon.Vice.2099.Setup.2.1.0.exe",
      size: "147 MB",
      sha256: "816644c9379387b1d66470e24ee04c983dc8227137296c6f1c4dac98b07557b9"
    },
    macos: {
      url: "https://github.com/AlmanUllahKhan/Neon-Vice-2099/releases/download/v2.1.0/Neon%20Vice%202099-2.1.0-arm64.dmg",
      size: "160 MB",
      sha256: "0bd475e593f27ed4f911adcbb22dc25c53a7ac519c6a775ee14dee86ee91bd11"
    }
  },
  screenshots: [
    {
      src: "screenshots/shot1.png",
      title: "Gargantua Eclipse & Cyber Volt X",
      desc: "Flagship spaceship hovering with dynamic world lighting and live shadows."
    },
    {
      src: "screenshots/shot2.png",
      title: "Neon Vice Grand Prix",
      desc: "High-speed circuit with multi-biome trackside landmarks and rival racers."
    },
    {
      src: "screenshots/shot3.png",
      title: "International Airport & Hangars",
      desc: "Fighter jets, taxi trail to Runway 01, and smooth high-altitude flight."
    },
    {
      src: "screenshots/shot4.png",
      title: "Neon Vice HQ & South Bay",
      desc: "HQ estate, multi-floor parking towers, and 5-island ocean run."
    }
  ]
};

// Populate dynamic version, sizes, and SHA-256 values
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

// Detect OS to highlight recommended card and hero CTA
(function detectOS() {
  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";
  const isMac = /Mac/i.test(platform) || /Macintosh|Mac OS X/i.test(ua);
  const isWin = /Win/i.test(platform) || /Windows/i.test(ua);

  const osText = document.getElementById("os-detected-text");
  const heroBtn = document.getElementById("hero-primary-dl");
  const winRec = document.getElementById("win-recommended");
  const macRec = document.getElementById("mac-recommended");
  const winCard = document.getElementById("card-windows");
  const macCard = document.getElementById("card-macos");

  if (isMac) {
    if (osText) osText.textContent = `Detected macOS • Direct Apple Silicon (${SITE_CONFIG.downloads.macos.size}) download`;
    if (heroBtn) {
      heroBtn.textContent = "Download for MacBook (.dmg)";
      heroBtn.href = SITE_CONFIG.downloads.macos.url;
      heroBtn.setAttribute("download", "");
    }
    if (macRec) macRec.classList.remove("hidden");
    if (macCard) macCard.classList.add("recommended");
    document.querySelectorAll('.spec-tab[data-os="macos"]').forEach((t) => t.click());
  } else if (isWin) {
    if (osText) osText.textContent = `Detected Windows • Direct Installer (${SITE_CONFIG.downloads.windows.size}) download`;
    if (heroBtn) {
      heroBtn.textContent = "Download for Windows (.exe)";
      heroBtn.href = SITE_CONFIG.downloads.windows.url;
      heroBtn.setAttribute("download", "");
    }
    if (winRec) winRec.classList.remove("hidden");
    if (winCard) winCard.classList.add("recommended");
  }
})();

// Render screenshot gallery
const galleryGrid = document.getElementById("gallery-grid");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbTitle = document.getElementById("lightbox-title");
const lbDesc = document.getElementById("lightbox-desc");
const lbCounter = document.getElementById("lightbox-counter");
let currentShotIdx = 0;

if (galleryGrid) {
  SITE_CONFIG.screenshots.forEach((shot, idx) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "gallery-item";
    item.setAttribute("aria-label", `Inspect ${shot.title}`);
    item.innerHTML = `
      <img src="${shot.src}" alt="${shot.title}" loading="lazy" />
      <div class="gallery-caption">
        <strong>${shot.title}</strong>
        <span>${shot.desc}</span>
      </div>
    `;
    item.addEventListener("click", () => openLightbox(idx));
    galleryGrid.appendChild(item);
  });
}

function openLightbox(idx) {
  currentShotIdx = ((idx % SITE_CONFIG.screenshots.length) + SITE_CONFIG.screenshots.length) % SITE_CONFIG.screenshots.length;
  const shot = SITE_CONFIG.screenshots[currentShotIdx];
  if (lbImg) {
    lbImg.src = shot.src;
    lbImg.alt = shot.title;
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
  if (!lightbox || !lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(currentShotIdx - 1);
  if (e.key === "ArrowRight") openLightbox(currentShotIdx + 1);
});

// System requirements tabs
document.querySelectorAll(".spec-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const os = tab.dataset.os;
    document.querySelectorAll(".spec-tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".spec-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `specs-${os}`);
    });
  });
});

// Copy buttons (SHA-256 & macOS fix command)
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

// Mobile / compact nav toggle
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
navToggle?.addEventListener("click", () => {
  navLinks?.classList.toggle("open");
});
navLinks?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Subtle synthwave grid animation in hero canvas
(function initHeroCanvas() {
  const heroCanvas = document.getElementById("hero-canvas");
  if (!heroCanvas) return;
  const ctx = heroCanvas.getContext("2d");
  let w = 0, h = 0;

  function resize() {
    w = heroCanvas.width = heroCanvas.offsetWidth || window.innerWidth;
    h = heroCanvas.height = heroCanvas.offsetHeight || window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  let offset = 0;
  function tick() {
    offset = (offset + 0.6) % 40;
    ctx.clearRect(0, 0, w, h);

    const horizonY = h * 0.62;
    ctx.strokeStyle = "rgba(0, 240, 255, 0.16)";
    ctx.lineWidth = 1;

    for (let i = -12; i <= 12; i++) {
      const topX = w / 2 + i * 36;
      const botX = w / 2 + i * 140;
      ctx.beginPath();
      ctx.moveTo(topX, horizonY);
      ctx.lineTo(botX, h);
      ctx.stroke();
    }

    for (let j = 0; j < 10; j++) {
      const y = horizonY + ((j * 40 + offset) % (h - horizonY));
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    requestAnimationFrame(tick);
  }
  tick();
})();
