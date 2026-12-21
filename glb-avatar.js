import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MODEL_URL = './assets/model.glb?v=46';

const THEME_RIMS = {
  crimson: 0xff2e4c,
  cyan: 0x00f0ff,
  violet: 0xa855f7
};

const UP = new THREE.Vector3(0, 1, 0);
const tmpV1 = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpV4 = new THREE.Vector3();
const tmpM1 = new THREE.Matrix4();
const tmpQ1 = new THREE.Quaternion();
const tmpQ2 = new THREE.Quaternion();

function aimBone(bone, targetWorldPos, poleXWorld = null) {
  if (!bone || !bone.parent) return;
  bone.parent.updateWorldMatrix(true, false);
  bone.getWorldPosition(tmpV1);

  const dirW = tmpV2.subVectors(targetWorldPos, tmpV1).normalize();
  if (dirW.lengthSq() < 1e-6) return;

  bone.parent.getWorldQuaternion(tmpQ1);
  const invParentQ = tmpQ2.copy(tmpQ1).invert();

  if (poleXWorld) {
    // Build orthonormal basis in world space with +Y = dirW, +Z = poleX x dirW, +X = dirW x +Z
    const xHint = tmpV3.copy(poleXWorld);
    const zW = tmpV4.crossVectors(xHint, dirW).normalize();
    if (zW.lengthSq() < 1e-5) zW.set(0, 0, 1);
    const xW = tmpV3.crossVectors(dirW, zW).normalize();
    tmpM1.makeBasis(xW, dirW, zW);
    const targetWorldQ = new THREE.Quaternion().setFromRotationMatrix(tmpM1);
    bone.quaternion.multiplyQuaternions(invParentQ, targetWorldQ);
  } else {
    const dirLocal = dirW.clone().applyQuaternion(invParentQ).normalize();
    bone.quaternion.setFromUnitVectors(UP, dirLocal);
  }
  bone.updateWorldMatrix(false, true);
}

function createCodeScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 300;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const lines = [
    ['const ', '#38bdf8', 'yogeshOS', '#f8fafc', ' = new CommandCenter();', '#94a3b8'],
    ['import ', '#ff5b73', 'FastAPI, VisionAI', '#fde68a', ' from "./core";', '#94a3b8'],
    ['async function ', '#38bdf8', 'deployMission', '#4ade80', '(payload) {', '#f8fafc'],
    ['  const ', '#38bdf8', 'res', '#f8fafc', ' = await api.post("/scan", payload);', '#cbd5e1'],
    ['  return ', '#ff5b73', 'res.status === 200', '#fde68a', ' ? "ONLINE" : "RETRY";', '#4ade80'],
    ['}', '#f8fafc'],
    ['// STATUS: BUILDING LIVE PRODUCTS · CLASS 2027', '#4ade80']
  ];

  let tick = 0;
  const redraw = (accentHex) => {
    tick++;
    ctx.fillStyle = '#060a14';
    ctx.fillRect(0, 0, c.width, c.height);

    // Subtle header bar
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, c.width, 32);
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(18, 16, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(34, 16, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(50, 16, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 13px monospace';
    ctx.fillText('yogesh.os — main.py', 74, 20);

    // Glow strip
    ctx.fillStyle = accentHex;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(0, 32, c.width, 2);
    ctx.globalAlpha = 1;

    ctx.font = '500 15px monospace';
    const progress = (tick % 140) / 140;
    const totalChars = Math.floor(progress * 260) + 25;
    let drawn = 0;

    lines.forEach((segs, row) => {
      const y = 68 + row * 30;
      let x = 22;
      ctx.fillStyle = '#475569';
      ctx.fillText(String(row + 1), 8, y);

      for (let s = 0; s < segs.length; s += 2) {
        const txt = segs[s];
        const col = segs[s + 1];
        if (drawn >= totalChars) break;
        const slice = txt.slice(0, Math.max(0, totalChars - drawn));
        ctx.fillStyle = col;
        ctx.fillText(slice, x + 12, y);
        x += ctx.measureText(slice).width;
        drawn += txt.length;
      }
    });

    // Blinking cursor block
    if (Math.floor(tick / 15) % 2 === 0) {
      ctx.fillStyle = accentHex;
      ctx.fillRect(36, 260, 10, 18);
    }
    tex.needsUpdate = true;
  };

  redraw('#ff2e4c');
  return { tex, redraw };
}

function buildWorkstation(accentHex) {
  const group = new THREE.Group();

  const deskMat = new THREE.MeshStandardMaterial({ color: 0x161b26, roughness: 0.45, metalness: 0.35 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.35, metalness: 0.8 });
  const trimMat = new THREE.MeshBasicMaterial({ color: accentHex, transparent: true, opacity: 0.78 });

  // Desk top (character sits at z=0 facing +Z; desk center z=0.52, top at y=0.73)
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.04, 0.62), deskMat);
  top.position.set(0, 0.72, 0.54);
  group.add(top);

  const neonEdge = new THREE.Mesh(new THREE.BoxGeometry(1.185, 0.01, 0.01), trimMat);
  neonEdge.position.set(0, 0.72, 0.232);
  group.add(neonEdge);

  // Desk legs
  const legGeo = new THREE.BoxGeometry(0.045, 0.72, 0.045);
  [[-0.53, 0.26], [0.53, 0.26], [-0.53, 0.80], [0.53, 0.80]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(lx, 0.36, lz);
    group.add(leg);
  });

  // Minimal Chair
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x121826, roughness: 0.65, metalness: 0.2 });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.44), chairMat);
  seat.position.set(0, 0.47, -0.02);
  group.add(seat);

  const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.055), chairMat);
  back.position.set(0, 0.73, -0.22);
  back.rotation.x = -0.1;
  group.add(back);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.44, 16), legMat);
  stem.position.set(0, 0.24, -0.04);
  group.add(stem);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.03, 24), legMat);
  base.position.set(0, 0.02, -0.04);
  group.add(base);

  // Widescreen Monitor
  const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.22, 0.05), legMat);
  monStand.position.set(0, 0.84, 0.72);
  group.add(monStand);

  const monFoot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.015, 0.14), legMat);
  monFoot.position.set(0, 0.745, 0.71);
  group.add(monFoot);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.43, 0.032), legMat);
  bezel.position.set(0, 1.07, 0.69);
  bezel.rotation.x = -0.06;
  group.add(bezel);

  // Back ambient plate on monitor
  const backGlowMat = new THREE.MeshBasicMaterial({ color: accentHex, transparent: true, opacity: 0.45 });
  const backGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.36), backGlowMat);
  backGlow.position.set(0, 1.07, 0.708);
  group.add(backGlow);

  // Screen plane facing character (-Z)
  const screenObj = createCodeScreenTexture();
  const screenMat = new THREE.MeshBasicMaterial({ map: screenObj.tex });
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.71, 0.39), screenMat);
  screenMesh.position.set(0, 1.07, 0.672);
  screenMesh.rotation.y = Math.PI;
  screenMesh.rotation.x = 0.06;
  group.add(screenMesh);

  // Mechanical Keyboard + Animated Keycaps
  const kbBase = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.022, 0.14), legMat);
  kbBase.position.set(0, 0.75, 0.37);
  kbBase.rotation.x = 0.07;
  group.add(kbBase);

  const kbGlow = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.008, 0.145), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 }));
  kbGlow.position.set(0, 0.742, 0.37);
  group.add(kbGlow);

  const keys = [];
  const keyGeo = new THREE.BoxGeometry(0.024, 0.014, 0.022);
  const keyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 });
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 10; col++) {
      const k = new THREE.Mesh(keyGeo, keyMat);
      k.position.set(-0.145 + col * 0.032, 0.766 - row * 0.002, 0.33 + row * 0.032);
      k.userData.baseY = k.position.y;
      group.add(k);
      keys.push(k);
    }
  }

  return { group, keys, screenObj, trimMat, backGlowMat };
}

function initGlbAvatar() {
  const wrap = document.getElementById('charVisual');
  const canvas = document.getElementById('glbAvatarCanvas');
  const fallback = document.getElementById('charFallbackImg');
  const statusEl = document.getElementById('glbStatus');
  if (!wrap || !canvas) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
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
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  // 3/4 side-front studio camera showing character seated, typing hands, AND glowing monitor
  camera.position.set(1.58, 1.34, 1.92);
  camera.lookAt(0.02, 0.90, 0.32);

  // Dual-tone Studio Lighting
  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x090b12, 0.95));

  const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.1);
  keyLight.position.set(2.2, 3.0, 2.4);
  scene.add(keyLight);

  const blueRim = new THREE.DirectionalLight(0x38bdf8, 2.4);
  blueRim.position.set(-2.6, 2.2, -1.8);
  scene.add(blueRim);

  const getAccentHex = () => {
    const key = document.documentElement.getAttribute('data-accent') || 'crimson';
    return THEME_RIMS[key] || THEME_RIMS.crimson;
  };
  const accentRim = new THREE.DirectionalLight(getAccentHex(), 2.8);
  accentRim.position.set(2.5, 1.8, 1.6);
  scene.add(accentRim);

  const monitorLight = new THREE.PointLight(getAccentHex(), 1.6, 3.5);
  monitorLight.position.set(0, 1.08, 0.56);
  scene.add(monitorLight);

  const ws = buildWorkstation(getAccentHex());
  scene.add(ws.group);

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

  new MutationObserver(() => {
    const hex = getAccentHex();
    accentRim.color.setHex(hex);
    monitorLight.color.setHex(hex);
    ws.trimMat.color.setHex(hex);
    ws.backGlowMat.color.setHex(hex);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-accent'] });

  let modelRoot = null;
  const bones = {};
  let inView = true;

  const targetLook = { x: 0, y: 0 };
  const curLook = { x: 0, y: 0 };
  let dragYaw = 0;
  let curYaw = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragBaseYaw = 0;

  window.addEventListener('pointermove', (e) => {
    targetLook.x = Math.max(-1, Math.min(1, (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1));
    targetLook.y = Math.max(-1, Math.min(1, (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1));
  }, { passive: true });

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragStartX = e.clientX;
    dragBaseYaw = dragYaw;
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dragYaw = Math.max(-1.4, Math.min(1.4, dragBaseYaw + (e.clientX - dragStartX) * 0.008));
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
      modelRoot.traverse((obj) => {
        if (obj.isMesh) obj.frustumCulled = false;
        if (obj.isBone) bones[obj.name] = obj;
      });

      // Normalize height (~1.68m human) & seat cleanly on chair at (0, 0, 0)
      const box = new THREE.Box3().setFromObject(modelRoot);
      const size = box.getSize(new THREE.Vector3());
      const scale = 1.66 / Math.max(0.01, size.y);
      modelRoot.scale.setScalar(scale);
      scene.add(modelRoot);

      // Seat pelvis onto chair cushion & slight forward coding posture
      if (bones.Hips) {
        bones.Hips.position.set(0, 0.56, -0.02);
        bones.Hips.rotation.set(0.04, 0, 0);
      }
      if (bones.Spine) bones.Spine.rotation.set(0.07, 0, 0);
      if (bones.Spine1) bones.Spine1.rotation.set(0.06, 0, 0);
      if (bones.Spine2) bones.Spine2.rotation.set(0.05, 0, 0);

      // Fixed seated leg targets (thighs forward to edge of seat, shins & toes facing forward)
      const legPole = new THREE.Vector3(-1, 0, 0);
      aimBone(bones.LeftUpLeg, new THREE.Vector3(0.11, 0.52, 0.34), legPole);
      aimBone(bones.LeftLeg, new THREE.Vector3(0.11, 0.08, 0.36), legPole);
      aimBone(bones.RightUpLeg, new THREE.Vector3(-0.11, 0.52, 0.34), legPole);
      aimBone(bones.RightLeg, new THREE.Vector3(-0.11, 0.08, 0.36), legPole);

      wrap.classList.add('is-glb-ready');
      if (fallback) fallback.remove();
      if (statusEl) statusEl.hidden = true;
    },
    (xhr) => {
      if (statusEl && xhr.total) {
        statusEl.textContent = `LOADING 3D WORKSPACE · ${Math.min(99, Math.round((xhr.loaded / xhr.total) * 100))}%`;
      }
    },
    () => {
      if (statusEl) statusEl.hidden = true;
    }
  );

  const worldRight = new THREE.Vector3(1, 0, 0);
  const elbowL = new THREE.Vector3();
  const wristL = new THREE.Vector3();
  const elbowR = new THREE.Vector3();
  const wristR = new THREE.Vector3();

  let frameCounter = 0;
  const clock = new THREE.Clock();

  const animate = () => {
    requestAnimationFrame(animate);
    if (document.hidden || !inView) return;

    const elapsed = clock.getElapsedTime();
    frameCounter++;

    // Update live scrolling code texture at ~20fps for crisp typing sync
    if (frameCounter % 3 === 0) {
      ws.screenObj.redraw(`#${getAccentHex().toString(16).padStart(6, '0')}`);
    }

    // Subtle keycap bounces synced with typing
    ws.keys.forEach((k, idx) => {
      const wave = Math.sin(elapsed * 14 + idx * 1.9);
      k.position.y = k.userData.baseY - (wave > 0.88 ? 0.006 : 0);
    });

    curLook.x += (targetLook.x - curLook.x) * 0.08;
    curLook.y += (targetLook.y - curLook.y) * 0.08;
    if (!dragging) dragYaw *= 0.96;
    curYaw += (dragYaw - curYaw) * 0.1;

    // Smooth camera orbit when dragging
    const camAngle = 0.68 + curYaw;
    const camDist = 2.45;
    camera.position.set(
      Math.sin(camAngle) * camDist,
      1.32 + curLook.y * -0.08,
      Math.cos(camAngle) * camDist + 0.15
    );
    camera.lookAt(0.02, 0.92, 0.34);

    if (modelRoot) {
      // Subtle breathing in chest/spine
      if (bones.Spine2) {
        bones.Spine2.rotation.x = 0.06 + Math.sin(elapsed * 2.1) * 0.022;
      }

      // Dynamic typing arm + hand targets over the mechanical keyboard!
      const tapL = Math.max(0, Math.sin(elapsed * 13.5)) * 0.022;
      const tapR = Math.max(0, Math.sin(elapsed * 13.5 + Math.PI)) * 0.022;
      const driftL = Math.sin(elapsed * 3.1) * 0.032;
      const driftR = Math.cos(elapsed * 2.8) * 0.032;

      elbowL.set(0.24, 0.84, 0.12);
      wristL.set(0.095 + driftL, 0.795 + tapL, 0.31);
      aimBone(bones.LeftArm, elbowL, worldRight);
      aimBone(bones.LeftForeArm, wristL, worldRight);
      if (bones.LeftHand) {
        aimBone(bones.LeftHand, new THREE.Vector3(0.085 + driftL, 0.77 + tapL * 0.5, 0.41), worldRight);
      }

      elbowR.set(-0.24, 0.84, 0.12);
      wristR.set(-0.095 + driftR, 0.795 + tapR, 0.31);
      aimBone(bones.RightArm, elbowR, worldRight);
      aimBone(bones.RightForeArm, wristR, worldRight);
      if (bones.RightHand) {
        aimBone(bones.RightHand, new THREE.Vector3(-0.085 + driftR, 0.77 + tapR * 0.5, 0.41), worldRight);
      }

      // Tap fingers dynamically onto keys
      ['Index', 'Middle', 'Ring'].forEach((fName, fi) => {
        const l1 = bones[`LeftHand${fName}1`];
        const l2 = bones[`LeftHand${fName}2`];
        const r1 = bones[`RightHand${fName}1`];
        const r2 = bones[`RightHand${fName}2`];
        const tapF_L = 0.42 + Math.sin(elapsed * 15 + fi * 1.4) * 0.24;
        const tapF_R = 0.42 + Math.cos(elapsed * 15 + fi * 1.6) * 0.24;
        if (l1) l1.rotation.x = tapF_L;
        if (l2) l2.rotation.x = 0.45;
        if (r1) r1.rotation.x = tapF_R;
        if (r2) r2.rotation.x = 0.45;
      });

      // Head looks naturally between monitor screen and visitor cursor
      if (bones.Neck) {
        bones.Neck.rotation.y = curLook.x * 0.14;
        bones.Neck.rotation.x = 0.16 + curLook.y * 0.06;
      }
      if (bones.Head) {
        bones.Head.rotation.y = curLook.x * 0.28 + Math.sin(elapsed * 1.2) * 0.03;
        bones.Head.rotation.x = 0.08 + curLook.y * 0.12;
      }
    }

    renderer.render(scene, camera);
  };
  animate();
}

initGlbAvatar();
