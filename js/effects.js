"use strict";

(() => {
  // Interactive Showcase Tabs
  const tabs = document.querySelectorAll(".showcase-tab");
  const panels = document.querySelectorAll(".showcase-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        const active = p.dataset.panel === target;
        p.classList.toggle("is-active", active);
        p.hidden = !active;
      });
    });
  });

  // Live GitHub Latest Release Badge
  const badge = document.getElementById("liveReleaseBadge");
  if (badge) {
    fetch("https://api.github.com/repos/harpiauniverse/Harpia-Universe/releases/latest")
      .then((r) => (r.ok ? r.json() : null))
      .then((rel) => {
        if (rel && rel.tag_name) {
          badge.textContent = `BUILD ATUAL ${rel.tag_name} • ACESSO ANTECIPADO WINDOWS`;
        }
      })
      .catch(() => {});
  }

  // Deep Space Interactive Starfield Canvas
  const canvas = document.getElementById("spaceCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let mouseX = 0.5;
  let mouseY = 0.5;
  const stars = [];
  const STAR_COUNT = 160;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function initStars() {
    stars.length = 0;
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.25 + Math.random() * 0.9,
        r: 0.6 + Math.random() * 1.5,
        hue: Math.random() > 0.78 ? "#67e8f9" : "#dbeafe",
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  window.addEventListener("resize", () => {
    resize();
    initStars();
  });

  window.addEventListener("pointermove", (e) => {
    mouseX = e.clientX / Math.max(1, w);
    mouseY = e.clientY / Math.max(1, h);
  });

  resize();
  initStars();

  let t = 0;
  function frame() {
    t += 0.016;
    ctx.clearRect(0, 0, w, h);

    // Subtle drifting nebula glow
    const nx = w * (0.68 + (mouseX - 0.5) * 0.06);
    const ny = h * (0.28 + (mouseY - 0.5) * 0.06);
    const grad = ctx.createRadialGradient(nx, ny, 20, nx, ny, Math.max(w, h) * 0.55);
    grad.addColorStop(0, "rgba(34, 211, 238, 0.11)");
    grad.addColorStop(0.5, "rgba(30, 64, 175, 0.06)");
    grad.addColorStop(1, "rgba(2, 5, 10, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const px = (mouseX - 0.5) * 24;
    const py = (mouseY - 0.5) * 24;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.y += s.z * 0.18;
      if (s.y > h + 4) {
        s.y = -4;
        s.x = Math.random() * w;
      }
      const alpha = 0.45 + 0.45 * Math.sin(t * 1.6 + s.phase);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.hue;
      ctx.beginPath();
      ctx.arc(s.x - px * s.z, s.y - py * s.z, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    requestAnimationFrame(frame);
  }
})();
