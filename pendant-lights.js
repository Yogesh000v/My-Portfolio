/* =========================================================================
   HANGING PENDANT BULBS — PENDULUM PHYSICS, GLOW & CLICK-TO-SHATTER (v109)
   - Only the bulb under the cursor moves (damped pendulum from wire top).
   - Faster cursor = bigger swing (capped ~20°), natural damping.
   - Smooth hover glow boost via opacity only.
   - Clicking/tapping a bulb shatters it with jagged glass shards, sparks,
     flash & recoil swing, leaving the empty dangling socket. Clicking the
     socket again replaces the bulb so you can shatter it again!
   - Sleeps at 0% CPU once settled & shards fade. Zero external libraries.
   ========================================================================= */

(function () {
  'use strict';

  const container = document.querySelector('.hero-pendant-lights');
  if (!container) return;

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- TUNABLE SWING, GLOW & SHATTER PARAMETERS --- */
  const MAX_ANGLE_DEG = 20;      // Maximum pendulum swing angle in degrees
  const STIFFNESS = 26;          // Pendulum restoring spring (higher = faster swing)
  const DAMPING = 2.6;           // Natural damping (lower = swings longer)
  const CURSOR_PUSH = 0.085;     // Velocity multiplier from cursor movement
  const TAP_IMPULSE = 3.6;       // Recoil impulse on shatter / tap
  const HOVER_GLOW_BOOST = 0.38; // Extra opacity while hovered
  const GLOW_LERP = 0.14;        // Smoothness of glow fade
  const RESPAWN_MS = 2400;       // Automatically restore bulb after shattering (ms)

  const SHARD_COLORS = {
    incandescent: ['#fff8ea', '#ffe2b0', '#ffb347', '#f59e0b'],
    led:          ['#ffffff', '#fff4e0', '#e5e7eb', '#cbd5e1'],
    cfl:          ['#ffffff', '#f5f9ff', '#ddebff', '#93c5fd']
  };
  const FLASH_COLORS = {
    incandescent: 'rgba(255, 224, 150, 0.92)',
    led:          'rgba(255, 250, 235, 0.95)',
    cfl:          'rgba(221, 235, 255, 0.95)'
  };

  // Create lightweight shard/spark overlay <canvas> attached to hero section
  const hero = container.closest('.hero-section') || container.parentElement;
  const canvas = document.createElement('canvas');
  canvas.className = 'pendant-shatter-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  if (hero) hero.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    if (!hero) return;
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

  const bulbEls = Array.from(container.querySelectorAll('.pendant-item'));
  if (!bulbEls.length) return;

  const bulbs = bulbEls.map((el) => {
    const type = el.getAttribute('data-bulb') || 'led';
    const glowEl = el.querySelector('.pendant-glow-layer');
    return {
      el,
      type,
      glowEl,
      broken: false,
      respawnTimer: 0,
      angle: 0,
      vel: 0,
      hovered: false,
      curBoost: 0,
      lastClientX: null,
      lastTime: 0
    };
  });

  const LIGHT_KEY = 'portfolio_hero_light';
  let userLightOn = true;
  try {
    userLightOn = localStorage.getItem(LIGHT_KEY) !== 'off';
  } catch (_) {}

  const pullBtn = document.getElementById('pendantPullBtn');
  let ropeStretch = 0;
  let ropeStretchVel = 0;
  let ropeSwing = 0;
  let ropeSwingVel = 0;
  let audioCtx = null;

  function playSoftClick() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.028);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.032);
    } catch (_) {}
  }

  let shards = [];
  let flashes = [];
  let rafId = 0;
  let lastFrame = 0;

  function isEffectiveLightOn() {
    return userLightOn && !bulbs.every((b) => b.broken);
  }

  function syncLightState() {
    const on = isEffectiveLightOn();
    container.classList.toggle('is-lights-off', !on);
    document.documentElement.classList.toggle('hero-lights-off', !on);
    if (pullBtn) pullBtn.setAttribute('aria-pressed', String(on));
    window.dispatchEvent(new CustomEvent('portfolio:hero-light', { detail: { on } }));
  }

  function ensureRunning() {
    if (!rafId) {
      lastFrame = performance.now();
      rafId = requestAnimationFrame(step);
    }
  }

  function applyGlow(b) {
    if (!b.glowEl) return;
    if (b.broken || !isEffectiveLightOn()) {
      b.glowEl.style.opacity = '0';
      return;
    }
    const total = Math.min(1, 0.72 + b.curBoost);
    b.glowEl.style.opacity = total.toFixed(3);
  }

  function spawnShatter(b) {
    if (REDUCED_MOTION || !hero || !ctx) return;
    resizeCanvas();
    const heroRect = hero.getBoundingClientRect();
    const br = b.el.getBoundingClientRect();
    // Center burst around the glass bulb (lower ~68% of the hanging SVG group)
    const cx = br.left - heroRect.left + br.width * 0.5;
    const cy = br.top - heroRect.top + br.height * 0.68;
    const palette = SHARD_COLORS[b.type] || SHARD_COLORS.led;

    flashes.push({
      x: cx,
      y: cy,
      r: 10,
      maxR: 56,
      alpha: 0.95,
      color: FLASH_COLORS[b.type] || FLASH_COLORS.led,
      life: 0,
      maxLife: 0.22
    });

    // Jagged glass shards
    for (let i = 0; i < 20; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 75 + Math.random() * 210;
      const size = 2.6 + Math.random() * 5.2;
      shards.push({
        x: cx + (Math.random() - 0.5) * 14,
        y: cy + (Math.random() - 0.5) * 14,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        size,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 16,
        color: palette[i % palette.length],
        isSpark: false,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.55
      });
    }

    // Tiny bright filament sparks
    for (let i = 0; i < 12; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 110 + Math.random() * 240;
      shards.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 65,
        size: 1.4 + Math.random() * 1.8,
        rot: 0,
        vRot: 0,
        color: palette[0],
        isSpark: true,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.30
      });
    }
  }

  function step(now) {
    const dt = Math.min(0.032, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;

    let anyActive = false;

    for (let i = 0; i < bulbs.length; i++) {
      const b = bulbs[i];

      if (!REDUCED_MOTION) {
        const accel = -STIFFNESS * b.angle - DAMPING * b.vel;
        b.vel += accel * dt;
        b.angle += b.vel * dt;

        if (b.angle > MAX_ANGLE_DEG) {
          b.angle = MAX_ANGLE_DEG;
          if (b.vel > 0) b.vel *= -0.35;
        } else if (b.angle < -MAX_ANGLE_DEG) {
          b.angle = -MAX_ANGLE_DEG;
          if (b.vel < 0) b.vel *= -0.35;
        }

        if (Math.abs(b.angle) > 0.04 || Math.abs(b.vel) > 0.08) {
          anyActive = true;
        } else {
          b.angle = 0;
          b.vel = 0;
        }
        b.el.style.transform = b.angle === 0 ? '' : `rotate(${b.angle.toFixed(2)}deg)`;
      }

      const targetBoost = (!b.broken && b.hovered) ? HOVER_GLOW_BOOST : 0;
      b.curBoost += (targetBoost - b.curBoost) * GLOW_LERP;
      if (Math.abs(targetBoost - b.curBoost) > 0.004) {
        anyActive = true;
      } else {
        b.curBoost = targetBoost;
      }
      applyGlow(b);
    }

    // Pull-rope stretch + spring-back swing physics
    if (pullBtn && !REDUCED_MOTION) {
      ropeStretchVel += (-95 * ropeStretch - 11 * ropeStretchVel) * dt;
      ropeStretch += ropeStretchVel * dt;
      ropeSwingVel += (-36 * ropeSwing - 4.2 * ropeSwingVel) * dt;
      ropeSwing += ropeSwingVel * dt;
      if (Math.abs(ropeStretch) > 0.002 || Math.abs(ropeStretchVel) > 0.01 || Math.abs(ropeSwing) > 0.04 || Math.abs(ropeSwingVel) > 0.08) {
        anyActive = true;
        pullBtn.style.transform = `rotate(${ropeSwing.toFixed(2)}deg) scaleY(${(1 + ropeStretch).toFixed(3)})`;
      } else {
        ropeStretch = 0;
        ropeStretchVel = 0;
        ropeSwing = 0;
        ropeSwingVel = 0;
        pullBtn.style.transform = '';
      }
    }

    // Draw shatter flash, glass shards & sparks
    if (ctx && (shards.length > 0 || flashes.length > 0)) {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = flashes.length - 1; i >= 0; i--) {
        const fl = flashes[i];
        fl.life += dt;
        const p = fl.life / fl.maxLife;
        if (p >= 1) { flashes.splice(i, 1); continue; }
        anyActive = true;
        const r = fl.r + (fl.maxR - fl.r) * (1 - Math.pow(1 - p, 2));
        const grad = ctx.createRadialGradient(fl.x, fl.y, 1, fl.x, fl.y, r);
        grad.addColorStop(0, fl.color);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.save();
        ctx.globalAlpha = fl.alpha * (1 - p);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = shards.length - 1; i >= 0; i--) {
        const s = shards[i];
        s.life += dt;
        const p = s.life / s.maxLife;
        if (p >= 1) { shards.splice(i, 1); continue; }
        anyActive = true;
        s.vy += (s.isSpark ? 360 : 520) * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.vRot * dt;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.globalAlpha = Math.max(0, 1 - Math.pow(p, 1.4));
        ctx.fillStyle = s.color;
        if (s.isSpark) {
          ctx.beginPath();
          ctx.arc(0, 0, s.size * (1 - p * 0.4), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(-s.size * 0.9, -s.size * 0.35);
          ctx.lineTo(s.size * 0.85, -s.size * 0.65);
          ctx.lineTo(s.size * 0.4, s.size * 0.9);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
    } else if (ctx && shards.length === 0 && flashes.length === 0) {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    }

    if (anyActive) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = 0;
    }
  }

  function pushBulb(b, impulse) {
    if (REDUCED_MOTION) return;
    b.vel = Math.max(-210, Math.min(210, b.vel + impulse));
    ensureRunning();
  }

  function restoreBulb(b, clientX = null) {
    if (b.respawnTimer) {
      clearTimeout(b.respawnTimer);
      b.respawnTimer = 0;
    }
    if (!b.broken) return;
    b.broken = false;
    b.el.classList.remove('is-shattered');
    b.el.removeAttribute('title');
    if (clientX !== null) {
      const rect = b.el.getBoundingClientRect();
      const dir = clientX < rect.left + rect.width * 0.5 ? 1 : -1;
      pushBulb(b, dir * TAP_IMPULSE * 18);
    } else {
      // Gentle tiny settle sway when bulb automatically fades back in
      pushBulb(b, (Math.random() < 0.5 ? -1 : 1) * TAP_IMPULSE * 10);
    }
    applyGlow(b);
    syncLightState();
    ensureRunning();
  }

  function toggleShatter(b, clientX) {
    const rect = b.el.getBoundingClientRect();
    const centerX = rect.left + rect.width * 0.5;
    const dir = clientX < centerX ? 1 : -1;

    if (!b.broken) {
      // SHATTER!
      b.broken = true;
      b.el.classList.add('is-shattered');
      b.el.setAttribute('title', 'Click socket to replace early');
      spawnShatter(b);
      pushBulb(b, dir * TAP_IMPULSE * 48);
      if (b.respawnTimer) clearTimeout(b.respawnTimer);
      b.respawnTimer = setTimeout(() => restoreBulb(b, null), RESPAWN_MS);
      applyGlow(b);
      syncLightState();
      ensureRunning();
    } else {
      restoreBulb(b, clientX);
    }
  }

  if (pullBtn) {
    let draggingRope = false;
    let dragStartY = 0;

    const triggerPullToggle = () => {
      userLightOn = !userLightOn;
      try {
        localStorage.setItem(LIGHT_KEY, userLightOn ? 'on' : 'off');
      } catch (_) {}
      playSoftClick();
      if (!REDUCED_MOTION) {
        ropeStretch = 0.22;
        ropeStretchVel = -0.5;
        ropeSwingVel += (Math.random() < 0.5 ? -1 : 1) * 58;
      }
      syncLightState();
      bulbs.forEach(applyGlow);
      ensureRunning();
    };

    pullBtn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      draggingRope = true;
      dragStartY = e.clientY;
    });
    window.addEventListener('pointermove', (e) => {
      if (!draggingRope || REDUCED_MOTION) return;
      const dy = Math.max(0, Math.min(26, e.clientY - dragStartY));
      ropeStretch = dy / 90;
      ensureRunning();
    }, { passive: true });
    window.addEventListener('pointerup', () => {
      draggingRope = false;
    }, { passive: true });

    pullBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerPullToggle();
    });
  }

  syncLightState();

  bulbs.forEach((b) => {
    applyGlow(b);

    b.el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      b.hovered = true;
      b.lastClientX = e.clientX;
      b.lastTime = performance.now();
      ensureRunning();
    }, { passive: true });

    b.el.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (b.lastClientX !== null) {
        const dx = e.clientX - b.lastClientX;
        const dtMs = Math.max(8, now - b.lastTime);
        const speedPxPerSec = (dx / dtMs) * 1000;
        if (Math.abs(dx) > 0.4) {
          pushBulb(b, -speedPxPerSec * CURSOR_PUSH);
        }
      }
      b.lastClientX = e.clientX;
      b.lastTime = now;
    }, { passive: true });

    b.el.addEventListener('pointerleave', () => {
      b.hovered = false;
      b.lastClientX = null;
      ensureRunning();
    }, { passive: true });

    // Click or mobile tap shatters the bulb (click empty socket again to replace!)
    b.el.addEventListener('click', (e) => {
      toggleShatter(b, e.clientX);
    });
  });
})();
