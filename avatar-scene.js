import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/* =========================================================================
   YOGESH KUMAR — RESUME-FOCUSED 3D DEVELOPER WORKSTATION (v83)
   Real GLB character seated & typing at a dual-monitor studio desk:
   • Main Monitor: Live FastAPI + Vision AI + React code (yogesh.dev)
   • Side Monitor: Live SQL / Power BI analytics bar chart dashboard
   • Floating Tech Sprites: Python, FastAPI, React, SQL, Power BI
   • Zero gaming lobby gear — 100% Full-Stack & Data Analytics resume focus
   ========================================================================= */

const MODEL_URL = './assets/model.glb?v=105';
const BASE_CAM_ANGLE = 2.38;
const MIN_CAM_ANGLE = 1.72;
const MAX_CAM_ANGLE = 2.74;
const CAM_DIST = 3.38;
const LOOK_AT = new THREE.Vector3(0.06, 0.86, 0.32);

const UP = new THREE.Vector3(0, 1, 0);
const tmpV1 = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpV4 = new THREE.Vector3();
const tmpM1 = new THREE.Matrix4();
const tmpQ1 = new THREE.Quaternion();
const tmpQ2 = new THREE.Quaternion();

const PALETTE = {
  bg: '#0B0D10',
  bgElev: '#14171C',
  gold: 0xB8F34A,
  ice: 0x9AA3AD,
  crimson: 0xB8F34A,
  deskTop: 0x1A1E24,
  frame: 0x0E1014,
  chair: 0x161A20
};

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
    bone.quaternion.multiplyQuaternions(
      invParentQ,
      new THREE.Quaternion().setFromRotationMatrix(tmpM1)
    );
  } else {
    bone.quaternion.setFromUnitVectors(
      UP,
      dirW.clone().applyQuaternion(invParentQ).normalize()
    );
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

function createCodeScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 300;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const lines = [
    [['from ', '#ffb703'], ['fastapi ', '#38bdf8'], ['import ', '#ffb703'], ['FastAPI', '#fafafa']],
    [['app = FastAPI(', '#fafafa'], ['title="SmartAgri"', '#fca5a5'], [')', '#fafafa']],
    [['@app.post(', '#ffb703'], ['"/api/diagnose"', '#4ade80'], [')', '#fafafa']],
    [['async def ', '#ffb703'], ['scan_crop', '#38bdf8'], ['(img):', '#fafafa']],
    [['  # 38 crops · Open-Meteo · SQL', '#94a3b8']],
    [['  return ', '#ffb703'], ['{"status": "200 OK"}', '#4ade80']],
    [['# 50+ REST Endpoints · React UI', '#f87171']]
  ];

  const totalChars = lines.reduce(
    (sum, segs) => sum + segs.reduce((s, p) => s + p[0].length, 0),
    0
  );

  let tick = 0;
  const redraw = () => {
    tick++;
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, c.width, c.height);

    const g = ctx.createRadialGradient(256, 0, 10, 256, 40, 280);
    g.addColorStop(0, 'rgba(255, 183, 3, 0.18)');
    g.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)');
    g.addColorStop(1, 'rgba(9, 10, 16, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.fillStyle = PALETTE.bgElev;
    ctx.fillRect(0, 0, c.width, 34);
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(18, 17, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffb703'; ctx.beginPath(); ctx.arc(35, 17, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(52, 17, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 13px monospace';
    ctx.fillText('yogesh.dev — main.py', 74, 21);

    const visibleChars = Math.min(totalChars, (tick * 2) % (totalChars + 60));
    let drawn = 0;
    ctx.font = '500 15px monospace';
    lines.forEach((segs, row) => {
      let x = 26;
      const y = 74 + row * 31;
      for (const [text, color] of segs) {
        if (drawn >= visibleChars) break;
        const slice = text.slice(0, visibleChars - drawn);
        ctx.fillStyle = color;
        ctx.fillText(slice, x, y);
        x += ctx.measureText(slice).width;
        drawn += slice.length;
      }
    });

    if (Math.floor(tick / 14) % 2 === 0) {
      ctx.fillStyle = '#ffb703';
      ctx.fillRect(26, 266, 10, 17);
    }
    tex.needsUpdate = true;
  };
  redraw();
  return { tex, redraw };
}

function createAnalyticsScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const bars = [
    { label: 'PY', h: 0.88, color: '#ffb703' },
    { label: 'JS', h: 0.82, color: '#38bdf8' },
    { label: 'SQL', h: 0.78, color: '#ef4444' },
    { label: 'API', h: 0.92, color: '#22c55e' },
    { label: 'BI', h: 0.74, color: '#f59e0b' }
  ];

  const redraw = (elapsed = 0) => {
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.fillStyle = PALETTE.bgElev;
    ctx.fillRect(0, 0, c.width, 40);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 13px monospace';
    ctx.fillText('SQL · POWER BI', 18, 25);

    // Highlight KPI box
    ctx.fillStyle = 'rgba(255, 183, 3, 0.10)';
    ctx.fillRect(18, 56, 220, 62);
    ctx.strokeStyle = 'rgba(255, 183, 3, 0.45)';
    ctx.strokeRect(18, 56, 220, 62);
    ctx.fillStyle = '#ffb703';
    ctx.font = '700 22px monospace';
    ctx.fillText('50+ APIs', 32, 88);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11px monospace';
    ctx.fillText('38 CROPS · 4 CERTS', 32, 108);

    // Live animated bar chart
    const baseLine = 320;
    const maxH = 155;
    bars.forEach((b, idx) => {
      const wave = 0.92 + Math.sin(elapsed * 2.2 + idx * 0.9) * 0.08;
      const bh = Math.round(b.h * wave * maxH);
      const bx = 26 + idx * 42;
      ctx.fillStyle = b.color;
      ctx.fillRect(bx, baseLine - bh, 26, bh);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 11px monospace';
      ctx.fillText(b.label, bx + 2, baseLine + 20);
    });

    ctx.fillStyle = '#22c55e';
    ctx.font = '600 11px monospace';
    ctx.fillText('● LIVE ANALYTICS', 18, 366);
    tex.needsUpdate = true;
  };
  redraw(0);
  return { tex, redraw };
}

function createTechSprite(label, borderHex) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 72;
  const ctx = c.getContext('2d');

  ctx.fillStyle = 'rgba(12, 14, 22, 0.88)';
  ctx.beginPath();
  ctx.roundRect(4, 4, 248, 64, 16);
  ctx.fill();

  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = borderHex;
  ctx.beginPath();
  ctx.arc(32, 36, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fafafa';
  ctx.font = '700 28px monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 52, 37);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  sprite.scale.set(0.38, 0.108, 1);
  return sprite;
}

function buildWorkstation() {
  const group = new THREE.Group();
  const deskMat = new THREE.MeshStandardMaterial({ color: PALETTE.deskTop, roughness: 0.42, metalness: 0.25 });
  const frameMat = new THREE.MeshStandardMaterial({ color: PALETTE.frame, roughness: 0.34, metalness: 0.78 });
  const chairMat = new THREE.MeshStandardMaterial({ color: PALETTE.chair, roughness: 0.56, metalness: 0.22 });
  const monitorMat = new THREE.MeshStandardMaterial({
    color: 0x111115,
    emissive: new THREE.Color(PALETTE.gold),
    emissiveIntensity: 0.10,
    roughness: 0.38,
    metalness: 0.45
  });
  const sideMonMat = new THREE.MeshStandardMaterial({
    color: 0x111115,
    emissive: new THREE.Color(PALETTE.ice),
    emissiveIntensity: 0.12,
    roughness: 0.38,
    metalness: 0.45
  });
  const goldGlowMat = new THREE.MeshBasicMaterial({ color: PALETTE.gold, transparent: true, opacity: 0.85 });
  const iceGlowMat = new THREE.MeshBasicMaterial({ color: PALETTE.ice, transparent: true, opacity: 0.82 });

  // Soft studio floor glow disc
  const floorC = document.createElement('canvas');
  floorC.width = 256;
  floorC.height = 256;
  const fCtx = floorC.getContext('2d');
  const fg = fCtx.createRadialGradient(128, 128, 14, 128, 128, 122);
  fg.addColorStop(0, 'rgba(255, 183, 3, 0.20)');
  fg.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)');
  fg.addColorStop(1, 'rgba(9, 10, 16, 0)');
  fCtx.fillStyle = fg;
  fCtx.fillRect(0, 0, 256, 256);
  const floorDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(2.35, 2.35),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(floorC), transparent: true, depthWrite: false })
  );
  floorDisc.rotation.x = -Math.PI / 2;
  floorDisc.position.set(0, 0.005, 0.26);
  group.add(floorDisc);

  // Studio Desk
  const top = new THREE.Mesh(createRoundedSlab(1.32, 0.042, 0.68, 0.032), deskMat);
  top.position.set(-0.04, 0.72, 0.56);
  group.add(top);

  const edgeFront = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.007, 0.008), goldGlowMat);
  edgeFront.position.set(-0.04, 0.72, 0.222);
  group.add(edgeFront);

  const edgeBack = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.006, 0.008), iceGlowMat);
  edgeBack.position.set(-0.04, 0.72, 0.898);
  group.add(edgeBack);

  const legGeo = new THREE.BoxGeometry(0.038, 0.71, 0.038);
  [[-0.58, 0.28], [0.50, 0.28], [-0.58, 0.83], [0.50, 0.83]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, frameMat);
    leg.position.set(lx, 0.355, lz);
    group.add(leg);
  });
  [-0.58, 0.50].forEach((lx) => {
    const footBar = new THREE.Mesh(createRoundedSlab(0.048, 0.02, 0.62, 0.01), frameMat);
    footBar.position.set(lx, 0.01, 0.555);
    group.add(footBar);
  });

  // Rounded Ergonomic Studio Chair
  const seat = new THREE.Mesh(createRoundedSlab(0.46, 0.064, 0.44, 0.09), chairMat);
  seat.position.set(0, 0.47, -0.04);
  group.add(seat);

  const back = new THREE.Mesh(createVerticalRoundedSlab(0.40, 0.46, 0.048, 0.09), chairMat);
  back.position.set(0, 0.78, -0.25);
  back.rotation.x = -0.10;
  group.add(back);

  const chairTrim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.008, 0.012), goldGlowMat);
  chairTrim.position.set(0, 0.99, -0.27);
  chairTrim.rotation.x = -0.10;
  group.add(chairTrim);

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

  // Primary Wide Monitor (FastAPI / Vision AI Code)
  const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.04), frameMat);
  monStand.position.set(0.02, 0.84, 0.72);
  group.add(monStand);
  const monFoot = new THREE.Mesh(createRoundedSlab(0.22, 0.014, 0.13, 0.02), frameMat);
  monFoot.position.set(0.02, 0.745, 0.71);
  group.add(monFoot);

  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(0.02, 1.07, 0.69);
  monitorGroup.rotation.x = -0.05;
  group.add(monitorGroup);
  monitorGroup.add(new THREE.Mesh(createVerticalRoundedSlab(0.76, 0.43, 0.028, 0.025), monitorMat));

  const codeScreen = createCodeScreenTexture();
  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.71, 0.39),
    new THREE.MeshBasicMaterial({ map: codeScreen.tex })
  );
  screenMesh.position.set(0, 0, -0.017);
  screenMesh.rotation.y = Math.PI;
  monitorGroup.add(screenMesh);

  // Secondary Vertical Analytics Monitor (SQL / Power BI) — placed cleanly on +X (screen-left) facing camera!
  const sideStand = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.22, 0.03), frameMat);
  sideStand.position.set(0.56, 0.84, 0.64);
  group.add(sideStand);

  const sideMonitor = new THREE.Group();
  sideMonitor.position.set(0.56, 1.08, 0.60);
  sideMonitor.rotation.y = -0.34;
  sideMonitor.rotation.x = -0.04;
  group.add(sideMonitor);
  sideMonitor.add(new THREE.Mesh(createVerticalRoundedSlab(0.30, 0.45, 0.024, 0.022), sideMonMat));

  const analyticsScreen = createAnalyticsScreenTexture();
  const sideMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.265, 0.41),
    new THREE.MeshBasicMaterial({ map: analyticsScreen.tex })
  );
  sideMesh.position.set(0, 0, -0.014);
  sideMesh.rotation.y = Math.PI;
  sideMonitor.add(sideMesh);

  // Desk Pad, Wireless Mouse & Coffee Mug
  const deskPad = new THREE.Mesh(
    createRoundedSlab(0.84, 0.005, 0.34, 0.025),
    new THREE.MeshStandardMaterial({ color: 0x0d0e13, roughness: 0.88 })
  );
  deskPad.position.set(0.02, 0.742, 0.42);
  group.add(deskPad);

  // Movable Wireless Mouse Group (left side +X, glides with left hand)
  const mouseGroup = new THREE.Group();
  mouseGroup.position.set(0.30, 0.752, 0.40);
  const mouseBody = new THREE.Mesh(
    createRoundedSlab(0.056, 0.024, 0.095, 0.026),
    new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.32, metalness: 0.45 })
  );
  mouseGroup.add(mouseBody);
  const mouseScroll = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.008, 0.018), iceGlowMat);
  mouseScroll.position.set(0, 0.012, 0.02);
  mouseGroup.add(mouseScroll);
  group.add(mouseGroup);

  // Movable Coffee Mug Group (camera-facing +X side so every sip is 100% visible!)
  const mugGroup = new THREE.Group();
  mugGroup.position.set(0.46, 0.788, 0.32);
  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.036, 0.095, 20),
    new THREE.MeshStandardMaterial({ color: 0xf4f4f5, roughness: 0.32, metalness: 0.08 })
  );
  mugGroup.add(mug);
  const mugBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0425, 0.039, 0.022, 20),
    new THREE.MeshStandardMaterial({ color: 0xffb703, emissive: 0xff8c00, emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.65 })
  );
  mugBand.position.y = 0.008;
  mugGroup.add(mugBand);
  const mugRim = new THREE.Mesh(new THREE.TorusGeometry(0.040, 0.004, 8, 22), goldGlowMat);
  mugRim.rotation.x = Math.PI / 2;
  mugRim.position.set(0, 0.047, 0);
  mugGroup.add(mugRim);
  const mugCoffee = new THREE.Mesh(
    new THREE.CircleGeometry(0.036, 18),
    new THREE.MeshBasicMaterial({ color: 0x3b1d12 })
  );
  mugCoffee.rotation.x = -Math.PI / 2;
  mugCoffee.position.set(0, 0.042, 0);
  mugGroup.add(mugCoffee);
  const mugHandle = new THREE.Mesh(
    new THREE.TorusGeometry(0.026, 0.0055, 8, 14, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xe4e4e7, roughness: 0.32 })
  );
  mugHandle.rotation.z = -Math.PI / 2;
  mugHandle.position.set(0.038, 0.0, 0);
  mugGroup.add(mugHandle);
  group.add(mugGroup);

  // Gentle rising steam wisps above coffee mug
  const steamCount = 8;
  const steamPos = new Float32Array(steamCount * 3);
  const steamPhase = new Float32Array(steamCount);
  for (let i = 0; i < steamCount; i++) {
    steamPhase[i] = Math.random();
    steamPos[i * 3] = 0;
    steamPos[i * 3 + 1] = 0;
    steamPos[i * 3 + 2] = 0;
  }
  const steamGeo = new THREE.BufferGeometry();
  steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPos, 3));
  const steam = new THREE.Points(
    steamGeo,
    new THREE.PointsMaterial({ color: 0xf4f4f5, size: 0.022, transparent: true, opacity: 0.34, depthWrite: false })
  );
  mugGroup.add(steam);

  // Mechanical Keyboard
  const kbBase = new THREE.Mesh(createRoundedSlab(0.39, 0.018, 0.14, 0.014), frameMat);
  kbBase.position.set(0, 0.750, 0.39);
  kbBase.rotation.x = 0.06;
  group.add(kbBase);
  const kbGlow = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.007, 0.148), goldGlowMat);
  kbGlow.position.set(0, 0.742, 0.39);
  group.add(kbGlow);

  const keys = [];
  const keyGeo = new THREE.BoxGeometry(0.023, 0.013, 0.021);
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.42 });
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 10; col++) {
      const k = new THREE.Mesh(keyGeo, keyMat);
      k.position.set(-0.145 + col * 0.032, 0.765 - row * 0.002, 0.35 + row * 0.032);
      k.userData.baseY = k.position.y;
      group.add(k);
      keys.push(k);
    }
  }

  // Subtle Floating Resume Tech Sprites with clean spacing (zero overlap)
  const spriteDefs = [
    { label: 'FastAPI', color: '#ffb703', pos: [0.64, 1.56, 0.62] },
    { label: 'React.js', color: '#38bdf8', pos: [-0.04, 1.60, 0.72] },
    { label: 'Python', color: '#22c55e', pos: [-0.54, 1.50, 0.16] },
    { label: 'SQL / BI', color: '#ef4444', pos: [0.96, 1.08, 0.56] }
  ];
  const sprites = spriteDefs.map((d, i) => {
    const sp = createTechSprite(d.label, d.color);
    sp.position.set(...d.pos);
    sp.userData.baseY = d.pos[1];
    sp.userData.phase = i * 1.4;
    group.add(sp);
    return sp;
  });

  // Gentle Ambient Gold & Ice Motes
  const moteCount = 34;
  const pos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = 0.6 + Math.random() * 0.9;
    pos[i * 3] = Math.cos(a) * rad;
    pos[i * 3 + 1] = 0.25 + Math.random() * 1.5;
    pos[i * 3 + 2] = 0.25 + Math.sin(a) * rad;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({ color: 0xffb703, size: 0.025, transparent: true, opacity: 0.58, depthWrite: false })
  );
  group.add(motes);

  return { group, keys, codeScreen, analyticsScreen, sprites, motes, mouseGroup, mugGroup, steam, steamPhase };
}

function createBlinkRig(headBone, skinHex = '#9a6852') {
  if (!headBone) return { updateBlink: () => {} };
  const lidMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(skinHex), roughness: 0.62 });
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
  let nextBlinkAt = 2.4;
  let blinkElapsed = -1;
  return {
    updateBlink(elapsed, dt) {
      if (blinkElapsed < 0 && elapsed >= nextBlinkAt) {
        blinkElapsed = 0;
        nextBlinkAt = elapsed + 2.6 + Math.random() * 2.2;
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
        leftLid.visible = close > 0.08;
        rightLid.visible = close > 0.08;
        leftLid.scale.y = 0.05 + close * 1.18;
        rightLid.scale.y = 0.05 + close * 1.18;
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
    if (p[0] > 70 && p[0] > p[2]) return `#${[p[0], p[1], p[2]].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  } catch (_) {}
  return '#9a6852';
}

function initResumeWorkstation() {
  const stage = document.getElementById('hero3dStage');
  const canvas = document.getElementById('hero3dCanvas');
  const statusEl = document.getElementById('hero3dStatus');
  if (!stage || !canvas) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    if (statusEl) statusEl.hidden = true;
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (_) {
    stage.classList.add('is-webgl-failed');
    if (statusEl) statusEl.hidden = true;
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);

  scene.add(new THREE.HemisphereLight(0xf4f7fb, 0x090a10, 0.92));
  const keyLight = new THREE.DirectionalLight(0xfff6ea, 1.85);
  keyLight.position.set(1.5, 2.8, 2.6);
  scene.add(keyLight);
  const goldRim = new THREE.DirectionalLight(PALETTE.gold, 1.75);
  goldRim.position.set(-2.4, 2.1, -1.0);
  scene.add(goldRim);
  const iceRim = new THREE.DirectionalLight(PALETTE.ice, 1.35);
  iceRim.position.set(2.3, 2.0, -0.9);
  scene.add(iceRim);
  const monitorLight = new THREE.PointLight(PALETTE.gold, 0.85, 3.2);
  monitorLight.position.set(0, 1.1, 0.62);
  scene.add(monitorLight);

  // Overhead studio SpotLight + soft volumetric gradient beam (no shadows / no post-processing)
  const OVERHEAD_COLOR = 0xfff6e8;          // Natural warm-white studio beam (original light color)
  const OVERHEAD_KEY_COLOR = 0xfffaf2;      // Neutral warm-white key so skin never looks green
  const OVERHEAD_INTENSITY = 2.25;          // SpotLight brightness on head & shoulders
  const BEAM_TOP_RADIUS = 0.10;             // Beam width at top emitter
  const BEAM_BOTTOM_RADIUS = 0.56;          // Beam width at bottom fade
  const BEAM_HEIGHT = 1.06;                 // Vertical span (stays inside frame on desktop & mobile)
  const BEAM_OPACITY = 0.13;                // Subtle beam visibility (never obscures the face)

  const overheadSpot = new THREE.SpotLight(
    OVERHEAD_KEY_COLOR,
    OVERHEAD_INTENSITY,
    3.6,
    Math.PI / 7.2,
    0.88,
    1.5
  );
  overheadSpot.position.set(0, 2.02, 0.04);
  overheadSpot.target.position.set(0, 1.22, 0.02);
  scene.add(overheadSpot);
  scene.add(overheadSpot.target);

  // Volumetric cone with soft Fresnel edge falloff + smooth vertical fade
  const beamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(OVERHEAD_COLOR) },
      uOpacity: { value: BEAM_OPACITY }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDirW = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDirW;
      void main() {
        // Soft edge falloff so silhouette has zero hard edges from any drag angle
        float fresnel = pow(abs(dot(normalize(vNormalW), normalize(vViewDirW))), 2.15);
        // Fade softly at top emitter & dissolve cleanly toward bottom
        float topFade = smoothstep(1.0, 0.88, vUv.y);
        float bottomFade = smoothstep(0.0, 0.72, vUv.y);
        float grad = topFade * bottomFade * (0.45 + 0.55 * vUv.y);
        // Keep core gently lifted toward white while preserving accent tint
        vec3 col = mix(uColor, vec3(1.0), 0.18 * vUv.y);
        gl_FragColor = vec4(col, grad * fresnel * uOpacity);
      }
    `
  });

  const beamMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(BEAM_TOP_RADIUS, BEAM_BOTTOM_RADIUS, BEAM_HEIGHT, 36, 1, true),
    beamMat
  );
  beamMesh.position.set(0, 1.86 - BEAM_HEIGHT * 0.5, 0.02);
  beamMesh.renderOrder = 2;
  scene.add(beamMesh);

  // Small soft overhead emitter glow disc at the top of the beam
  const emC = document.createElement('canvas');
  emC.width = 128; emC.height = 128;
  const emCtx = emC.getContext('2d');
  const emGrad = emCtx.createRadialGradient(64, 64, 4, 64, 64, 60);
  emGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  emGrad.addColorStop(0.35, 'rgba(255, 246, 230, 0.46)');
  emGrad.addColorStop(1, 'rgba(255, 246, 230, 0)');
  emCtx.fillStyle = emGrad;
  emCtx.fillRect(0, 0, 128, 128);
  const overheadGlowMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(emC),
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide
  });
  const overheadGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.38), overheadGlowMat);
  overheadGlow.rotation.x = Math.PI / 2;
  overheadGlow.position.set(0, 1.86, 0.02);
  scene.add(overheadGlow);

  const ws = buildWorkstation();
  scene.add(ws.group);

  const resize = () => {
    const r = stage.getBoundingClientRect();
    camera.aspect = Math.max(1, r.width) / Math.max(1, r.height);
    camera.updateProjectionMatrix();
    renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const targetLook = { x: 0, y: 0 };
  const curLook = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    targetLook.x = Math.max(-1, Math.min(1, (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1));
    targetLook.y = Math.max(-1, Math.min(1, (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1));
  }, { passive: true });

  let targetAngle = BASE_CAM_ANGLE, curAngle = BASE_CAM_ANGLE;
  let dragging = false, dragLocked = false, sx = 0, sy = 0, sBase = BASE_CAM_ANGLE;

  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragLocked = e.pointerType !== 'touch';
    sx = e.clientX;
    sy = e.clientY;
    sBase = targetAngle;
    if (dragLocked) stage.setPointerCapture?.(e.pointerId);
  }, { passive: true });

  stage.addEventListener('pointermove', (e) => {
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
  stage.addEventListener('pointerup', endD, { passive: true });
  stage.addEventListener('pointercancel', endD, { passive: true });

  let scrollProgress = 0, smoothScroll = 0;
  const onScroll = () => {
    scrollProgress = Math.max(0, Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.95)));
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  let inView = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; }, { rootMargin: '140px 0px' }).observe(stage);
  }

  let root = null, bones = {}, blinkRig = null;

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

      // Seated developer pose
      if (bones.Hips) {
        bones.Hips.position.set(0, 0.565 / scale, -0.045 / scale);
        bones.Hips.rotation.set(0.04, 0, 0);
      }
      if (bones.Spine) bones.Spine.rotation.set(0.06, 0, 0);
      if (bones.Spine1) bones.Spine1.rotation.set(0.06, 0, 0);
      if (bones.Spine2) bones.Spine2.rotation.set(0.05, 0, 0);

      root.updateMatrixWorld(true);
      const legPole = new THREE.Vector3(-1, 0, 0);
      aimBone(bones.LeftUpLeg, new THREE.Vector3(0.11, 0.535, 0.30), legPole);
      aimBone(bones.LeftLeg, new THREE.Vector3(0.11, 0.085, 0.34), legPole);
      aimBone(bones.RightUpLeg, new THREE.Vector3(-0.11, 0.535, 0.30), legPole);
      aimBone(bones.RightLeg, new THREE.Vector3(-0.11, 0.085, 0.34), legPole);

      blinkRig = createBlinkRig(bones.Head, sampleAvatarSkinColor(root));
      stage.classList.add('is-glb-ready');
      if (statusEl) statusEl.textContent = 'LIVE 3D WORKSTATION · DRAG TO ORBIT';
    },
    (xhr) => {
      if (xhr.total && statusEl) {
        statusEl.textContent = `LOADING 3D · ${Math.min(99, Math.round((xhr.loaded / xhr.total) * 100))}%`;
      }
    },
    () => {
      stage.classList.add('is-webgl-failed');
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
    smoothScroll += (scrollProgress - smoothScroll) * 0.09;

    if (!dragging) {
      targetAngle = Math.max(MIN_CAM_ANGLE, Math.min(MAX_CAM_ANGLE, BASE_CAM_ANGLE + curLook.x * 0.28 + smoothScroll * 0.36));
    }
    curAngle += (targetAngle - curAngle) * 0.08;

    const dist = CAM_DIST - smoothScroll * 0.36;
    camera.position.set(
      Math.sin(curAngle) * dist,
      1.42 + curLook.y * -0.05 + smoothScroll * 0.22,
      Math.cos(curAngle) * dist + 0.12
    );
    camera.lookAt(LOOK_AT.x, LOOK_AT.y + smoothScroll * 0.06, LOOK_AT.z);

    if (frameCounter % 3 === 0) ws.codeScreen.redraw();
    if (frameCounter % 4 === 0) ws.analyticsScreen.redraw(elapsed);

    // Very gentle pulse on overhead beam & SpotLight
    const beamPulse = 0.90 + Math.sin(elapsed * 1.4) * 0.10;
    beamMat.uniforms.uOpacity.value = BEAM_OPACITY * beamPulse;
    overheadGlowMat.opacity = 0.62 * beamPulse;
    overheadSpot.intensity = OVERHEAD_INTENSITY * (0.94 + Math.sin(elapsed * 1.4) * 0.06);

    // Smooth 13-second work loop (ALL on camera-facing +X side so every activity is clearly visible!)
    // 0-4.5s: Typing  |  4.5-8.0s: Mouse Use  |  8.0-13.0s: Coffee Sip
    const smoothstep = (e0, e1, x) => {
      const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };
    const cycle = elapsed % 13.0;
    const mouseW = smoothstep(4.2, 4.9, cycle) * (1 - smoothstep(7.3, 8.0, cycle));
    const reachW = smoothstep(7.9, 8.6, cycle) * (1 - smoothstep(12.0, 12.8, cycle));
    const sipW = smoothstep(8.7, 9.6, cycle) * (1 - smoothstep(11.1, 12.0, cycle));
    const typingActive = Math.max(0, 1 - mouseW * 0.75 - reachW * 0.85);

    if (statusEl && root) {
      const nextText = sipW > 0.25
        ? 'COFFEE BREAK ☕ · DRAG TO ORBIT'
        : mouseW > 0.3
          ? 'USING MOUSE · DRAG TO ORBIT'
          : 'CODING LIVE · DRAG TO ORBIT';
      if (statusEl.textContent !== nextText) statusEl.textContent = nextText;
    }

    ws.keys.forEach((k, idx) => {
      const press = typingActive > 0.2 && Math.sin(elapsed * 14 + idx * 1.9) > 0.88 ? 0.006 * typingActive : 0;
      k.position.y = k.userData.baseY - press;
    });
    ws.sprites.forEach((sp) => {
      sp.position.y = sp.userData.baseY + Math.sin(elapsed * 1.5 + sp.userData.phase) * 0.035;
    });
    ws.motes.rotation.y = elapsed * 0.07;

    // Move wireless mouse gently when camera-facing Left hand uses it
    const mMoveX = Math.sin(elapsed * 2.8) * 0.038 * mouseW;
    const mMoveZ = Math.cos(elapsed * 2.3) * 0.022 * mouseW;
    ws.mouseGroup.position.set(0.30 + mMoveX, 0.752, 0.40 + mMoveZ);

    // Animate rising coffee steam wisps
    const stAttr = ws.steam.geometry.attributes.position;
    for (let i = 0; i < stAttr.count; i++) {
      const p = (ws.steamPhase[i] + elapsed * 0.48) % 1;
      stAttr.setXYZ(i, Math.sin(elapsed * 2.2 + i) * 0.016 * p, 0.055 + p * 0.16, Math.cos(elapsed * 1.8 + i) * 0.012 * p);
    }
    stAttr.needsUpdate = true;

    // Lift coffee mug smoothly from front-left desk (0.46) straight up to mouth (camera-facing!)
    const mugRestX = 0.46, mugRestY = 0.788, mugRestZ = 0.32;
    const mugSipX = 0.08, mugSipY = 1.24, mugSipZ = 0.18;
    ws.mugGroup.position.set(
      mugRestX + (mugSipX - mugRestX) * sipW,
      mugRestY + (mugSipY - mugRestY) * sipW,
      mugRestZ + (mugSipZ - mugRestZ) * sipW
    );
    ws.mugGroup.rotation.x = -0.56 * sipW;
    ws.mugGroup.rotation.z = 0.22 * sipW;

    if (root) {
      if (bones.Spine2) bones.Spine2.rotation.x = 0.05 + Math.sin(elapsed * 2.1) * 0.018 - sipW * 0.08;
      const tapL = Math.max(0, Math.sin(elapsed * 13.5)) * 0.020 * typingActive;
      const tapR = Math.max(0, Math.sin(elapsed * 13.5 + Math.PI)) * 0.020 * (1 - reachW * 0.4);
      const driftL = Math.sin(elapsed * 3.0) * 0.030 * typingActive;
      const driftR = Math.cos(elapsed * 2.7) * 0.030 * (1 - reachW * 0.4);

      // Camera-facing LEFT hand performs all 3 visible activities:
      // Keyboard Typing -> Wireless Mouse -> Lifting Coffee Mug to Mouth!
      const lKeyX = 0.095 + driftL, lKeyY = 0.788 + tapL, lKeyZ = 0.33;
      const lMouseX = 0.30 + mMoveX, lMouseY = 0.774 - (Math.sin(elapsed * 7.5) > 0.85 ? 0.006 : 0), lMouseZ = 0.39 + mMoveZ;
      const lMugX = 0.44, lMugY = 0.805, lMugZ = 0.31;
      const lSipX = 0.12, lSipY = 1.22, lSipZ = 0.20;

      let lTX = lKeyX + (lMouseX - lKeyX) * mouseW;
      let lTY = lKeyY + (lMouseY - lKeyY) * mouseW;
      let lTZ = lKeyZ + (lMouseZ - lKeyZ) * mouseW;

      const lGrabX = lTX + (lMugX - lTX) * reachW;
      const lGrabY = lTY + (lMugY - lTY) * reachW;
      const lGrabZ = lTZ + (lMugZ - lTZ) * reachW;

      lTX = lGrabX + (lSipX - lGrabX) * sipW;
      lTY = lGrabY + (lSipY - lGrabY) * sipW;
      lTZ = lGrabZ + (lSipZ - lGrabZ) * sipW;

      elbowL.set(0.24 + mouseW * 0.06 + reachW * 0.08 - sipW * 0.04, 0.83 + sipW * 0.14, 0.14 + mouseW * 0.02 - sipW * 0.04);
      wristL.set(lTX, lTY, lTZ);
      palmL.set(lTX - sipW * 0.04, lTY - 0.010 + sipW * 0.02, lTZ + 0.080 - sipW * 0.04);
      aimBone(bones.LeftArm, elbowL);
      aimBone(bones.LeftForeArm, wristL, worldRight);
      if (bones.LeftHand) aimBone(bones.LeftHand, palmL, worldRight);

      // Right hand stays casually typing/resting on the keyboard
      elbowR.set(-0.24, 0.83, 0.14);
      wristR.set(-0.095 + driftR, 0.788 + tapR, 0.33);
      palmR.set(-0.085 + driftR, 0.770 + tapR * 0.4, 0.43);
      aimBone(bones.RightArm, elbowR);
      aimBone(bones.RightForeArm, wristR, worldRight);
      if (bones.RightHand) aimBone(bones.RightHand, palmR, worldRight);

      ['Index', 'Middle', 'Ring'].forEach((fn, fi) => {
        const lCurl = reachW > 0.25 ? 0.92 : mouseW > 0.25 ? 0.54 : (0.42 + Math.sin(elapsed * 15 + fi * 1.4) * 0.22);
        const rCurl = 0.42 + Math.cos(elapsed * 15 + fi * 1.6) * 0.22;
        if (bones[`LeftHand${fn}1`]) bones[`LeftHand${fn}1`].rotation.x = lCurl;
        if (bones[`RightHand${fn}1`]) bones[`RightHand${fn}1`].rotation.x = rCurl;
      });

      if (bones.Neck) {
        bones.Neck.rotation.y = curLook.x * 0.20 - 0.10 + mouseW * 0.16 + reachW * 0.12;
        bones.Neck.rotation.x = 0.10 + curLook.y * 0.06 - sipW * 0.24;
      }
      if (bones.Head) {
        bones.Head.rotation.y = curLook.x * 0.42 - 0.16 + Math.sin(elapsed * 0.7) * 0.04 + mouseW * 0.22 + reachW * 0.18;
        bones.Head.rotation.x = 0.04 + curLook.y * 0.12 - sipW * 0.30;
      }
      if (blinkRig) blinkRig.updateBlink(elapsed, dt);
    }

    renderer.render(scene, camera);
  };

  animate();
}

initResumeWorkstation();
