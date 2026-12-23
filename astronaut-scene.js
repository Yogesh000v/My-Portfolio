import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

/* =========================================================================
   NIGHT-SKY CUTE 3D JETPACK ASTRONAUT (v135)
   Reuses the Three.js + GLTFLoader setup from avatar-scene.js.
   - Hero: cute chibi astronaut with jetpack; waves once on load, then flies
     smoothly along with your cursor (banked into velocity, head tracking,
     flaring jetpack thruster flames) without ever blocking clicks.
   - Contact: throws a paper rocket that flies off like a shooting star
     when a message is sent successfully ('portfolio:contact-sent').
   - Lazy-loaded near viewport, paused off screen, still SVG on mobile /
     prefers-reduced-motion or if WebGL / GLB fails.
   ========================================================================= */

const ASTRONAUT_URL = './assets/astronaut.glb?v=135';
const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobileMQ = window.matchMedia('(max-width: 767px)');

let sharedGltfPromise = null;

function shouldUseStillOnly() {
  return reducedMotionMQ.matches || mobileMQ.matches;
}

function showStillFallback(slot) {
  if (!slot) return;
  slot.classList.add('is-still');
  slot.classList.remove('is-flying');
  slot.style.transform = '';
  const canvas = slot.querySelector('canvas');
  if (canvas) canvas.remove();
}

function loadAstronautGLTF() {
  if (!sharedGltfPromise) {
    sharedGltfPromise = new Promise((resolve, reject) => {
      try {
        const loader = new GLTFLoader();
        loader.setMeshoptDecoder(MeshoptDecoder);
        loader.load(
          ASTRONAUT_URL,
          (gltf) => resolve(gltf),
          undefined,
          (err) => reject(err || new Error('Failed to load astronaut.glb'))
        );
      } catch (err) {
        reject(err);
      }
    });
  }
  return sharedGltfPromise;
}

function findClip(clips, pattern, fallbackIndex = 0) {
  if (!clips || !clips.length) return null;
  return clips.find((c) => pattern.test(c.name)) || clips[fallbackIndex] || null;
}

function findNode(root, pattern) {
  let found = null;
  root.traverse((obj) => {
    if (!found && pattern.test(obj.name)) found = obj;
  });
  return found;
}

function launchPaperRocketFrom(slot) {
  if (shouldUseStillOnly()) return;
  const rect = slot.getBoundingClientRect();
  const startX = rect.left + rect.width * 0.65;
  const startY = rect.top + rect.height * 0.38;

  const canvas = document.createElement('canvas');
  canvas.className = 'astro-rocket-overlay';
  canvas.setAttribute('aria-hidden', 'true');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:45;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const duration = 1250;
  const t0 = performance.now();
  const trail = [];

  const targetX = startX > w * 0.5 ? -140 : w + 140;
  const targetY = -120;

  function step(now) {
    const p = Math.min(1, (now - t0) / duration);
    const ease = 1 - Math.pow(1 - p, 2.2);
    const arcLift = Math.sin(p * Math.PI) * -90;
    const x = startX + (targetX - startX) * ease;
    const y = startY + (targetY - startY) * ease + arcLift;

    trail.push({ x, y, p });
    if (trail.length > 26) trail.shift();

    ctx.clearRect(0, 0, w, h);

    if (trail.length > 1) {
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1];
        const b = trail[i];
        const frac = i / trail.length;
        const alpha = frac * (1 - p * 0.7) * 0.9;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineCap = 'round';
        ctx.lineWidth = 1.5 + frac * 2.5;
        ctx.strokeStyle = frac > 0.78
          ? `rgba(255, 255, 255, ${alpha})`
          : `rgba(41, 151, 255, ${alpha * 0.85})`;
        ctx.stroke();
      }
    }

    const prev = trail[Math.max(0, trail.length - 2)];
    const angle = Math.atan2(y - prev.y, x - prev.x);
    const rocketAlpha = p < 0.85 ? 1 : (1 - p) / 0.15;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = Math.max(0, rocketAlpha);

    const grad = ctx.createRadialGradient(4, 0, 1, 4, 0, 18);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.45, 'rgba(124,196,255,0.45)');
    grad.addColorStop(1, 'rgba(41,151,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(4, 0, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f5f8ff';
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(-10, -7);
    ctx.lineTo(-5, 0);
    ctx.lineTo(-10, 7);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#7cc4ff';
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(-5, 0);
    ctx.lineTo(-10, 7);
    ctx.closePath();
    ctx.fill();

    ctx.restore();

    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      canvas.remove();
    }
  }

  requestAnimationFrame(step);
}

function createAstronautInstance(slot, mode) {
  if (!slot) return;
  if (shouldUseStillOnly()) {
    showStillFallback(slot);
    return;
  }

  let initialized = false;
  let visible = mode === 'hero';
  let rafId = 0;
  let disposed = false;

  let renderer = null;
  let scene = null;
  let camera = null;
  let mixer = null;
  let modelRoot = null;
  let headNode = null;
  let flameL = null;
  let flameR = null;
  let idleAction = null;
  let waveAction = null;
  let throwAction = null;
  let pointerYaw = 0;
  let pointerPitch = 0;
  let lastTime = performance.now();

  // Cursor-following jetpack flight state (Hero companion)
  const slotW = 148;
  const slotH = 148;
  let targetX = Math.max(24, window.innerWidth * 0.56);
  let targetY = 180;
  let curX = targetX;
  let curY = targetY;
  let hasPointerMoved = false;

  const onPointerMove = (e) => {
    if (mode !== 'hero') return;
    hasPointerMoved = true;
    // Offset slightly up-right from cursor so it never covers what you click/read
    const pad = 12;
    targetX = THREE.MathUtils.clamp(e.clientX + 26, pad, window.innerWidth - slotW - pad);
    targetY = THREE.MathUtils.clamp(e.clientY - slotH + 14, 68, window.innerHeight - slotH - pad);

    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    pointerYaw = THREE.MathUtils.clamp(nx * 0.36, -0.36, 0.36);
    pointerPitch = THREE.MathUtils.clamp(ny * 0.22, -0.22, 0.22);
  };

  function tick(now) {
    if (disposed || !visible || document.visibilityState === 'hidden') {
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (mixer) mixer.update(dt);

    let speedNorm = 0;

    if (mode === 'hero' && hasPointerMoved) {
      const follow = 1 - Math.exp(-dt * 6.5);
      const dx = (targetX - curX) * follow;
      const dy = (targetY - curY) * follow;
      curX += dx;
      curY += dy;

      slot.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;

      const speed = Math.hypot(dx, dy) / Math.max(0.001, dt);
      speedNorm = THREE.MathUtils.clamp(speed / 900, 0, 1);

      if (modelRoot) {
        const bankZ = THREE.MathUtils.clamp(-dx * 0.032, -0.45, 0.45);
        const turnY = THREE.MathUtils.clamp(dx * 0.038, -0.55, 0.55);
        const pitchX = THREE.MathUtils.clamp(dy * 0.018, -0.25, 0.25);
        modelRoot.rotation.z += (bankZ - modelRoot.rotation.z) * Math.min(1, dt * 10);
        modelRoot.rotation.y += (turnY - modelRoot.rotation.y) * Math.min(1, dt * 10);
        modelRoot.rotation.x += (pitchX - modelRoot.rotation.x) * Math.min(1, dt * 10);
      }
    } else if (modelRoot) {
      modelRoot.position.y = Math.sin(now * 0.0019) * 0.045;
      modelRoot.rotation.z = Math.sin(now * 0.0012) * 0.04;
    }

    // Jetpack thruster flames pulse & flare up with flight speed
    const flicker = 0.85 + Math.sin(now * 0.038) * 0.18 + Math.cos(now * 0.061) * 0.1;
    const flameLen = (mode === 'hero' ? 0.65 + speedNorm * 1.15 : 0.45) * flicker;
    const flameWid = 0.85 + speedNorm * 0.35;
    if (flameL) flameL.scale.set(flameWid, flameLen, flameWid);
    if (flameR) flameR.scale.set(flameWid, flameLen, flameWid);

    if (mode === 'hero' && headNode) {
      headNode.rotation.y += (pointerYaw - headNode.rotation.y) * Math.min(1, dt * 6);
      headNode.rotation.x += (pointerPitch - headNode.rotation.x) * Math.min(1, dt * 6);
    }

    if (renderer && scene && camera) {
      renderer.render(scene, camera);
    }
  }

  function startLoop() {
    if (!initialized || disposed || rafId || !visible || document.visibilityState === 'hidden') return;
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
    if (initialized || disposed) return;
    initialized = true;

    try {
      const gltf = await loadAstronautGLTF();
      if (disposed || shouldUseStillOnly()) return;

      const w = slot.clientWidth || slotW;
      const h = slot.clientHeight || slotH;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = 'astro-canvas';
      renderer.domElement.setAttribute('aria-hidden', 'true');

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 20);
      camera.position.set(0, 0.96, 3.3);
      camera.lookAt(0, 0.9, 0);

      const hemi = new THREE.HemisphereLight(0xdce7ff, 0x0b1630, 1.45);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
      keyLight.position.set(2.2, 3.4, 3.0);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x2997ff, 1.5);
      rimLight.position.set(-2.5, 1.6, -2.0);
      scene.add(rimLight);

      modelRoot = SkeletonUtils.clone(gltf.scene);
      modelRoot.scale.setScalar(0.95);
      scene.add(modelRoot);

      headNode = findNode(modelRoot, /head/i);
      flameL = findNode(modelRoot, /^FlameL$/i);
      flameR = findNode(modelRoot, /^FlameR$/i);
      mixer = new THREE.AnimationMixer(modelRoot);

      const clips = gltf.animations || [];
      const idleClip = findClip(clips, /idle/i, 0);
      const waveClip = findClip(clips, /wave/i, 1);
      const throwClip = findClip(clips, /throw/i, 2);

      if (idleClip) {
        idleAction = mixer.clipAction(idleClip);
        idleAction.play();
      }

      if (mode === 'hero' && waveClip) {
        waveAction = mixer.clipAction(waveClip);
        waveAction.setLoop(THREE.LoopOnce, 1);
        waveAction.clampWhenFinished = true;
        waveAction.reset().play();
        if (idleAction) idleAction.crossFadeTo(waveAction, 0.25, true);
        mixer.addEventListener('finished', (ev) => {
          if (ev.action === waveAction && idleAction) {
            idleAction.reset().play();
            waveAction.crossFadeTo(idleAction, 0.35, true);
          }
        });
      }

      if (mode === 'contact' && throwClip) {
        throwAction = mixer.clipAction(throwClip);
        throwAction.setLoop(THREE.LoopOnce, 1);
        throwAction.clampWhenFinished = true;
        mixer.addEventListener('finished', (ev) => {
          if (ev.action === throwAction && idleAction) {
            idleAction.reset().play();
            throwAction.crossFadeTo(idleAction, 0.35, true);
          }
        });
      }

      // Initialize Hero astronaut's starting viewport position from its slot rect before switching to fixed flight
      if (mode === 'hero') {
        const r = slot.getBoundingClientRect();
        curX = r.left || targetX;
        curY = r.top || targetY;
        targetX = curX;
        targetY = curY;
        slot.classList.add('is-flying');
        slot.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
        visible = true;
        window.addEventListener('pointermove', onPointerMove, { passive: true });
      }

      slot.classList.add('is-ready');
      slot.appendChild(renderer.domElement);

      if (mode === 'contact') {
        window.addEventListener('portfolio:contact-sent', () => {
          if (throwAction && idleAction) {
            throwAction.reset().play();
            idleAction.crossFadeTo(throwAction, 0.18, true);
          }
          setTimeout(() => launchPaperRocketFrom(slot), 420);
        });
      }

      startLoop();
    } catch (_) {
      showStillFallback(slot);
    }
  }

  const loadObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        loadObserver.disconnect();
        initScene();
      }
    },
    { rootMargin: '250px 0px' }
  );
  loadObserver.observe(slot);

  if (mode !== 'hero') {
    const visObserver = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    visObserver.observe(slot);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stopLoop();
    else startLoop();
  });

  const handleBreakpointChange = () => {
    if (shouldUseStillOnly()) {
      disposed = true;
      stopLoop();
      window.removeEventListener('pointermove', onPointerMove);
      if (renderer) renderer.dispose();
      showStillFallback(slot);
    }
  };
  reducedMotionMQ.addEventListener?.('change', handleBreakpointChange);
  mobileMQ.addEventListener?.('change', handleBreakpointChange);
}

function initAstronauts() {
  const heroSlot = document.getElementById('heroAstronautSlot');
  const contactSlot = document.getElementById('contactAstronautSlot');
  if (heroSlot) createAstronautInstance(heroSlot, 'hero');
  if (contactSlot) createAstronautInstance(contactSlot, 'contact');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAstronauts, { once: true });
} else {
  initAstronauts();
}
