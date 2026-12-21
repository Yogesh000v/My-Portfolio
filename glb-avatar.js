import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MODEL_URL = './assets/model.glb?v=48';

const BASE_CAM_ANGLE = 2.05;
const MIN_CAM_ANGLE = 1.6;
const MAX_CAM_ANGLE = 2.6;
const CAM_DIST = 3.05;
const LOOK_AT = new THREE.Vector3(0.02, 0.76, 0.30);

const UP = new THREE.Vector3(0, 1, 0);
const tmpV1 = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpV4 = new THREE.Vector3();
const tmpM1 = new THREE.Matrix4();
const tmpQ1 = new THREE.Quaternion();
const tmpQ2 = new THREE.Quaternion();

function readThemePalette() {
  const cs = getComputedStyle(document.documentElement);
  const bg = cs.getPropertyValue('--bg').trim() || '#04060b';
  const bgElev = cs.getPropertyValue('--bg-elev').trim() || '#0a0f1a';
  const accent = cs.getPropertyValue('--accent').trim() || '#ff2e4c';
  const blue = cs.getPropertyValue('--blue').trim() || '#38bdf8';
  return { bg, bgElev, accent, blue };
}

function aimBone(bone, targetWorldPos, poleXWorld = null) {
  if (!bone || !bone.parent) return;
  bone.parent.updateWorldMatrix(true, false);
  bone.getWorldPosition(tmpV1);

  const dirW = tmpV2.subVectors(targetWorldPos, tmpV1).normalize();
  if (dirW.lengthSq() < 1e-6) return;

  bone.parent.getWorldQuaternion(tmpQ1);
  const invParentQ = tmpQ2.copy(tmpQ1).invert();

  if (poleXWorld) {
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

function createRoundedSlab(w, h, d, radius = 0.04) {
  const r = Math.min(radius, w * 0.45, d * 0.45);
  const hw = w * 0.5;
  const hd = d * 0.5;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const bevel = Math.min(0.014, h * 0.28);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.005, h - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 10
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

function createVerticalRoundedSlab(w, h, thickness, radius = 0.08) {
  const r = Math.min(radius, w * 0.42, h * 0.42);
  const hw = w * 0.5;
  const hh = h * 0.5;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const bevel = Math.min(0.014, thickness * 0.32);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.005, thickness - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 10
  });
  geo.center();
  return geo;
}

function createCodeScreenTexture(initialTheme) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 300;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const lines = [
    ['const ', 'blue', 'yogeshOS', 'text', ' = new CommandCenter();', 'muted'],
    ['import ', 'accent', 'FastAPI, VisionAI', 'warm', ' from "./core";', 'muted'],
    ['async function ', 'blue', 'deployMission', 'live', '(payload) {', 'text'],
    ['  const ', 'blue', 'res', 'text', ' = await api.post("/scan", payload);', 'soft'],
    ['  return ', 'accent', 'res.status === 200', 'warm', ' ? "ONLINE" : "RETRY";', 'live'],
    ['}', 'text'],
    ['// STATUS: BUILDING LIVE PRODUCTS · CLASS 2027', 'live']
  ];

  let tick = 0;
  const redraw = (theme) => {
    tick++;
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.fillStyle = theme.bgElev;
    ctx.fillRect(0, 0, c.width, 32);
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(18, 16, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(34, 16, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(50, 16, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 13px monospace';
    ctx.fillText('yogesh.os — main.py', 74, 20);

    ctx.fillStyle = theme.accent;
    ctx.globalAlpha = 0.35;
    ctx.fillRect(0, 32, c.width, 2);
    ctx.globalAlpha = 1;

    const colMap = {
      blue: theme.blue,
      accent: theme.accent,
      text: '#f8fafc',
      soft: '#cbd5e1',
      muted: '#94a3b8',
      warm: '#fde68a',
      live: '#4ade80'
    };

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
        const col = colMap[segs[s + 1]] || '#f8fafc';
        if (drawn >= totalChars) break;
        const slice = txt.slice(0, Math.max(0, totalChars - drawn));
        ctx.fillStyle = col;
        ctx.fillText(slice, x + 12, y);
        x += ctx.measureText(slice).width;
        drawn += txt.length;
      }
    });

    if (Math.floor(tick / 15) % 2 === 0) {
      ctx.fillStyle = theme.accent;
      ctx.fillRect(36, 260, 10, 18);
    }
    tex.needsUpdate = true;
  };

  redraw(initialTheme);
  return { tex, redraw };
}

function buildWorkstation(theme) {
  const group = new THREE.Group();

  const deskMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(theme.bgElev), roughness: 0.48, metalness: 0.35 });
  const frameMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(theme.bg).lerp(new THREE.Color('#131c31'), 0.45), roughness: 0.38, metalness: 0.72 });
  const chairMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(theme.bgElev).lerp(new THREE.Color('#142038'), 0.35), roughness: 0.6, metalness: 0.22 });
  const accentGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.accent), transparent: true, opacity: 0.72 });
  const blueGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.blue), transparent: true, opacity: 0.52 });
  const backGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.accent), transparent: true, opacity: 0.32 });

  // Sleek Dark Navy Desk Top
  const top = new THREE.Mesh(createRoundedSlab(1.18, 0.042, 0.62, 0.04), deskMat);
  top.position.set(0, 0.72, 0.54);
  group.add(top);

  const neonFront = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.008, 0.008), accentGlowMat);
  neonFront.position.set(0, 0.72, 0.232);
  group.add(neonFront);

  const neonBack = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.008, 0.008), blueGlowMat);
  neonBack.position.set(0, 0.72, 0.848);
  group.add(neonBack);

  // Desk Legs
  const legGeo = new THREE.CylinderGeometry(0.022, 0.020, 0.72, 16);
  [[-0.51, 0.28], [0.51, 0.28], [-0.51, 0.78], [0.51, 0.78]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, frameMat);
    leg.position.set(lx, 0.36, lz);
    group.add(leg);
  });

  // Ergonomic Rounded Chair + Thin Accent Edge Trim
  const seatGeo = createRoundedSlab(0.48, 0.068, 0.45, 0.08);
  const seat = new THREE.Mesh(seatGeo, chairMat);
  seat.position.set(0, 0.47, -0.02);
  group.add(seat);

  // Thin glowing accent ring around seat edge
  const seatTrimGeo = new THREE.EdgesGeometry(seatGeo, 28);
  const seatTrimMat = new THREE.LineBasicMaterial({ color: new THREE.Color(theme.accent), transparent: true, opacity: 0.55 });
  const seatTrim = new THREE.LineSegments(seatTrimGeo, seatTrimMat);
  seatTrim.position.copy(seat.position);
  group.add(seatTrim);

  // Rounded upright backrest tilted cleanly behind spine + spine bar
  const backGeo = createVerticalRoundedSlab(0.42, 0.48, 0.052, 0.09);
  const back = new THREE.Mesh(backGeo, chairMat);
  back.position.set(0, 0.79, -0.23);
  back.rotation.x = -0.10;
  group.add(back);

  const backTrimGeo = new THREE.EdgesGeometry(backGeo, 28);
  const backTrimMat = new THREE.LineBasicMaterial({ color: new THREE.Color(theme.accent), transparent: true, opacity: 0.55 });
  const backTrim = new THREE.LineSegments(backTrimGeo, backTrimMat);
  backTrim.position.copy(back.position);
  backTrim.rotation.copy(back.rotation);
  group.add(backTrim);

  const spineBar = new THREE.Mesh(createRoundedSlab(0.06, 0.032, 0.16, 0.012), frameMat);
  spineBar.position.set(0, 0.50, -0.22);
  spineBar.rotation.x = 0.25;
  group.add(spineBar);

  // Smooth rounded armrests
  const armGeo = createRoundedSlab(0.055, 0.032, 0.28, 0.02);
  [-0.25, 0.25].forEach((ax) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.17, 12), frameMat);
    post.position.set(ax, 0.55, -0.04);
    group.add(post);
    const pad = new THREE.Mesh(armGeo, chairMat);
    pad.position.set(ax, 0.64, -0.02);
    group.add(pad);
  });

  // Chair stem + 5-star smooth base
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.42, 16), frameMat);
  stem.position.set(0, 0.24, -0.04);
  group.add(stem);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.04, 18), frameMat);
  hub.position.set(0, 0.055, -0.04);
  group.add(hub);

  for (let s = 0; s < 5; s++) {
    const a = (s / 5) * Math.PI * 2;
    const spoke = new THREE.Mesh(createRoundedSlab(0.038, 0.022, 0.24, 0.015), frameMat);
    spoke.position.set(Math.sin(a) * 0.12, 0.038, -0.04 + Math.cos(a) * 0.12);
    spoke.rotation.y = a;
    group.add(spoke);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.018, 12), frameMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(Math.sin(a) * 0.23, 0.02, -0.04 + Math.cos(a) * 0.23);
    group.add(wheel);
  }

  // Monitor Group (bezel, screen, and backGlow share exact -0.06 tilt so nothing intersects!)
  const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.042), frameMat);
  monStand.position.set(0, 0.84, 0.72);
  group.add(monStand);

  const monFoot = new THREE.Mesh(createRoundedSlab(0.24, 0.016, 0.14, 0.025), frameMat);
  monFoot.position.set(0, 0.745, 0.71);
  group.add(monFoot);

  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(0, 1.07, 0.69);
  monitorGroup.rotation.x = -0.06;
  group.add(monitorGroup);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.43, 0.03), frameMat);
  monitorGroup.add(bezel);

  // Coplanar backGlow strictly behind bezel (same -0.06 rotation via parent!)
  const backGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.71, 0.37), backGlowMat);
  backGlow.position.set(0, 0, 0.021);
  monitorGroup.add(backGlow);

  // Screen plane facing -Z (toward character and camera at camAngle ~2.05!)
  const screenObj = createCodeScreenTexture(theme);
  const screenMat = new THREE.MeshBasicMaterial({ map: screenObj.tex });
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.71, 0.39), screenMat);
  screenMesh.position.set(0, 0, -0.018);
  screenMesh.rotation.y = Math.PI;
  monitorGroup.add(screenMesh);

  // Mechanical Keyboard + Theme-Synced Underglow
  const kbBase = new THREE.Mesh(createRoundedSlab(0.38, 0.02, 0.14, 0.015), frameMat);
  kbBase.position.set(0, 0.75, 0.37);
  kbBase.rotation.x = 0.07;
  group.add(kbBase);

  const kbGlow = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.008, 0.145), blueGlowMat);
  kbGlow.position.set(0, 0.742, 0.37);
  group.add(kbGlow);

  const keys = [];
  const keyGeo = new THREE.BoxGeometry(0.024, 0.014, 0.022);
  const keyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.42 });
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 10; col++) {
      const k = new THREE.Mesh(keyGeo, keyMat);
      k.position.set(-0.145 + col * 0.032, 0.766 - row * 0.002, 0.33 + row * 0.032);
      k.userData.baseY = k.position.y;
      group.add(k);
      keys.push(k);
    }
  }

  const updateTheme = (t) => {
    deskMat.color.set(t.bgElev);
    accentGlowMat.color.set(t.accent);
    backGlowMat.color.set(t.accent);
    blueGlowMat.color.set(t.blue);
    seatTrimMat.color.set(t.accent);
    backTrimMat.color.set(t.accent);
  };

  return { group, keys, screenObj, updateTheme };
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
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(
    Math.sin(BASE_CAM_ANGLE) * CAM_DIST,
    1.28,
    Math.cos(BASE_CAM_ANGLE) * CAM_DIST + 0.15
  );
  camera.lookAt(LOOK_AT);

  let theme = readThemePalette();

  // Softer Studio Lighting synced to CSS theme
  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x090b12, 0.92));

  const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.75);
  keyLight.position.set(2.4, 3.1, -1.6);
  scene.add(keyLight);

  const blueRim = new THREE.DirectionalLight(new THREE.Color(theme.blue), 1.65);
  blueRim.position.set(-2.5, 2.2, 1.8);
  scene.add(blueRim);

  const accentRim = new THREE.DirectionalLight(new THREE.Color(theme.accent), 1.6);
  accentRim.position.set(2.6, 1.8, 1.6);
  scene.add(accentRim);

  const monitorLight = new THREE.PointLight(new THREE.Color(theme.accent), 0.9, 3.2);
  monitorLight.position.set(0, 1.08, 0.56);
  scene.add(monitorLight);

  const ws = buildWorkstation(theme);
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
    theme = readThemePalette();
    accentRim.color.set(theme.accent);
    monitorLight.color.set(theme.accent);
    blueRim.color.set(theme.blue);
    ws.updateTheme(theme);
    ws.screenObj.redraw(theme);
    renderer.setPixelRatio(getDpr());
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-accent', 'data-perf'] });

  let modelRoot = null;
  let glbReady = false;
  const bones = {};
  let inView = true;

  const targetLook = { x: 0, y: 0 };
  const curLook = { x: 0, y: 0 };
  let targetAngle = BASE_CAM_ANGLE;
  let curAngle = BASE_CAM_ANGLE;
  let curDist = CAM_DIST;
  let curScroll = 1;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragLocked = false;
  let dragBaseAngle = BASE_CAM_ANGLE;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    targetLook.x = Math.max(-1, Math.min(1, (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1));
    targetLook.y = Math.max(-1, Math.min(1, (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1));
  }, { passive: true });

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragLocked = e.pointerType !== 'touch';
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragBaseAngle = targetAngle;
    if (dragLocked) canvas.setPointerCapture?.(e.pointerId);
  }, { passive: true });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (!dragLocked) {
      if (Math.hypot(dx, dy) < 6) return;
      if (Math.abs(dy) >= Math.abs(dx)) { dragging = false; return; }
      dragLocked = true;
    }
    const next = dragBaseAngle + dx * 0.006;
    targetAngle = Math.max(MIN_CAM_ANGLE, Math.min(MAX_CAM_ANGLE, next));
  }, { passive: true });
  const endDrag = () => { dragging = false; dragLocked = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  const computeScrollProgress = () => {
    const r = wrap.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const span = Math.max(1, vh * 0.5 + r.height * 0.5);
    return Math.max(0, Math.min(1, (vh - r.top) / span));
  };
  curScroll = computeScrollProgress();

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

      const box = new THREE.Box3().setFromObject(modelRoot);
      const size = box.getSize(new THREE.Vector3());
      const scale = 1.66 / Math.max(0.01, size.y);
      modelRoot.scale.setScalar(scale);
      scene.add(modelRoot);

      if (bones.Hips) {
        bones.Hips.position.set(0, 0.56, -0.02);
        bones.Hips.rotation.set(0.04, 0, 0);
      }
      if (bones.Spine) bones.Spine.rotation.set(0.07, 0, 0);
      if (bones.Spine1) bones.Spine1.rotation.set(0.06, 0, 0);
      if (bones.Spine2) bones.Spine2.rotation.set(0.05, 0, 0);

      const legPole = new THREE.Vector3(-1, 0, 0);
      aimBone(bones.LeftUpLeg, new THREE.Vector3(0.11, 0.52, 0.34), legPole);
      aimBone(bones.LeftLeg, new THREE.Vector3(0.11, 0.08, 0.36), legPole);
      aimBone(bones.RightUpLeg, new THREE.Vector3(-0.11, 0.52, 0.34), legPole);
      aimBone(bones.RightLeg, new THREE.Vector3(-0.11, 0.08, 0.36), legPole);

      glbReady = true;
      wrap.classList.add('is-glb-ready');
      canvas.style.transition = 'none';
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

    if (frameCounter % 3 === 0) {
      ws.screenObj.redraw(theme);
    }

    ws.keys.forEach((k, idx) => {
      const wave = Math.sin(elapsed * 14 + idx * 1.9);
      k.position.y = k.userData.baseY - (wave > 0.88 ? 0.006 : 0);
    });

    curLook.x += (targetLook.x - curLook.x) * 0.08;
    curLook.y += (targetLook.y - curLook.y) * 0.08;

    const targetScroll = computeScrollProgress();
    curScroll += (targetScroll - curScroll) * 0.1;
    const scrollEased = 1 - Math.pow(1 - curScroll, 3);
    const scrollInv = 1 - scrollEased;

    if (!dragging) {
      const hoverAngle = Math.max(MIN_CAM_ANGLE, Math.min(MAX_CAM_ANGLE, BASE_CAM_ANGLE + curLook.x * 0.45));
      targetAngle = hoverAngle;
    }

    const desiredAngle = targetAngle + scrollInv * 0.45;
    const desiredDist = CAM_DIST + scrollInv * 0.8;

    curAngle += (desiredAngle - curAngle) * 0.1;
    curDist += (desiredDist - curDist) * 0.1;

    if (glbReady) {
      canvas.style.opacity = (0.18 + scrollEased * 0.82).toFixed(3);
    }

    camera.position.set(
      Math.sin(curAngle) * curDist,
      1.26 + curLook.y * -0.06,
      Math.cos(curAngle) * curDist + 0.15
    );
    camera.lookAt(LOOK_AT);

    if (modelRoot) {
      if (bones.Spine2) {
        bones.Spine2.rotation.x = 0.06 + Math.sin(elapsed * 2.1) * 0.022;
      }

      const tapL = Math.max(0, Math.sin(elapsed * 13.5)) * 0.022;
      const tapR = Math.max(0, Math.sin(elapsed * 13.5 + Math.PI)) * 0.022;
      const driftL = Math.sin(elapsed * 3.1) * 0.032;
      const driftR = Math.cos(elapsed * 2.8) * 0.032;

      elbowL.set(0.24, 0.84, 0.12);
      wristL.set(0.095 + driftL, 0.795 + tapL, 0.31);
      aimBone(bones.LeftArm, elbowL);
      aimBone(bones.LeftForeArm, wristL, worldRight);
      if (bones.LeftHand) {
        aimBone(bones.LeftHand, new THREE.Vector3(0.085 + driftL, 0.77 + tapL * 0.5, 0.41), worldRight);
      }

      elbowR.set(-0.24, 0.84, 0.12);
      wristR.set(-0.095 + driftR, 0.795 + tapR, 0.31);
      aimBone(bones.RightArm, elbowR);
      aimBone(bones.RightForeArm, wristR, worldRight);
      if (bones.RightHand) {
        aimBone(bones.RightHand, new THREE.Vector3(-0.085 + driftR, 0.77 + tapR * 0.5, 0.41), worldRight);
      }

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

      if (bones.Neck) {
        bones.Neck.rotation.y = curLook.x * 0.2;
        bones.Neck.rotation.x = 0.14 + curLook.y * 0.06;
      }
      if (bones.Head) {
        bones.Head.rotation.y = curLook.x * 0.5 + Math.sin(elapsed * 1.2) * 0.03;
        bones.Head.rotation.x = 0.06 + curLook.y * 0.12;
      }
    }

    renderer.render(scene, camera);
  };
  animate();
}

initGlbAvatar();
