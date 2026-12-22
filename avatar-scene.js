import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/* =========================================================================
   YOGESH KUMAR — DUAL-MODE 3D STAGE (v79)
   Fuses BOTH worlds:
   • LOBBY mode: Standing GLB character with Free Fire tactical gear
     (gold AR visor, shoulder pauldrons, chest core, rotating double energy
     halo, wrist bracers) on an octagonal glowing pedestal + 360° turntable.
   • DESK mode: Seated GLB character actively coding on a studio desk with
     glowing animated code monitor, desk mat, mouse, coffee mug & typing hands.
   ========================================================================= */

const MODEL_URL = './assets/model.glb?v=81';
const UP = new THREE.Vector3(0, 1, 0);
const tmpV1 = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpV4 = new THREE.Vector3();
const tmpM1 = new THREE.Matrix4();
const tmpQ1 = new THREE.Quaternion();
const tmpQ2 = new THREE.Quaternion();

const PALETTE = {
  bg: '#0a0b10',
  bgElev: '#121520',
  gold: 0xffb703,
  fire: 0xff6b00,
  crimson: 0xef4444,
  steel: 0x222634,
  deskTop: 0x151720,
  frame: 0x0b0c12,
  chair: 0x141620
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
    [['const ', '#ffb703'], ['yogesh', '#fafafa'], [' = ', '#71717a'], ['"Full-Stack & AI"', '#f87171'], [';', '#71717a']],
    [['import ', '#ffb703'], ['{ FastAPI, VisionAI }', '#fafafa'], [' from ', '#71717a'], ['"./core"', '#fca5a5']],
    [['async function ', '#ffb703'], ['diagnose', '#fde047'], ['(leafImg) {', '#fafafa']],
    [['  const ', '#ffb703'], ['res', '#fafafa'], [' = await api.post(', '#a1a1aa'], ['"/scan"', '#f87171'], [');', '#a1a1aa']],
    [['  return ', '#ffb703'], ['res.ok', '#fafafa'], [' ? ', '#71717a'], ['"200 OK"', '#4ade80'], [' : ', '#71717a'], ['"RETRY"', '#ef4444']],
    [['}', '#fafafa']],
    [['// 50+ ENDPOINTS · 38 CROPS · SQL', '#ffb703']]
  ];

  const totalChars = lines.reduce((sum, segs) => sum + segs.reduce((s, p) => s + p[0].length, 0), 0);
  let tick = 0;
  const redraw = () => {
    tick++;
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, c.width, c.height);

    const g = ctx.createRadialGradient(256, 0, 10, 256, 40, 280);
    g.addColorStop(0, 'rgba(255, 183, 3, 0.20)');
    g.addColorStop(0.5, 'rgba(239, 68, 68, 0.12)');
    g.addColorStop(1, 'rgba(10, 11, 16, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.fillStyle = PALETTE.bgElev;
    ctx.fillRect(0, 0, c.width, 34);
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(18, 17, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffb703'; ctx.beginPath(); ctx.arc(35, 17, 5, 0, Math.PI * 2); ctx.fill();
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
    if (Math.floor(tick / 14) % 2 === 0) {
      ctx.fillStyle = '#ffb703';
      ctx.fillRect(28, 266, 10, 17);
    }
    tex.needsUpdate = true;
  };
  redraw();
  return { tex, redraw };
}

function buildLobbyPedestal() {
  const group = new THREE.Group();

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.86, 0.08, 8),
    new THREE.MeshStandardMaterial({ color: 0x151822, roughness: 0.36, metalness: 0.72 })
  );
  base.position.y = -0.04;
  group.add(base);

  const inner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.62, 0.018, 24),
    new THREE.MeshStandardMaterial({ color: PALETTE.steel, roughness: 0.28, metalness: 0.85 })
  );
  inner.position.y = 0.008;
  group.add(inner);

  const outerRing = new THREE.Mesh(
    new THREE.RingGeometry(0.66, 0.70, 8),
    new THREE.MeshBasicMaterial({ color: PALETTE.gold, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
  );
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.015;
  group.add(outerRing);

  const midRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.84, 0.008, 8, 48),
    new THREE.MeshBasicMaterial({ color: PALETTE.crimson, transparent: true, opacity: 0.72 })
  );
  midRing.rotation.x = Math.PI / 2;
  midRing.position.y = 0.03;
  group.add(midRing);

  const glowC = document.createElement('canvas');
  glowC.width = 256;
  glowC.height = 256;
  const gCtx = glowC.getContext('2d');
  const rg = gCtx.createRadialGradient(128, 128, 12, 128, 128, 122);
  rg.addColorStop(0, 'rgba(255, 183, 3, 0.42)');
  rg.addColorStop(0.45, 'rgba(239, 68, 68, 0.16)');
  rg.addColorStop(1, 'rgba(10, 11, 16, 0)');
  gCtx.fillStyle = rg;
  gCtx.fillRect(0, 0, 256, 256);

  const floorGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.6),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(glowC), transparent: true, depthWrite: false })
  );
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.y = -0.075;
  group.add(floorGlow);

  return { group, outerRing, midRing };
}

function buildWorkstation() {
  const group = new THREE.Group();
  const deskMat = new THREE.MeshStandardMaterial({ color: PALETTE.deskTop, roughness: 0.42, metalness: 0.25 });
  const frameMat = new THREE.MeshStandardMaterial({ color: PALETTE.frame, roughness: 0.34, metalness: 0.78 });
  const chairMat = new THREE.MeshStandardMaterial({ color: PALETTE.chair, roughness: 0.56, metalness: 0.22 });
  const monitorMat = new THREE.MeshStandardMaterial({
    color: 0x111115,
    emissive: new THREE.Color(PALETTE.crimson),
    emissiveIntensity: 0.16,
    roughness: 0.38,
    metalness: 0.45
  });
  const goldGlowMat = new THREE.MeshBasicMaterial({ color: PALETTE.gold, transparent: true, opacity: 0.85 });
  const redGlowMat = new THREE.MeshBasicMaterial({ color: PALETTE.crimson, transparent: true, opacity: 0.88 });

  const floorC = document.createElement('canvas');
  floorC.width = 256;
  floorC.height = 256;
  const fCtx = floorC.getContext('2d');
  const fg = fCtx.createRadialGradient(128, 128, 16, 128, 128, 122);
  fg.addColorStop(0, 'rgba(239, 68, 68, 0.24)');
  fg.addColorStop(0.5, 'rgba(255, 183, 3, 0.08)');
  fg.addColorStop(1, 'rgba(10, 11, 16, 0)');
  fCtx.fillStyle = fg;
  fCtx.fillRect(0, 0, 256, 256);
  const floorDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(floorC), transparent: true, depthWrite: false })
  );
  floorDisc.rotation.x = -Math.PI / 2;
  floorDisc.position.set(0, 0.005, 0.26);
  group.add(floorDisc);

  const top = new THREE.Mesh(createRoundedSlab(1.22, 0.042, 0.66, 0.032), deskMat);
  top.position.set(0, 0.72, 0.56);
  group.add(top);

  const edgeFront = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.007, 0.008), goldGlowMat);
  edgeFront.position.set(0, 0.72, 0.232);
  group.add(edgeFront);

  const edgeBack = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.006, 0.008), redGlowMat);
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

  const screenObj = createCodeScreenTexture();
  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.73, 0.40),
    new THREE.MeshBasicMaterial({ map: screenObj.tex })
  );
  screenMesh.position.set(0, 0, -0.017);
  screenMesh.rotation.y = Math.PI;
  monitorGroup.add(screenMesh);

  // Desk pad, mouse & coffee mug
  const deskPad = new THREE.Mesh(
    createRoundedSlab(0.84, 0.005, 0.34, 0.025),
    new THREE.MeshStandardMaterial({ color: 0x0d0e13, roughness: 0.88 })
  );
  deskPad.position.set(0.03, 0.742, 0.42);
  group.add(deskPad);

  const mouseBody = new THREE.Mesh(
    createRoundedSlab(0.056, 0.024, 0.095, 0.026),
    new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.32, metalness: 0.45 })
  );
  mouseBody.position.set(0.30, 0.752, 0.40);
  group.add(mouseBody);
  const mouseScroll = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.008, 0.018), goldGlowMat);
  mouseScroll.position.set(0.30, 0.764, 0.42);
  group.add(mouseScroll);

  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.028, 0.078, 18),
    new THREE.MeshStandardMaterial({ color: 0x1f1f24, roughness: 0.38 })
  );
  mug.position.set(-0.42, 0.781, 0.42);
  group.add(mug);
  const mugRim = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.003, 8, 20), goldGlowMat);
  mugRim.rotation.x = Math.PI / 2;
  mugRim.position.set(-0.42, 0.82, 0.42);
  group.add(mugRim);

  // Mechanical Keyboard
  const kbBase = new THREE.Mesh(createRoundedSlab(0.39, 0.018, 0.14, 0.014), frameMat);
  kbBase.position.set(0, 0.750, 0.39);
  kbBase.rotation.x = 0.06;
  group.add(kbBase);
  const kbGlow = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.007, 0.148), redGlowMat);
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

  return { group, keys, screenObj };
}

function buildSharedEmbers() {
  const group = new THREE.Group();
  const count = 48;
  const pos = new Float32Array(count * 3);
  const spd = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = 0.4 + Math.random() * 0.85;
    pos[i * 3] = Math.cos(a) * rad;
    pos[i * 3 + 1] = Math.random() * 2.1;
    pos[i * 3 + 2] = Math.sin(a) * rad;
    spd[i] = 0.24 + Math.random() * 0.42;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({ color: 0xffb703, size: 0.030, transparent: true, opacity: 0.78, depthWrite: false })
  );
  group.add(points);
  return { group, points, speeds: spd };
}

function createTacticalGear(bones, charGroup, rootScale) {
  const invBoneScale = (bone) => {
    const s = new THREE.Vector3(1, 1, 1);
    if (bone) bone.getWorldScale(s);
    return { x: 1 / Math.max(0.001, s.x), y: 1 / Math.max(0.001, s.y), z: 1 / Math.max(0.001, s.z) };
  };

  const obsidianMat = new THREE.MeshStandardMaterial({ color: 0x0f1119, roughness: 0.28, metalness: 0.85 });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xffb703, emissive: 0xff9f1c, emissiveIntensity: 1.15, roughness: 0.22, metalness: 0.9 });
  const crimsonGlowMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.35, roughness: 0.2, metalness: 0.6 });
  const visorLensMat = new THREE.MeshPhysicalMaterial({ color: 0xffb703, emissive: 0xff8c00, emissiveIntensity: 0.95, roughness: 0.08, metalness: 0.85, transparent: true, opacity: 0.82 });

  const boneGear = [];
  const stageGear = new THREE.Group();
  charGroup.updateMatrixWorld(true);

  if (bones.Head) {
    const visor = new THREE.Group();
    const is = invBoneScale(bones.Head);
    visor.add(new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.028, 0.022), visorLensMat));
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.128, 0.007, 0.028), obsidianMat);
    topBar.position.set(0, 0.015, -0.002);
    visor.add(topBar);
    const goldLine = new THREE.Mesh(new THREE.BoxGeometry(0.124, 0.0035, 0.025), goldTrimMat);
    goldLine.position.set(0, 0.016, 0.003);
    visor.add(goldLine);
    [-0.062, 0.062].forEach((sx) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.010, 0.085), obsidianMat);
      arm.position.set(sx, 0.002, -0.042);
      visor.add(arm);
      const sg = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.004, 0.028), crimsonGlowMat);
      sg.position.set(sx, 0.002, -0.028);
      visor.add(sg);
    });
    visor.position.set(0, 0.112, 0.095);
    visor.scale.set(is.x * 1.56, is.y * 1.56, is.z * 1.56);
    bones.Head.add(visor);
    boneGear.push(visor);
  }

  if (bones.LeftShoulder || bones.LeftArm) {
    [-1, 1].forEach((side) => {
      const pGroup = new THREE.Group();
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.036, 0.126), obsidianMat);
      plate.rotation.z = side * -0.52;
      pGroup.add(plate);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.104, 0.010, 0.132), goldTrimMat);
      trim.position.set(side * 0.006, 0.018, 0);
      trim.rotation.z = side * -0.52;
      pGroup.add(trim);
      const accent = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.009, 0.136), crimsonGlowMat);
      accent.position.set(side * 0.026, 0.006, 0);
      accent.rotation.z = side * -0.52;
      pGroup.add(accent);
      const anchor = side === 1 ? (bones.LeftArm || bones.LeftShoulder) : (bones.RightArm || bones.RightShoulder);
      const bp = new THREE.Vector3();
      anchor.getWorldPosition(bp);
      charGroup.worldToLocal(bp);
      pGroup.position.set(bp.x + side * 0.008, bp.y + 0.012, bp.z);
      stageGear.add(pGroup);
    });
  }

  const chestGroup = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), obsidianMat);
  frame.scale.set(1, 1.15, 0.45);
  chestGroup.add(frame);
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), goldTrimMat);
  core.position.z = 0.016;
  core.scale.set(1, 1.15, 0.5);
  chestGroup.add(core);
  const chestRing = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.005, 8, 24), crimsonGlowMat);
  chestRing.position.z = 0.008;
  chestGroup.add(chestRing);
  if (bones.Spine2) {
    const sp = new THREE.Vector3();
    bones.Spine2.getWorldPosition(sp);
    charGroup.worldToLocal(sp);
    chestGroup.position.set(0, sp.y + 0.03, sp.z + 0.135);
  }
  stageGear.add(chestGroup);

  const haloGroup = new THREE.Group();
  haloGroup.position.set(0, 1.24, -0.26);
  haloGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.012, 10, 64), new THREE.MeshBasicMaterial({ color: 0xffb703, transparent: true, opacity: 0.85 })));
  const innerHalo = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.007, 8, 8), new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.78 }));
  haloGroup.add(innerHalo);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.026, 0), i % 2 === 0 ? goldTrimMat : crimsonGlowMat);
    node.position.set(Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0);
    haloGroup.add(node);
  }
  stageGear.add(haloGroup);

  ['LeftForeArm', 'RightForeArm'].forEach((bName) => {
    const b = bones[bName];
    if (!b) return;
    const is = invBoneScale(b);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.0055, 8, 20), goldTrimMat);
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.17 / rootScale, 0);
    band.scale.set(is.x, is.y, is.z);
    b.add(band);
    boneGear.push(band);
  });

  const stanceRing = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.31, 32),
    new THREE.MeshBasicMaterial({ color: 0xffb703, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
  );
  stanceRing.rotation.x = -Math.PI / 2;
  stanceRing.position.set(0, 0.020, 0);
  stageGear.add(stanceRing);

  charGroup.add(stageGear);
  return {
    stageGear,
    boneGear,
    haloGroup,
    innerHalo,
    stanceRing,
    chestGroup,
    setVisible(v) {
      stageGear.visible = v;
      boneGear.forEach((g) => { g.visible = v; });
    }
  };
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

function initDual3D() {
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
    if (statusEl) statusEl.hidden = true;
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);

  scene.add(new THREE.HemisphereLight(0xfff4d6, 0x0a0b10, 0.88));
  const keyLight = new THREE.DirectionalLight(0xfff8eb, 1.9);
  keyLight.position.set(1.6, 3.0, 2.8);
  scene.add(keyLight);
  const goldRim = new THREE.DirectionalLight(PALETTE.gold, 2.0);
  goldRim.position.set(-2.4, 2.2, -1.2);
  scene.add(goldRim);
  const crimsonRim = new THREE.DirectionalLight(PALETTE.crimson, 1.75);
  crimsonRim.position.set(2.4, 1.9, -1.4);
  scene.add(crimsonRim);
  const underLight = new THREE.PointLight(PALETTE.fire, 1.2, 3.2);
  underLight.position.set(0, 0.35, 0.4);
  scene.add(underLight);

  const lobby = buildLobbyPedestal();
  const desk = buildWorkstation();
  const embers = buildSharedEmbers();
  scene.add(lobby.group);
  scene.add(desk.group);
  scene.add(embers.group);

  let mode = 'lobby'; // 'lobby' | 'desk'
  desk.group.visible = false;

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

  let targetRotY = 0.22, curRotY = 0.22;
  let targetDeskAngle = 2.08, curDeskAngle = 2.08;
  let dragging = false, dragLocked = false, sx = 0, sy = 0, sBase = 0;

  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragLocked = e.pointerType !== 'touch';
    sx = e.clientX;
    sy = e.clientY;
    sBase = mode === 'lobby' ? targetRotY : targetDeskAngle;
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
    if (mode === 'lobby') {
      targetRotY = sBase + dx * 0.011;
    } else {
      targetDeskAngle = Math.max(1.60, Math.min(2.58, sBase + dx * 0.005));
    }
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

  let charGroup = null, root = null, bones = {}, blinkRig = null, gear = null, restPoses = {}, scale = 1, restRootY = 0;

  function saveRestPoses() {
    restPoses = {};
    Object.entries(bones).forEach(([k, b]) => {
      restPoses[k] = { pos: b.position.clone(), quat: b.quaternion.clone() };
    });
  }

  function restoreRestPoses() {
    Object.entries(restPoses).forEach(([k, r]) => {
      if (bones[k]) {
        bones[k].position.copy(r.pos);
        bones[k].quaternion.copy(r.quat);
      }
    });
  }

  function applyMode(nextMode) {
    mode = nextMode;
    lobby.group.visible = mode === 'lobby';
    desk.group.visible = mode === 'desk';
    if (gear) gear.setVisible(mode === 'lobby');

    if (root && charGroup) {
      restoreRestPoses();
      if (mode === 'lobby') {
        root.position.y = restRootY;
        charGroup.rotation.y = curRotY;
      } else {
        root.position.y = 0;
        charGroup.rotation.y = 0;
        if (bones.Hips) {
          bones.Hips.position.set(0, 0.565 / scale, -0.045 / scale);
          bones.Hips.rotation.set(0.04, 0, 0);
        }
        if (bones.Spine) bones.Spine.rotation.set(0.06, 0, 0);
        if (bones.Spine1) bones.Spine1.rotation.set(0.06, 0, 0);
        if (bones.Spine2) bones.Spine2.rotation.set(0.05, 0, 0);
        charGroup.updateMatrixWorld(true);
        const legPole = new THREE.Vector3(-1, 0, 0);
        aimBone(bones.LeftUpLeg, new THREE.Vector3(0.11, 0.535, 0.30), legPole);
        aimBone(bones.LeftLeg, new THREE.Vector3(0.11, 0.085, 0.34), legPole);
        aimBone(bones.RightUpLeg, new THREE.Vector3(-0.11, 0.535, 0.30), legPole);
        aimBone(bones.RightLeg, new THREE.Vector3(-0.11, 0.085, 0.34), legPole);
      }
    }

    if (statusEl) {
      statusEl.textContent = mode === 'lobby' ? 'DRAG 360° · LIVE LOBBY' : 'LIVE CODE DESK · DRAG TO ORBIT';
    }
    document.querySelectorAll('[data-3d-mode]').forEach((btn) => {
      const active = btn.getAttribute('data-3d-mode') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-3d-mode]');
    if (!btn) return;
    applyMode(btn.getAttribute('data-3d-mode'));
  });

  new GLTFLoader().load(
    MODEL_URL,
    (gltf) => {
      root = gltf.scene;
      const box = new THREE.Box3().setFromObject(root);
      const size = box.getSize(new THREE.Vector3());
      scale = 1.68 / Math.max(0.01, size.y);
      root.scale.setScalar(scale);
      const scaledBox = new THREE.Box3().setFromObject(root);
      restRootY = 0.015 - scaledBox.min.y;
      root.position.y = restRootY;

      root.traverse((o) => {
        if (o.isMesh) o.frustumCulled = false;
        if (o.isBone) bones[o.name] = o;
      });
      saveRestPoses();

      charGroup = new THREE.Group();
      charGroup.add(root);
      scene.add(charGroup);

      gear = createTacticalGear(bones, charGroup, scale);
      blinkRig = createBlinkRig(bones.Head, sampleAvatarSkinColor(root));
      applyMode('desk');
      stage.classList.add('is-glb-ready');
    },
    (xhr) => {
      if (xhr.total && statusEl) {
        statusEl.textContent = `DEPLOYING ${Math.min(99, Math.round((xhr.loaded / xhr.total) * 100))}%`;
      }
    },
    () => { if (statusEl) statusEl.hidden = true; }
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

    // Shared rising embers
    const eAttr = embers.points.geometry.attributes.position;
    for (let i = 0; i < eAttr.count; i++) {
      let y = eAttr.getY(i) + embers.speeds[i] * dt;
      if (y > 2.15) y = 0.02;
      eAttr.setY(i, y);
    }
    eAttr.needsUpdate = true;

    if (mode === 'lobby') {
      lobby.outerRing.rotation.z = elapsed * 0.25;
      lobby.midRing.rotation.z = -elapsed * 0.18;

      const dist = 3.38 - smoothScroll * 0.45;
      camera.position.set(curLook.x * 0.16, 1.24 + curLook.y * -0.06 + smoothScroll * 0.26, dist);
      camera.lookAt(0, 0.82 + smoothScroll * 0.10, 0);

      if (charGroup) {
        if (!dragging) targetRotY += dt * 0.06;
        curRotY += (targetRotY - curRotY) * 0.08;
        charGroup.rotation.y = curRotY + smoothScroll * 0.55;

        if (gear) {
          gear.haloGroup.rotation.z = elapsed * 0.42;
          gear.innerHalo.rotation.z = -elapsed * 0.92;
          const p = 1 + Math.sin(elapsed * 2.8) * 0.06;
          gear.stanceRing.scale.set(p, p, 1);
          gear.chestGroup.position.y = (gear.chestGroup.userData.baseY ??= gear.chestGroup.position.y) + Math.sin(elapsed * 2.1) * 0.008;
        }
        if (bones.Spine2) bones.Spine2.rotation.x = Math.sin(elapsed * 2.1) * 0.022;
        const breathe = Math.sin(elapsed * 1.9) * 0.015;
        const ry = charGroup.rotation.y;
        const sidePole = new THREE.Vector3(0, 0, 1).applyAxisAngle(UP, ry);
        charGroup.updateMatrixWorld(true);
        aimBone(bones.LeftArm, new THREE.Vector3(0.28 + breathe, 0.90, 0.02).applyAxisAngle(UP, ry));
        aimBone(bones.LeftForeArm, new THREE.Vector3(0.32 + breathe * 1.2, 0.62, 0.08).applyAxisAngle(UP, ry), sidePole);
        aimBone(bones.RightArm, new THREE.Vector3(-0.28 - breathe, 0.90, 0.02).applyAxisAngle(UP, ry));
        aimBone(bones.RightForeArm, new THREE.Vector3(-0.32 - breathe * 1.2, 0.62, 0.08).applyAxisAngle(UP, ry), sidePole);

        if (bones.Neck) { bones.Neck.rotation.y = curLook.x * 0.18; bones.Neck.rotation.x = curLook.y * 0.06; }
        if (bones.Head) { bones.Head.rotation.y = curLook.x * 0.36 + Math.sin(elapsed * 0.8) * 0.05; bones.Head.rotation.x = curLook.y * 0.10; }
        if (blinkRig) blinkRig.updateBlink(elapsed, dt);
      }
    } else {
      if (!dragging) targetDeskAngle = Math.max(1.60, Math.min(2.58, 2.08 + curLook.x * 0.28 + smoothScroll * 0.36));
      curDeskAngle += (targetDeskAngle - curDeskAngle) * 0.08;
      const dist = 2.98 - smoothScroll * 0.32;
      camera.position.set(Math.sin(curDeskAngle) * dist, 1.28 + curLook.y * -0.05 + smoothScroll * 0.20, Math.cos(curDeskAngle) * dist + 0.12);
      camera.lookAt(0.02, 0.78 + smoothScroll * 0.06, 0.25);

      if (frameCounter % 3 === 0) desk.screenObj.redraw();
      desk.keys.forEach((k, idx) => { k.position.y = k.userData.baseY - (Math.sin(elapsed * 14 + idx * 1.9) > 0.88 ? 0.006 : 0); });

      if (charGroup) {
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
          if (bones[`LeftHand${fn}1`]) bones[`LeftHand${fn}1`].rotation.x = 0.42 + Math.sin(elapsed * 15 + fi * 1.4) * 0.22;
          if (bones[`RightHand${fn}1`]) bones[`RightHand${fn}1`].rotation.x = 0.42 + Math.cos(elapsed * 15 + fi * 1.6) * 0.22;
        });
        if (bones.Neck) { bones.Neck.rotation.y = curLook.x * 0.20 - 0.10; bones.Neck.rotation.x = 0.10 + curLook.y * 0.06; }
        if (bones.Head) { bones.Head.rotation.y = curLook.x * 0.42 - 0.16 + Math.sin(elapsed * 0.7) * 0.04; bones.Head.rotation.x = 0.04 + curLook.y * 0.12; }
        if (blinkRig) blinkRig.updateBlink(elapsed, dt);
      }
    }

    renderer.render(scene, camera);
  };

  animate();
}

initDual3D();
