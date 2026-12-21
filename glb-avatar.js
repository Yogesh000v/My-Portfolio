import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MODEL_URL = './assets/model.glb?v=45';

const THEME_RIMS = {
  crimson: 0xff2e4c,
  cyan: 0x00f0ff,
  violet: 0xa855f7
};

function initGlbAvatar() {
  const wrap = document.getElementById('charVisual');
  const canvas = document.getElementById('glbAvatarCanvas');
  const fallback = document.getElementById('charFallbackImg');
  const statusEl = document.getElementById('glbStatus');
  if (!wrap || !canvas) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (_) {
    return;
  }

  const getDpr = () => {
    const lite = document.documentElement.getAttribute('data-perf') === 'lite';
    return Math.min(window.devicePixelRatio || 1, lite ? 1 : 2);
  };
  renderer.setPixelRatio(getDpr());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
  camera.position.set(0, 1.35, 2.75);

  // Studio Three-Point + Dual Rim Lighting
  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x09090f, 0.85);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
  keyLight.position.set(1.8, 3.2, 3.0);
  scene.add(keyLight);

  const blueRim = new THREE.DirectionalLight(0x38bdf8, 2.4);
  blueRim.position.set(-3.2, 2.2, -1.6);
  scene.add(blueRim);

  const getAccentHex = () => {
    const key = document.documentElement.getAttribute('data-accent') || 'crimson';
    return THEME_RIMS[key] || THEME_RIMS.crimson;
  };
  const accentRim = new THREE.DirectionalLight(getAccentHex(), 2.8);
  accentRim.position.set(3.2, 1.8, -1.4);
  scene.add(accentRim);

  const faceFill = new THREE.PointLight(getAccentHex(), 0.75, 5);
  faceFill.position.set(0.9, 1.45, 1.2);
  scene.add(faceFill);

  // Subtle holographic stage ring under feet
  const ringGeo = new THREE.RingGeometry(0.46, 0.50, 64);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.45
  });
  const stageRing = new THREE.Mesh(ringGeo, ringMat);
  stageRing.rotation.x = -Math.PI / 2;
  stageRing.position.y = 0.01;
  scene.add(stageRing);

  const resize = () => {
    const r = wrap.getBoundingClientRect();
    const w = Math.max(1, r.width);
    const h = Math.max(1, r.height);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(getDpr());
    renderer.setSize(w, h, false);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Sync accent rim light with theme switcher
  new MutationObserver(() => {
    const hex = getAccentHex();
    accentRim.color.setHex(hex);
    faceFill.color.setHex(hex);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-accent'] });

  let mixer = null;
  let modelRoot = null;
  let headBone = null;
  let neckBone = null;
  let headBase = { x: 0, y: 0 };
  let neckBase = { x: 0, y: 0 };
  let inView = true;

  const targetLook = { x: 0, y: 0 };
  const curLook = { x: 0, y: 0 };
  let dragYaw = 0;
  let curYaw = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragBaseYaw = 0;

  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    targetLook.x = Math.max(-1, Math.min(1, nx));
    targetLook.y = Math.max(-1, Math.min(1, ny));
  }, { passive: true });

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragStartX = e.clientX;
    dragBaseYaw = dragYaw;
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dragYaw = Math.max(-1.1, Math.min(1.1, dragBaseYaw + (e.clientX - dragStartX) * 0.008));
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; }, { rootMargin: '120px 0px' }).observe(wrap);
  }

  const loader = new GLTFLoader();
  loader.load(
    MODEL_URL,
    (gltf) => {
      modelRoot = gltf.scene;

      // Auto-center & scale cleanly to frame upper body + full portrait
      const box = new THREE.Box3().setFromObject(modelRoot);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const scale = 1.65 / Math.max(0.01, size.y);
      modelRoot.scale.setScalar(scale);
      modelRoot.position.x -= center.x * scale;
      modelRoot.position.z -= center.z * scale;
      modelRoot.position.y -= box.min.y * scale;

      modelRoot.traverse((obj) => {
        if (obj.isMesh) {
          obj.frustumCulled = false;
        }
        if (obj.isBone) {
          if (obj.name === 'Head' && !headBone) {
            headBone = obj;
            headBase = { x: obj.rotation.x, y: obj.rotation.y };
          }
          if (obj.name === 'Neck' && !neckBone) {
            neckBone = obj;
            neckBase = { x: obj.rotation.x, y: obj.rotation.y };
          }
        }
      });

      scene.add(modelRoot);

      // Frame camera on face/chest with full-ish 3D presence
      camera.position.set(0, 1.18, 2.55);
      camera.lookAt(0, 1.02, 0);

      if (gltf.animations && gltf.animations.length) {
        mixer = new THREE.AnimationMixer(modelRoot);
        const action = mixer.clipAction(gltf.animations[0]);
        action.play();
      }

      wrap.classList.add('is-glb-ready');
      if (fallback) fallback.hidden = true;
      if (statusEl) statusEl.hidden = true;
    },
    (xhr) => {
      if (statusEl && xhr.total) {
        const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
        statusEl.textContent = `LOADING 3D AVATAR · ${pct}%`;
      }
    },
    () => {
      if (statusEl) statusEl.hidden = true;
      if (fallback) fallback.hidden = false;
    }
  );

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    if (document.hidden || !inView) return;

    const dt = Math.min(0.05, clock.getDelta());
    const elapsed = clock.getElapsedTime();

    if (mixer) mixer.update(dt);

    curLook.x += (targetLook.x - curLook.x) * 0.08;
    curLook.y += (targetLook.y - curLook.y) * 0.08;

    if (!dragging) dragYaw *= 0.96;
    curYaw += (dragYaw - curYaw) * 0.1;

    if (modelRoot) {
      modelRoot.rotation.y = curYaw + curLook.x * 0.12 + Math.sin(elapsed * 0.55) * 0.04;
    }
    if (headBone) {
      headBone.rotation.y = headBase.y + curLook.x * 0.34;
      headBone.rotation.x = headBase.x + curLook.y * 0.16;
    }
    if (neckBone) {
      neckBone.rotation.y = neckBase.y + curLook.x * 0.14;
      neckBone.rotation.x = neckBase.x + curLook.y * 0.06;
    }
    stageRing.scale.setScalar(1 + Math.sin(elapsed * 1.8) * 0.03);
    ringMat.opacity = 0.32 + Math.sin(elapsed * 1.8) * 0.12;

    renderer.render(scene, camera);
  };
  animate();
}

initGlbAvatar();
