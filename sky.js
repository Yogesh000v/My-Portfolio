/* =========================================================================
   NIGHT SKY THEME — STARRY SKY, SHOOTING STARS & COMET CARD BORDERS (v130)
   • Injects its own CSS (no external libraries)
   • Fixed full-screen canvas behind all content (z-index: -1, DPR <= 2)
   • Twinkling #dce7ff stars (~1 per 5500px², max 260; fewer on mobile)
   • Diagonal upper-right -> down-left shooting stars (every 1.2–3.5s)
   • Separate overlay <span class="sky-card-border"> on every .card & .fact-item
     using @property + conic-gradient + CSS mask (7s loop, 3s on hover,
     staggered negative delays, soft blue outer glow on hover)
   • Respects prefers-reduced-motion (still stars & still borders)
   ========================================================================= */

(function () {
  'use strict';

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_MOBILE = () => window.innerWidth < 768;

  /* -----------------------------------------------------------------------
     1. INJECT NIGHT SKY & COMET BORDER CSS
     ----------------------------------------------------------------------- */
  const style = document.createElement('style');
  style.id = 'sky-theme-styles';
  style.textContent = `
    @property --sky-beam-angle {
      syntax: '<angle>';
      initial-value: 0deg;
      inherits: false;
    }

    @keyframes skyBeamSpin {
      to { --sky-beam-angle: 360deg; }
    }

    html {
      background: #02040b !important;
      transition: background-color 0.4s ease;
    }
    html.hero-lights-off {
      background: #010207 !important;
    }
    html.theme-day {
      background: #eff5fc !important;
    }
    body {
      background: transparent !important;
    }
    .ambient-canvas {
      display: none !important;
    }
    .sky-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: -1;
      pointer-events: none;
    }

    /* Keep existing .card & .fact-item positioning/overflow safe for overlay */
    .card,
    .fact-item {
      position: relative;
      transition: transform 300ms ease, box-shadow 300ms ease, background 300ms ease;
    }
    .card > *:not(.sky-card-border),
    .fact-item > *:not(.sky-card-border) {
      position: relative;
      z-index: 2;
    }
    /* Avoid double border-beam with previous .glow-card::before while keeping spotlight */
    .glow-card::before {
      display: none !important;
    }

    /* Separate non-blocking border overlay matching each card's own radius */
    .sky-card-border {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      z-index: 1;
      border: 1px solid rgba(220, 231, 255, 0.14);
      transition: border-color 300ms ease, opacity 300ms ease;
    }

    .card:hover,
    .fact-item:hover {
      box-shadow: 0 14px 36px -12px rgba(96, 165, 250, 0.30);
    }

    @supports ((mask-composite: exclude) or (-webkit-mask-composite: xor)) {
      .sky-card-border::before {
        content: "";
        position: absolute;
        inset: -1px;
        padding: 1px;
        border-radius: inherit;
        pointer-events: none;
        background: conic-gradient(
          from var(--sky-beam-angle),
          transparent 0deg,
          transparent 285deg,
          rgba(96, 165, 250, 0.16) 316deg,
          rgba(96, 165, 250, 0.72) 344deg,
          #ffffff 357deg,
          transparent 360deg
        );
        -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
        -webkit-mask-composite: xor;
        mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
        mask-composite: exclude;
        animation: skyBeamSpin 7s linear infinite;
        animation-delay: var(--sky-delay, 0s);
        animation-play-state: paused;
        opacity: 0.78;
        transition: opacity 260ms ease;
      }

      .sky-in-view > .sky-card-border::before {
        animation-play-state: running;
      }

      .card:hover > .sky-card-border::before,
      .fact-item:hover > .sky-card-border::before {
        animation-duration: 3s;
        opacity: 1;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .sky-card-border::before {
        animation: none !important;
        opacity: 0.45;
      }
      .card:hover,
      .fact-item:hover {
        box-shadow: none;
      }
    }
  `;
  document.head.appendChild(style);

  /* -----------------------------------------------------------------------
     2. ATTACH SEPARATE .sky-card-border OVERLAY TO .card & .fact-item
     ----------------------------------------------------------------------- */
  let cardCounter = 0;
  const skyBorderIO = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        for (let i = 0; i < entries.length; i++) {
          entries[i].target.classList.toggle('sky-in-view', entries[i].isIntersecting);
        }
      }, { rootMargin: '80px 0px' })
    : null;

  function attachBorders(root = document) {
    const targets = root.querySelectorAll('.card, .fact-item');
    for (let i = 0; i < targets.length; i++) {
      const el = targets[i];
      if (el.querySelector(':scope > .sky-card-border')) continue;
      const overlay = document.createElement('span');
      overlay.className = 'sky-card-border';
      overlay.setAttribute('aria-hidden', 'true');
      // Staggered negative delay so every card's comet starts at a different position
      const delay = -((cardCounter++ * 1.37) % 7).toFixed(2);
      overlay.style.setProperty('--sky-delay', `${delay}s`);
      el.prepend(overlay);
      if (skyBorderIO) skyBorderIO.observe(el);
      else el.classList.add('sky-in-view');
    }
  }

  attachBorders(document);
  if ('MutationObserver' in window) {
    const mo = new MutationObserver(() => attachBorders(document));
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* -----------------------------------------------------------------------
     3. FULL-SCREEN NIGHT SKY CANVAS (STARS + SHOOTING STARS)
     ----------------------------------------------------------------------- */
  const canvas = document.createElement('canvas');
  canvas.className = 'sky-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let stars = [];
  let shootingStars = [];
  let nextShootIn = 1.2 + Math.random() * 2.3;

  function buildStars() {
    const mobile = IS_MOBILE();
    const area = w * h;
    const rawCount = Math.floor(area / (mobile ? 8000 : 5500));
    const maxStars = mobile ? 120 : 260;
    const count = Math.max(24, Math.min(maxStars, rawCount));

    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.3 + Math.random() * 1.2, // 0.3px to 1.5px
      baseAlpha: 0.32 + Math.random() * 0.58,
      speed: 0.8 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildStars();
    if (REDUCED) drawStillSky();
  }

  function drawStillSky() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = document.documentElement.classList.contains('theme-day') ? '#2563eb' : '#dce7ff';
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      ctx.globalAlpha = s.baseAlpha;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function spawnShootingStar() {
    // Upper-right area -> diagonally down-left
    const startX = w * (0.48 + Math.random() * 0.54);
    const startY = h * (-0.04 + Math.random() * 0.38);
    const angle = Math.PI * (0.72 + Math.random() * 0.14); // ~130° to ~155° (down-left)
    const speed = (IS_MOBILE() ? 420 : 580) + Math.random() * 340;
    const lifeMax = 0.7 + Math.random() * 0.6; // 0.7s to 1.3s

    shootingStars.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      tailLen: 95 + Math.random() * 85,
      life: 0,
      maxLife: lifeMax
    });
  }

  const FUN_FACTS = [
    'Built 50+ FastAPI REST endpoints for AI Smart Agriculture Assistant.',
    'Completed Deloitte Australia Data Analytics Job Simulation (Dec 2026).',
    'Chegg Certified Expert in Computer Science (Serial: CheggIndia18367).',
    'B.Tech CSE 2027 student at Gateway Institute of Engineering, Sonipat.',
    'Smart Agriculture supports 38 crops & a 9-language responsive UI.'
  ];
  let factIndex = 0;

  window.addEventListener('pointerdown', (e) => {
    if (e.target?.closest?.('a, button, input, textarea, select, [role="button"]')) return;
    if (!shootingStars.length) return;
    const cx = e.clientX;
    const cy = e.clientY;
    const hit = shootingStars.some((s) => Math.hypot(s.x - cx, s.y - cy) < 95);
    if (!hit) return;
    const toast = document.getElementById('toast');
    if (toast) {
      toast.textContent = '★ ' + FUN_FACTS[factIndex++ % FUN_FACTS.length];
      toast.classList.add('is-on');
      setTimeout(() => toast.classList.remove('is-on'), 2800);
    }
  }, { passive: true });

  resize();
  window.addEventListener('resize', resize, { passive: true });

  if (REDUCED) return;

  let lastTime = performance.now();
  let elapsed = 0;

  function frame(now) {
    // Cap frame delta so stars never jump after switching tabs
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    if (!document.hidden) {
      elapsed += dt;
      ctx.clearRect(0, 0, w, h);

      // 1. Twinkling #dce7ff stars
      ctx.fillStyle = '#dce7ff';
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = 0.55 + 0.45 * Math.sin(elapsed * s.speed + s.phase);
        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Shooting star spawn timer (1.2s–3.5s desktop; sparser on mobile)
      nextShootIn -= dt;
      if (nextShootIn <= 0) {
        spawnShootingStar();
        const mobile = IS_MOBILE();
        nextShootIn = mobile
          ? (2.2 + Math.random() * 3.2)
          : (1.2 + Math.random() * 2.3);
      }

      // 3. Draw & clean up shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.life += dt;
        const p = st.life / st.maxLife;
        if (p >= 1) {
          shootingStars.splice(i, 1);
          continue;
        }

        st.x += st.vx * dt;
        st.y += st.vy * dt;

        // Smooth fade in (first 18%) & fade out (last 35%)
        const fadeIn = Math.min(1, p / 0.18);
        const fadeOut = p > 0.65 ? Math.max(0, (1 - p) / 0.35) : 1;
        const alpha = fadeIn * fadeOut;

        const mag = Math.hypot(st.vx, st.vy) || 1;
        const ux = st.vx / mag;
        const uy = st.vy / mag;
        const tailX = st.x - ux * st.tailLen;
        const tailY = st.y - uy * st.tailLen;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.25, `rgba(147, 197, 253, ${(alpha * 0.72).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(59, 130, 246, 0)');

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        ctx.restore();
      }
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
