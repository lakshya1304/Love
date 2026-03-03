/* =========================================================
   Happy Birthday Priyanshi Verma 💖
   Vanilla JS. No frameworks. All buttons work.
   If any button "doesn't work", it’s almost always:
   - Modal overlay not closing
   - Event listeners not attached
   - Elements blocked by pointer-events
   This fixes all three. You're welcome.
   ========================================================= */

(() => {
  "use strict";

  // ---------- Helpers ----------
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) =>
    Array.from(parent.querySelectorAll(sel));

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    window.clearTimeout(toast._tm);
    toast._tm = window.setTimeout(() => t.classList.remove("is-show"), 2400);
  }

  function lockBody(isLocked) {
    document.body.classList.toggle("is-locked", isLocked);
  }

  function openModal(modalEl) {
    modalEl.classList.add("modal--open");
    lockBody(true);
  }

  function closeModal(modalEl) {
    modalEl.classList.remove("modal--open");
    lockBody(false);
  }

  function smoothScrollTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---------- Init after DOM ----------
  document.addEventListener("DOMContentLoaded", () => {
    setupNav();
    setupTypewriter();
    setupLoveMeter();
    setupCountdown();
    setupAudio();
    setupModalAndConfetti();
    setupTimelineHearts();
    setupGallery();
    setupCinemaMode();
    setupSecret();
    setupBlessings();
    setupGame(); // ✅ now small + draggable basket (NO slider)
    setupAmbientPetals();
    setupActiveNavHighlight();
  });

  // ---------- Nav ----------
  function setupNav() {
    const navToggle = $("#navToggle");
    const nav = $("#nav");

    function closeNav() {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }

    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close on click
    $$(".nav__link", nav).forEach((a) => {
      a.addEventListener("click", () => {
        closeNav();
      });
    });

    // Close on outside click (mobile)
    document.addEventListener("click", (e) => {
      const isClickInside =
        nav.contains(e.target) || navToggle.contains(e.target);
      if (!isClickInside) closeNav();
    });
  }

  function setupActiveNavHighlight() {
    const links = $$(".nav__link");
    const sections = links
      .map((l) => {
        const id = l.getAttribute("href")?.slice(1);
        const el = id ? document.getElementById(id) : null;
        return el ? { id, el, link: l } : null;
      })
      .filter(Boolean);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((x) => x.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;

        const id = visible.target.id;
        sections.forEach((s) =>
          s.link.classList.toggle("is-active", s.id === id),
        );
      },
      { root: null, threshold: [0.2, 0.35, 0.5] },
    );

    sections.forEach((s) => io.observe(s.el));
  }

  // ---------- Typewriter ----------
  function setupTypewriter() {
    const el = $("#typewriter");
    const lines = [
      "Priyanshi, you make my world softer.",
      "Jaan, I choose you. Again. Every day.",
      "Buggu, your smile is my favorite home.",
      "Rasmalai, you’re sweetness with a soul.",
      "Sweetheart, distance can’t reduce love. Only sharpen it.",
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const text = lines[lineIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = text.slice(0, charIndex);
        if (charIndex >= text.length) {
          deleting = true;
          setTimeout(tick, 1400);
          return;
        }
      } else {
        charIndex--;
        el.textContent = text.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          lineIndex = (lineIndex + 1) % lines.length;
        }
      }
      setTimeout(tick, deleting ? 26 : 38);
    }

    tick();
  }

  // ---------- Love Meter ----------
  function setupLoveMeter() {
    const slider = $("#loveMeter");
    const out = $("#loveMeterText");

    function label(v) {
      const n = Number(v);
      if (n <= 10) return "Tiny crush… still cute 😌";
      if (n <= 25) return "Soft feelings warming up 💗";
      if (n <= 45) return "Okay, this is serious 😳";
      if (n <= 65) return "Deep love. Stable. Real. 🫶";
      if (n <= 85) return "Wild devotion with calm respect 💞";
      if (n <= 99) return "Almost infinite… don’t panic ♾️";
      return "Infinite love ♾️";
    }

    const update = () =>
      (out.textContent = `${slider.value}/100: ${label(slider.value)}`);
    slider.addEventListener("input", update);
    update();
  }

  // ---------- Countdown to next March 4 ----------
  function setupCountdown() {
    const dEl = $("#cdDays");
    const hEl = $("#cdHours");
    const mEl = $("#cdMins");
    const sEl = $("#cdSecs");

    function nextMarch4() {
      const now = new Date();
      const year = now.getFullYear();
      const targetThisYear = new Date(year, 2, 4, 0, 0, 0); // March = 2
      return now < targetThisYear ? targetThisYear : (
          new Date(year + 1, 2, 4, 0, 0, 0)
        );
    }

    const target = nextMarch4();

    function tick() {
      const now = new Date();
      let diff = target.getTime() - now.getTime();
      if (diff < 0) diff = 0;

      const sec = Math.floor(diff / 1000);
      const days = Math.floor(sec / 86400);
      const hours = Math.floor((sec % 86400) / 3600);
      const mins = Math.floor((sec % 3600) / 60);
      const secs = sec % 60;

      dEl.textContent = String(days);
      hEl.textContent = String(hours).padStart(2, "0");
      mEl.textContent = String(mins).padStart(2, "0");
      sEl.textContent = String(secs).padStart(2, "0");
    }

    tick();
    setInterval(tick, 1000);
  }

  // ---------- Audio ----------
  function setupAudio() {
    const audio = $("#bgm");
    const btnPlaySong = $("#btnPlaySong");
    const btnToggle = $("#btnAudioToggle");
    const vol = $("#volume");

    // Default volume
    audio.volume = clamp(Number(vol.value), 0, 1);

    function setIcon(isPlaying) {
      btnToggle.innerHTML =
        isPlaying ?
          '<i class="fa-solid fa-pause"></i>'
        : '<i class="fa-solid fa-play"></i>';
    }

    async function safePlay() {
      try {
        await audio.play();
        setIcon(true);
        toast("Playing your song 🎶");
      } catch (e) {
        toast("Tap once to allow audio (browser rules).");
      }
    }

    function pause() {
      audio.pause();
      setIcon(false);
      toast("Paused. (Temporary heartbreak.)");
    }

    btnPlaySong.addEventListener("click", () => {
      if (audio.paused) safePlay();
      else pause();
    });

    btnToggle.addEventListener("click", () => {
      if (audio.paused) safePlay();
      else pause();
    });

    vol.addEventListener("input", () => {
      audio.volume = clamp(Number(vol.value), 0, 1);
    });

    audio.addEventListener("ended", () => setIcon(false));
    setIcon(false);

    $("#btnUnlockScroll").addEventListener("click", () =>
      smoothScrollTo("secret"),
    );
  }

  // ---------- Modal + Confetti ----------
  function setupModalAndConfetti() {
    const modal = $("#surpriseModal");
    const btnStart = $("#btnStartSurprise");
    const btnNotNow = $("#btnNotNow");

    openModal(modal);

    modal.addEventListener("click", (e) => {
      const close = e.target?.getAttribute?.("data-close") === "true";
      if (close) closeModal(modal);
    });

    btnNotNow.addEventListener("click", () => {
      closeModal(modal);
      toast("Okay. Surprise stays ready 💖");
    });

    btnStart.addEventListener("click", async () => {
      closeModal(modal);
      toast("Surprise started ✨");
      runConfetti(5200);
      setTimeout(() => smoothScrollTo("kavita"), 500);

      const audio = $("#bgm");
      try {
        await audio.play();
        $("#btnAudioToggle").innerHTML = '<i class="fa-solid fa-pause"></i>';
      } catch (_) {}
    });

    const finalPopup = $("#finalPopup");
    finalPopup.addEventListener("click", (e) => {
      const close = e.target?.getAttribute?.("data-close") === "true";
      if (close) closeModal(finalPopup);
    });
    $("#btnFinalClose").addEventListener("click", () => closeModal(finalPopup));
  }

  function runConfetti(durationMs = 5000) {
    const canvas = $("#confettiCanvas");
    const ctx = canvas.getContext("2d");
    const DPR = Math.max(1, Math.floor(window.devicePixelRatio || 1));

    function resize() {
      canvas.width = Math.floor(window.innerWidth * DPR);
      canvas.height = Math.floor(window.innerHeight * DPR);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    canvas.style.opacity = "1";

    const pieces = [];
    const colors = [
      "rgba(255,79,161,0.95)",
      "rgba(255,210,122,0.95)",
      "rgba(179,107,255,0.9)",
      "rgba(255,176,133,0.95)",
      "rgba(255,255,255,0.9)",
    ];

    const count = Math.floor(140 * (window.innerWidth / 420));
    for (let i = 0; i < count; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -Math.random() * canvas.height * 0.2,
        w: (6 + Math.random() * 10) * DPR,
        h: (8 + Math.random() * 14) * DPR,
        vx: (-1 + Math.random() * 2) * DPR,
        vy: (2 + Math.random() * 6) * DPR,
        rot: Math.random() * Math.PI,
        vr: -0.08 + Math.random() * 0.16,
        c: colors[(Math.random() * colors.length) | 0],
        life: 0,
      });
    }

    const start = performance.now();

    function draw(now) {
      const t = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of pieces) {
        p.life += 1;
        p.x += p.vx + Math.sin(p.life / 18) * 0.6 * DPR;
        p.y += p.vy;
        p.rot += p.vr;

        if (p.y > canvas.height + 40 * DPR) {
          p.y = -20 * DPR;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (t < durationMs) {
        requestAnimationFrame(draw);
      } else {
        canvas.style.opacity = "0";
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(draw);
  }

  // ---------- Timeline heart reactions ----------
  function setupTimelineHearts() {
    $$(".heartBtn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rect = btn.getBoundingClientRect();
        burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2);
      });
    });
  }

  function burstHearts(x, y) {
    const wrap = document.createElement("div");
    wrap.className = "heartBurst";
    document.body.appendChild(wrap);

    const hearts = ["💖", "💘", "💗", "💞", "✨"];
    const count = 16;

    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "h";
      s.textContent = hearts[(Math.random() * hearts.length) | 0];

      const dx = (-70 + Math.random() * 140).toFixed(1) + "px";
      const dy = (60 + Math.random() * 170).toFixed(1) + "px";
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      s.style.setProperty("--dx", dx);
      s.style.setProperty("--dy", dy);
      s.style.fontSize = `${14 + Math.random() * 14}px`;

      wrap.appendChild(s);
    }

    setTimeout(() => wrap.remove(), 950);
  }

  // ---------- Gallery (filters, polaroid, lightbox, keyboard nav) ----------
  function setupGallery() {
    const masonry = $("#masonry");
    const shots = $$(".shot", masonry);
    const filterBtns = $$(".filterBtn");
    const polaroidToggle = $("#polaroidToggle");

    const lightbox = $("#lightbox");
    const lbImg = $("#lbImg");
    const lbCap = $("#lbCap");
    const lbPrev = $("#lbPrev");
    const lbNext = $("#lbNext");

    let current = 0;
    let currentList = shots;

    function setFilter(name) {
      filterBtns.forEach((b) => {
        const active = b.dataset.filter === name;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      shots.forEach((s) => {
        const cat = s.dataset.category;
        const show = name === "all" || cat === name;
        s.style.display = show ? "" : "none";
      });

      currentList = shots.filter((s) => s.style.display !== "none");
    }

    filterBtns.forEach((b) =>
      b.addEventListener("click", () => setFilter(b.dataset.filter)),
    );
    setFilter("all");

    polaroidToggle.addEventListener("change", () => {
      masonry.classList.toggle("is-polaroid", polaroidToggle.checked);
      toast(
        polaroidToggle.checked ? "Polaroid mode ON 📸" : "Polaroid mode OFF",
      );
    });

    function openLightbox(indexInFiltered) {
      current = clamp(indexInFiltered, 0, currentList.length - 1);
      const fig = currentList[current];
      const img = $("img", fig);
      lbImg.src = img.getAttribute("src");
      lbCap.textContent =
        fig.dataset.caption ||
        fig.querySelector("figcaption")?.textContent ||
        "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      lockBody(true);
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      lockBody(false);
      lbImg.src = "";
    }

    function step(dir) {
      if (!currentList.length) return;
      current = (current + dir + currentList.length) % currentList.length;
      openLightbox(current);
    }

    shots.forEach((fig) => {
      fig.addEventListener("click", () => {
        const filteredIndex = currentList.indexOf(fig);
        if (filteredIndex >= 0) openLightbox(filteredIndex);
      });
    });

    lbPrev.addEventListener("click", () => step(-1));
    lbNext.addEventListener("click", () => step(1));

    lightbox.addEventListener("click", (e) => {
      const close = e.target?.getAttribute?.("data-close") === "true";
      if (close) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  // ---------- Cinema mode + fullscreen ----------
  function setupCinemaMode() {
    const cinemaToggle = $("#cinemaToggle");
    cinemaToggle.addEventListener("change", () => {
      document.body.classList.toggle("is-cinema", cinemaToggle.checked);
      toast(cinemaToggle.checked ? "Cinema mode ON 🎥" : "Cinema mode OFF");
    });

    $$(".fullscreenBtn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const card = btn.closest(".videoCard");
        const v = $("video", card);
        if (!v) return;

        try {
          if (v.requestFullscreen) await v.requestFullscreen();
          else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
        } catch (_) {
          toast("Fullscreen not available here.");
        }
      });
    });
  }

  // ---------- Secret passcode ----------
  function setupSecret() {
    const form = $("#secretForm");
    const input = $("#passcode");
    const msg = $("#secretMsg");
    const err = $("#secretError");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (input.value || "").trim().toLowerCase();

      err.classList.add("hidden");

      if (val === "rasmalai") {
        msg.classList.remove("hidden");
        toast("Unlocked 💖");
        const r = msg.getBoundingClientRect();
        burstHearts(r.left + r.width * 0.5, r.top + 80);
        input.value = "";
      } else {
        msg.classList.add("hidden");
        err.textContent = "Nope 😌 Try again, jaan. Hint: it’s “rasmalai”.";
        err.classList.remove("hidden");
      }
    });
  }

  // ---------- Blessings ----------
  function setupBlessings() {
    const grid = $("#blessGrid");
    const btn = $("#shuffleBlessings");

    const blessings = [
      "May your smile stay forever, Priyanshi.",
      "May success chase you like you chase perfection.",
      "May love protect you, loudly and quietly.",
      "May your heart stay soft, even when life isn’t.",
      "May your dreams grow bigger than your doubts.",
      "May you always feel safe, respected, and adored.",
      "May your days be light and your nights be peaceful.",
      "May your tears be rare and your laughter be daily.",
      "May you receive the kind of love you deserve.",
      "May every birthday bring you closer to your best life.",
    ];

    function render(list) {
      grid.innerHTML = "";
      list.forEach((text) => {
        const card = document.createElement("div");
        card.className = "blessCard";
        card.innerHTML = `
          <div class="blessIcon" aria-hidden="true"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
          <p class="blessText">${text}</p>
        `;
        grid.appendChild(card);
      });
    }

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = (Math.random() * (i + 1)) | 0;
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    render(blessings);

    btn.addEventListener("click", () => {
      render(shuffle(blessings));
      toast("Blessings shuffled ✨");
    });
  }

  // ---------- Game: Catch the Hearts ----------
  // ✅ REQUIRED CHANGE:
  // - Make game smaller
  // - Remove slider
  // - Make basket movable by dragging on canvas (mouse/touch), keyboard still works
  // ✅ Everything outside this function is unchanged.
  function setupGame() {
    const canvas = $("#gameCanvas");
    const ctx = canvas.getContext("2d");
    const scoreEl = $("#score");
    const hitsEl = $("#hits");
    const msgEl = $("#gameMsg");
    const btnStart = $("#btnStartGame");

    const btnLeft = $("#btnLeft");
    const btnRight = $("#btnRight");
    if (btnLeft) btnLeft.style.display = "none";
    if (btnRight) btnRight.style.display = "none";

    // Remove slider if it exists from earlier versions
    const oldSlider = $("#basketSlider");
    if (oldSlider) oldSlider.remove();

    // Make layout small without touching CSS
    const wrap = canvas.closest(".gameWrap") || canvas.parentElement;
    if (wrap) {
      wrap.style.maxWidth = "560px";
      wrap.style.marginInline = "auto";
    }
    canvas.style.width = "100%";
    canvas.style.maxWidth = "560px";
    canvas.style.height = "auto";
    canvas.style.touchAction = "none"; // smooth drag on mobile

    const DPR = Math.max(1, Math.floor(window.devicePixelRatio || 1));

    // ✅ smaller game size
    const baseW = 620;
    const baseH = 360;

    function resizeCanvas() {
      canvas.width = baseW * DPR;
      canvas.height = baseH * DPR;
    }
    resizeCanvas();

    let running = false;
    let score = 0;
    let hits = 0;

    // ✅ slightly smaller basket
    const basket = {
      x: baseW / 2,
      y: baseH - 46,
      w: 118,
      h: 24,
      vx: 0,
    };

    let leftHeld = false;
    let rightHeld = false;

    // ✅ drag-to-move
    let dragging = false;
    let dragOffset = 0;

    let drops = [];
    let lastSpawn = 0;

    function reset() {
      score = 0;
      hits = 0;
      drops = [];
      basket.x = baseW / 2;
      basket.vx = 0;
      scoreEl.textContent = String(score);
      hitsEl.textContent = String(hits);
      msgEl.textContent = "Drag the Buggu Basket 💖 (or use A/D / Arrow keys)";
    }

    function spawn(now) {
      const interval = clamp(560 - score * 3, 210, 560);
      if (now - lastSpawn < interval) return;
      lastSpawn = now;

      const isBomb = Math.random() < clamp(0.16 + score * 0.002, 0.16, 0.33);
      const x = 24 + Math.random() * (baseW - 48);
      const speed = 2.4 + Math.random() * 2.0 + score * 0.018;

      drops.push({
        x,
        y: -20,
        r: isBomb ? 14 : 13,
        vy: speed,
        type: isBomb ? "bomb" : "heart",
        wob: Math.random() * Math.PI * 2,
      });
    }

    function setMilestoneText() {
      if (score === 10) msgEl.textContent = "Buggu level unlocked 😭💖";
      if (score === 25) msgEl.textContent = "Rasmalai streak 🔥";
      if (score === 50) msgEl.textContent = "Sweetheart champion 🏆";
    }

    function showFinalPopup() {
      const modal = $("#finalPopup");
      $("#finalText").textContent =
        "Happy Birthday Priyanshi Verma, I love you beyond words.";
      openModal(modal);
      runConfetti(4500);
    }

    function drawBackdrop() {
      ctx.save();
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      for (let i = 0; i < 14; i++) {
        const x = ((i * 61 + score * 9) % baseW) * DPR;
        const y = ((i * 37 + score * 6) % baseH) * DPR;
        ctx.beginPath();
        ctx.arc(x, y, (1 + (i % 3)) * DPR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawBasket() {
      const x = (basket.x - basket.w / 2) * DPR;
      const y = basket.y * DPR;
      const w = basket.w * DPR;
      const h = basket.h * DPR;

      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 2 * DPR;

      roundRect(ctx, x, y, w, h, 14 * DPR);
      ctx.fill();
      ctx.stroke();

      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = "rgba(255,79,161,0.35)";
      ctx.lineWidth = 3 * DPR;
      roundRect(ctx, x, y - 3 * DPR, w, h, 14 * DPR);
      ctx.stroke();

      ctx.globalAlpha = 0.9;
      ctx.fillStyle = "rgba(255,255,255,0.86)";
      ctx.font = `${13 * DPR}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("BUGGU BASKET", basket.x * DPR, basket.y * DPR + 17 * DPR);

      if (!running) {
        ctx.globalAlpha = 0.55;
        ctx.font = `${12 * DPR}px Inter, sans-serif`;
        ctx.fillText("drag me 👉", basket.x * DPR, basket.y * DPR - 8 * DPR);
      }

      ctx.restore();
    }

    function drawDrop(d) {
      ctx.save();
      ctx.translate(d.x * DPR, d.y * DPR);
      ctx.font = `${(d.type === "heart" ? 26 : 24) * DPR}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(d.type === "heart" ? "💖" : "💣", 0, 10 * DPR);
      ctx.restore();
    }

    function update(now) {
      if (!running) return;

      // keyboard movement (drag overrides)
      if (!dragging) {
        const speed = 6.2;
        basket.vx = 0;
        if (leftHeld) basket.vx = -speed;
        if (rightHeld) basket.vx = speed;

        basket.x += basket.vx;
        basket.x = clamp(basket.x, basket.w / 2 + 6, baseW - basket.w / 2 - 6);
      }

      spawn(now);

      for (const d of drops) {
        d.wob += 0.06;
        d.y += d.vy;
        d.x += Math.sin(d.wob) * 0.55;
      }

      const bx1 = basket.x - basket.w / 2;
      const bx2 = basket.x + basket.w / 2;
      const by1 = basket.y;
      const by2 = basket.y + basket.h;

      drops = drops.filter((d) => {
        if (d.y > baseH + 40) return false;

        const inX = d.x >= bx1 && d.x <= bx2;
        const inY = d.y >= by1 - 10 && d.y <= by2 + 10;

        if (inX && inY) {
          if (d.type === "heart") {
            score += 1;
            scoreEl.textContent = String(score);
            setMilestoneText();
            if (score === 10 || score === 25 || score === 50)
              burstHearts(window.innerWidth * 0.5, window.innerHeight * 0.35);
            if (score >= 50) {
              running = false;
              showFinalPopup();
            }
          } else {
            hits += 1;
            hitsEl.textContent = String(hits);
            score = Math.max(0, score - 3);
            scoreEl.textContent = String(score);
            msgEl.textContent = "Bomb hit 😭 Focus, chidku.";
            toast("💣 -3 points");
          }
          return false;
        }

        return true;
      });

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawBackdrop();
      drops.forEach(drawDrop);
      drawBasket();

      requestAnimationFrame(update);
    }

    // --- Drag helpers ---
    function canvasToGameX(clientX) {
      const rect = canvas.getBoundingClientRect();
      const t = clamp((clientX - rect.left) / rect.width, 0, 1);
      return t * baseW;
    }

    function canvasToGameY(clientY) {
      const rect = canvas.getBoundingClientRect();
      const t = clamp((clientY - rect.top) / rect.height, 0, 1);
      return t * baseH;
    }

    function hitBasket(gx, gy) {
      const bx1 = basket.x - basket.w / 2;
      const bx2 = basket.x + basket.w / 2;
      const by1 = basket.y;
      const by2 = basket.y + basket.h;
      return gx >= bx1 && gx <= bx2 && gy >= by1 && gy <= by2;
    }

    canvas.addEventListener("pointerdown", (e) => {
      const gx = canvasToGameX(e.clientX);
      const gy = canvasToGameY(e.clientY);
      if (hitBasket(gx, gy)) {
        dragging = true;
        dragOffset = gx - basket.x;
        canvas.setPointerCapture(e.pointerId);
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const gx = canvasToGameX(e.clientX);
      basket.x = gx - dragOffset;
      basket.x = clamp(basket.x, basket.w / 2 + 6, baseW - basket.w / 2 - 6);
    });

    function stopDrag(e) {
      if (!dragging) return;
      dragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {}
    }

    canvas.addEventListener("pointerup", stopDrag);
    canvas.addEventListener("pointercancel", stopDrag);
    canvas.addEventListener("pointerleave", stopDrag);

    btnStart.addEventListener("click", () => {
      reset();
      running = true;
      lastSpawn = 0;
      requestAnimationFrame(update);
      toast("Game started 💘");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A")
        leftHeld = true;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D")
        rightHeld = true;
    });
    document.addEventListener("keyup", (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A")
        leftHeld = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D")
        rightHeld = false;
    });

    reset();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBackdrop();
    drawBasket();

    function roundRect(c, x, y, w, h, r) {
      const rr = Math.min(r, w / 2, h / 2);
      c.beginPath();
      c.moveTo(x + rr, y);
      c.arcTo(x + w, y, x + w, y + h, rr);
      c.arcTo(x + w, y + h, x, y + h, rr);
      c.arcTo(x, y + h, x, y, rr);
      c.arcTo(x, y, x + w, y, rr);
      c.closePath();
    }
  }

  // ---------- Ambient petals/hearts canvas ----------
  function setupAmbientPetals() {
    const canvas = $("#petalsCanvas");
    const ctx = canvas.getContext("2d");
    const DPR = Math.max(1, Math.floor(window.devicePixelRatio || 1));

    let W = 0;
    let H = 0;

    function resize() {
      W = Math.floor(window.innerWidth * DPR);
      H = Math.floor(window.innerHeight * DPR);
      canvas.width = W;
      canvas.height = H;
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const petals = [];
    const count = clamp(Math.floor(window.innerWidth / 18), 24, 70);

    for (let i = 0; i < count; i++) {
      petals.push(makePetal(true));
    }

    function makePetal(randomY = false) {
      return {
        x: Math.random() * W,
        y: randomY ? Math.random() * H : -Math.random() * H * 0.25,
        r: (2.5 + Math.random() * 4.5) * DPR,
        vy: (0.55 + Math.random() * 1.25) * DPR,
        vx: (-0.35 + Math.random() * 0.7) * DPR,
        a: 0.22 + Math.random() * 0.28,
        wob: Math.random() * Math.PI * 2,
        wobSpeed: 0.006 + Math.random() * 0.01,
        kind: Math.random() < 0.65 ? "petal" : "spark",
      };
    }

    function drawPetal(p) {
      ctx.save();
      ctx.globalAlpha = p.a;
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.sin(p.wob) * 0.6);

      if (p.kind === "petal") {
        ctx.fillStyle = "rgba(255, 176, 133, 1)";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.25, p.r * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha *= 0.55;
        ctx.fillStyle = "rgba(255, 255, 255, 1)";
        ctx.beginPath();
        ctx.ellipse(
          -p.r * 0.15,
          -p.r * 0.15,
          p.r * 0.55,
          p.r * 0.35,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      } else {
        ctx.fillStyle = "rgba(255, 210, 122, 1)";
        ctx.beginPath();
        ctx.arc(0, 0, p.r * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function tick() {
      ctx.clearRect(0, 0, W, H);

      for (const p of petals) {
        p.wob += p.wobSpeed;
        p.x += p.vx + Math.sin(p.wob) * 0.25 * DPR;
        p.y += p.vy;

        if (p.y > H + 30 * DPR) {
          Object.assign(p, makePetal(false));
          p.y = -20 * DPR;
        }

        if (p.x < -40 * DPR) p.x = W + 40 * DPR;
        if (p.x > W + 40 * DPR) p.x = -40 * DPR;

        drawPetal(p);
      }

      requestAnimationFrame(tick);
    }

    tick();
  }
})();
