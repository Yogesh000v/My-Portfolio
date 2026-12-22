import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/* =========================================================================
   YOGESH KUMAR — LIVE 3D MINI-PRESENTER AVATAR (v90)
   Shows the real cached GLB character inside the floating Presentation Guide
   across EVERY section/slide: blinks, nods while speaking, gestures/waves on
   slide change, and points toward the active section.
   ========================================================================= */

const MODEL_URL = './assets/model.glb?v=90';

function initPresenter3D() {
  const wrap = document.getElementById('presenter3dWrap');
  const canvas = document.getElementById('presenter3dCanvas');
  if (!wrap || !canvas) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch (_) {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(wrap.clientWidth || 104, wrap.clientHeight || 104, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 10);
  camera.position.set(0.06, 1.52, 0.92);
  camera.lookAt(0, 1.44, 0);

  scene.add(new THREE.HemisphereLight(0xfff6e5, 0x0a0b10, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 1.8);
  key.position.set(1.2, 2.2, 2.0);
  scene.add(key);
  const goldRim = new THREE.DirectionalLight(0xffb703, 1.7);
  goldRim.position.set(-1.6, 1.8, -0.8);
  scene.add(goldRim);
  const iceRim = new THREE.DirectionalLight(0x38bdf8, 1.1);
  iceRim.position.set(1.6, 1.5, -0.6);
  scene.add(iceRim);

  let root = null;
  let bones = {};
  let waveBoost = 0;
  let isSpeaking = false;
  let slideIdx = 0;

  // Listen to custom events dispatched by presenter.js on every slide change
  window.addEventListener('presenter:slide', (e) => {
    slideIdx = e.detail?.index ?? 0;
    waveBoost = 1.0; // trigger friendly presentation gesture
  });
  window.addEventListener('presenter:speaking', (e) => {
    isSpeaking = Boolean(e.detail?.speaking);
  });

  new GLTFLoader().load(
    MODEL_URL,
    (gltf) => {
      root = gltf.scene;
      const box = new THREE.Box3().setFromObject(root);
      const size = box.getSize(new THREE.Vector3());
      const scale = 1.66 / Math.max(0.01, size.y);
      root.scale.setScalar(scale);

      root.traverse((o) => {
        if (o.isMesh) o.frustumCulled = false;
        if (o.isBone) bones[o.name] = o;
      });
      scene.add(root);

      // Measure real head world position to frame a crisp close-up presenter bust!
      root.updateMatrixWorld(true);
      if (bones.Head) {
        const hp = new THREE.Vector3();
        bones.Head.getWorldPosition(hp);
        camera.position.set(0.06, hp.y + 0.02, 0.98);
        camera.lookAt(0, hp.y - 0.05, hp.z);
      }

      wrap.classList.add('is-3d-ready');
    },
    undefined,
    () => {}
  );

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    const hud = document.getElementById('presenterHud');
    const card = document.getElementById('presenterCard');
    if (document.hidden || !root || !hud?.classList.contains('is-visible') || card?.hidden) return;

    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.getElapsedTime();
    waveBoost = Math.max(0, waveBoost - dt * 0.9);

    // Subtle friendly presentation angle cycling across slides
    const targetYaw = -0.18 + Math.sin(slideIdx * 1.1) * 0.14;
    root.rotation.y += (targetYaw - root.rotation.y) * 0.08;

    // Gentle nod & talk motion when presenting slide text
    if (bones.Head) {
      const talkNod = isSpeaking ? Math.sin(t * 9.5) * 0.055 : Math.sin(t * 1.6) * 0.018;
      bones.Head.rotation.x = talkNod - waveBoost * 0.06;
      bones.Head.rotation.y = Math.sin(t * 1.1) * 0.08;
    }
    if (bones.Neck) {
      bones.Neck.rotation.y = Math.sin(t * 0.8) * 0.04;
    }
    if (bones.Spine2) {
      bones.Spine2.rotation.x = Math.sin(t * 2.0) * 0.02;
    }
    // Right arm waves/gestures smoothly when switching slides
    if (bones.RightArm) {
      bones.RightArm.rotation.z = -0.95 + waveBoost * 0.55 + Math.sin(t * 6.0) * 0.08 * waveBoost;
      bones.RightArm.rotation.x = -0.25 * waveBoost;
    }

    renderer.render(scene, camera);
  };

  animate();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPresenter3D);
} else {
  initPresenter3D();
}
