import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

/* =========================================================================
   NIGHT-SKY CUTE JETPACK ROBOT (v136)
   Single upgraded companion using the Three.js + GLTFLoader setup:
   - Springy cursor-following flight (~80px offset, always inside screen)
   - Jetpack orange-blue flickering flames + tiny star particle trail
   - Eye & head tracking, antenna wobble, blink, and 8 non-repeating idle actions
   - 30s sleep ("Zzz") + surprised wake-up, hover pointing, contact happy dance
   - Touch-screen tap flight from bottom corner, reduced-motion still corner,
     and "Hide robot" toggle button.
   ========================================================================= */

const ROBOT_URL = './assets/astronaut.glb?v=136';
const HIDE_KEY = 'portfolio_hide_robot';
const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
const touchMQ = window.matchMedia('(max-width: 767px), (pointer: coarse)');

const ACTIONS = ['wave', 'blink', 'spin', 'giggle', 'look', 'star', 'heart', 'yawn'];

function findNode(root, pattern) {
  let found = null;
  root.traverse((obj) => {
    if (!found && pattern.test(obj.name)) found = obj;
  });
  return found;
}

function initRobot() {
  const slot = document.getElementById('heroAstronautSlot');
  const toggleBtn = document.getElementById('toggleRobotBtn');
  if (!slot) return;

  let isHidden = localStorage.getItem(HIDE_KEY) === '1';
  let isReduced = reducedMotionMQ.matches;
  let isTouch = touchMQ.matches;

  let initialized = false;
  let disposed = false;
  let rafId = 0;

  let renderer = null;
  let scene = null;
  let camera = null;
  let mixer = null;
  let modelRoot = null;
  let headNode = null;
  let eyeL = null;
  let eyeR = null;
  let antennaNode = null;
  let rightArm = null;
  let leftArm = null;
  let flameL = null;
  let flameR = null;
  let idleAction = null;
  let waveAction = null;

  // Lightweight 2D overlay canvas for jetpack star trail, hearts, catchable star, and Zzz/!
  let fxCanvas = null;
  let fxCtx = null;
  let fxDirty = false;
  const particles = [];

  function ensureFxCanvas() {
    if (fxCanvas) return;
    fxCanvas = document.createElement('canvas');
    fxCanvas.className = 'astro-trail-canvas';
    fxCanvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(fxCanvas);
    fxCtx = fxCanvas.getContext('2d');
    resizeFxCanvas();
  }

  function resizeFxCanvas() {
    if (!fxCanvas || !fxCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    fxCanvas.width = Math.round(w * dpr);
    fxCanvas.height = Math.round(h * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnParticle(opts) {
    if (particles.length > 90) particles.shift();
    particles.push({
      x: opts.x,
      y: opts.y,
      vx: opts.vx ?? (Math.random() - 0.5) * 28,
      vy: opts.vy ?? (18 + Math.random() * 24),
      life: 0,
      maxLife: opts.maxLife ?? (0.55 + Math.random() * 0.45),
      size: opts.size ?? (2.5 + Math.random() * 2.5),
      kind: opts.kind || 'star',
      color: opts.color || (Math.random() > 0.45 ? '#7cd4ff' : '#ff9d3b'),
      text: opts.text || ''
    });
  }

  // Flight & interaction state
  let slotW = isTouch ? 96 : 140;
  let slotH = isTouch ? 96 : 140;
  let curX = Math.max(12, window.innerWidth - slotW - 18);
  let curY = isTouch ? Math.max(72, window.innerHeight - slotH - 18) : 170;
  let targetX = curX;
  let targetY = curY;
  let vx = 0;
  let vy = 0;
  let mouseX = curX;
  let mouseY = curY;
  let pointerYaw = 0;
  let pointerPitch = 0;
  let antennaVel = 0;
  let antennaAngle = 0;

  let lastMoveTime = performance.now();
  let nextActionAt = performance.now() + 4500;
  let lastAction = '';
  let activeAction = null; // { name, start, duration, targetX?, targetY? }
  let isSleeping = false;
  let wakeUntil = 0;
  let hoverTarget = null;
  let danceUntil = 0;
  let lastTrailAt = 0;
  let lastZzzAt = 0;
  let lastTime = performance.now();

  function updateToggleUI() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-pressed', String(isHidden));
    toggleBtn.textContent = isHidden ? 'Show robot' : 'Hide robot';
  }

  function applyVisibilityState() {
    updateToggleUI();
    if (isHidden) {
      slot.hidden = true;
      if (fxCanvas) fxCanvas.style.display = 'none';
      stopLoop();
      return;
    }
    slot.hidden = false;
    if (fxCanvas) fxCanvas.style.display = '';
    if (isReduced) {
      slot.classList.add('is-still');
      slot.classList.remove('is-flying');
      slot.style.transform = '';
      stopLoop();
      return;
    }
    slot.classList.remove('is-still');
    if (initialized) startLoop();
  }

  function clampPosition(x, y) {
    const pad = 10;
    const topPad = 66;
    return {
      x: THREE.MathUtils.clamp(x, pad, Math.max(pad, window.innerWidth - slotW - pad)),
      y: THREE.MathUtils.clamp(y, topPad, Math.max(topPad, window.innerHeight - slotH - pad))
    };
  }

  function computeFollowTarget(cx, cy) {
    // Stay ~80px away from the cursor so we never cover what the user points at
    const offsetX = cx > window.innerWidth * 0.72 ? -slotW - 22 : 42;
    const offsetY = cy < 210 ? 34 : -slotH + 12;
    let pos = clampPosition(cx + offsetX, cy + offsetY);

    // Keep floating robot clear of the Profile 3D presentation screen text
    const ppt = document.getElementById('pptCanvas');
    if (ppt) {
      const r = ppt.getBoundingClientRect();
      if (r.width > 0 && r.bottom > 0 && r.top < window.innerHeight) {
        const overlapX = pos.x + slotW > r.left && pos.x < r.right;
        const overlapY = pos.y + slotH > r.top && pos.y < r.bottom;
        if (overlapX && overlapY) {
          pos = clampPosition(Math.max(10, r.left - slotW - 14), pos.y);
        }
      }
    }
    return pos;
  }

  function wakeIfSleeping() {
    if (!isSleeping) return;
    isSleeping = false;
    wakeUntil = performance.now() + 650;
    vy -= 260;
    spawnParticle({
      x: curX + slotW * 0.5,
      y: curY + 12,
      vx: 0,
      vy: -36,
      maxLife: 0.75,
      size: 16,
      kind: 'text',
      color: '#7cd4ff',
      text: '!'
    });
  }

  const onPointerMove = (e) => {
    if (isTouch || isHidden || isReduced) return;
    mouseX = e.clientX;
    mouseY = e.clientY;
    lastMoveTime = performance.now();
    wakeIfSleeping();

    const t = computeFollowTarget(mouseX, mouseY);
    targetX = t.x;
    targetY = t.y;

    const nx = (mouseX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = (mouseY / Math.max(1, window.innerHeight)) * 2 - 1;
    pointerYaw = THREE.MathUtils.clamp(nx * 0.42, -0.42, 0.42);
    pointerPitch = THREE.MathUtils.clamp(ny * 0.24, -0.24, 0.24);
  };

  const onTouchTap = (e) => {
    if (!isTouch || isHidden || isReduced) return;
    // Do not fly directly onto buttons/links; offset cleanly nearby
    const cx = e.clientX ?? e.touches?.[0]?.clientX;
    const cy = e.clientY ?? e.touches?.[0]?.clientY;
    if (typeof cx !== 'number' || typeof cy !== 'number') return;
    mouseX = cx;
    mouseY = cy;
    lastMoveTime = performance.now();
    wakeIfSleeping();

    const interactive = e.target?.closest?.('a, button, input, textarea, [role="button"]');
    if (interactive) {
      const r = interactive.getBoundingClientRect();
      const near = clampPosition(
        r.right + 12 < window.innerWidth - slotW ? r.right + 10 : r.left - slotW - 10,
        r.top - 16
      );
      targetX = near.x;
      targetY = near.y;
    } else {
      const t = computeFollowTarget(cx, cy);
      targetX = t.x;
      targetY = t.y;
    }
  };

  const onPointerOver = (e) => {
    if (isTouch || isHidden || isReduced) return;
    const el = e.target?.closest?.('a, button, [role="button"]');
    hoverTarget = el && el !== toggleBtn ? el : null;
  };

  function pickNextAction() {
    const pool = ACTIONS.filter((a) => a !== lastAction);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    lastAction = chosen;
    const now = performance.now();

    if (chosen === 'wave' && waveAction && idleAction) {
      waveAction.reset().play();
      idleAction.crossFadeTo(waveAction, 0.2, true);
      activeAction = { name: 'wave', start: now, duration: 1700 };
    } else if (chosen === 'blink') {
      activeAction = { name: 'blink', start: now, duration: 480 };
    } else if (chosen === 'spin') {
      activeAction = { name: 'spin', start: now, duration: 900 };
    } else if (chosen === 'giggle') {
      activeAction = { name: 'giggle', start: now, duration: 950 };
    } else if (chosen === 'look') {
      activeAction = { name: 'look', start: now, duration: 1800 };
    } else if (chosen === 'star') {
      const sx = curX + slotW * 0.72;
      const sy = curY + 14;
      spawnParticle({ x: sx, y: sy, vx: 0, vy: -8, maxLife: 1.0, size: 7, kind: 'star', color: '#ffd166' });
      activeAction = { name: 'star', start: now, duration: 1100 };
    } else if (chosen === 'heart') {
      spawnParticle({
        x: curX + slotW * 0.5,
        y: curY + 18,
        vx: (Math.random() - 0.5) * 14,
        vy: -32,
        maxLife: 1.35,
        size: 13,
        kind: 'heart',
        color: '#ff6b9d'
      });
      activeAction = { name: 'heart', start: now, duration: 1100 };
    } else if (chosen === 'yawn') {
      activeAction = { name: 'yawn', start: now, duration: 1600 };
    }
  }

  function triggerHappyDance() {
    if (isHidden || isReduced) return;
    const now = performance.now();
    lastMoveTime = now;
    wakeIfSleeping();
    danceUntil = now + 2600;
    if (waveAction && idleAction) {
      waveAction.reset().play();
      idleAction.crossFadeTo(waveAction, 0.18, true);
    }
    for (let i = 0; i < 12; i++) {
      spawnParticle({
        x: curX + slotW * 0.5,
        y: curY + slotH * 0.45,
        vx: (Math.random() - 0.5) * 140,
        vy: -40 - Math.random() * 110,
        maxLife: 1.1 + Math.random() * 0.5,
        size: 5 + Math.random() * 5,
        kind: i % 3 === 0 ? 'heart' : 'star',
        color: i % 3 === 0 ? '#ff6b9d' : (i % 2 === 0 ? '#7cd4ff' : '#ffd166')
      });
    }
  }

  function drawStar(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.36;
      const a = (i * Math.PI) / 4;
      const px = x + Math.cos(a) * rad;
      const py = y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawHeart(ctx, x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.35);
    ctx.bezierCurveTo(x - s, y - s * 0.35, x - s * 0.5, y - s * 1.05, x, y - s * 0.45);
    ctx.bezierCurveTo(x + s * 0.5, y - s * 1.05, x + s, y - s * 0.35, x, y + s * 0.35);
    ctx.fill();
  }

  function updateFxCanvas(dt) {
    if (!fxCtx || !fxCanvas) return;
    if (particles.length === 0 && !fxDirty) return;
    fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    fxDirty = particles.length > 0;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      fxCtx.save();
      fxCtx.globalAlpha = alpha;
      fxCtx.fillStyle = p.color;
      if (p.kind === 'heart') {
        drawHeart(fxCtx, p.x, p.y, p.size * (0.85 + 0.25 * (1 - alpha)));
      } else if (p.kind === 'text') {
        fxCtx.font = `700 ${Math.round(p.size)}px Inter, sans-serif`;
        fxCtx.fillText(p.text, p.x, p.y);
      } else {
        drawStar(fxCtx, p.x, p.y, p.size);
      }
      fxCtx.restore();
    }
  }

  function tick(now) {
    if (disposed || isHidden || isReduced || document.visibilityState === 'hidden') {
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (mixer) mixer.update(dt);

    // 1. Springy flight toward target (staying ~80px away, always inside screen)
    const stiffness = isTouch ? 18 : 26;
    const damping = isTouch ? 7.5 : 8.5;
    vx += ((targetX - curX) * stiffness - vx * damping) * dt;
    vy += ((targetY - curY) * stiffness - vy * damping) * dt;
    curX += vx * dt;
    curY += vy * dt;
    const clamped = clampPosition(curX, curY);
    curX = clamped.x;
    curY = clamped.y;

    const bobY = Math.sin(now * 0.0024) * 4;
    slot.style.transform = `translate3d(${curX.toFixed(1)}px, ${(curY + bobY).toFixed(1)}px, 0)`;

    const speed = Math.hypot(vx, vy);
    const speedNorm = THREE.MathUtils.clamp(speed / 550, 0, 1);

    // 2. Jetpack star trail when flying
    if (speed > 45 && now - lastTrailAt > 42) {
      lastTrailAt = now;
      spawnParticle({
        x: curX + slotW * 0.5 + (Math.random() - 0.5) * 18,
        y: curY + slotH * 0.78,
        vx: -vx * 0.12 + (Math.random() - 0.5) * 24,
        vy: 30 + Math.random() * 25,
        maxLife: 0.45 + Math.random() * 0.3,
        size: 2.2 + speedNorm * 2.4,
        kind: 'star',
        color: Math.random() > 0.4 ? '#7cd4ff' : '#ff9d3b'
      });
    }

    // 3. Idle timer -> random cute actions (3s still, every 5-8s) -> 30s sleep ("Zzz")
    const idleMs = now - lastMoveTime;
    if (now < danceUntil) {
      // Happy dance handled below
    } else if (idleMs >= 30000) {
      if (!isSleeping) {
        isSleeping = true;
        activeAction = null;
      }
      if (now - lastZzzAt > 1100) {
        lastZzzAt = now;
        spawnParticle({
          x: curX + slotW * 0.65,
          y: curY + 18,
          vx: 10,
          vy: -24,
          maxLife: 1.4,
          size: 12,
          kind: 'text',
          color: '#dce7ff',
          text: 'Zzz'
        });
      }
    } else if (idleMs >= 3000 && now >= nextActionAt && !activeAction && !hoverTarget) {
      pickNextAction();
      nextActionAt = now + 5000 + Math.random() * 3000;
    }

    if (activeAction && now - activeAction.start >= activeAction.duration) {
      activeAction = null;
    }

    // 4. Body tilt, antenna wobble, eyes & cute expressions
    if (modelRoot) {
      let targetRotZ = THREE.MathUtils.clamp(-vx * 0.0011, -0.42, 0.42);
      let targetRotY = THREE.MathUtils.clamp(vx * 0.0014, -0.5, 0.5);
      let targetRotX = THREE.MathUtils.clamp(vy * 0.0007, -0.22, 0.22);

      if (now < danceUntil) {
        const dp = (danceUntil - now) * 0.012;
        targetRotY = dp * 1.5;
        targetRotZ = Math.sin(now * 0.02) * 0.26;
        modelRoot.position.y = Math.abs(Math.sin(now * 0.015)) * 0.14;
      } else if (activeAction?.name === 'spin') {
        const p = (now - activeAction.start) / activeAction.duration;
        targetRotY = p * Math.PI * 2;
        modelRoot.position.y = Math.sin(p * Math.PI) * 0.12;
      } else if (activeAction?.name === 'giggle') {
        targetRotZ = Math.sin(now * 0.04) * 0.22;
        modelRoot.position.y = Math.abs(Math.sin(now * 0.032)) * 0.08;
      } else if (now < wakeUntil) {
        modelRoot.position.y = 0.1;
      } else {
        modelRoot.position.y = 0;
      }

      modelRoot.rotation.z += (targetRotZ - modelRoot.rotation.z) * Math.min(1, dt * 10);
      modelRoot.rotation.y += (targetRotY - modelRoot.rotation.y) * Math.min(1, dt * 10);
      modelRoot.rotation.x += (targetRotX - modelRoot.rotation.x) * Math.min(1, dt * 10);
    }

    // Antenna spring wobble driven by horizontal acceleration
    if (antennaNode) {
      const targetAnt = THREE.MathUtils.clamp(-vx * 0.0016, -0.45, 0.45);
      antennaVel += ((targetAnt - antennaAngle) * 48 - antennaVel * 6) * dt;
      antennaAngle += antennaVel * dt;
      antennaNode.rotation.z = antennaAngle;
    }

    // Head & eyes look at cursor (or sleep/look-around/yawn)
    if (headNode) {
      let hy = pointerYaw;
      let hx = pointerPitch;
      if (isSleeping) {
        hy = 0;
        hx = 0.26;
      } else if (activeAction?.name === 'look') {
        const p = (now - activeAction.start) / activeAction.duration;
        hy = Math.sin(p * Math.PI * 2) * 0.45;
        hx = -0.1;
      } else if (activeAction?.name === 'yawn') {
        hx = -0.25;
      }
      headNode.rotation.y += (hy - headNode.rotation.y) * Math.min(1, dt * 7);
      headNode.rotation.x += (hx - headNode.rotation.x) * Math.min(1, dt * 7);
    }

    if (eyeL && eyeR) {
      let eyeScaleY = 1;
      if (isSleeping) eyeScaleY = 0.14;
      else if (now < wakeUntil) eyeScaleY = 1.28;
      else if (activeAction?.name === 'blink') {
        const p = ((now - activeAction.start) / activeAction.duration) * 2;
        const frac = p % 1;
        eyeScaleY = frac > 0.35 && frac < 0.65 ? 0.12 : 1;
      } else if (activeAction?.name === 'yawn') {
        eyeScaleY = 0.32;
      } else if (activeAction?.name === 'heart' || now < danceUntil) {
        eyeScaleY = 1.15;
      }
      eyeL.scale.y += (eyeScaleY - eyeL.scale.y) * Math.min(1, dt * 18);
      eyeR.scale.y = eyeL.scale.y;

      const lookX = isSleeping ? 0 : THREE.MathUtils.clamp(pointerYaw * 0.045, -0.022, 0.022);
      const lookY = isSleeping ? 0 : THREE.MathUtils.clamp(-pointerPitch * 0.04, -0.016, 0.016);
      eyeL.position.x = -0.1 + lookX;
      eyeR.position.x = 0.1 + lookX;
      eyeL.position.y = 0.228 + lookY;
      eyeR.position.y = 0.228 + lookY;
    }

    // Point happily at hovered link/button, or reach up to catch a star
    if (rightArm) {
      if (hoverTarget) {
        const r = hoverTarget.getBoundingClientRect();
        const aimUp = r.top + r.height * 0.5 < curY + slotH * 0.5 ? -1.45 : -0.75;
        rightArm.rotation.x += (aimUp - rightArm.rotation.x) * Math.min(1, dt * 10);
        rightArm.rotation.z += (0.55 - rightArm.rotation.z) * Math.min(1, dt * 10);
      } else if (activeAction?.name === 'star') {
        rightArm.rotation.x = -1.9;
        rightArm.rotation.z = 0.4;
      } else if (activeAction?.name === 'yawn' && leftArm) {
        rightArm.rotation.z = 2.4;
        leftArm.rotation.z = -2.4;
      }
    }

    // Jetpack flames grow when flying fast, stay small when hovering
    const flicker = 0.84 + Math.sin(now * 0.042) * 0.18 + Math.cos(now * 0.067) * 0.12;
    const flameLen = (isSleeping ? 0.22 : 0.45 + speedNorm * 1.45) * flicker;
    const flameWid = 0.78 + speedNorm * 0.45;
    if (flameL) flameL.scale.set(flameWid, flameLen, flameWid);
    if (flameR) flameR.scale.set(flameWid, flameLen, flameWid);

    updateFxCanvas(dt);
    if (renderer && scene && camera) renderer.render(scene, camera);
  }

  function startLoop() {
    if (!initialized || disposed || isHidden || isReduced || rafId || document.visibilityState === 'hidden') return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  async function initScene() {
    if (initialized || disposed || isReduced) return;
    initialized = true;

    try {
      ensureFxCanvas();
      const loader = new GLTFLoader();
      loader.setMeshoptDecoder(MeshoptDecoder);
      const gltf = await new Promise((resolve, reject) => {
        loader.load(ROBOT_URL, resolve, undefined, (err) => reject(err || new Error('Failed to load robot')));
      });
      if (disposed || isReduced) return;

      slotW = isTouch ? 96 : 140;
      slotH = isTouch ? 96 : 140;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(slotW, slotH, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = 'astro-canvas';
      renderer.domElement.setAttribute('aria-hidden', 'true');

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(36, 1, 0.1, 20);
      camera.position.set(0, 0.94, 3.25);
      camera.lookAt(0, 0.88, 0);

      scene.add(new THREE.HemisphereLight(0xdce7ff, 0x0b1630, 1.48));
      const key = new THREE.DirectionalLight(0xffffff, 1.65);
      key.position.set(2.2, 3.4, 3.0);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x2997ff, 1.55);
      rim.position.set(-2.5, 1.6, -2.0);
      scene.add(rim);

      modelRoot = SkeletonUtils.clone(gltf.scene);
      modelRoot.scale.setScalar(0.96);
      scene.add(modelRoot);

      headNode = findNode(modelRoot, /^Head$/i);
      eyeL = findNode(modelRoot, /^EyeL$/i);
      eyeR = findNode(modelRoot, /^EyeR$/i);
      antennaNode = findNode(modelRoot, /^Antenna$/i);
      rightArm = findNode(modelRoot, /^RightArm$/i);
      leftArm = findNode(modelRoot, /^LeftArm$/i);
      flameL = findNode(modelRoot, /^FlameL$/i);
      flameR = findNode(modelRoot, /^FlameR$/i);

      mixer = new THREE.AnimationMixer(modelRoot);
      const clips = gltf.animations || [];
      const idleClip = clips.find((c) => /idle/i.test(c.name)) || clips[0];
      const waveClip = clips.find((c) => /wave/i.test(c.name)) || clips[1];

      if (idleClip) {
        idleAction = mixer.clipAction(idleClip);
        idleAction.play();
      }
      if (waveClip) {
        waveAction = mixer.clipAction(waveClip);
        waveAction.setLoop(THREE.LoopOnce, 1);
        waveAction.clampWhenFinished = true;
        waveAction.reset().play();
        if (idleAction) idleAction.crossFadeTo(waveAction, 0.2, true);
        mixer.addEventListener('finished', (ev) => {
          if (ev.action === waveAction && idleAction) {
            idleAction.reset().play();
            waveAction.crossFadeTo(idleAction, 0.35, true);
          }
        });
      }

      if (isTouch) {
        curX = Math.max(10, window.innerWidth - slotW - 14);
        curY = Math.max(72, window.innerHeight - slotH - 16);
      } else {
        const r = slot.getBoundingClientRect();
        curX = r.left || Math.max(24, window.innerWidth * 0.56);
        curY = r.top || 170;
      }
      targetX = curX;
      targetY = curY;

      slot.classList.add('is-ready', 'is-flying');
      slot.appendChild(renderer.domElement);

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerover', onPointerOver, { passive: true });
      window.addEventListener('pointerdown', onTouchTap, { passive: true });
      window.addEventListener('resize', resizeFxCanvas, { passive: true });
      window.addEventListener('portfolio:contact-sent', triggerHappyDance);

      applyVisibilityState();
      startLoop();
    } catch (_) {
      slot.classList.add('is-still');
    }
  }

  toggleBtn?.addEventListener('click', () => {
    isHidden = !isHidden;
    localStorage.setItem(HIDE_KEY, isHidden ? '1' : '0');
    applyVisibilityState();
    if (!isHidden && !initialized && !isReduced) initScene();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stopLoop();
    else startLoop();
  });

  reducedMotionMQ.addEventListener?.('change', () => {
    isReduced = reducedMotionMQ.matches;
    applyVisibilityState();
    if (!isReduced && !isHidden && !initialized) initScene();
  });

  touchMQ.addEventListener?.('change', () => {
    isTouch = touchMQ.matches;
    slotW = isTouch ? 96 : 140;
    slotH = isTouch ? 96 : 140;
    if (renderer) renderer.setSize(slotW, slotH, false);
  });

  applyVisibilityState();
  if (!isHidden && !isReduced) {
    initScene();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRobot, { once: true });
} else {
  initRobot();
}
