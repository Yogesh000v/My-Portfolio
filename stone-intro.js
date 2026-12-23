/* =========================================================================
   FALLING STONES INTRO ANIMATION — #aboutHeading ("Yogesh Kumar") (v94)
   Gravity drop, random tilt (-25°..25°), squash & double bounce, dust &
   rock-chip bursts + shockwave cracks on one lightweight <canvas>, subtle
   hero micro-shake, stone texture while falling -> glint sweep -> original.
   Zero external libraries · Transform & opacity only · 60fps target.
   ========================================================================= */

(function () {
  'use strict';

  const h1 = document.getElementById('aboutHeading');
  const hero = document.getElementById('about');
  if (!h1 || !hero) return;

  const FULL_TEXT = h1.textContent.trim();
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_MOBILE = () => window.innerWidth < 768;

  // Keep accessible single heading for screen readers
  h1.setAttribute('aria-label', FULL_TEXT);
  h1.title = 'Click to replay animation';

  if (REDUCED_MOTION) {
    h1.classList.add('stone-reduced-fade');
    h1.addEventListener('click', () => {
      h1.classList.remove('stone-reduced-fade');
      void h1.offsetWidth;
      h1.classList.add('stone-reduced-fade');
    });
    return;
  }

  // Split into words -> letters so mobile NEVER wraps mid-word
  const letters = [];
  const words = FULL_TEXT.split(' ');
  h1.innerHTML = '';

  words.forEach((word, wIdx) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'stone-word';
    wordSpan.setAttribute('aria-hidden', 'true');

    for (let i = 0; i < word.length; i++) {
      const ch = document.createElement('span');
      ch.className = 'stone-letter';
      ch.textContent = word[i];
      ch.setAttribute('aria-hidden', 'true');
      wordSpan.appendChild(ch);
      letters.push(ch);
    }

    h1.appendChild(wordSpan);
    if (wIdx < words.length - 1) {
      const space = document.createTextNode(' ');
      h1.appendChild(space);
    }
  });

  // Single lightweight overlay <canvas> for dust, rock chips & impact cracks
  const canvas = document.createElement('canvas');
  canvas.className = 'stone-dust-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  hero.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let particles = [];
  let shockwaves = [];
  let rafId = 0;
  let running = false;
  let shakeEnd = 0;
  let shakeMag = 4;

  function resizeCanvas() {
    const r = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(r.width * dpr));
    canvas.height = Math.max(1, Math.floor(r.height * dpr));
    canvas.style.width = r.width + 'px';
    canvas.style.height = r.height + 'px';
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  function spawnImpact(letterEl) {
    const heroRect = hero.getBoundingClientRect();
    const lr = letterEl.getBoundingClientRect();
    const x = lr.left - heroRect.left + lr.width * 0.5;
    const y = lr.bottom - heroRect.top - 4;
    const mobile = IS_MOBILE();

    // Dust puffs + angular rock chips
    const count = mobile ? 8 : 15;
    for (let i = 0; i < count; i++) {
      const isChip = i < (mobile ? 3 : 5);
      const spread = (Math.random() - 0.5) * Math.PI * 0.92;
      const speed = isChip ? 75 + Math.random() * 115 : 32 + Math.random() * 72;
      particles.push({
        x: x + (Math.random() - 0.5) * lr.width * 0.65,
        y,
        vx: Math.sin(spread) * speed,
        vy: -Math.abs(Math.cos(spread)) * speed * (isChip ? 1.05 : 0.62) - 18,
        size: isChip ? 2.5 + Math.random() * 3.0 : 2.0 + Math.random() * 3.4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 10,
        alpha: isChip ? 0.92 : 0.56,
        life: 0,
        maxLife: isChip ? 0.48 + Math.random() * 0.24 : 0.38 + Math.random() * 0.22,
        isChip,
        shade: isChip ? (Math.random() < 0.5 ? '#8f96a0' : '#c8ced6') : '#9aa3ad'
      });
    }

    // Expanding crack / shockwave line beneath landed letter
    shockwaves.push({
      x,
      y: y + 2,
      w: lr.width * 0.6,
      maxW: lr.width * 1.65,
      alpha: 0.72,
      life: 0,
      maxLife: 0.42
    });

    // Subtle hero micro-shake (transform only, ~150ms)
    shakeMag = mobile ? 2.0 : 4.2;
    shakeEnd = performance.now() + 150;
  }

  function shuffleIndices(n) {
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  let items = [];
  let startTime = 0;
  let glintFired = false;
  let finished = false;
  let maxEndMs = 2300;

  function setupRun() {
    resizeCanvas();
    particles = [];
    shockwaves = [];
    glintFired = false;
    finished = false;

    h1.classList.remove('is-glint');
    h1.classList.add('is-stone-falling');

    const order = shuffleIndices(letters.length);
    const h1Rect = h1.getBoundingClientRect();
    const dropStart = -Math.max(300, h1Rect.bottom + 80);

    let cursorMs = 0;
    items = new Array(letters.length);

    order.forEach((letterIdx) => {
      const el = letters[letterIdx];
      const delay = cursorMs;
      cursorMs += 62 + Math.random() * 54; // 60-120ms apart
      const fallDur = 360 + Math.random() * 80;
      const tilt = (Math.random() * 50 - 25); // -25° to 25°
      const endMs = delay + fallDur + 560; // fall + squash + 2 bounces

      el.style.transform = `translate3d(0, ${dropStart}px, 0) rotate(${tilt.toFixed(1)}deg)`;
      el.style.opacity = '0';

      items[letterIdx] = {
        el,
        delay,
        fallDur,
        dropStart,
        tilt,
        impacted: false,
        endMs
      };
    });

    maxEndMs = Math.max(...items.map((it) => it.endMs));
    startTime = performance.now();
  }

  function frame(now) {
    const elapsed = now - startTime;
    const dt = 1 / 60;

    // 1. Update falling stone letters (transform + opacity ONLY)
    let allSettled = true;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const local = elapsed - it.delay;
      if (local < 0) {
        allSettled = false;
        continue;
      }

      if (local < it.fallDur) {
        allSettled = false;
        const p = local / it.fallDur;
        // Gravity acceleration: slow start, very fast at impact (p^2.3)
        const ease = Math.pow(p, 2.3);
        const y = it.dropStart * (1 - ease);
        const r = it.tilt * (1 - p * 0.25);
        it.el.style.opacity = p < 0.12 ? (p / 0.12).toFixed(2) : '1';
        it.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(1)}deg)`;
      } else {
        if (!it.impacted) {
          it.impacted = true;
          spawnImpact(it.el);
        }
        const post = local - it.fallDur;
        it.el.style.opacity = '1';

        if (post < 90) {
          // Squash impact
          allSettled = false;
          const t = post / 90;
          const sx = 1 + 0.20 * Math.sin(t * Math.PI);
          const sy = 1 - 0.25 * Math.sin(t * Math.PI);
          const r = it.tilt * 0.75 * (1 - t);
          it.el.style.transform = `translate3d(0, 0, 0) rotate(${r.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
        } else if (post < 310) {
          // Bounce 1 (larger)
          allSettled = false;
          const t = (post - 90) / 220;
          const y = -22 * Math.sin(t * Math.PI);
          const r = (it.tilt >= 0 ? -4 : 4) * (1 - t);
          it.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(1)}deg) scale(1, 1)`;
        } else if (post < 470) {
          // Bounce 2 (smaller)
          allSettled = false;
          const t = (post - 310) / 160;
          const y = -8 * Math.sin(t * Math.PI);
          it.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(0deg) scale(1, 1)`;
        } else {
          // Settled cleanly at 0°
          it.el.style.transform = 'translate3d(0, 0, 0) rotate(0deg) scale(1, 1)';
        }
      }
    }

    // 2. Hero micro-shake (transform only)
    if (now < shakeEnd) {
      const decay = (shakeEnd - now) / 150;
      const sx = (Math.random() - 0.5) * 2 * shakeMag * decay;
      const sy = (Math.random() - 0.5) * 2 * shakeMag * decay;
      hero.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
    } else if (hero.style.transform) {
      hero.style.transform = '';
    }

    // 3. Draw dust, rock chips & impact shockwaves on single <canvas>
    if (ctx) {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.life += dt;
        const p = sw.life / sw.maxLife;
        if (p >= 1) { shockwaves.splice(i, 1); continue; }
        const curW = sw.w + (sw.maxW - sw.w) * (1 - Math.pow(1 - p, 3));
        const a = sw.alpha * (1 - p);
        ctx.strokeStyle = `rgba(184, 243, 74, ${(a * 0.45).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sw.x - curW * 0.5, sw.y);
        ctx.lineTo(sw.x + curW * 0.5, sw.y);
        ctx.stroke();

        ctx.strokeStyle = `rgba(210, 216, 224, ${(a * 0.85).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sw.x - curW * 0.22, sw.y);
        ctx.lineTo(sw.x - curW * 0.34, sw.y + 6 * p);
        ctx.moveTo(sw.x + curW * 0.16, sw.y);
        ctx.lineTo(sw.x + curW * 0.28, sw.y + 5 * p);
        ctx.stroke();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life += dt;
        const p = pt.life / pt.maxLife;
        if (p >= 1) { particles.splice(i, 1); continue; }
        pt.vy += (pt.isChip ? 420 : 120) * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.rot += pt.vRot * dt;
        const a = pt.alpha * (1 - p);
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.globalAlpha = a;
        ctx.fillStyle = pt.shade;
        if (pt.isChip) {
          ctx.beginPath();
          ctx.moveTo(-pt.size, -pt.size * 0.4);
          ctx.lineTo(pt.size * 0.8, -pt.size * 0.8);
          ctx.lineTo(pt.size, pt.size * 0.6);
          ctx.lineTo(-pt.size * 0.6, pt.size * 0.7);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, pt.size * (1 + p * 0.8), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // 4. Glint sweep once all letters have landed, then restore original heading style
    if (allSettled && !glintFired) {
      glintFired = true;
      h1.classList.add('is-glint');
      setTimeout(() => {
        h1.classList.remove('is-stone-falling');
        h1.classList.remove('is-glint');
      }, 520);
    }

    if (elapsed > maxEndMs + 700 && particles.length === 0 && shockwaves.length === 0) {
      finished = true;
      hero.style.transform = '';
      if (ctx) ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      startFloatLoop();
      return;
    }

    rafId = requestAnimationFrame(frame);
  }

  let floatActive = false;
  function startFloatLoop() {
    floatActive = true;
    const t0 = performance.now();
    function floatTick(now) {
      if (!floatActive) return;
      if (!document.hidden) {
        const s = (now - t0) / 1000;
        for (let i = 0; i < letters.length; i++) {
          const y = Math.sin(s * 2.0 + i * 0.55) * 4.5;
          const r = Math.cos(s * 1.4 + i * 0.45) * 1.6;
          letters[i].style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) rotate(${r.toFixed(2)}deg)`;
        }
      }
      rafId = requestAnimationFrame(floatTick);
    }
    rafId = requestAnimationFrame(floatTick);
  }

  function play() {
    floatActive = false;
    if (rafId) cancelAnimationFrame(rafId);
    running = true;
    setupRun();
    rafId = requestAnimationFrame(frame);
  }

  // Play once on load (after first paint so layout measurements are exact)
  requestAnimationFrame(() => {
    setTimeout(play, 80);
  });

  // Replay whenever the visitor clicks the heading
  h1.addEventListener('click', () => {
    if (!running || finished || performance.now() - startTime > 350) {
      play();
    }
  });
})();
