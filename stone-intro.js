/* =========================================================================
   CARVED 3D ROCK INLINE SVG + FALLING STONES ANIMATION — #aboutHeading (v98)
   - Anton uppercase rendered as real inline SVG <text> (not an image)
   - Rock surface via feTurbulence + feDiffuseLighting (warm grey -> slate)
   - Subtle chipped edges via feDisplacementMap (matched on face & extrusion)
   - 10-layer 3D extrusion below the face, top-left bright bevel, dark bottom
   - Thin carved cracks with faint amber glow, clipped inside each letter mask
   - Soft blurred contact shadow under each stone letter
   - Filters are applied strictly inside static per-letter <svg> elements;
     only the outer HTML <span class="stone-letter"> animates transform &
     opacity so SVG filters are NEVER recalculated on animation frames.
   - Zero external libraries · 60fps target · click to replay.
   ========================================================================= */

(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const h1 = document.getElementById('aboutHeading');
  const hero = document.getElementById('about');
  if (!h1 || !hero) return;

  const FULL_TEXT = h1.textContent.trim();
  const UPPER_TEXT = FULL_TEXT.toUpperCase();
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_MOBILE = () => window.innerWidth < 768;

  // Keep accessible single heading for screen readers
  h1.setAttribute('aria-label', FULL_TEXT);
  h1.title = 'Click to replay animation';

  const FONT_FAMILY = "'Bungee', Impact, 'Arial Black', sans-serif";
  const SVG_FONT_SIZE = 90;
  const BASE_Y = 82;
  const EXTRUDE_LAYERS = 10;

  // Subtle carved crack paths normalized in [0..1] of glyph width & [0..1] of height
  const CRACK_TEMPLATES = [
    null,
    'M 0.22 0.14 L 0.34 0.36 L 0.28 0.56 L 0.41 0.72 M 0.34 0.36 L 0.49 0.44',
    null,
    'M 0.74 0.12 L 0.62 0.34 L 0.68 0.52 L 0.54 0.68',
    'M 0.18 0.62 L 0.36 0.48 L 0.56 0.54 L 0.72 0.38',
    null,
    'M 0.28 0.16 L 0.40 0.42 L 0.33 0.64 M 0.40 0.42 L 0.58 0.50',
    null,
    'M 0.66 0.18 L 0.54 0.40 L 0.61 0.62 L 0.48 0.80',
    null,
    'M 0.20 0.26 L 0.38 0.44 L 0.52 0.39 L 0.66 0.58'
  ];

  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        el.setAttribute(k, String(v));
      }
    }
    return el;
  }

  function lerpColor(a, b, t) {
    const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
    const r = Math.round(ar + (br - ar) * t);
    const g = Math.round(ag + (bg - ag) * t);
    const bl = Math.round(ab + (bb - ab) * t);
    return `rgb(${r}, ${g}, ${bl})`;
  }

  function measureGlyphWidth(char) {
    // Use an offscreen canvas 2D measureText for reliable synchronous glyph widths
    if (!measureGlyphWidth._ctx) {
      const c = document.createElement('canvas');
      measureGlyphWidth._ctx = c.getContext('2d');
    }
    const mctx = measureGlyphWidth._ctx;
    mctx.font = `400 ${SVG_FONT_SIZE}px ${FONT_FAMILY}`;
    const w = mctx.measureText(char).width;
    return Math.max(22, Math.ceil(w));
  }

  function scaleCrackPath(tpl, gw) {
    const top = 10;
    const h = BASE_Y - top;
    return tpl.replace(/([0-9.]+)\s+([0-9.]+)/g, (_, nx, ny) => {
      const px = (parseFloat(nx) * gw).toFixed(1);
      const py = (top + parseFloat(ny) * h).toFixed(1);
      return `${px} ${py}`;
    });
  }

  function buildRockGlyphSvg(char, idx) {
    const gw = measureGlyphWidth(char);
    const padL = 8;
    const padR = 14;
    const padT = 8;
    const padB = 26;
    const vbX = -padL;
    const vbY = -padT;
    const vbW = gw + padL + padR;
    const vbH = BASE_Y + padB + padT;
    const maskId = `rockMask-${idx}`;

    const svg = svgEl('svg', {
      class: 'stone-glyph-svg',
      viewBox: `${vbX} ${vbY} ${vbW} ${vbH}`,
      'aria-hidden': 'true',
      focusable: 'false'
    });

    const defs = svgEl('defs');
    const mask = svgEl('mask', { id: maskId });
    mask.appendChild(svgEl('text', {
      x: 0,
      y: BASE_Y,
      'font-family': FONT_FAMILY,
      'font-size': SVG_FONT_SIZE,
      'font-weight': 400,
      fill: '#ffffff'
    })).textContent = char;
    defs.appendChild(mask);
    svg.appendChild(defs);

    // 1. Soft contact shadow beneath the stone letter
    svg.appendChild(svgEl('ellipse', {
      cx: (gw * 0.5 + 3).toFixed(1),
      cy: (BASE_Y + 13.5).toFixed(1),
      rx: Math.max(12, gw * 0.54).toFixed(1),
      ry: 5.5,
      fill: '#000000',
      opacity: '0.62',
      filter: 'url(#stoneContactShadow)'
    }));

    // 2. 10-layer 3D extrusion stack (single chipped displacement pass on the group)
    const extrudeG = svgEl('g', { filter: 'url(#rockExtrudeChip)' });
    for (let i = EXTRUDE_LAYERS; i >= 1; i--) {
      const t = (i - 1) / (EXTRUDE_LAYERS - 1);
      const dx = (i * 0.52).toFixed(2);
      const dy = (i * 0.94).toFixed(2);
      const shade = lerpColor(0x4b525c, 0x111317, t);
      const layer = svgEl('text', {
        x: dx,
        y: (BASE_Y + parseFloat(dy)).toFixed(2),
        'font-family': FONT_FAMILY,
        'font-size': SVG_FONT_SIZE,
        'font-weight': 400,
        fill: shade,
        'aria-hidden': 'true'
      });
      layer.textContent = char;
      extrudeG.appendChild(layer);
    }
    svg.appendChild(extrudeG);

    // 3. Dark bottom-right bevel edge
    const bottomBevel = svgEl('text', {
      x: '1.4',
      y: (BASE_Y + 1.5).toFixed(1),
      'font-family': FONT_FAMILY,
      'font-size': SVG_FONT_SIZE,
      'font-weight': 400,
      fill: '#181614',
      'aria-hidden': 'true'
    });
    bottomBevel.textContent = char;
    svg.appendChild(bottomBevel);

    // 4. Bright top-left bevel highlight (light from top-left)
    const topBevel = svgEl('text', {
      x: '-1.6',
      y: (BASE_Y - 1.6).toFixed(1),
      'font-family': FONT_FAMILY,
      'font-size': SVG_FONT_SIZE,
      'font-weight': 400,
      fill: 'url(#rockBevelLight)',
      'aria-hidden': 'true'
    });
    topBevel.textContent = char;
    svg.appendChild(topBevel);

    // 5. Main carved rock face (warm grey -> dark slate, diffuse bump + chipped edge)
    const face = svgEl('text', {
      x: 0,
      y: BASE_Y,
      'font-family': FONT_FAMILY,
      'font-size': SVG_FONT_SIZE,
      'font-weight': 400,
      fill: 'url(#rockFaceGrad)',
      filter: 'url(#rockCarvedFilter)',
      'aria-hidden': 'true'
    });
    face.textContent = char;
    svg.appendChild(face);

    // 6. Thin carved cracks with faint amber glow, masked strictly inside the letter
    const crackTpl = CRACK_TEMPLATES[idx % CRACK_TEMPLATES.length];
    if (crackTpl) {
      const d = scaleCrackPath(crackTpl, gw);
      const crackG = svgEl('g', { mask: `url(#${maskId})` });
      crackG.appendChild(svgEl('path', {
        d,
        fill: 'none',
        stroke: 'url(#rockCrackAmber)',
        'stroke-width': '2.1',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        opacity: '0.42',
        filter: 'url(#crackAmberGlow)'
      }));
      crackG.appendChild(svgEl('path', {
        d,
        fill: 'none',
        stroke: '#16110e',
        'stroke-width': '0.9',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        opacity: '0.9'
      }));
      svg.appendChild(crackG);
    }

    return svg;
  }

  function buildHeadingMarkup() {
    const letters = [];
    const words = UPPER_TEXT.split(' ');
    h1.innerHTML = '';
    h1.classList.add('is-stone-svg');
    const srOnly = document.createElement('span');
    srOnly.className = 'sr-only';
    srOnly.textContent = FULL_TEXT;
    h1.appendChild(srOnly);

    let globalIdx = 0;
    words.forEach((word, wIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'stone-word';
      wordSpan.setAttribute('aria-hidden', 'true');

      for (let i = 0; i < word.length; i++) {
        const span = document.createElement('span');
        span.className = 'stone-letter';
        span.setAttribute('aria-hidden', 'true');
        span.appendChild(buildRockGlyphSvg(word[i], globalIdx++));
        wordSpan.appendChild(span);
        letters.push(span);
      }

      h1.appendChild(wordSpan);
      if (wIdx < words.length - 1) {
        h1.appendChild(document.createTextNode(' '));
      }
    });

    return letters;
  }

  function waitForBungeeFont() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const loadPromise = document.fonts.load(`400 ${SVG_FONT_SIZE}px Bungee`).catch(() => {});
    const timeoutPromise = new Promise((resolve) => setTimeout(resolve, 650));
    return Promise.race([loadPromise, timeoutPromise]);
  }

  function init() {
    const letters = buildHeadingMarkup();

    if (REDUCED_MOTION) {
      h1.classList.add('stone-reduced-fade');
      h1.addEventListener('click', () => {
        h1.classList.remove('stone-reduced-fade');
        void h1.offsetWidth;
        h1.classList.add('stone-reduced-fade');
      });
      return;
    }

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

    function spawnImpact(letterEl, isLast = false) {
      const heroRect = hero.getBoundingClientRect();
      const lr = letterEl.getBoundingClientRect();
      const x = lr.left - heroRect.left + lr.width * 0.5;
      const y = lr.bottom - heroRect.top - 10;
      const mobile = IS_MOBILE();

      // Last letter lands hardest with a noticeably bigger dust cloud & rock chips
      const baseCount = mobile ? 8 : 14;
      const count = isLast ? (mobile ? 20 : 34) : baseCount;
      const chipCut = isLast ? (mobile ? 7 : 12) : (mobile ? 3 : 5);
      for (let i = 0; i < count; i++) {
        const isChip = i < chipCut;
        const spread = (Math.random() - 0.5) * Math.PI * (isLast ? 1.15 : 0.92);
        const speedMul = isLast ? 1.35 : 1.0;
        const speed = (isChip ? 75 + Math.random() * 115 : 32 + Math.random() * 76) * speedMul;
        particles.push({
          x: x + (Math.random() - 0.5) * lr.width * (isLast ? 0.95 : 0.65),
          y,
          vx: Math.sin(spread) * speed,
          vy: -Math.abs(Math.cos(spread)) * speed * (isChip ? 1.05 : 0.62) - (isLast ? 26 : 18),
          size: (isChip ? 2.5 + Math.random() * 3.0 : 2.2 + Math.random() * 4.0) * (isLast ? 1.25 : 1.0),
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 10,
          alpha: isChip ? 0.92 : (isLast ? 0.72 : 0.52),
          life: 0,
          maxLife: (isChip ? 0.48 + Math.random() * 0.24 : 0.42 + Math.random() * 0.24) * (isLast ? 1.25 : 1.0),
          isChip,
          shade: isChip ? (Math.random() < 0.5 ? '#8f96a3' : '#cfd5de') : '#9aa3af'
        });
      }

      shockwaves.push({
        x,
        y: y + 2,
        w: lr.width * (isLast ? 0.75 : 0.55),
        maxW: lr.width * (isLast ? 2.45 : 1.5),
        alpha: isLast ? 0.92 : 0.68,
        life: 0,
        maxLife: isLast ? 0.56 : 0.40
      });

      shakeMag = isLast ? (mobile ? 4.2 : 8.4) : (mobile ? 1.8 : 3.8);
      shakeEnd = performance.now() + (isLast ? 220 : 140);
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

      order.forEach((letterIdx, posInOrder) => {
        const el = letters[letterIdx];
        const isLast = posInOrder === order.length - 1;
        const delay = cursorMs;
        cursorMs += 92 + Math.random() * 28; // ~1s total stagger across 11 letters (~2s total)
        const fallDur = isLast ? 440 : (360 + Math.random() * 60);
        const tilt = Math.random() * 44 - 22;
        const endMs = delay + fallDur + 330; // fall + squash + 1 small bounce

        el.style.transform = `translate3d(0, ${dropStart}px, 0) rotate(${tilt.toFixed(1)}deg)`;
        el.style.opacity = '0';

        items[letterIdx] = {
          el,
          delay,
          fallDur,
          dropStart,
          tilt,
          isLast,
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

      // 1. Transform & opacity ONLY on outer HTML .stone-letter spans
      //    (SVG filters stay cached on each static glyph layer)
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
          const ease = Math.pow(p, 2.3);
          const y = it.dropStart * (1 - ease);
          const r = it.tilt * (1 - p * 0.25);
          it.el.style.opacity = p < 0.12 ? (p / 0.12).toFixed(2) : '1';
          it.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(1)}deg)`;
        } else {
          if (!it.impacted) {
            it.impacted = true;
            spawnImpact(it.el, it.isLast);
          }
          const post = local - it.fallDur;
          it.el.style.opacity = '1';

          if (post < 90) {
            // Squash impact (stronger on final stone)
            allSettled = false;
            const t = post / 90;
            const sqX = it.isLast ? 0.28 : 0.20;
            const sqY = it.isLast ? 0.32 : 0.25;
            const sx = 1 + sqX * Math.sin(t * Math.PI);
            const sy = 1 - sqY * Math.sin(t * Math.PI);
            const r = it.tilt * 0.75 * (1 - t);
            it.el.style.transform = `translate3d(0, 0, 0) rotate(${r.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
          } else if (post < 310) {
            // One small crisp bounce, then settle cleanly
            allSettled = false;
            const t = (post - 90) / 220;
            const bh = it.isLast ? -20 : -14;
            const y = bh * Math.sin(t * Math.PI);
            const r = (it.tilt >= 0 ? -3.5 : 3.5) * (1 - t);
            it.el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(1)}deg) scale(1, 1)`;
          } else {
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

      // 3. Draw dust, rock chips & impact cracks on single <canvas>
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
          ctx.strokeStyle = `rgba(245, 158, 11, ${(a * 0.48).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(sw.x - curW * 0.5, sw.y);
          ctx.lineTo(sw.x + curW * 0.5, sw.y);
          ctx.stroke();

          ctx.strokeStyle = `rgba(214, 207, 196, ${(a * 0.85).toFixed(3)})`;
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

      // 4. Subtle light glint sweep once all stones land
      if (allSettled && !glintFired) {
        glintFired = true;
        h1.classList.add('is-glint');
        setTimeout(() => {
          h1.classList.remove('is-glint');
        }, 540);
      }

      if (elapsed > maxEndMs + 40 && particles.length === 0 && shockwaves.length === 0) {
        finished = true;
        running = false;
        rafId = 0;
        hero.style.transform = '';
        if (ctx) ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
        return;
      }

      rafId = requestAnimationFrame(frame);
    }

    function play() {
      if (rafId) cancelAnimationFrame(rafId);
      running = true;
      setupRun();
      rafId = requestAnimationFrame(frame);
    }

    requestAnimationFrame(() => {
      setTimeout(play, 40);
    });

    h1.addEventListener('click', () => {
      if (!running || finished || performance.now() - startTime > 350) {
        play();
      }
    });
  }

  waitForBungeeFont().then(init);
})();
