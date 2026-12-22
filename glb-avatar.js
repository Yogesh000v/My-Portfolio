import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MODEL_URL = './assets/model.glb?v=57';
const BASE_CAM_ANGLE = 2.08;
const MIN_CAM_ANGLE = 1.62;
const MAX_CAM_ANGLE = 2.58;
const CAM_DIST = 2.86;
const LOOK_AT = new THREE.Vector3(0.02, 0.78, 0.28);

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
  return {
    bg: cs.getPropertyValue('--bg').trim() || '#080a0c',
    bgElev: cs.getPropertyValue('--bg-elev').trim() || '#0f1217',
    accent: cs.getPropertyValue('--accent').trim() || '#5eead4',
    softRim: '#e2e8f0'
  };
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
    const zW = tmpV4.crossVectors(tmpV3.copy(poleXWorld), dirW).normalize();
    if (zW.lengthSq() < 1e-5) zW.set(0, 0, 1);
    const xW = tmpV3.crossVectors(dirW, zW).normalize();
    tmpM1.makeBasis(xW, dirW, zW);
    bone.quaternion.multiplyQuaternions(invParentQ, new THREE.Quaternion().setFromRotationMatrix(tmpM1));
  } else {
    bone.quaternion.setFromUnitVectors(UP, dirW.clone().applyQuaternion(invParentQ).normalize());
  }
  bone.updateWorldMatrix(false, true);
}

function createRoundedSlab(w, h, d, radius = 0.04) {
  const r = Math.min(radius, w * 0.45, d * 0.45);
  const hw = w * 0.5, hd = d * 0.5;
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
    bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 10
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

function createVerticalRoundedSlab(w, h, thickness, radius = 0.08) {
  const r = Math.min(radius, w * 0.42, h * 0.42);
  const hw = w * 0.5, hh = h * 0.5;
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
    bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 10
  });
  geo.center();
  return geo;
}

function createCodeScreenTexture(theme) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 300;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const lines = [
    ['const ', 'accent', 'yogesh', 'text', ' = "Full-Stack & AI";', 'muted'],
    ['import ', 'accent', 'FastAPI, VisionAI', 'warm', ' from "./core";', 'muted'],
    ['async function ', 'accent', 'deployApp', 'live', '(cropImg) {', 'text'],
    ['  const ', 'accent', 'res', 'text', ' = await api.post("/scan", cropImg);', 'soft'],
    ['  return ', 'accent', 'res.status === 200', 'warm', ' ? "ONLINE" : "RETRY";', 'live'],
    ['}', 'text'],
    ['// 50+ ENDPOINTS · 38 CROPS · SQL/POSTGRES', 'live']
  ];

  let tick = 0;
  const redraw = () => {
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
    ctx.globalAlpha = 0.38;
    ctx.fillRect(0, 32, c.width, 2);
    ctx.globalAlpha = 1;

    const colMap = { accent: theme.accent, text: '#f8fafc', soft: '#e2e8f0', muted: '#cbd5e1', warm: '#fde68a', live: '#4ade80' };
    ctx.font = '600 16px monospace';
    const progress = (tick % 120) / 120;
    const totalChars = Math.floor(progress * 230) + 65;
    let drawn = 0;

    lines.forEach((segs, row) => {
      const y = 68 + row * 30;
      let x = 22;
      ctx.fillStyle = '#475569';
      ctx.fillText(String(row + 1), 8, y);
      for (let s = 0; s < segs.length; s += 2) {
        if (drawn >= totalChars) break;
        const txt = segs[s];
        const slice = txt.slice(0, Math.max(0, totalChars - drawn));
        ctx.fillStyle = colMap[segs[s + 1]] || '#f8fafc';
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
  redraw();
  return { tex, redraw };
}

function buildWorkstation(theme) {
  const group = new THREE.Group();
  const deskMat = new THREE.MeshStandardMaterial({ color: 0xdce3ec, roughness: 0.45, metalness: 0.12 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x10141c, roughness: 0.36, metalness: 0.72 });
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x1b2029, roughness: 0.56, metalness: 0.2 });
  const monitorMat = new THREE.MeshStandardMaterial({
    color: 0x16202b,
    emissive: new THREE.Color(theme.accent),
    emissiveIntensity: 0.16,
    roughness: 0.42,
    metalness: 0.28
  });
  const accentGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.accent), transparent: true, opacity: 0.72 });

  const top = new THREE.Mesh(createRoundedSlab(1.18, 0.04, 0.64, 0.03), deskMat);
  top.position.set(0, 0.72, 0.56);
  group.add(top);

  const neonEdge = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.007, 0.007), accentGlowMat);
  neonEdge.position.set(0, 0.72, 0.242);
  group.add(neonEdge);

  const legGeo = new THREE.BoxGeometry(0.038, 0.71, 0.038);
  [[-0.50, 0.30], [0.50, 0.30], [-0.50, 0.80], [0.50, 0.80]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, frameMat);
    leg.position.set(lx, 0.355, lz);
    group.add(leg);
  });
  [-0.50, 0.50].forEach((lx) => {
    const footBar = new THREE.Mesh(createRoundedSlab(0.048, 0.02, 0.58, 0.01), frameMat);
    footBar.position.set(lx, 0.01, 0.55);
    group.add(footBar);
  });

  const seat = new THREE.Mesh(createRoundedSlab(0.46, 0.064, 0.44, 0.08), chairMat);
  seat.position.set(0, 0.47, -0.04);
  group.add(seat);

  const back = new THREE.Mesh(createVerticalRoundedSlab(0.40, 0.46, 0.048, 0.08), chairMat);
  back.position.set(0, 0.78, -0.25);
  back.rotation.x = -0.10;
  group.add(back);

  const spineBar = new THREE.Mesh(createRoundedSlab(0.06, 0.03, 0.16, 0.01), frameMat);
  spineBar.position.set(0, 0.50, -0.23);
  spineBar.rotation.x = 0.25;
  group.add(spineBar);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.42, 16), frameMat);
  stem.position.set(0, 0.24, -0.06);
  group.add(stem);

  for (let s = 0; s < 5; s++) {
    const a = (s / 5) * Math.PI * 2;
    const spoke = new THREE.Mesh(createRoundedSlab(0.034, 0.02, 0.23, 0.012), frameMat);
    spoke.position.set(Math.sin(a) * 0.11, 0.035, -0.06 + Math.cos(a) * 0.11);
    spoke.rotation.y = a;
    group.add(spoke);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.016, 12), frameMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(Math.sin(a) * 0.22, 0.018, -0.06 + Math.cos(a) * 0.22);
    group.add(wheel);
  }

  const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.04), frameMat);
  monStand.position.set(0, 0.84, 0.72);
  group.add(monStand);

  const monFoot = new THREE.Mesh(createRoundedSlab(0.22, 0.014, 0.13, 0.02), frameMat);
  monFoot.position.set(0, 0.745, 0.71);
  group.add(monFoot);

  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(0, 1.07, 0.69);
  monitorGroup.rotation.x = -0.05;
  group.add(monitorGroup);

  monitorGroup.add(new THREE.Mesh(createVerticalRoundedSlab(0.76, 0.43, 0.028, 0.025), monitorMat));

  const glowC = document.createElement('canvas');
  glowC.width = 128; glowC.height = 128;
  const gCtx = glowC.getContext('2d');
  const rg = gCtx.createRadialGradient(64, 64, 4, 64, 64, 62);
  rg.addColorStop(0, 'rgba(255,255,255,0.58)');
  rg.addColorStop(0.55, 'rgba(255,255,255,0.18)');
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  gCtx.fillStyle = rg;
  gCtx.fillRect(0, 0, 128, 128);
  const backGlowTex = new THREE.CanvasTexture(glowC);
  const softGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(theme.accent),
    map: backGlowTex,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });
  const backGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.56), softGlowMat);
  backGlow.position.set(0, 0, 0.022);
  monitorGroup.add(backGlow);

  const screenObj = createCodeScreenTexture(theme);
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.71, 0.39), new THREE.MeshBasicMaterial({ map: screenObj.tex }));
  screenMesh.position.set(0, 0, -0.017);
  screenMesh.rotation.y = Math.PI;
  monitorGroup.add(screenMesh);

  const kbBase = new THREE.Mesh(createRoundedSlab(0.38, 0.018, 0.14, 0.014), frameMat);
  kbBase.position.set(0, 0.750, 0.39);
  kbBase.rotation.x = 0.06;
  group.add(kbBase);

  const kbGlow = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.007, 0.145), accentGlowMat);
  kbGlow.position.set(0, 0.742, 0.39);
  group.add(kbGlow);

  const keys = [];
  const keyGeo = new THREE.BoxGeometry(0.023, 0.013, 0.021);
  const keyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.42 });
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 10; col++) {
      const k = new THREE.Mesh(keyGeo, keyMat);
      k.position.set(-0.145 + col * 0.032, 0.765 - row * 0.002, 0.35 + row * 0.032);
      k.userData.baseY = k.position.y;
      group.add(k);
      keys.push(k);
    }
  }

  return { group, keys, screenObj };
}

function createBlinkRig(headBone, skinHex = '#9a6852') {
  if (!headBone) return { updateBlink: () => {} };
  const lidMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(skinHex), roughness: 0.62, metalness: 0.04 });
  const lidGeo = new THREE.SphereGeometry(0.014, 14, 10, 0, Math.PI, 0, Math.PI * 0.55);
  const leftLid = new THREE.Mesh(lidGeo, lidMat);
  const rightLid = new THREE.Mesh(lidGeo, lidMat);

  leftLid.position.set(0.0255, 0.0285, 0.0565);
  rightLid.position.set(-0.0255, 0.0285, 0.0565);
  leftLid.rotation.set(0.18, 0.14, 0);
  rightLid.rotation.set(0.18, -0.14, 0);
  leftLid.scale.set(1.05, 0.04, 0.72);
  rightLid.scale.set(1.05, 0.04, 0.72);
  leftLid.visible = false;
  rightLid.visible = false;

  headBone.add(leftLid);
  headBone.add(rightLid);

  let nextBlinkAt = 2.6;
  let blinkElapsed = -1;

  return {
    updateBlink(elapsed, dt) {
      if (blinkElapsed < 0 && elapsed >= nextBlinkAt) {
        blinkElapsed = 0;
        nextBlinkAt = elapsed + 2.8 + Math.random() * 2.2;
      }
      if (blinkElapsed >= 0) {
        blinkElapsed += dt;
        const t = blinkElapsed / 0.21;
        if (t >= 1) {
          blinkElapsed = -1;
          leftLid.visible = false;
          rightLid.visible = false;
          return;
        }
        const close = Math.sin(t * Math.PI);
        const sy = 0.05 + close * 1.18;
        leftLid.visible = close > 0.08;
        rightLid.visible = close > 0.08;
        leftLid.scale.y = sy;
        rightLid.scale.y = sy;
      }
    }
  };
}

function sampleAvatarSkinColor(root) {
  try {
    let bodyTex = null;
    root.traverse((o) => {
      if (o.isMesh && /body/i.test(o.name) && o.material?.map?.image) bodyTex = o.material.map.image;
    });
    if (!bodyTex) return '#9a6852';
    const c = document.createElement('canvas');
    c.width = 32; c.height = 32;
    const ctx = c.getContext('2d');
    ctx.drawImage(bodyTex, 0, 0, 32, 32);
    const p = ctx.getImageData(12, 8, 1, 1).data;
    if (p[0] > 70 && p[0] > p[2]) {
      return `#${[p[0], p[1], p[2]].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
    }
  } catch (_) {}
  return '#9a6852';
}

function initHeroWorkstation() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage3d = document.getElementById('stage3d');
  const canvas = document.getElementById('stage3dCanvas');
  const statusEl = document.getElementById('stage3dStatus');

  if (!stage3d || !canvas) return;
  if (reducedMotion) {
    if (statusEl) statusEl.hidden = true;
    return;
  }

  const theme = readThemePalette();
  const targetLook = { x: 0, y: 0 };
  const curLook = { x: 0, y: 0 };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    targetLook.x = Math.max(-1, Math.min(1, (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1));
    targetLook.y = Math.max(-1, Math.min(1, (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1));
  }, { passive: true });

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(Math.sin(BASE_CAM_ANGLE) * CAM_DIST, 1.28, Math.cos(BASE_CAM_ANGLE) * CAM_DIST + 0.12);
  camera.lookAt(LOOK_AT);

  scene.add(new THREE.HemisphereLight(0xdffaf5, 0x090b0f, 0.96));

  const keyLight = new THREE.DirectionalLight(0xfff5ec, 1.82);
  keyLight.position.set(1.4, 2.6, 2.4);
  scene.add(keyLight);

  const tealRim = new THREE.DirectionalLight(new THREE.Color(theme.accent), 1.8);
  tealRim.position.set(-2.4, 2.0, -1.0);
  scene.add(tealRim);

  const softRim = new THREE.DirectionalLight(new THREE.Color(theme.softRim), 1.45);
  softRim.position.set(2.3, 2.1, -0.8);
  scene.add(softRim);

  const monitorLight = new THREE.PointLight(new THREE.Color(theme.accent), 0.95, 3.2);
  monitorLight.position.set(0, 1.1, 0.62);
  scene.add(monitorLight);

  const ws = buildWorkstation(theme);
  scene.add(ws.group);

  const resize = () => {
    const r = stage3d.getBoundingClientRect();
    camera.aspect = Math.max(1, r.width) / Math.max(1, r.height);
    camera.updateProjectionMatrix();
    renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let inView = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; }, { rootMargin: '120px 0px' }).observe(stage3d);
  }

  let targetAngle = BASE_CAM_ANGLE, curAngle = BASE_CAM_ANGLE;
  let dragging = false, dragLocked = false, sx = 0, sy = 0, sBase = BASE_CAM_ANGLE;
  stage3d.addEventListener('pointerdown', (e) => {
    dragging = true; dragLocked = e.pointerType !== 'touch';
    sx = e.clientX; sy = e.clientY; sBase = targetAngle;
    if (dragLocked) stage3d.setPointerCapture?.(e.pointerId);
  }, { passive: true });
  stage3d.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!dragLocked) {
      if (Math.hypot(dx, dy) < 8) return;
      if (Math.abs(dy) >= Math.abs(dx)) { dragging = false; return; }
      dragLocked = true;
    }
    targetAngle = Math.max(MIN_CAM_ANGLE, Math.min(MAX_CAM_ANGLE, sBase + dx * 0.005));
  }, { passive: true });
  const endD = () => { dragging = false; dragLocked = false; };
  stage3d.addEventListener('pointerup', endD, { passive: true });
  stage3d.addEventListener('pointercancel', endD, { passive: true });

  let root = null, bones = {}, blinkRig = null;

  const loader = new GLTFLoader();
  loader.load(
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

      const skinHex = sampleAvatarSkinColor(root);
      blinkRig = createBlinkRig(bones.Head, skinHex);

      if (bones.Hips) {
        bones.Hips.position.set(0, 0.565 / scale, -0.045 / scale);
        bones.Hips.rotation.set(0.04, 0, 0);
      }
      if (bones.Spine) bones.Spine.rotation.set(0.06, 0, 0);
      if (bones.Spine1) bones.Spine1.rotation.set(0.06, 0, 0);
      if (bones.Spine2) bones.Spine2.rotation.set(0.05, 0, 0);

      const legPole = new THREE.Vector3(-1, 0, 0);
      aimBone(bones.LeftUpLeg, new THREE.Vector3(0.11, 0.535, 0.30), legPole);
      aimBone(bones.LeftLeg, new THREE.Vector3(0.11, 0.085, 0.34), legPole);
      aimBone(bones.RightUpLeg, new THREE.Vector3(-0.11, 0.535, 0.30), legPole);
      aimBone(bones.RightLeg, new THREE.Vector3(-0.11, 0.085, 0.34), legPole);

      stage3d.classList.add('is-glb-ready');
      if (statusEl) statusEl.hidden = true;
    },
    (xhr) => {
      if (xhr.total && statusEl) {
        statusEl.textContent = `LOADING 3D · ${Math.min(99, Math.round((xhr.loaded / xhr.total) * 100))}%`;
      }
    },
    () => {
      if (statusEl) statusEl.hidden = true;
    }
  );

  const worldRight = new THREE.Vector3(1, 0, 0);
  const elbowL = new THREE.Vector3(), wristL = new THREE.Vector3(), palmL = new THREE.Vector3();
  const elbowR = new THREE.Vector3(), wristR = new THREE.Vector3(), palmR = new THREE.Vector3();
  const clock = new THREE.Clock();
  let frameCounter = 0;

  const animate = () => {
    requestAnimationFrame(animate);
    if (document.hidden || !inView) return;

    const dt = Math.min(0.05, clock.getDelta());
    const elapsed = clock.getElapsedTime();
    frameCounter++;

    curLook.x += (targetLook.x - curLook.x) * 0.08;
    curLook.y += (targetLook.y - curLook.y) * 0.08;

    if (!dragging) {
      targetAngle = Math.max(MIN_CAM_ANGLE, Math.min(MAX_CAM_ANGLE, BASE_CAM_ANGLE + curLook.x * 0.22));
    }
    curAngle += (targetAngle - curAngle) * 0.08;

    camera.position.set(
      Math.sin(curAngle) * CAM_DIST,
      1.28 + curLook.y * -0.05,
      Math.cos(curAngle) * CAM_DIST + 0.12
    );
    camera.lookAt(LOOK_AT);

    if (frameCounter % 3 === 0) ws.screenObj.redraw();
    ws.keys.forEach((k, idx) => {
      k.position.y = k.userData.baseY - (Math.sin(elapsed * 14 + idx * 1.9) > 0.88 ? 0.006 : 0);
    });

    if (root) {
      if (bones.Spine2) bones.Spine2.rotation.x = 0.05 + Math.sin(elapsed * 2.1) * 0.018;

      const tapL = Math.max(0, Math.sin(elapsed * 13.5)) * 0.020;
      const tapR = Math.max(0, Math.sin(elapsed * 13.5 + Math.PI)) * 0.020;
      const driftL = Math.sin(elapsed * 3.0) * 0.030;
      const driftR = Math.cos(elapsed * 2.7) * 0.030;

      elbowL.set(0.24, 0.83, 0.14);
      wristL.set(0.095 + driftL, 0.788 + tapL, 0.33);
      palmL.set(0.085 + driftL, 0.770 + tapL * 0.4, 0.43);
      aimBone(bones.LeftArm, elbowL);
      aimBone(bones.LeftForeArm, wristL, worldRight);
      if (bones.LeftHand) aimBone(bones.LeftHand, palmL, worldRight);

      elbowR.set(-0.24, 0.83, 0.14);
      wristR.set(-0.095 + driftR, 0.788 + tapR, 0.33);
      palmR.set(-0.085 + driftR, 0.770 + tapR * 0.4, 0.43);
      aimBone(bones.RightArm, elbowR);
      aimBone(bones.RightForeArm, wristR, worldRight);
      if (bones.RightHand) aimBone(bones.RightHand, palmR, worldRight);

      ['Index', 'Middle', 'Ring'].forEach((fn, fi) => {
        const tL = 0.42 + Math.sin(elapsed * 15 + fi * 1.4) * 0.22;
        const tR = 0.42 + Math.cos(elapsed * 15 + fi * 1.6) * 0.22;
        if (bones[`LeftHand${fn}1`]) bones[`LeftHand${fn}1`].rotation.x = tL;
        if (bones[`RightHand${fn}1`]) bones[`RightHand${fn}1`].rotation.x = tR;
      });

      if (bones.Neck) {
        bones.Neck.rotation.y = curLook.x * 0.18 - 0.10;
        bones.Neck.rotation.x = 0.10 + curLook.y * 0.06;
      }
      if (bones.Head) {
        bones.Head.rotation.y = curLook.x * 0.36 - 0.16;
        bones.Head.rotation.x = 0.04 + curLook.y * 0.12;
      }

      if (blinkRig) blinkRig.updateBlink(elapsed, dt);
    }

    renderer.render(scene, camera);
  };
  animate();
}

initHeroWorkstation();