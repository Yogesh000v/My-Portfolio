/* =========================================================================
   HANGING PENDANT BULBS — DAMPED PENDULUM PHYSICS & HOVER GLOW (v108)
   - Only the bulb under the cursor (or tapped on mobile) moves.
   - Real damped pendulum anchored at the top of each bulb's own wire.
   - Cursor push direction & velocity control swing amplitude (capped ~20°).
   - Smooth hover glow boost via opacity only (transform + opacity = 60fps).
   - Sleeps completely (0 rAF overhead) once all bulbs settle.
   - Respects prefers-reduced-motion. Zero external libraries.
   ========================================================================= */

(function () {
  'use strict';

  const container = document.querySelector('.hero-pendant-lights');
  if (!container) return;

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- TUNABLE SWING & GLOW PARAMETERS --- */
  const MAX_ANGLE_DEG = 20;    // Maximum pendulum swing angle in degrees
  const STIFFNESS = 26;        // Pendulum restoring spring (higher = faster swing)
  const DAMPING = 2.6;         // Natural damping (lower = swings longer before settling)
  const CURSOR_PUSH = 0.085;   // Velocity multiplier from horizontal cursor movement
  const TAP_IMPULSE = 3.6;     // Impulse speed when tapped on mobile (rad/s-like deg factor)
  const HOVER_GLOW_BOOST = 0.38; // Extra opacity added to the bulb's glow while hovered/tapped
  const GLOW_LERP = 0.14;      // Smoothness of glow brighten/fade transition

  const bulbEls = Array.from(container.querySelectorAll('.pendant-item'));
  if (!bulbEls.length) return;

  const bulbs = bulbEls.map((el, idx) => {
    const glowEl = el.querySelector('.pendant-glow-layer');
    return {
      el,
      glowEl,
      idx,
      angle: 0,
      vel: 0,
      hovered: false,
      curBoost: 0,
      tapBoost: 0,
      lastClientX: null,
      lastTime: 0
    };
  });

  if (REDUCED_MOTION) return;

  let rafId = 0;
  let lastFrame = 0;

  function ensureRunning() {
    if (!rafId) {
      lastFrame = performance.now();
      rafId = requestAnimationFrame(step);
    }
  }

  function applyGlow(b) {
    if (!b.glowEl) return;
    const total = Math.min(1, 0.72 + b.curBoost);
    b.glowEl.style.opacity = total.toFixed(3);
  }

  function step(now) {
    const dt = Math.min(0.032, Math.max(0.001, (now - lastFrame) / 1000));
    lastFrame = now;

    let anyActive = false;

    for (let i = 0; i < bulbs.length; i++) {
      const b = bulbs[i];

      // Damped harmonic pendulum physics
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
      } else if (Math.abs(b.angle) <= 0.04 && Math.abs(b.vel) <= 0.08) {
        b.angle = 0;
        b.vel = 0;
      }

      // Apply transform strictly to that bulb's <g> (wire + socket + bulb together)
      b.el.style.transform = b.angle === 0 ? '' : `rotate(${b.angle.toFixed(2)}deg)`;

      // Smooth glow fade-in / fade-out
      if (b.tapBoost > 0) {
        b.tapBoost = Math.max(0, b.tapBoost - dt * 1.4);
      }
      const targetBoost = Math.max(b.hovered ? HOVER_GLOW_BOOST : 0, b.tapBoost);
      b.curBoost += (targetBoost - b.curBoost) * GLOW_LERP;
      if (Math.abs(targetBoost - b.curBoost) > 0.004 || b.tapBoost > 0) {
        anyActive = true;
      } else {
        b.curBoost = targetBoost;
      }
      applyGlow(b);
    }

    if (anyActive) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = 0;
    }
  }

  function pushBulb(b, impulse) {
    const clamped = Math.max(-220, Math.min(220, impulse));
    // Only kick strongly enough to stay inside natural motion
    b.vel += clamped;
    b.vel = Math.max(-185, Math.min(185, b.vel));
    ensureRunning();
  }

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
        // Negative sign swings bulb away in the horizontal push direction around top pivot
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

    // Mobile tap (and desktop click) gives a clean directional pendulum tap + glow boost
    b.el.addEventListener('pointerdown', (e) => {
      const rect = b.el.getBoundingClientRect();
      const centerX = rect.left + rect.width * 0.5;
      const dir = e.clientX < centerX ? 1 : -1;
      b.tapBoost = HOVER_GLOW_BOOST;
      pushBulb(b, dir * TAP_IMPULSE * 24);
    }, { passive: true });
  });
})();
