import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/* =========================================================================
   YOGESH KUMAR — 3D DEVELOPER WORKSTATION (Dark Obsidian & Crimson Edition)
   Borderless, seated GLB character actively typing on a glowing mechanical
   keyboard with an animated crimson-themed code monitor visible to camera.
   ========================================================================= */

const MODEL_URL = './assets/model.glb?v=76';
const BASE_CAM_ANGLE = 2.08;
const MIN_CAM_ANGLE = 1.60;
const MAX_CAM_ANGLE = 2.58;
const CAM_DIST = 2.98;
const LOOK_AT = new THREE.Vector3(0.02, 0.78, 0.25);

const UP = new THREE.Vector3(0, 1, 0);
const tmpV1 = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpV4 = new THREE.Vector3();
const tmpM1 = new THREE.Matrix4();
const tmpQ1 = new THREE.Quaternion();
const tmpQ2 = new THREE.Quaternion();

const THEME = {
  bg: '#09090b',
  bgElev: '#121216',
  deskTop: 0x16171d,
  frame: 0x0b0c10,
  chair: 0x14151c,
  accent: '#ef4444',
  accentSoft: '#f87171',
  rimLight: '#e4e4e7'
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
    [['const ', '#f87171'], ['yogesh', '#fafafa'], [' = ', '#71717a'], ['"Full-Stack & AI"', '#fca5a5'], [';', '#71717a']],
    [['import ', '#f87171'], ['{ FastAPI, VisionAI }', '#fafafa'], [' from ', '#71717a'], ['"./core"', '#fca5a5']],
    [['async function ', '#f87171'], ['diagnose', '#fde047'], ['(leafImg) {', '#fafafa']],
    [['  const ', '#f87171'], ['res', '#fafafa'], [' = await api.post(', '#a1a1aa'], ['"/scan"', '#fca5a5'], [');', '#a1a1aa']],
    [['  return ', '#f87171'], ['res.ok', '#fafafa'], [' ? ', '#71717a'], ['"200 OK"', '#4ade80'], [' : ', '#71717a'], ['"RETRY"', '#f87171']],
    [['}', '#fafafa']],
    [['// 50+ REST ENDPOINTS · 38 CROPS · SQL', '#f87171']]
  ];

  const totalChars = lines.reduce(
    (sum, segs) => sum + segs.reduce((s, p) => s + p[0].length, 0),
    0
  );

  let tick = 0;
  const redraw = () => {
    tick++;
    ctx.fillStyle = THEME.bg;
    ctx.fillRect(0, 0, c.width, c.height);

    // Subtle crimson top glow inside monitor
    const screenGrad = ctx.createRadialGradient(256, 0, 10, 256, 40, 280);
    screenGrad.addColorStop(0, 'rgba(239, 68, 68, 0.22)');
    screenGrad.addColorStop(1, 'rgba(9, 9, 11, 0)');
    ctx.fillStyle = screenGrad;
    ctx.fillRect(0, 0, c.width, c.height);

    // Window header
    ctx.fillStyle = THEME.bgElev;
    ctx.fillRect(0, 0, c.width, 34);
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(18, 17, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(35, 17, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#52525b'; ctx.beginPath(); ctx.arc(52, 17, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '600 13px monospace';
    ctx.fillText('yogesh.dev — server.py', 74, 21);

    const visibleChars = Math.min(totalChars, (tick * 2) % (totalChars + 55));
    let drawn = 0;
    ctx.font = '500 15px monospace';

    lines.forEach((segs, row) => {
      let x = 28;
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

    // Blinking crimson caret
    if (Math.floor(tick / 14) % 2 === 0) {
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(28, 266, 10, 17);
    }

    tex.needsUpdate = true;
  };

  redraw();
  return { tex, redraw };
}

function buildWorkstation() {
  const group = new THREE.Group();

  const deskMat = new THREE.MeshStandardMaterial({
    color: THEME.deskTop,
    roughness: 0.42,
    metalness: 0.25
  });
  const frameMat = new THREE.MeshStandardMaterial({
    color: THEME.frame,
    roughness: 0.34,
    metalness: 0.78
  });
  const chairMat = new THREE.MeshStandardMaterial({
    color: THEME.chair,
    roughness: 0.56,
    metalness: 0.22
  });
  const monitorMat = new THREE.MeshStandardMaterial({
    color: 0x111115,
    emissive: new THREE.Color(THEME.accent),
    emissiveIntensity: 0.14,
    roughness: 0.38,
    metalness: 0.45
  });
  const accentGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(THEME.accent),
    transparent: true,
    opacity: 0.85
  });

  // Subtle floor shadow disc so character feels grounded on obsidian background
  const floorC = document.createElement('canvas');
  floorC.width = 256;
  floorC.height = 256;
  const fCtx = floorC.getContext('2d');
  const fg = fCtx.createRadialGradient(128, 128, 16, 128, 128, 122);
  fg.addColorStop(0, 'rgba(239, 68, 68, 0.24)');
  fg.addColorStop(0.45, 'rgba(239, 68, 68, 0.06)');
  fg.addColorStop(1, 'rgba(9, 9, 11, 0)');
  fCtx.fillStyle = fg;
  fCtx.fillRect(0, 0, 256, 256);
  const floorDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(floorC),
      transparent: true,
      depthWrite: false
    })
  );
  floorDisc.rotation.x = -Math.PI / 2;
  floorDisc.position.set(0, 0.005, 0.26);
  group.add(floorDisc);

  // Studio Desk
  const top = new THREE.Mesh(createRoundedSlab(1.22, 0.042, 0.66, 0.032), deskMat);
  top.position.set(0, 0.72, 0.56);
  group.add(top);

  // Sleek crimson LED edge strips along front & back of desk
  const edgeFront = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.007, 0.008), accentGlowMat);
  edgeFront.position.set(0, 0.72, 0.232);
  group.add(edgeFront);

  const edgeBack = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.006, 0.008), accentGlowMat);
  edgeBack.position.set(0, 0.72, 0.888);
  group.add(edgeBack);

  const legGeo = new THREE.BoxGeometry(0.038, 0.71, 0.038);
  [[-0.51, 0.29], [0.51, 0.29], [-0.51, 0.82], [0.51, 0.82]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, frameMat);
    leg.position.set(lx, 0.355, lz);
    group.add(leg);
  });
  [-0.51, 0.51].forEach((lx) => {
    const footBar = new THREE.Mesh(createRoundedSlab(0.048, 0.02, 0.6, 0.01), frameMat);
    footBar.position.set(lx, 0.01, 0.555);
    group.add(footBar);
  });

  // Rounded Ergonomic Studio Chair with thin crimson trim
  const seat = new THREE.Mesh(createRoundedSlab(0.46, 0.064, 0.44, 0.09), chairMat);
  seat.position.set(0, 0.47, -0.04);
  group.add(seat);

  const back = new THREE.Mesh(createVerticalRoundedSlab(0.40, 0.46, 0.048, 0.09), chairMat);
  back.position.set(0, 0.78, -0.25);
  back.rotation.x = -0.10;
  group.add(back);

  const chairTrim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.008, 0.012), accentGlowMat);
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

  // Ultrawide-style Monitor Stand & Tilted Bezel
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

  monitorGroup.add(new THREE.Mesh(createVerticalRoundedSlab(0.78, 0.44, 0.028, 0.026), monitorMat));

  // Soft crimson ambient backlight directly behind bezel (same tilt — no clipping!)
  const glowC = document.createElement('canvas');
  glowC.width = 128;
  glowC.height = 128;
  const gCtx = glowC.getContext('2d');
  const rg = gCtx.createRadialGradient(64, 64, 6, 64, 64, 62);
  rg.addColorStop(0, 'rgba(255, 255, 255, 0.60)');
  rg.addColorStop(0.55, 'rgba(255, 255, 255, 0.18)');
  rg.addColorStop(1, 'rgba(255, 255, 255, 0)');
  gCtx.fillStyle = rg;
  gCtx.fillRect(0, 0, 128, 128);
  const backGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.98, 0.58),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(THEME.accent),
      map: new THREE.CanvasTexture(glowC),
      transparent: true,
      opacity: 0.48,
      depthWrite: false
    })
  );
  backGlow.position.set(0, 0, 0.024);
  monitorGroup.add(backGlow);

  // Live Animated Code Screen facing camera/character
  const screenObj = createCodeScreenTexture();
  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.73, 0.40),
    new THREE.MeshBasicMaterial({ map: screenObj.tex })
  );
  screenMesh.position.set(0, 0, -0.017);
  screenMesh.rotation.y = Math.PI;
  monitorGroup.add(screenMesh);

  // Matte obsidian desk mat with subtle crimson edge accent
  const deskPad = new THREE.Mesh(
    createRoundedSlab(0.84, 0.005, 0.34, 0.025),
    new THREE.MeshStandardMaterial({ color: 0x0d0e13, roughness: 0.88, metalness: 0.05 })
  );
  deskPad.position.set(0.03, 0.742, 0.42);
  group.add(deskPad);

  // Sleek wireless mouse on right side of desk mat
  const mouseBody = new THREE.Mesh(
    createRoundedSlab(0.056, 0.024, 0.095, 0.026),
    new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.32, metalness: 0.45 })
  );
  mouseBody.position.set(0.30, 0.752, 0.40);
  group.add(mouseBody);
  const mouseScroll = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.008, 0.018), accentGlowMat);
  mouseScroll.position.set(0.30, 0.764, 0.42);
  group.add(mouseScroll);

  // Minimalist dark studio coffee mug on left side of desk
  const mugMat = new THREE.MeshStandardMaterial({ color: 0x1f1f24, roughness: 0.38, metalness: 0.15 });
  const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.078, 18), mugMat);
  mugBody.position.set(-0.42, 0.781, 0.42);
  group.add(mugBody);
  const mugRim = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.003, 8, 20), accentGlowMat);
  mugRim.rotation.x = Math.PI / 2;
  mugRim.position.set(-0.42, 0.82, 0.42);
  group.add(mugRim);
  const mugCoffee = new THREE.Mesh(
    new THREE.CircleGeometry(0.027, 16),
    new THREE.MeshBasicMaterial({ color: 0x3b1d12 })
  );
  mugCoffee.rotation.x = -Math.PI / 2;
  mugCoffee.position.set(-0.42, 0.816, 0.42);
  group.add(mugCoffee);

  // Gentle floating crimson ambient motes around the workstation
  const moteCount = 26;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = 0.65 + Math.random() * 0.85;
    motePos[i * 3] = Math.cos(a) * rad;
    motePos[i * 3 + 1] = 0.25 + Math.random() * 1.45;
    motePos[i * 3 + 2] = 0.2 + Math.sin(a) * rad;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const motePoints = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      color: 0xf87171,
      size: 0.026,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    })
  );
  group.add(motePoints);

  // Mechanical Keyboard with crimson underglow
  const kbBase = new THREE.Mesh(createRoundedSlab(0.39, 0.018, 0.14, 0.014), frameMat);
  kbBase.position.set(0, 0.750, 0.39);
  kbBase.rotation.x = 0.06;
  group.add(kbBase);

  const kbGlow = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.007, 0.148), accentGlowMat);
  kbGlow.position.set(0, 0.742, 0.39);
  group.add(kbGlow);

  const keys = [];
  const keyGeo = new THREE.BoxGeometry(0.023, 0.013, 0.021);
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.42, metalness: 0.2 });
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 10; col++) {
      const k = new THREE.Mesh(keyGeo, keyMat);
      k.position.set(-0.145 + col * 0.032, 0.765 - row * 0.002, 0.35 + row * 0.032);
      k.userData.baseY = k.position.y;
      group.add(k);
      keys.push(k);
    }
  }

  return { group, keys, screenObj, motePoints };
}

function createBlinkRig(headBone, skinHex = '#9a6852') {
  if (!headBone) return { updateBlink: () => {} };
  const lidMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(skinHex),
    roughness: 0.62,
    metalness: 0.04
  });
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
      if (o.isMesh && /body/i.test(o.name) && o.material?.map?.image) {
        bodyTex = o.material.map.image;
      }
    });
    if (!bodyTex) return '#9a6852';
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.drawImage(bodyTex, 0, 0, 32, 32);
    const p = ctx.getImageData(12, 8, 1, 1).data;
    if (p[0] > 70 && p[0] > p[2]) {
      return `#${[p[0], p[1], p[2]].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
    }
  } catch (_) {}
  return '#9a6852';
}

function initHero3D() {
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
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (_) {
    if (statusEl) statusEl.hidden = true;
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(
    Math.sin(BASE_CAM_ANGLE) * CAM_DIST,
    1.28,
    Math.cos(BASE_CAM_ANGLE) * CAM_DIST + 0.12
  );
  camera.lookAt(LOOK_AT);

  // Studio Three-Point + Crimson Rim Lighting
  scene.add(new THREE.HemisphereLight(0xf4f4f5, 0x09090b, 0.96));

  const keyLight = new THREE.DirectionalLight(0xfff5ec, 1.85);
  keyLight.position.set(1.4, 2.7, 2.4);
  scene.add(keyLight);

  const crimsonRim = new THREE.DirectionalLight(new THREE.Color(THEME.accent), 1.65);
  crimsonRim.position.set(-2.4, 2.0, -1.0);
  scene.add(crimsonRim);

  const coolRim = new THREE.DirectionalLight(new THREE.Color(THEME.rimLight), 1.35);
  coolRim.position.set(2.3, 2.1, -0.8);
  scene.add(coolRim);

  const monitorLight = new THREE.PointLight(new THREE.Color(THEME.accent), 0.95, 3.2);
  monitorLight.position.set(0, 1.1, 0.62);
  scene.add(monitorLight);

  const ws = buildWorkstation();
  scene.add(ws.group);

  const resize = () => {
    const r = stage.getBoundingClientRect();
    const w = Math.max(1, r.width);
    const h = Math.max(1, r.height);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const targetLook = { x: 0, y: 0 };
  const curLook = { x: 0, y: 0 };
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      targetLook.x = Math.max(-1, Math.min(1, (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1));
      targetLook.y = Math.max(-1, Math.min(1, (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1));
    },
    { passive: true }
  );

  // Horizontal drag orbit (touch-safe, never hijacks vertical scroll)
  let targetAngle = BASE_CAM_ANGLE;
  let curAngle = BASE_CAM_ANGLE;
  let dragging = false;
  let dragLocked = false;
  let startX = 0;
  let startY = 0;
  let startAngle = BASE_CAM_ANGLE;

  stage.addEventListener(
    'pointerdown',
    (e) => {
      dragging = true;
      dragLocked = e.pointerType !== 'touch';
      startX = e.clientX;
      startY = e.clientY;
      startAngle = targetAngle;
      if (dragLocked) stage.setPointerCapture?.(e.pointerId);
    },
    { passive: true }
  );
  stage.addEventListener(
    'pointermove',
    (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!dragLocked) {
        if (Math.hypot(dx, dy) < 8) return;
        if (Math.abs(dy) >= Math.abs(dx)) {
          dragging = false;
          return;
        }
        dragLocked = true;
      }
      targetAngle = Math.max(MIN_CAM_ANGLE, Math.min(MAX_CAM_ANGLE, startAngle + dx * 0.005));
    },
    { passive: true }
  );
  const endDrag = () => {
    dragging = false;
    dragLocked = false;
  };
  stage.addEventListener('pointerup', endDrag, { passive: true });
  stage.addEventListener('pointercancel', endDrag, { passive: true });

  let inView = true;
  let scrollProgress = 0;
  let smoothScroll = 0;
  const updateScroll = () => {
    const vh = Math.max(1, window.innerHeight);
    scrollProgress = Math.max(0, Math.min(1, window.scrollY / (vh * 0.95)));
  };
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (ents) => {
        inView = ents[0].isIntersecting;
      },
      { rootMargin: '120px 0px' }
    ).observe(stage);
  }

  let root = null;
  const bones = {};
  let blinkRig = null;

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

      // Seated torso pose on ergonomic chair
      if (bones.Hips) {
        bones.Hips.position.set(0, 0.565 / scale, -0.045 / scale);
        bones.Hips.rotation.set(0.04, 0, 0);
      }
      if (bones.Spine) bones.Spine.rotation.set(0.06, 0, 0);
      if (bones.Spine1) bones.Spine1.rotation.set(0.06, 0, 0);
      if (bones.Spine2) bones.Spine2.rotation.set(0.05, 0, 0);

      // Clean seated legs: knees forward under desk, shins straight down to floor
      const legPole = new THREE.Vector3(-1, 0, 0);
      aimBone(bones.LeftUpLeg, new THREE.Vector3(0.11, 0.535, 0.30), legPole);
      aimBone(bones.LeftLeg, new THREE.Vector3(0.11, 0.085, 0.34), legPole);
      aimBone(bones.RightUpLeg, new THREE.Vector3(-0.11, 0.535, 0.30), legPole);
      aimBone(bones.RightLeg, new THREE.Vector3(-0.11, 0.085, 0.34), legPole);

      stage.classList.add('is-glb-ready');
      if (statusEl) statusEl.textContent = 'Live 3D · Drag to orbit';
    },
    (xhr) => {
      if (xhr.total && statusEl) {
        const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
        statusEl.textContent = `Loading 3D · ${pct}%`;
      }
    },
    () => {
      if (statusEl) statusEl.hidden = true;
    }
  );

  const worldRight = new THREE.Vector3(1, 0, 0);
  const elbowL = new THREE.Vector3();
  const wristL = new THREE.Vector3();
  const palmL = new THREE.Vector3();
  const elbowR = new THREE.Vector3();
  const wristR = new THREE.Vector3();
  const palmR = new THREE.Vector3();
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
      targetAngle = Math.max(
        MIN_CAM_ANGLE,
        Math.min(MAX_CAM_ANGLE, BASE_CAM_ANGLE + curLook.x * 0.28 + smoothScroll * 0.42)
      );
    }
    curAngle += (targetAngle - curAngle) * 0.08;

    const dynDist = CAM_DIST - smoothScroll * 0.36;
    const dynY = 1.28 + curLook.y * -0.05 + smoothScroll * 0.22;
    camera.position.set(
      Math.sin(curAngle) * dynDist,
      dynY,
      Math.cos(curAngle) * dynDist + 0.12
    );
    camera.lookAt(LOOK_AT.x, LOOK_AT.y + smoothScroll * 0.06, LOOK_AT.z);

    if (frameCounter % 3 === 0) ws.screenObj.redraw();
    if (ws.motePoints) {
      ws.motePoints.rotation.y = elapsed * 0.08;
      ws.motePoints.position.y = Math.sin(elapsed * 0.7) * 0.03;
    }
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
        bones.Neck.rotation.y = curLook.x * 0.20 - 0.10 + Math.sin(elapsed * 0.9) * 0.035;
        bones.Neck.rotation.x = 0.10 + curLook.y * 0.06 + Math.cos(elapsed * 1.1) * 0.018;
      }
      if (bones.Head) {
        bones.Head.rotation.y = curLook.x * 0.42 - 0.16 + Math.sin(elapsed * 0.7) * 0.05;
        bones.Head.rotation.x = 0.04 + curLook.y * 0.12 + Math.sin(elapsed * 1.3) * 0.025;
      }

      if (blinkRig) blinkRig.updateBlink(elapsed, dt);
    }

    renderer.render(scene, camera);
  };

  animate();
}

initHero3D();
