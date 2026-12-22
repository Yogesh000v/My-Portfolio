import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LIME = 0xc8ff00;
const GREY = 0x525866;
const FAINT = 0x262932;
const MODEL_URL = './assets/model.glb?v=72';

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

function createCodeScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 300;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const lines = [
    ['const ', 'lime', 'req', 'ink', ' = await fetch("/yogesh");', 'muted'],
    ['import ', 'lime', 'FastAPI, Vision', 'warm', ' from "./core";', 'muted'],
    ['async function ', 'lime', 'dispatch', 'ink', '(payload) {', 'ink'],
    ['  return ', 'lime', 'await db.query', 'warm', '("SQL");', 'ink'],
    ['}', 'ink'],
    ['// HTTP 200 OK · FOLLOW THE REQUEST', 'lime']
  ];

  let tick = 0;
  const redraw = () => {
    tick++;
    ctx.fillStyle = '#0a0b0d';
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.fillStyle = '#111318';
    ctx.fillRect(0, 0, c.width, 32);
    ctx.fillStyle = '#9ca3af';
    ctx.font = '600 13px monospace';
    ctx.fillText('yogesh.os — packet-dispatch.py', 18, 20);

    ctx.fillStyle = '#c8ff00';
    ctx.fillRect(0, 32, c.width, 2);

    const colMap = { lime: '#c8ff00', ink: '#f3f3ef', muted: '#9ca3af', warm: '#fde68a' };
    ctx.font = '600 16px monospace';
    const progress = (tick % 120) / 120;
    const totalChars = Math.floor(progress * 210) + 55;
    let drawn = 0;

    lines.forEach((segs, row) => {
      const y = 72 + row * 32;
      let x = 20;
      for (let s = 0; s < segs.length; s += 2) {
        if (drawn >= totalChars) break;
        const txt = segs[s];
        const slice = txt.slice(0, Math.max(0, totalChars - drawn));
        ctx.fillStyle = colMap[segs[s + 1]] || '#f3f3ef';
        ctx.fillText(slice, x + 8, y);
        x += ctx.measureText(slice).width;
        drawn += txt.length;
      }
    });

    if (Math.floor(tick / 15) % 2 === 0) {
      ctx.fillStyle = '#c8ff00';
      ctx.fillRect(28, 258, 10, 18);
    }
    tex.needsUpdate = true;
  };
  redraw();
  return { tex, redraw };
}

function buildWorkstation() {
  const group = new THREE.Group();
  const deskMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.48, metalness: 0.1 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.36, metalness: 0.72 });
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x1b1f27, roughness: 0.56, metalness: 0.2 });
  const monitorMat = new THREE.MeshStandardMaterial({
    color: 0x14171f,
    emissive: new THREE.Color(LIME),
    emissiveIntensity: 0.1,
    roughness: 0.42,
    metalness: 0.28
  });
  const limeMat = new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0.85 });

  const top = new THREE.Mesh(createRoundedSlab(1.18, 0.04, 0.64, 0.03), deskMat);
  top.position.set(0, 0.72, 0.56);
  group.add(top);

  const edgeStrip = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.008, 0.008), limeMat);
  edgeStrip.position.set(0, 0.72, 0.242);
  group.add(edgeStrip);

  const legGeo = new THREE.BoxGeometry(0.038, 0.71, 0.038);
  [[-0.50, 0.30], [0.50, 0.30], [-0.50, 0.80], [0.50, 0.80]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, frameMat);
    leg.position.set(lx, 0.355, lz);
    group.add(leg);
  });

  const seat = new THREE.Mesh(createRoundedSlab(0.46, 0.064, 0.44, 0.08), chairMat);
  seat.position.set(0, 0.47, -0.04);
  group.add(seat);

  const back = new THREE.Mesh(createVerticalRoundedSlab(0.40, 0.46, 0.048, 0.08), chairMat);
  back.position.set(0, 0.78, -0.25);
  back.rotation.x = -0.10;
  group.add(back);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.42, 16), frameMat);
  stem.position.set(0, 0.24, -0.06);
  group.add(stem);

  for (let s = 0; s < 5; s++) {
    const a = (s / 5) * Math.PI * 2;
    const spoke = new THREE.Mesh(createRoundedSlab(0.034, 0.02, 0.23, 0.012), frameMat);
    spoke.position.set(Math.sin(a) * 0.11, 0.035, -0.06 + Math.cos(a) * 0.11);
    spoke.rotation.y = a;
    group.add(spoke);
  }

  const monStand = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.04), frameMat);
  monStand.position.set(0, 0.84, 0.72);
  group.add(monStand);

  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(0, 1.07, 0.69);
  monitorGroup.rotation.x = -0.05;
  group.add(monitorGroup);

  monitorGroup.add(new THREE.Mesh(createVerticalRoundedSlab(0.76, 0.43, 0.028, 0.025), monitorMat));

  const screenObj = createCodeScreenTexture();
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.71, 0.39), new THREE.MeshBasicMaterial({ map: screenObj.tex }));
  screenMesh.position.set(0, 0, -0.017);
  screenMesh.rotation.y = Math.PI;
  monitorGroup.add(screenMesh);

  const kbBase = new THREE.Mesh(createRoundedSlab(0.38, 0.018, 0.14, 0.014), frameMat);
  kbBase.position.set(0, 0.750, 0.39);
  kbBase.rotation.x = 0.06;
  group.add(kbBase);

  const kbGlow = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.007, 0.145), limeMat);
  kbGlow.position.set(0, 0.742, 0.39);
  group.add(kbGlow);

  const keys = [];
  const keyGeo = new THREE.BoxGeometry(0.023, 0.013, 0.021);
  const keyMat = new THREE.MeshStandardMaterial({ color: 0xf3f3ef, roughness: 0.42 });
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
  const lidGeo = new THREE.SphereGeometry(0.014, 12, 8, 0, Math.PI, 0, Math.PI * 0.55);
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

function createTextScatterData(isMobile) {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = 180;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 84px sans-serif';
  ctx.fillText('YOGESH', 240, 62);
  ctx.font = '700 68px sans-serif';
  ctx.fillText('KUMAR', 240, 134);

  const img = ctx.getImageData(0, 0, c.width, c.height).data;
  const pts = [];
  const step = isMobile ? 7 : 5;
  for (let y = 0; y < c.height; y += step) {
    for (let x = 0; x < c.width; x += step) {
      if (img[(y * c.width + x) * 4 + 3] > 140) {
        pts.push(
          ((x - c.width * 0.5) / c.width) * 7.2,
          ((c.height * 0.5 - y) / c.height) * 2.6,
          (Math.random() - 0.5) * 0.35
        );
      }
    }
  }
  return new Float32Array(pts);
}

function createLeafGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -1.65);
  shape.bezierCurveTo(1.15, -0.95, 1.32, 0.45, 0, 1.65);
  shape.bezierCurveTo(-1.32, 0.45, -1.15, -0.95, 0, -1.65);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2,
    curveSegments: 10
  });
  geo.center();
  return geo;
}

function initFollowTheRequest3D() {
  const canvas = document.getElementById('requestCanvas');
  const charSlot = document.getElementById('heroCharSlot');
  const charStatus = document.getElementById('heroCharStatus');
  if (!canvas) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('is-static');
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (_) {
    document.documentElement.classList.add('is-static');
    return;
  }
  if (!renderer.getContext()) {
    document.documentElement.classList.add('is-static');
    return;
  }

  const isMobile = window.innerWidth < 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0b0d, 0.018);

  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 160);
  camera.position.set(0, 0.35, 8);

  // Architectural floor & ceiling rails
  const grid = new THREE.GridHelper(320, isMobile ? 36 : 64, GREY, FAINT);
  grid.position.set(0, -3.4, -70);
  grid.scale.set(0.35, 1, 1);
  scene.add(grid);

  const ceilingGrid = new THREE.GridHelper(320, isMobile ? 32 : 52, FAINT, FAINT);
  ceilingGrid.position.set(0, 4.6, -70);
  ceilingGrid.scale.set(0.35, 1, 1);
  scene.add(ceilingGrid);

  // Lighting for Scene 1 3D Developer Workstation
  scene.add(new THREE.HemisphereLight(0xf3f3ef, 0x0a0b0d, 1.05));
  const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.85);
  keyLight.position.set(4, 6, 6);
  scene.add(keyLight);

  const limeRim = new THREE.DirectionalLight(LIME, 1.75);
  limeRim.position.set(-3.5, 4, 1);
  scene.add(limeRim);

  const softRim = new THREE.DirectionalLight(0xf3f3ef, 1.35);
  softRim.position.set(3.5, 3, -2);
  scene.add(softRim);

  // =========================================================================
  // SCENE 1 CHARACTER + WORKSTATION (SYNCED TO LEFT #heroCharSlot AT z = 0.4)
  // =========================================================================
  const charRootGroup = new THREE.Group();
  charRootGroup.position.set(-2.0, -1.0, 0.4);
  charRootGroup.rotation.y = 1.98;
  scene.add(charRootGroup);

  const ws = buildWorkstation();
  charRootGroup.add(ws.group);

  let avatarModel = null;
  let avatarScale = 1;
  const bones = {};
  let blinkRig = null;

  const slotPos = new THREE.Vector3(-2.0, -1.0, 0.4);
  let slotScale = 1.65;

  const poseSeatedLegs = () => {
    if (!avatarModel || !bones.LeftUpLeg || !bones.RightUpLeg) return;
    charRootGroup.position.copy(slotPos);
    charRootGroup.scale.setScalar(slotScale);
    charRootGroup.rotation.y = 1.98;
    charRootGroup.updateWorldMatrix(true, true);

    const legPoleW = new THREE.Vector3(-1, 0, 0).transformDirection(charRootGroup.matrixWorld).normalize();
    const lKnee = new THREE.Vector3(0.11, 0.535, 0.30).applyMatrix4(charRootGroup.matrixWorld);
    const lAnkle = new THREE.Vector3(0.11, 0.085, 0.34).applyMatrix4(charRootGroup.matrixWorld);
    const rKnee = new THREE.Vector3(-0.11, 0.535, 0.30).applyMatrix4(charRootGroup.matrixWorld);
    const rAnkle = new THREE.Vector3(-0.11, 0.085, 0.34).applyMatrix4(charRootGroup.matrixWorld);

    aimBone(bones.LeftUpLeg, lKnee, legPoleW);
    aimBone(bones.LeftLeg, lAnkle, legPoleW);
    aimBone(bones.RightUpLeg, rKnee, legPoleW);
    aimBone(bones.RightLeg, rAnkle, legPoleW);
  };

  if (charStatus) charStatus.textContent = 'LOADING 3D...';
  const gltfLoader = new GLTFLoader();
  gltfLoader.load(
    MODEL_URL,
    (gltf) => {
      avatarModel = gltf.scene;
      const box = new THREE.Box3().setFromObject(avatarModel);
      const size = box.getSize(new THREE.Vector3());
      avatarScale = 1.66 / Math.max(0.01, size.y);
      avatarModel.scale.setScalar(avatarScale);
      avatarModel.traverse((o) => {
        if (o.isMesh) o.frustumCulled = false;
        if (o.isBone) bones[o.name] = o;
      });
      charRootGroup.add(avatarModel);

      const skinHex = sampleAvatarSkinColor(avatarModel);
      blinkRig = createBlinkRig(bones.Head, skinHex);

      if (bones.Hips) {
        bones.Hips.position.set(0, 0.565 / avatarScale, -0.045 / avatarScale);
        bones.Hips.rotation.set(0.04, 0, 0);
      }
      if (bones.Spine) bones.Spine.rotation.set(0.06, 0, 0);
      if (bones.Spine1) bones.Spine1.rotation.set(0.06, 0, 0);
      if (bones.Spine2) bones.Spine2.rotation.set(0.05, 0, 0);

      syncHeroSlot();
      poseSeatedLegs();

      charSlot?.classList.add('is-glb-ready');
      if (charStatus) charStatus.textContent = '3D LIVE · CODING';
    },
    (xhr) => {
      if (xhr.total && charStatus) {
        charStatus.textContent = `LOADING 3D · ${Math.min(99, Math.round((xhr.loaded / xhr.total) * 100))}%`;
      }
    },
    () => {
      if (charStatus) charStatus.textContent = 'STATIC PREVIEW';
    }
  );

  // =========================================================================
  // THE GLOWING DATA PACKET
  // =========================================================================
  const packetGroup = new THREE.Group();
  const packetCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    new THREE.MeshBasicMaterial({ color: LIME })
  );
  const packetWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(0.58, 0.58, 0.58)),
    new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.9 })
  );
  const packetRing = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(
      Array.from({ length: 32 }, (_, i) => {
        const a = (i / 32) * Math.PI * 2;
        return new THREE.Vector3(Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0);
      })
    ),
    new THREE.LineBasicMaterial({ color: 0xf3f3ef, transparent: true, opacity: 0.55 })
  );
  packetGroup.add(packetCore, packetWire, packetRing);
  packetGroup.position.set(0, 0, -2.5);
  scene.add(packetGroup);

  // =========================================================================
  // SCENE 1 (z = 0): HERO NAME PARTICLES BREAK INTO PACKET
  // =========================================================================
  const heroBase = createTextScatterData(isMobile);
  const heroCount = heroBase.length / 3;
  const heroPos = new Float32Array(heroBase);
  const heroDirs = new Float32Array(heroBase.length);
  for (let i = 0; i < heroCount; i++) {
    const ix = i * 3;
    heroDirs[ix] = heroBase[ix] * 0.55 + (Math.random() - 0.5) * 3.5;
    heroDirs[ix + 1] = heroBase[ix + 1] * 0.65 + (Math.random() - 0.5) * 2.5;
    heroDirs[ix + 2] = -4 - Math.random() * 10;
  }
  const heroGeo = new THREE.BufferGeometry();
  heroGeo.setAttribute('position', new THREE.BufferAttribute(heroPos, 3));
  const heroMat = new THREE.PointsMaterial({
    color: LIME,
    size: isMobile ? 0.08 : 0.06,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const heroParticles = new THREE.Points(heroGeo, heroMat);
  heroParticles.position.set(isMobile ? 0 : 1.9, 0.45, -1.2);
  scene.add(heroParticles);

  // =========================================================================
  // SCENE 2 (z = -20): FRONTEND UI LAYERS -> GIANT BROWSER
  // =========================================================================
  const browserGroup = new THREE.Group();
  browserGroup.position.set(isMobile ? 0 : 1.75, 0, -20);
  scene.add(browserGroup);

  const uiLayers = [];
  const layerSpecs = [
    { w: 3.8, h: 2.5, start: [-1.4, 0.6, 3.4], end: [0, 0, 0], col: LIME },
    { w: 3.5, h: 0.34, start: [1.5, 1.3, 2.0], end: [0, 0.92, 0.14], col: 0xf3f3ef },
    { w: 1.0, h: 1.55, start: [-1.8, -0.7, -2.4], end: [-1.15, -0.22, 0.24], col: GREY },
    { w: 2.35, h: 1.55, start: [1.7, -0.8, -3.5], end: [0.58, -0.22, 0.32], col: LIME }
  ];
  layerSpecs.forEach((sp) => {
    const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(sp.w, sp.h, 0.04));
    const mat = new THREE.LineBasicMaterial({ color: sp.col, transparent: true, opacity: 0 });
    const mesh = new THREE.LineSegments(edges, mat);
    mesh.position.set(...sp.start);
    browserGroup.add(mesh);
    uiLayers.push({ mesh, mat, start: sp.start, end: sp.end });
  });

  // =========================================================================
  // SCENE 3 (z = -40): BACKEND TUNNEL OF AUTH & FASTAPI GATES
  // =========================================================================
  const backendGroup = new THREE.Group();
  scene.add(backendGroup);
  const gates = [];
  [-33, -37.5, -42, -46.5].forEach((gz, gi) => {
    const mat = new THREE.LineBasicMaterial({ color: GREY, transparent: true, opacity: 0.72 });
    const outer = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(4.4 - gi * 0.2, 3.2 - gi * 0.15, 0.22)), mat);
    outer.position.set(isMobile ? 0 : -1.2, 0, gz);
    backendGroup.add(outer);
    gates.push({ mesh: outer, mat, z: gz });
  });

  // =========================================================================
  // SCENE 4 (z = -60): AI VISION ROTATING LEAF + SCAN PLANE
  // =========================================================================
  const aiGroup = new THREE.Group();
  aiGroup.position.set(isMobile ? 0 : 1.75, 0, -60);
  scene.add(aiGroup);

  const leafMesh = new THREE.LineSegments(
    new THREE.WireframeGeometry(createLeafGeometry()),
    new THREE.LineBasicMaterial({ color: 0x9ca3af, transparent: true, opacity: 0.72 })
  );
  aiGroup.add(leafMesh);

  const scanGroup = new THREE.Group();
  const scanFrame = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(2.8, 0.04, 1.8)),
    new THREE.LineBasicMaterial({ color: LIME })
  );
  const scanPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.75, 1.75),
    new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
  );
  scanPlane.rotation.x = Math.PI * 0.5;
  scanGroup.add(scanFrame, scanPlane);
  aiGroup.add(scanGroup);

  // =========================================================================
  // SCENE 5 (z = -80): DATA TABLES & 3D BAR CHARTS
  // =========================================================================
  const dataGroup = new THREE.Group();
  dataGroup.position.set(isMobile ? 0 : -1.7, -1.2, -80);
  scene.add(dataGroup);

  const chartBars = [];
  [1.4, 2.5, 1.85, 3.1, 2.2, 2.85].forEach((h, bi) => {
    const barGeo = new THREE.BoxGeometry(0.42, 1, 0.42);
    barGeo.translate(0, 0.5, 0);
    const mat = new THREE.LineBasicMaterial({ color: bi % 2 === 1 ? LIME : 0x9ca3af, transparent: true, opacity: 0.88 });
    const bar = new THREE.LineSegments(new THREE.EdgesGeometry(barGeo), mat);
    bar.position.set(-1.35 + bi * 0.54, 0, (bi % 2) * 0.55 - 0.25);
    bar.scale.y = 0.05;
    dataGroup.add(bar);
    chartBars.push({ bar, targetH: h });
  });

  // =========================================================================
  // SCENE 6 (z = -100 .. -116): PROJECT CASE STUDY FRAMES
  // =========================================================================
  [-100, -108, -116].forEach((pz) => {
    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(7.2, 4.2, 0.06)),
      new THREE.LineBasicMaterial({ color: GREY, transparent: true, opacity: 0.22 })
    );
    frame.position.set(0, 0.2, pz);
    scene.add(frame);
  });

  // =========================================================================
  // SCENE 7 (z = -125 .. -132): SERVER-LOG TIMELINE MILESTONES
  // =========================================================================
  const milestonePlates = [];
  [-125, -128.5, -132].forEach((mz, mi) => {
    const mat = new THREE.LineBasicMaterial({ color: GREY, transparent: true, opacity: 0.7 });
    const plate = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.6, 0.65, 0.08)), mat);
    plate.position.set(mi % 2 === 0 ? -1.8 : 1.8, -2.5, mz);
    scene.add(plate);
    milestonePlates.push({ mesh: plate, mat, targetY: -0.2 + mi * 0.45 });
  });

  // =========================================================================
  // SCENE 8 (z = -142): ENVELOPE FOLDS & OPENS ("200 OK, LET'S TALK")
  // =========================================================================
  const envGroup = new THREE.Group();
  envGroup.position.set(isMobile ? 0 : 1.85, -0.1, -142);
  scene.add(envGroup);

  const envBody = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(3.2, 2.0, 0.14)),
    new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.9 })
  );
  const envFlapPivot = new THREE.Group();
  envFlapPivot.position.set(0, 1.0, 0.07);
  const flapGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-1.6, 0, 0),
    new THREE.Vector3(0, -1.05, 0),
    new THREE.Vector3(1.6, 0, 0),
    new THREE.Vector3(-1.6, 0, 0)
  ]);
  const envFlap = new THREE.Line(flapGeo, new THREE.LineBasicMaterial({ color: 0xf3f3ef }));
  envFlapPivot.add(envFlap);
  envGroup.add(envBody, envFlapPivot);

  // =========================================================================
  // SYNC #heroCharSlot DOM POSITION TO 3D WORKSTATION COORDINATES
  // =========================================================================
  function syncHeroSlot() {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    if (charSlot) {
      const sr = charSlot.getBoundingClientRect();
      const sy = sr.top + window.scrollY;
      const dist = 8 - 0.4;
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const worldH = 2 * Math.tan(vFov * 0.5) * dist;
      const worldW = worldH * camera.aspect;
      const ndcX = ((sr.left + sr.width * 0.5) / w) * 2 - 1;
      const ndcY = -(((sy + sr.height * 0.5) / h) * 2 - 1);
      const centerWorldY = 0.35 + ndcY * (worldH * 0.5);
      const boxWorldH = (sr.height / h) * worldH;
      const boxWorldW = (sr.width / w) * worldW;
      slotScale = Math.max(0.75, Math.min(boxWorldH / 1.88, boxWorldW / 1.72));
      slotPos.set(ndcX * (worldW * 0.5), centerWorldY - slotScale * 0.78, 0.4);
    }
    ScrollTrigger.refresh();
  }
  syncHeroSlot();
  window.addEventListener('resize', syncHeroSlot, { passive: true });

  // Pointer look for head tracking
  const targetLook = { x: 0, y: 0 };
  const curLook = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    targetLook.x = Math.max(-1, Math.min(1, (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1));
    targetLook.y = Math.max(-1, Math.min(1, (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1));
  }, { passive: true });

  // =========================================================================
  // GSAP SCROLLTRIGGER STATE
  // =========================================================================
  const state = {
    camZ: 8,
    s1: 0, s2: 0, s3: 0, s4: 0, s5: 0, s7: 0, s8: 0,
    pulse: 0
  };

  gsap.to(state, {
    camZ: -134,
    ease: 'none',
    scrollTrigger: {
      trigger: '#main-content',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true
    }
  });

  const bindSceneProgress = (selector, prop, start = 'top 75%', end = 'bottom 35%') => {
    const el = document.querySelector(selector);
    if (!el) return;
    ScrollTrigger.create({
      trigger: el,
      start,
      end,
      scrub: true,
      onUpdate: (self) => { state[prop] = self.progress; }
    });
  };

  bindSceneProgress('#scene-hero', 's1', 'top top', 'bottom top');
  bindSceneProgress('#scene-frontend', 's2', 'top 80%', 'center center');
  bindSceneProgress('#scene-backend', 's3', 'top 85%', 'bottom 25%');
  bindSceneProgress('#scene-ai', 's4', 'top 85%', 'bottom 20%');
  bindSceneProgress('#scene-data', 's5', 'top 80%', 'center center');
  bindSceneProgress('#scene-career', 's7', 'top 80%', 'bottom 35%');
  bindSceneProgress('#scene-contact', 's8', 'top 85%', 'center center');

  document.querySelectorAll('.case-media-frame').forEach((frame) => {
    gsap.fromTo(
      frame,
      { rotateY: isMobile ? 0 : -14, z: -90, opacity: 0.35 },
      {
        rotateY: 0,
        z: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: frame,
          start: 'top 90%',
          end: 'center 55%',
          scrub: true
        }
      }
    );
  });

  window.addEventListener('yk:packet-launch', () => {
    gsap.fromTo(state, { pulse: 1 }, { pulse: 0, duration: 0.9, ease: 'power2.out' });
  });

  const clock = new THREE.Clock();
  const limeColor = new THREE.Color(LIME);
  const greyColor = new THREE.Color(GREY);
  const worldRight = new THREE.Vector3(1, 0, 0);
  const elbowL = new THREE.Vector3(), wristL = new THREE.Vector3(), palmL = new THREE.Vector3();
  const elbowR = new THREE.Vector3(), wristR = new THREE.Vector3(), palmR = new THREE.Vector3();
  let frameCounter = 0;

  const animate = () => {
    requestAnimationFrame(animate);
    if (document.hidden) return;

    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.getElapsedTime();
    frameCounter++;

    curLook.x += (targetLook.x - curLook.x) * 0.08;
    curLook.y += (targetLook.y - curLook.y) * 0.08;

    camera.position.z += (state.camZ - camera.position.z) * 0.14;
    const packetTargetZ = camera.position.z - 8.2;
    const packetVisible = Math.min(1, Math.max(0, (8 - camera.position.z) / 2.2));
    packetGroup.visible = packetVisible > 0.04;
    packetGroup.position.z = packetTargetZ;
    packetGroup.position.x = Math.sin(camera.position.z * 0.045) * (isMobile ? 0.35 : 0.75);
    packetGroup.position.y = 0.15 + Math.cos(t * 2.2) * 0.08;
    packetCore.rotation.y += dt * 2.4;
    packetCore.rotation.x += dt * 1.4;
    packetWire.rotation.z -= dt * 1.2;
    packetGroup.scale.setScalar((0.35 + 0.65 * packetVisible) * (1 + state.pulse * 0.85));

    // 1. Update Character & Workstation in Scene 1
    charRootGroup.visible = camera.position.z > -10;
    if (charRootGroup.visible) {
      charRootGroup.position.copy(slotPos);
      charRootGroup.scale.setScalar(slotScale);
      charRootGroup.rotation.y = 1.98 + curLook.x * 0.16;

      if (frameCounter % 3 === 0) ws.screenObj.redraw();
      ws.keys.forEach((k, idx) => {
        k.position.y = k.userData.baseY - (Math.sin(t * 14 + idx * 1.9) > 0.88 ? 0.006 : 0);
      });

      if (avatarModel) {
        if (bones.Spine2) bones.Spine2.rotation.x = 0.05 + Math.sin(t * 2.1) * 0.018;

        const tapL = Math.max(0, Math.sin(t * 13.5)) * 0.020;
        const tapR = Math.max(0, Math.sin(t * 13.5 + Math.PI)) * 0.020;
        const driftL = Math.sin(t * 3.0) * 0.030;
        const driftR = Math.cos(t * 2.7) * 0.030;

        charRootGroup.updateWorldMatrix(true, false);
        worldRight.set(1, 0, 0).transformDirection(charRootGroup.matrixWorld).normalize();
        elbowL.set(0.24, 0.83, 0.14).applyMatrix4(charRootGroup.matrixWorld);
        wristL.set(0.095 + driftL, 0.788 + tapL, 0.33).applyMatrix4(charRootGroup.matrixWorld);
        palmL.set(0.085 + driftL, 0.770 + tapL * 0.4, 0.43).applyMatrix4(charRootGroup.matrixWorld);
        aimBone(bones.LeftArm, elbowL);
        aimBone(bones.LeftForeArm, wristL, worldRight);
        if (bones.LeftHand) aimBone(bones.LeftHand, palmL, worldRight);

        elbowR.set(-0.24, 0.83, 0.14).applyMatrix4(charRootGroup.matrixWorld);
        wristR.set(-0.095 + driftR, 0.788 + tapR, 0.33).applyMatrix4(charRootGroup.matrixWorld);
        palmR.set(-0.085 + driftR, 0.770 + tapR * 0.4, 0.43).applyMatrix4(charRootGroup.matrixWorld);
        aimBone(bones.RightArm, elbowR);
        aimBone(bones.RightForeArm, wristR, worldRight);
        if (bones.RightHand) aimBone(bones.RightHand, palmR, worldRight);

        ['Index', 'Middle', 'Ring'].forEach((fn, fi) => {
          const tL = 0.42 + Math.sin(t * 15 + fi * 1.4) * 0.22;
          const tR = 0.42 + Math.cos(t * 15 + fi * 1.6) * 0.22;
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
        if (blinkRig) blinkRig.updateBlink(t, dt);
      }
    }

    // Hero particles break into packet as Scene 1 scrolls
    const s1Ease = Math.min(1, state.s1 * 1.45);
    const hAttr = heroGeo.getAttribute('position');
    for (let i = 0; i < heroCount; i++) {
      const ix = i * 3;
      hAttr.array[ix] = THREE.MathUtils.lerp(heroBase[ix], heroDirs[ix], s1Ease);
      hAttr.array[ix + 1] = THREE.MathUtils.lerp(heroBase[ix + 1], heroDirs[ix + 1], s1Ease);
      hAttr.array[ix + 2] = THREE.MathUtils.lerp(heroBase[ix + 2], heroDirs[ix + 2], s1Ease);
    }
    hAttr.needsUpdate = true;
    heroMat.opacity = s1Ease > 0.03 ? Math.max(0, 0.85 * Math.sin(Math.min(1, s1Ease) * Math.PI)) : 0;

    // 2. Frontend UI layers fade in and lock into browser frame
    const s2Lock = Math.min(1, state.s2 * 1.1);
    const s2Alpha = Math.max(0, Math.min(0.88, (camera.position.z < 5 ? (5 - camera.position.z) / 10 : 0)));
    uiLayers.forEach((l) => {
      l.mat.opacity = s2Alpha;
      l.mesh.visible = s2Alpha > 0.02;
      l.mesh.position.set(
        THREE.MathUtils.lerp(l.start[0], l.end[0], s2Lock),
        THREE.MathUtils.lerp(l.start[1], l.end[1], s2Lock),
        THREE.MathUtils.lerp(l.start[2], l.end[2], s2Lock)
      );
    });
    browserGroup.rotation.y = (1 - s2Lock) * -0.35;

    // 3. Backend gates illuminate
    gates.forEach((g) => {
      const dist = Math.abs(packetTargetZ - g.z);
      const lit = Math.max(0, 1 - dist / 4.2);
      g.mat.color.copy(greyColor).lerp(limeColor, lit);
      g.mat.opacity = 0.45 + lit * 0.55;
      g.mesh.scale.setScalar(1 + lit * 0.08);
    });

    // 4. AI rotating leaf + scan sweep
    leafMesh.rotation.y = t * 0.55 + state.s4 * Math.PI;
    scanGroup.position.y = -1.6 + state.s4 * 3.2 + Math.sin(t * 1.6) * 0.12;

    // 5. Data bars rise
    chartBars.forEach((cb, idx) => {
      const localP = Math.max(0.06, Math.min(1, state.s5 * 1.35 - idx * 0.06));
      cb.bar.scale.y = localP * cb.targetH;
    });

    // 7. Career milestone slabs rise
    milestonePlates.forEach((mp, idx) => {
      const p = Math.max(0, Math.min(1, state.s7 * 1.4 - idx * 0.15));
      mp.mesh.position.y = THREE.MathUtils.lerp(-2.5, mp.targetY, p);
      mp.mat.color.copy(greyColor).lerp(limeColor, p);
    });

    // 8. Envelope folds & opens
    const flapOpen = Math.max(0, Math.min(1, state.s8 * 1.2));
    envFlapPivot.rotation.x = -flapOpen * (Math.PI * 0.72);
    envGroup.rotation.y = Math.sin(t * 0.6) * 0.08 + (1 - flapOpen) * 0.4;

    renderer.render(scene, camera);
  };
  animate();
}

initFollowTheRequest3D();
