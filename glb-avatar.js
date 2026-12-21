import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MODEL_URL = './assets/model.glb?v=51';
const UP = new THREE.Vector3(0, 1, 0);
const tmpV1 = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpV4 = new THREE.Vector3();
const tmpM1 = new THREE.Matrix4();
const tmpQ1 = new THREE.Quaternion();
const tmpQ2 = new THREE.Quaternion();
const eulerTmp = new THREE.Euler();

function readThemePalette() {
  const cs = getComputedStyle(document.documentElement);
  return {
    bg: cs.getPropertyValue('--bg').trim() || '#080a0c',
    bgElev: cs.getPropertyValue('--bg-elev').trim() || '#0f1217',
    accent: cs.getPropertyValue('--accent').trim() || '#5eead4',
    pink: cs.getPropertyValue('--pink').trim() || '#f472b6'
  };
}

function aimBoneQuat(bone, targetWorldPos, poleXWorld, outQuat) {
  if (!bone || !bone.parent) return outQuat;
  bone.parent.updateWorldMatrix(true, false);
  bone.getWorldPosition(tmpV1);

  const dirW = tmpV2.subVectors(targetWorldPos, tmpV1).normalize();
  if (dirW.lengthSq() < 1e-6) return outQuat;

  bone.parent.getWorldQuaternion(tmpQ1);
  const invParentQ = tmpQ2.copy(tmpQ1).invert();

  if (poleXWorld) {
    const zW = tmpV4.crossVectors(tmpV3.copy(poleXWorld), dirW).normalize();
    if (zW.lengthSq() < 1e-5) zW.set(0, 0, 1);
    const xW = tmpV3.crossVectors(dirW, zW).normalize();
    tmpM1.makeBasis(xW, dirW, zW);
    outQuat.multiplyQuaternions(invParentQ, new THREE.Quaternion().setFromRotationMatrix(tmpM1));
  } else {
    outQuat.setFromUnitVectors(UP, dirW.clone().applyQuaternion(invParentQ).normalize());
  }
  return outQuat;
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

function createCodeScreenTexture(initialTheme) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 300;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const lines = [
    ['const ', 'pink', 'yogeshOS', 'text', ' = new CommandCenter();', 'muted'],
    ['import ', 'accent', 'FastAPI, VisionAI', 'warm', ' from "./core";', 'muted'],
    ['async function ', 'pink', 'deployMission', 'live', '(payload) {', 'text'],
    ['  const ', 'pink', 'res', 'text', ' = await api.post("/scan", payload);', 'soft'],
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
    ctx.globalAlpha = 0.38;
    ctx.fillRect(0, 32, c.width, 2);
    ctx.globalAlpha = 1;

    const colMap = { pink: theme.pink, accent: theme.accent, text: '#f8fafc', soft: '#cbd5e1', muted: '#94a3b8', warm: '#fde68a', live: '#4ade80' };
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
  redraw(initialTheme);
  return { tex, redraw };
}

function buildWorkstation(theme) {
  const group = new THREE.Group();
  const fadeMats = [];

  const reg = (m, baseOpacity = 1) => {
    m.transparent = true;
    m.userData.baseOpacity = baseOpacity;
    fadeMats.push(m);
    return m;
  };

  const deskMat = reg(new THREE.MeshStandardMaterial({ color: 0xdfe4ea, roughness: 0.44, metalness: 0.12 }), 1);
  const frameMat = reg(new THREE.MeshStandardMaterial({ color: 0x10141c, roughness: 0.35, metalness: 0.72 }), 1);
  const chairMat = reg(new THREE.MeshStandardMaterial({ color: 0x1c212b, roughness: 0.56, metalness: 0.18 }), 1);
  const pinkMonitorMat = reg(new THREE.MeshStandardMaterial({
    color: new THREE.Color(theme.pink),
    emissive: new THREE.Color(theme.pink),
    emissiveIntensity: 0.28,
    roughness: 0.42,
    metalness: 0.2
  }), 1);
  const accentGlowMat = reg(new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.accent) }), 0.75);
  const pinkGlowMat = reg(new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.pink) }), 0.42);
  const screenObj = createCodeScreenTexture(theme);
  const screenMat = reg(new THREE.MeshBasicMaterial({ map: screenObj.tex }), 1);
  const keyMat = reg(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.42 }), 1);

  // Clean Desk Top (y=0.72, underside ~0.698 -> clears seated knees nicely)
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

  // Ergonomic Chair behind desk (seat center z=-0.04, top y=0.504)
  const seatGeo = createRoundedSlab(0.46, 0.064, 0.44, 0.08);
  const seat = new THREE.Mesh(seatGeo, chairMat);
  seat.position.set(0, 0.47, -0.04);
  group.add(seat);

  const backGeo = createVerticalRoundedSlab(0.40, 0.46, 0.048, 0.08);
  const back = new THREE.Mesh(backGeo, chairMat);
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

  // Monitor with soft pink back shell & stand matching the reference clip
  const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.04), pinkMonitorMat);
  monStand.position.set(0, 0.84, 0.72);
  group.add(monStand);

  const monFoot = new THREE.Mesh(createRoundedSlab(0.22, 0.014, 0.13, 0.02), pinkMonitorMat);
  monFoot.position.set(0, 0.745, 0.71);
  group.add(monFoot);

  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(0, 1.07, 0.69);
  monitorGroup.rotation.x = -0.05;
  group.add(monitorGroup);

  monitorGroup.add(new THREE.Mesh(createVerticalRoundedSlab(0.76, 0.43, 0.028, 0.025), pinkMonitorMat));

  const pinkGlowGeo = new THREE.PlaneGeometry(0.95, 0.56);
  const glowC = document.createElement('canvas');
  glowC.width = 128; glowC.height = 128;
  const gCtx = glowC.getContext('2d');
  const rg = gCtx.createRadialGradient(64, 64, 4, 64, 64, 62);
  rg.addColorStop(0, 'rgba(255,255,255,0.65)');
  rg.addColorStop(0.55, 'rgba(255,255,255,0.22)');
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  gCtx.fillStyle = rg;
  gCtx.fillRect(0, 0, 128, 128);
  const backGlowTex = new THREE.CanvasTexture(glowC);
  const softPinkGlowMat = reg(new THREE.MeshBasicMaterial({
    color: new THREE.Color(theme.pink),
    map: backGlowTex,
    depthWrite: false
  }), 0.72);
  const backGlow = new THREE.Mesh(pinkGlowGeo, softPinkGlowMat);
  backGlow.position.set(0, 0, 0.022);
  monitorGroup.add(backGlow);

  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.71, 0.39), screenMat);
  screenMesh.position.set(0, 0, -0.017);
  screenMesh.rotation.y = Math.PI;
  monitorGroup.add(screenMesh);

  // Keyboard positioned cleanly below typing hands (y=0.752..0.768)
  const kbBase = new THREE.Mesh(createRoundedSlab(0.38, 0.018, 0.14, 0.014), frameMat);
  kbBase.position.set(0, 0.750, 0.39);
  kbBase.rotation.x = 0.06;
  group.add(kbBase);

  const kbGlow = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.007, 0.145), pinkGlowMat);
  kbGlow.position.set(0, 0.742, 0.39);
  group.add(kbGlow);

  const keys = [];
  const keyGeo = new THREE.BoxGeometry(0.023, 0.013, 0.021);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 10; col++) {
      const k = new THREE.Mesh(keyGeo, keyMat);
      k.position.set(-0.145 + col * 0.032, 0.765 - row * 0.002, 0.35 + row * 0.032);
      k.userData.baseY = k.position.y;
      group.add(k);
      keys.push(k);
    }
  }

  const setOpacity = (alpha) => {
    const a = Math.max(0, Math.min(1, alpha));
    group.visible = a > 0.015;
    if (!group.visible) return;
    group.position.y = (1 - a) * -0.06;
    fadeMats.forEach((m) => {
      m.opacity = a * m.userData.baseOpacity;
    });
  };

  const updateTheme = (t) => {
    accentGlowMat.color.set(t.accent);
    pinkGlowMat.color.set(t.pink);
    softPinkGlowMat.color.set(t.pink);
    pinkMonitorMat.color.set(t.pink);
    pinkMonitorMat.emissive.set(t.pink);
  };

  setOpacity(0);
  return { group, keys, screenObj, setOpacity, updateTheme };
}

function createBlinkRig(headBone, skinHex = '#9a6852') {
  if (!headBone) return { updateBlink: () => {} };

  const lidMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(skinHex),
    roughness: 0.62,
    metalness: 0.04
  });

  // Sized cleanly for Avaturn Head bone (which sits at scale 1.34 in GLB)
  const lidGeo = new THREE.SphereGeometry(0.014, 14, 10, 0, Math.PI, 0, Math.PI * 0.55);
  const leftLid = new THREE.Mesh(lidGeo, lidMat);
  const rightLid = new THREE.Mesh(lidGeo, lidMat);

  // Positioned in Head bone local space over upper-eye socket arcs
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

  const updateBlink = (elapsed, dt) => {
    if (blinkElapsed < 0 && elapsed >= nextBlinkAt) {
      blinkElapsed = 0;
      nextBlinkAt = elapsed + 2.8 + Math.random() * 2.2;
    }
    if (blinkElapsed >= 0) {
      blinkElapsed += dt;
      const dur = 0.21;
      const t = blinkElapsed / dur;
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
  };

  return { updateBlink, lidMat };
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
    // Mid-forehead/face UV patch in Avaturn atlas sits near upper-left/center warm skin
    const p = ctx.getImageData(12, 8, 1, 1).data;
    if (p[0] > 70 && p[0] > p[2]) {
      return `#${[p[0], p[1], p[2]].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
    }
  } catch (_) {}
  return '#9a6852';
}

function initUnifiedCharacterStage() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const band = document.getElementById('characterBand');
  const stage3d = document.getElementById('stage3d');
  const canvas = document.getElementById('stage3dCanvas');
  const statusEl = document.getElementById('stage3dStatus');
  const vignetteEl = document.getElementById('stage3dVignette');
  const deskInteractive = document.getElementById('whatDeskInteractive');

  if (!band || !stage3d || !canvas) return;

  let theme = readThemePalette();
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
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 45);
  camera.position.set(0, 1.49, 1.28);
  camera.lookAt(0, 1.43, 0);

  // Studio Lighting: Soft Key + Teal Left Rim + Clip Soft Pink Right Rim
  scene.add(new THREE.HemisphereLight(0xdffaf5, 0x090b0f, 0.96));

  const keyLight = new THREE.DirectionalLight(0xfff5ec, 1.85);
  keyLight.position.set(1.2, 2.5, 2.6);
  scene.add(keyLight);

  const tealRim = new THREE.DirectionalLight(new THREE.Color(theme.accent), 1.85);
  tealRim.position.set(-2.4, 2.0, -1.0);
  scene.add(tealRim);

  const pinkRim = new THREE.DirectionalLight(new THREE.Color(theme.pink), 2.15);
  pinkRim.position.set(2.3, 2.15, -0.8);
  scene.add(pinkRim);

  const monitorLight = new THREE.PointLight(new THREE.Color(theme.pink), 0, 3.4);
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
    new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; }, { rootMargin: '160px 0px' }).observe(band);
  }

  new MutationObserver(() => {
    theme = readThemePalette();
    tealRim.color.set(theme.accent);
    pinkRim.color.set(theme.pink);
    monitorLight.color.set(theme.pink);
    ws.updateTheme(theme);
    ws.screenObj.redraw(theme);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-accent'] });

  // Scroll-scrubbed choreography state driven cleanly by ONE unified GSAP ScrollTrigger
  const choreo = {
    mixSeated: 0,
    wsOpacity: 0,
    vignetteOpacity: 1,
    charX: 0,
    charRotY: 0.24,
    camAngle: 0,
    camDist: 1.32,
    camHeight: 1.49,
    lookX: 0,
    lookY: 1.43,
    lookZ: 0,
    fov: 28
  };

  // Optional horizontal drag orbit in What I Do without hijacking scroll
  let dragOffset = 0, dragging = false, dragLocked = false, sx = 0, sy = 0, sOff = 0;
  if (deskInteractive) {
    deskInteractive.addEventListener('pointerdown', (e) => {
      dragging = true; dragLocked = e.pointerType !== 'touch';
      sx = e.clientX; sy = e.clientY; sOff = dragOffset;
    }, { passive: true });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!dragLocked) {
        if (Math.hypot(dx, dy) < 8) return;
        if (Math.abs(dy) >= Math.abs(dx)) { dragging = false; return; }
        dragLocked = true;
      }
      dragOffset = Math.max(-0.45, Math.min(0.45, sOff + dx * 0.004));
    }, { passive: true });
    const endD = () => { dragging = false; dragLocked = false; };
    window.addEventListener('pointerup', endD, { passive: true });
    window.addEventListener('pointercancel', endD, { passive: true });
  }

  let root = null, mixer = null, bones = {}, blinkRig = null;
  let restCaptured = false;
  const idleHipPos = new THREE.Vector3(0, 1.0, 0);
  const qSeated = {
    Hips: new THREE.Quaternion().setFromEuler(new THREE.Euler(0.04, 0, 0)),
    Spine: new THREE.Quaternion().setFromEuler(new THREE.Euler(0.06, 0, 0)),
    Spine1: new THREE.Quaternion().setFromEuler(new THREE.Euler(0.06, 0, 0)),
    Spine2: new THREE.Quaternion().setFromEuler(new THREE.Euler(0.05, 0, 0)),
    LeftUpLeg: new THREE.Quaternion(), RightUpLeg: new THREE.Quaternion(),
    LeftLeg: new THREE.Quaternion(), RightLeg: new THREE.Quaternion(),
    LeftArm: new THREE.Quaternion(), RightArm: new THREE.Quaternion(),
    LeftForeArm: new THREE.Quaternion(), RightForeArm: new THREE.Quaternion(),
    LeftHand: new THREE.Quaternion(), RightHand: new THREE.Quaternion()
  };

  const setupScrollTrigger = () => {
    if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();

    // DESKTOP CHOREOGRAPHY: ONE Master Scrub Timeline spanning Hero -> About -> What I Do
    // Eliminates overlapping-trigger fights on reverse scroll & resize!
    mm.add('(min-width: 960px)', () => {
      Object.assign(choreo, {
        mixSeated: 0, wsOpacity: 0, vignetteOpacity: 1,
        charX: 0, charRotY: 0.24, camAngle: 0,
        camDist: 1.30, camHeight: 1.49, lookX: 0, lookY: 1.43, lookZ: 0, fov: 28
      });
      gsap.set(['#heroLeft', '#heroRight'], { opacity: 1, y: 0 });
      gsap.set('#aboutCopy', { opacity: 0, y: 34 });
      gsap.set(['#whatTitleWrap', '#capAccordion'], { opacity: 0, y: 30 });

      const master = gsap.timeline({
        scrollTrigger: {
          trigger: '#characterBand',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.85,
          invalidateOnRefresh: true
        }
      });

      // Phase 1 (0.0 -> 0.42): Hero Bust -> About Left + Turn Right
      master
        .to(['#heroLeft', '#heroRight'], { opacity: 0, y: -26, ease: 'none', duration: 0.16 }, 0.03)
        .to(choreo, {
          charX: -0.44,
          charRotY: 0.56,
          camAngle: -0.06,
          camDist: 1.48,
          camHeight: 1.47,
          lookX: -0.14,
          lookY: 1.40,
          fov: 30,
          vignetteOpacity: 0.90,
          ease: 'none',
          duration: 0.34
        }, 0.04)
        .to('#aboutCopy', { opacity: 1, y: 0, ease: 'none', duration: 0.20 }, 0.22)

      // Phase 2 (0.54 -> 0.96): About fades out, camera pulls back to Seated Typing Desk shifted clean left of cards
        .to('#aboutCopy', { opacity: 0, y: -28, ease: 'none', duration: 0.16 }, 0.54)
        .to(choreo, {
          charX: 0,
          charRotY: 0,
          mixSeated: 1,
          wsOpacity: 1,
          vignetteOpacity: 0,
          camAngle: -1.06,
          camDist: 3.40,
          camHeight: 1.36,
          lookX: 0.34,
          lookY: 0.78,
          lookZ: 0.38,
          fov: 35,
          ease: 'none',
          duration: 0.36
        }, 0.56)
        .to(['#whatTitleWrap', '#capAccordion'], { opacity: 1, y: 0, ease: 'none', duration: 0.20 }, 0.74);

      return () => {
        gsap.set(['#heroLeft', '#heroRight', '#aboutCopy', '#whatTitleWrap', '#capAccordion'], { clearProps: 'opacity,transform' });
      };
    });

    // MOBILE CHOREOGRAPHY: Keep Bust in Top Band Above Text, Pull Back Cleanly in What I Do
    mm.add('(max-width: 959px)', () => {
      Object.assign(choreo, {
        mixSeated: 0, wsOpacity: 0, vignetteOpacity: 1,
        charX: 0, charRotY: 0.22, camAngle: 0,
        camDist: 1.62, camHeight: 1.46, lookX: 0, lookY: 1.21, lookZ: 0, fov: 32
      });
      gsap.set(['#heroLeft', '#heroRight'], { opacity: 1, y: 0 });
      gsap.set('#aboutCopy', { opacity: 0, y: 24 });
      gsap.set(['#whatTitleWrap', '#capAccordion'], { opacity: 0, y: 24 });

      const master = gsap.timeline({
        scrollTrigger: {
          trigger: '#characterBand',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.85,
          invalidateOnRefresh: true
        }
      });

      master
        .to(['#heroLeft', '#heroRight'], { opacity: 0, y: -18, ease: 'none', duration: 0.16 }, 0.03)
        .to(choreo, {
          charRotY: 0.42,
          camDist: 1.58,
          lookY: 1.23,
          vignetteOpacity: 0.88,
          ease: 'none',
          duration: 0.34
        }, 0.04)
        .to('#aboutCopy', { opacity: 1, y: 0, ease: 'none', duration: 0.20 }, 0.22)

        .to('#aboutCopy', { opacity: 0, y: -20, ease: 'none', duration: 0.16 }, 0.54)
        .to(choreo, {
          charRotY: 0,
          mixSeated: 1,
          wsOpacity: 1,
          vignetteOpacity: 0,
          camAngle: -1.04,
          camDist: 3.78,
          camHeight: 1.38,
          lookX: 0.02,
          lookY: 0.82,
          lookZ: 0.30,
          fov: 37,
          ease: 'none',
          duration: 0.36
        }, 0.56)
        .to(['#whatTitleWrap', '#capAccordion'], { opacity: 1, y: 0, ease: 'none', duration: 0.20 }, 0.74);

      return () => {
        gsap.set(['#heroLeft', '#heroRight', '#aboutCopy', '#whatTitleWrap', '#capAccordion'], { clearProps: 'opacity,transform' });
      };
    });

    ScrollTrigger.refresh();
  };

  // Load Single GLB Character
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

      if (gltf.animations && gltf.animations.length) {
        mixer = new THREE.AnimationMixer(root);
        mixer.clipAction(gltf.animations[0]).play();
        mixer.update(0.016);
      }

      if (bones.Hips) idleHipPos.copy(bones.Hips.position);

      const skinHex = sampleAvatarSkinColor(root);
      blinkRig = createBlinkRig(bones.Head, skinHex);

      // Compute clean seated leg rest pose once with zero desk clipping (knees y=0.535 < desk 0.698)
      const legPole = new THREE.Vector3(-1, 0, 0);
      const savedPos = bones.Hips ? bones.Hips.position.clone() : null;
      const savedRot = {};
      Object.keys(qSeated).forEach((k) => { if (bones[k]) savedRot[k] = bones[k].quaternion.clone(); });

      if (bones.Hips) {
        bones.Hips.position.set(0, 0.565 / scale, -0.045 / scale);
        bones.Hips.quaternion.copy(qSeated.Hips);
      }
      if (bones.Spine) bones.Spine.quaternion.copy(qSeated.Spine);
      if (bones.Spine1) bones.Spine1.quaternion.copy(qSeated.Spine1);
      if (bones.Spine2) bones.Spine2.quaternion.copy(qSeated.Spine2);
      aimBoneQuat(bones.LeftUpLeg, new THREE.Vector3(0.11, 0.535, 0.30), legPole, qSeated.LeftUpLeg);
      if (bones.LeftUpLeg) bones.LeftUpLeg.quaternion.copy(qSeated.LeftUpLeg);
      aimBoneQuat(bones.LeftLeg, new THREE.Vector3(0.11, 0.085, 0.34), legPole, qSeated.LeftLeg);
      aimBoneQuat(bones.RightUpLeg, new THREE.Vector3(-0.11, 0.535, 0.30), legPole, qSeated.RightUpLeg);
      if (bones.RightUpLeg) bones.RightUpLeg.quaternion.copy(qSeated.RightUpLeg);
      aimBoneQuat(bones.RightLeg, new THREE.Vector3(-0.11, 0.085, 0.34), legPole, qSeated.RightLeg);

      // Restore standing idle pose immediately before frame 1
      if (bones.Hips && savedPos) bones.Hips.position.copy(savedPos);
      Object.keys(savedRot).forEach((k) => { if (bones[k]) bones[k].quaternion.copy(savedRot[k]); });
      restCaptured = true;

      stage3d.classList.add('is-glb-ready');
      if (statusEl) statusEl.hidden = true;
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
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

  // Initialize GSAP ScrollTrigger once DOM/defer scripts finish
  const bootGsap = () => {
    if (window.gsap && window.ScrollTrigger) setupScrollTrigger();
    else setTimeout(bootGsap, 60);
  };
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', bootGsap, { once: true });
  else bootGsap();

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => window.ScrollTrigger?.refresh());
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); window.ScrollTrigger?.refresh(); }, 160);
  }, { passive: true });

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

    if (!reducedMotion) {
      curLook.x += (targetLook.x - curLook.x) * 0.08;
      curLook.y += (targetLook.y - curLook.y) * 0.08;
    }

    const mix = choreo.mixSeated;
    const invMix = 1 - mix;

    // Camera synced cleanly to ScrollTrigger scrub
    const angle = choreo.camAngle + (mix > 0.35 ? dragOffset * mix + curLook.x * 0.12 * mix : 0);
    camera.position.set(
      Math.sin(angle) * choreo.camDist,
      choreo.camHeight + curLook.y * -0.04 * invMix,
      Math.cos(angle) * choreo.camDist
    );
    camera.lookAt(choreo.lookX, choreo.lookY, choreo.lookZ);
    if (Math.abs(camera.fov - choreo.fov) > 0.05) {
      camera.fov = choreo.fov;
      camera.updateProjectionMatrix();
    }

    if (vignetteEl) vignetteEl.style.opacity = choreo.vignetteOpacity.toFixed(3);

    // Workstation fade + typing screen animation
    ws.setOpacity(choreo.wsOpacity);
    monitorLight.intensity = 1.15 * choreo.wsOpacity;
    if (choreo.wsOpacity > 0.04) {
      if (frameCounter % 3 === 0) ws.screenObj.redraw(theme);
      ws.keys.forEach((k, idx) => {
        k.position.y = k.userData.baseY - (Math.sin(elapsed * 14 + idx * 1.9) > 0.88 ? 0.006 : 0);
      });
    }

    if (root) {
      if (mixer) mixer.update(dt * (1 - mix * 0.85));

      root.position.x = choreo.charX;
      root.rotation.y = choreo.charRotY + curLook.x * 0.10 * invMix;

      if (restCaptured && mix > 0.002) {
        const sc = root.scale.x || 0.9;
        if (bones.Hips) {
          const seatHx = 0, seatHy = 0.565 / sc, seatHz = -0.045 / sc;
          bones.Hips.position.set(
            THREE.MathUtils.lerp(idleHipPos.x, seatHx, mix),
            THREE.MathUtils.lerp(idleHipPos.y, seatHy, mix),
            THREE.MathUtils.lerp(idleHipPos.z, seatHz, mix)
          );
          bones.Hips.quaternion.slerp(qSeated.Hips, mix);
        }
        if (bones.Spine) bones.Spine.quaternion.slerp(qSeated.Spine, mix);
        if (bones.Spine1) bones.Spine1.quaternion.slerp(qSeated.Spine1, mix);
        if (bones.Spine2) {
          eulerTmp.set(0.05 + Math.sin(elapsed * 2.1) * 0.018 * mix, 0, 0);
          tmpQ1.setFromEuler(eulerTmp);
          bones.Spine2.quaternion.slerp(tmpQ1, mix);
        }
        ['LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg'].forEach((n) => {
          if (bones[n]) bones[n].quaternion.slerp(qSeated[n], mix);
        });

        // Smooth typing arm targets cleanly above keyboard (no clipping with desk y=0.72)
        const tapL = Math.max(0, Math.sin(elapsed * 13.5)) * 0.020;
        const tapR = Math.max(0, Math.sin(elapsed * 13.5 + Math.PI)) * 0.020;
        const driftL = Math.sin(elapsed * 3.0) * 0.030;
        const driftR = Math.cos(elapsed * 2.7) * 0.030;

        // Apply typing IK only scaled proportionally by mix
        const saved = {};
        ['LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand'].forEach((n) => {
          if (bones[n]) saved[n] = bones[n].quaternion.clone();
        });

        elbowL.set(0.24, 0.83, 0.14);
        wristL.set(0.095 + driftL, 0.788 + tapL, 0.33);
        palmL.set(0.085 + driftL, 0.770 + tapL * 0.4, 0.43);
        if (bones.LeftArm) bones.LeftArm.quaternion.copy(aimBoneQuat(bones.LeftArm, elbowL, null, qSeated.LeftArm));
        if (bones.LeftForeArm) bones.LeftForeArm.quaternion.copy(aimBoneQuat(bones.LeftForeArm, wristL, worldRight, qSeated.LeftForeArm));
        if (bones.LeftHand) bones.LeftHand.quaternion.copy(aimBoneQuat(bones.LeftHand, palmL, worldRight, qSeated.LeftHand));

        elbowR.set(-0.24, 0.83, 0.14);
        wristR.set(-0.095 + driftR, 0.788 + tapR, 0.33);
        palmR.set(-0.085 + driftR, 0.770 + tapR * 0.4, 0.43);
        if (bones.RightArm) bones.RightArm.quaternion.copy(aimBoneQuat(bones.RightArm, elbowR, null, qSeated.RightArm));
        if (bones.RightForeArm) bones.RightForeArm.quaternion.copy(aimBoneQuat(bones.RightForeArm, wristR, worldRight, qSeated.RightForeArm));
        if (bones.RightHand) bones.RightHand.quaternion.copy(aimBoneQuat(bones.RightHand, palmR, worldRight, qSeated.RightHand));

        ['LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand'].forEach((n) => {
          if (bones[n] && saved[n]) {
            tmpQ1.copy(bones[n].quaternion);
            bones[n].quaternion.copy(saved[n]).slerp(tmpQ1, mix);
          }
        });

        ['Index', 'Middle', 'Ring'].forEach((fn, fi) => {
          const tL = 0.42 + Math.sin(elapsed * 15 + fi * 1.4) * 0.22;
          const tR = 0.42 + Math.cos(elapsed * 15 + fi * 1.6) * 0.22;
          if (bones[`LeftHand${fn}1`]) bones[`LeftHand${fn}1`].rotation.x = THREE.MathUtils.lerp(bones[`LeftHand${fn}1`].rotation.x, tL, mix);
          if (bones[`RightHand${fn}1`]) bones[`RightHand${fn}1`].rotation.x = THREE.MathUtils.lerp(bones[`RightHand${fn}1`].rotation.x, tR, mix);
        });
      }

      // Mouse-following Head + Neck rotation (Hero, About, and seated What I Do)
      if (bones.Neck) {
        bones.Neck.rotation.y = curLook.x * 0.22;
        bones.Neck.rotation.x = mix * 0.14 + curLook.y * 0.08;
      }
      if (bones.Head) {
        bones.Head.rotation.y = curLook.x * 0.42;
        bones.Head.rotation.x = mix * 0.05 + curLook.y * 0.16;
      }

      if (blinkRig && !reducedMotion) blinkRig.updateBlink(elapsed, dt);
    }

    renderer.render(scene, camera);
  };
  animate();
}

initUnifiedCharacterStage();