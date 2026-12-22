import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/* =========================================================================
   YOGESH KUMAR — 3D FREE FIRE LOBBY STAGE (v77)
   Standing GLB character on a glowing octagonal FF-style pedestal with
   rotating amber/crimson rune rings, rising fire embers, subtle breathing,
   blinking eyes, cursor glance, drag-to-rotate 360°, & scroll camera zoom.
   ========================================================================= */

const MODEL_URL = './assets/model.glb?v=78';
const BASE_CAM_DIST = 3.38;
const BASE_CAM_Y = 1.24;
const LOOK_AT = new THREE.Vector3(0, 0.82, 0);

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

const PALETTE = {
  obsidian: 0x0a0b10,
  pedestalTop: 0x151822,
  pedestalRim: 0xffb703,
  fire: 0xff6b00,
  crimson: 0xef4444,
  steel: 0x222634
};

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

function buildLobbyPedestal() {
  const group = new THREE.Group();

  // Octagonal Free Fire Lobby Platform Base
  const baseGeo = new THREE.CylinderGeometry(0.76, 0.86, 0.08, 8);
  const baseMat = new THREE.MeshStandardMaterial({
    color: PALETTE.pedestalTop,
    roughness: 0.36,
    metalness: 0.72
  });
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = -0.04;
  group.add(base);

  // Inner metallic ring plate
  const innerGeo = new THREE.CylinderGeometry(0.58, 0.62, 0.018, 24);
  const innerMat = new THREE.MeshStandardMaterial({
    color: PALETTE.steel,
    roughness: 0.28,
    metalness: 0.85
  });
  const inner = new THREE.Mesh(innerGeo, innerMat);
  inner.position.y = 0.008;
  group.add(inner);

  // Glowing Gold-Amber Outer Ring (rotates slowly)
  const outerRingGeo = new THREE.RingGeometry(0.66, 0.70, 8);
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: PALETTE.pedestalRim,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88
  });
  const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.015;
  group.add(outerRing);

  // Counter-rotating dashed crimson tactical halo
  const midRingGeo = new THREE.TorusGeometry(0.84, 0.008, 8, 48);
  const midRingMat = new THREE.MeshBasicMaterial({
    color: PALETTE.crimson,
    transparent: true,
    opacity: 0.72
  });
  const midRing = new THREE.Mesh(midRingGeo, midRingMat);
  midRing.rotation.x = Math.PI / 2;
  midRing.position.y = 0.03;
  group.add(midRing);

  // Soft vertical golden floor glow fading outward
  const glowC = document.createElement('canvas');
  glowC.width = 256;
  glowC.height = 256;
  const gCtx = glowC.getContext('2d');
  const rg = gCtx.createRadialGradient(128, 128, 12, 128, 128, 122);
  rg.addColorStop(0, 'rgba(255, 183, 3, 0.42)');
  rg.addColorStop(0.45, 'rgba(255, 107, 0, 0.16)');
  rg.addColorStop(0.75, 'rgba(239, 68, 68, 0.06)');
  rg.addColorStop(1, 'rgba(10, 11, 16, 0)');
  gCtx.fillStyle = rg;
  gCtx.fillRect(0, 0, 256, 256);

  const floorGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.6),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(glowC),
      transparent: true,
      depthWrite: false
    })
  );
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.y = -0.075;
  group.add(floorGlow);

  // Rising Fire Ember Sparks around the character
  const emberCount = 54;
  const positions = new Float32Array(emberCount * 3);
  const speeds = new Float32Array(emberCount);
  for (let i = 0; i < emberCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = 0.35 + Math.random() * 0.72;
    positions[i * 3] = Math.cos(a) * rad;
    positions[i * 3 + 1] = Math.random() * 2.1;
    positions[i * 3 + 2] = Math.sin(a) * rad;
    speeds[i] = 0.25 + Math.random() * 0.45;
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const embers = new THREE.Points(
    emberGeo,
    new THREE.PointsMaterial({
      color: 0xffb703,
      size: 0.032,
      transparent: true,
      opacity: 0.82,
      depthWrite: false
    })
  );
  group.add(embers);

  // Secondary crimson spark layer
  const sparkCount = 24;
  const sPos = new Float32Array(sparkCount * 3);
  const sSpd = new Float32Array(sparkCount);
  for (let i = 0; i < sparkCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = 0.45 + Math.random() * 0.8;
    sPos[i * 3] = Math.cos(a) * rad;
    sPos[i * 3 + 1] = Math.random() * 2.0;
    sPos[i * 3 + 2] = Math.sin(a) * rad;
    sSpd[i] = 0.32 + Math.random() * 0.5;
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  const sparks = new THREE.Points(
    sparkGeo,
    new THREE.PointsMaterial({
      color: 0xef4444,
      size: 0.038,
      transparent: true,
      opacity: 0.75,
      depthWrite: false
    })
  );
  group.add(sparks);

  return { group, outerRing, midRing, embers, emberSpeeds: speeds, sparks, sparkSpeeds: sSpd };
}

function createTacticalGear(bones, charGroup, rootScale) {
  const gearRefs = {};

  // Helper to convert a desired world size (meters) into a bone's local scale
  const invBoneScale = (bone) => {
    const s = new THREE.Vector3(1, 1, 1);
    if (bone) bone.getWorldScale(s);
    return {
      x: 1 / Math.max(0.001, s.x),
      y: 1 / Math.max(0.001, s.y),
      z: 1 / Math.max(0.001, s.z)
    };
  };

  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x0f1119,
    roughness: 0.28,
    metalness: 0.85
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xffb703,
    emissive: 0xff9f1c,
    emissiveIntensity: 1.15,
    roughness: 0.22,
    metalness: 0.9
  });
  const crimsonGlowMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xef4444,
    emissiveIntensity: 1.35,
    roughness: 0.2,
    metalness: 0.6
  });
  const visorLensMat = new THREE.MeshPhysicalMaterial({
    color: 0xffb703,
    emissive: 0xff8c00,
    emissiveIntensity: 0.95,
    roughness: 0.08,
    metalness: 0.85,
    transparent: true,
    opacity: 0.82
  });

  charGroup.updateMatrixWorld(true);

  // 1. Glowing Gold-Amber Tactical AR Visor (attached to Head)
  if (bones.Head) {
    const headPos = new THREE.Vector3();
    bones.Head.getWorldPosition(headPos);
    const visor = new THREE.Group();
    const is = invBoneScale(bones.Head);

    // Visor positioned squarely across eyes (matches calibrated blinkRig coords)
    const lensGeo = new THREE.BoxGeometry(0.118, 0.028, 0.022);
    const lens = new THREE.Mesh(lensGeo, visorLensMat);
    visor.add(lens);

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.128, 0.007, 0.028), obsidianMat);
    topBar.position.set(0, 0.015, -0.002);
    visor.add(topBar);

    const goldLine = new THREE.Mesh(new THREE.BoxGeometry(0.124, 0.0035, 0.025), goldTrimMat);
    goldLine.position.set(0, 0.016, 0.003);
    visor.add(goldLine);

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.008, 0.028), obsidianMat);
    bridge.position.set(0, -0.012, 0.001);
    visor.add(bridge);

    // Side temple arms
    [-0.062, 0.062].forEach((sx) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.010, 0.085), obsidianMat);
      arm.position.set(sx, 0.002, -0.042);
      visor.add(arm);
      const sideGlow = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.004, 0.028), crimsonGlowMat);
      sideGlow.position.set(sx, 0.002, -0.028);
      visor.add(sideGlow);
    });

    visor.position.set(0, 0.112, 0.095);
    visor.scale.set(is.x * 1.56, is.y * 1.56, is.z * 1.56);
    bones.Head.add(visor);
    gearRefs.visor = visor;
  }

  // 2. Shoulder Armor Pauldrons with Gold Neon Trim (snug onto leather jacket shoulders)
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

      const anchorBone = side === 1 ? (bones.LeftArm || bones.LeftShoulder) : (bones.RightArm || bones.RightShoulder);
      const bp = new THREE.Vector3();
      anchorBone.getWorldPosition(bp);
      charGroup.worldToLocal(bp);
      pGroup.position.set(bp.x + side * 0.008, bp.y + 0.012, bp.z);
      charGroup.add(pGroup);
      if (side === 1) gearRefs.pauldronL = pGroup;
      else gearRefs.pauldronR = pGroup;
    });
  }

  // 3. Chest Tactical Core Emblem (mounted on Spine2 front)
  const chestGroup = new THREE.Group();
  const frameGeo = new THREE.OctahedronGeometry(0.042, 0);
  const frame = new THREE.Mesh(frameGeo, obsidianMat);
  frame.scale.set(1, 1.15, 0.45);
  chestGroup.add(frame);

  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), goldTrimMat);
  core.position.z = 0.016;
  core.scale.set(1, 1.15, 0.5);
  chestGroup.add(core);

  const chestRing = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.005, 8, 24), crimsonGlowMat);
  chestRing.position.z = 0.008;
  chestGroup.add(chestRing);

  const spinePos = new THREE.Vector3();
  if (bones.Spine2) {
    bones.Spine2.getWorldPosition(spinePos);
    charGroup.worldToLocal(spinePos);
    chestGroup.position.set(0, spinePos.y + 0.03, spinePos.z + 0.135);
  } else {
    chestGroup.position.set(0, 1.12, 0.135);
  }
  charGroup.add(chestGroup);
  gearRefs.chestCore = chestGroup;

  // 4. Floating Battle-Royale Energy Halo Ring behind shoulders (rotates continuously!)
  const haloGroup = new THREE.Group();
  haloGroup.position.set(0, 1.24, -0.26);

  const mainHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.012, 10, 64),
    new THREE.MeshBasicMaterial({ color: 0xffb703, transparent: true, opacity: 0.85 })
  );
  haloGroup.add(mainHalo);

  const innerHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.007, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.78 })
  );
  haloGroup.add(innerHalo);

  // 6 glowing diamond nodes around the halo
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const node = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.026, 0),
      i % 2 === 0 ? goldTrimMat : crimsonGlowMat
    );
    node.position.set(Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0);
    haloGroup.add(node);
  }

  charGroup.add(haloGroup);
  gearRefs.haloGroup = haloGroup;
  gearRefs.mainHalo = mainHalo;
  gearRefs.innerHalo = innerHalo;

  // 5. Sleek Wrist Bracer Glow Bands hugging forearms flush
  ['LeftForeArm', 'RightForeArm'].forEach((bName) => {
    const b = bones[bName];
    if (!b) return;
    const is = invBoneScale(b);
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.028, 0.0055, 8, 20),
      goldTrimMat
    );
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.17 / rootScale, 0);
    band.scale.set(is.x, is.y, is.z);
    b.add(band);
  });

  // 6. Subtle glowing gold stance ring right around his boots on the pedestal
  const stanceRing = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.31, 32),
    new THREE.MeshBasicMaterial({
      color: 0xffb703,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.72
    })
  );
  stanceRing.rotation.x = -Math.PI / 2;
  stanceRing.position.set(0, 0.020, 0);
  charGroup.add(stanceRing);
  gearRefs.stanceRing = stanceRing;

  return gearRefs;
}

function initLobby3D() {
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
  renderer.toneMappingExposure = 1.24;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, BASE_CAM_Y, BASE_CAM_DIST);
  camera.lookAt(LOOK_AT);

  // Free Fire Dramatic Three-Point Lobby Lighting
  scene.add(new THREE.HemisphereLight(0xfff4d6, 0x0a0b10, 0.85));

  const keyLight = new THREE.DirectionalLight(0xfff8eb, 1.9);
  keyLight.position.set(1.6, 3.0, 2.8);
  scene.add(keyLight);

  const goldRim = new THREE.DirectionalLight(PALETTE.pedestalRim, 2.1);
  goldRim.position.set(-2.4, 2.2, -1.2);
  scene.add(goldRim);

  const crimsonRim = new THREE.DirectionalLight(PALETTE.crimson, 1.75);
  crimsonRim.position.set(2.4, 1.9, -1.4);
  scene.add(crimsonRim);

  const underLight = new THREE.PointLight(PALETTE.fire, 1.25, 3.0);
  underLight.position.set(0, 0.25, 0.4);
  scene.add(underLight);

  const lobby = buildLobbyPedestal();
  scene.add(lobby.group);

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

  // Cursor look tracking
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

  // Full 360° drag-to-rotate lobby turntable (touch-safe: never hijacks vertical scroll)
  let targetRotY = 0.22;
  let curRotY = 0.22;
  let dragging = false;
  let dragLocked = false;
  let startX = 0;
  let startY = 0;
  let startRot = 0;

  stage.addEventListener(
    'pointerdown',
    (e) => {
      dragging = true;
      dragLocked = e.pointerType !== 'touch';
      startX = e.clientX;
      startY = e.clientY;
      startRot = targetRotY;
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
      targetRotY = startRot + dx * 0.011;
    },
    { passive: true }
  );
  const endDrag = () => {
    dragging = false;
    dragLocked = false;
  };
  stage.addEventListener('pointerup', endDrag, { passive: true });
  stage.addEventListener('pointercancel', endDrag, { passive: true });

  // Scroll choreography
  let scrollProgress = 0;
  let smoothScroll = 0;
  const updateScroll = () => {
    const vh = Math.max(1, window.innerHeight);
    scrollProgress = Math.max(0, Math.min(1, window.scrollY / (vh * 0.95)));
  };
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });

  let inView = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (ents) => {
        inView = ents[0].isIntersecting;
      },
      { rootMargin: '140px 0px' }
    ).observe(stage);
  }

  let charGroup = null;
  let bones = {};
  let blinkRig = null;
  let gear = null;

  const loader = new GLTFLoader();
  loader.load(
    MODEL_URL,
    (gltf) => {
      const root = gltf.scene;
      const box = new THREE.Box3().setFromObject(root);
      const size = box.getSize(new THREE.Vector3());
      const scale = 1.68 / Math.max(0.01, size.y);
      root.scale.setScalar(scale);

      // Recompute grounded bounds after scaling so feet sit cleanly on top of pedestal
      const scaledBox = new THREE.Box3().setFromObject(root);
      root.position.y = 0.015 - scaledBox.min.y;

      root.traverse((o) => {
        if (o.isMesh) o.frustumCulled = false;
        if (o.isBone) bones[o.name] = o;
      });

      charGroup = new THREE.Group();
      charGroup.add(root);
      scene.add(charGroup);

      // Attach Free Fire–style 3D tactical gear (AR visor, pauldrons, chest core, energy halo)
      gear = createTacticalGear(bones, charGroup, scale);

      // Natural heroic relaxed Free Fire lobby arms pose (eliminates stiff T-pose)
      charGroup.updateMatrixWorld(true);
      const sidePole = new THREE.Vector3(0, 0, 1);
      aimBone(bones.LeftArm, new THREE.Vector3(0.28, 0.90, 0.02));
      aimBone(bones.LeftForeArm, new THREE.Vector3(0.32, 0.62, 0.08), sidePole);
      aimBone(bones.RightArm, new THREE.Vector3(-0.28, 0.90, 0.02));
      aimBone(bones.RightForeArm, new THREE.Vector3(-0.32, 0.62, 0.08), sidePole);

      const skinHex = sampleAvatarSkinColor(root);
      blinkRig = createBlinkRig(bones.Head, skinHex);

      stage.classList.add('is-glb-ready');
      if (statusEl) statusEl.textContent = 'DRAG 360° · LIVE LOBBY';
    },
    (xhr) => {
      if (xhr.total && statusEl) {
        const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
        statusEl.textContent = `DEPLOYING ${pct}%`;
      }
    },
    () => {
      if (statusEl) statusEl.hidden = true;
    }
  );

  const clock = new THREE.Clock();

  const animate = () => {
    requestAnimationFrame(animate);
    if (document.hidden || !inView) return;

    const dt = Math.min(0.05, clock.getDelta());
    const elapsed = clock.getElapsedTime();

    curLook.x += (targetLook.x - curLook.x) * 0.08;
    curLook.y += (targetLook.y - curLook.y) * 0.08;
    smoothScroll += (scrollProgress - smoothScroll) * 0.09;

    // Gentle pedestal rotations
    lobby.outerRing.rotation.z = elapsed * 0.25;
    lobby.midRing.rotation.z = -elapsed * 0.18;

    // Animate rising fire embers
    const eAttr = lobby.embers.geometry.attributes.position;
    for (let i = 0; i < eAttr.count; i++) {
      let y = eAttr.getY(i) + lobby.emberSpeeds[i] * dt;
      if (y > 2.15) y = 0.02;
      eAttr.setY(i, y);
    }
    eAttr.needsUpdate = true;

    const sAttr = lobby.sparks.geometry.attributes.position;
    for (let i = 0; i < sAttr.count; i++) {
      let y = sAttr.getY(i) + lobby.sparkSpeeds[i] * dt;
      if (y > 2.05) y = 0.02;
      sAttr.setY(i, y);
    }
    sAttr.needsUpdate = true;

    // Smooth camera scroll zoom & subtle elevation shift
    const dynDist = BASE_CAM_DIST - smoothScroll * 0.48;
    const dynY = BASE_CAM_Y + curLook.y * -0.06 + smoothScroll * 0.28;
    camera.position.set(curLook.x * 0.16, dynY, dynDist);
    camera.lookAt(LOOK_AT.x, LOOK_AT.y + smoothScroll * 0.12, LOOK_AT.z);

    if (charGroup) {
      if (!dragging) {
        targetRotY += dt * 0.06; // subtle slow heroic turn when idle
      }
      curRotY += (targetRotY - curRotY) * 0.08;
      charGroup.rotation.y = curRotY + smoothScroll * 0.65;

      // Subtle breathing, relaxed arm sway & confident idle head glance (locked to 360° turntable angle!)
      if (gear) {
        gear.haloGroup.rotation.z = elapsed * 0.42;
        gear.innerHalo.rotation.z = -elapsed * 0.92;
        const pulse = 1 + Math.sin(elapsed * 2.8) * 0.06;
        gear.stanceRing.scale.set(pulse, pulse, 1);
        gear.chestCore.position.y = (gear.chestCore.userData.baseY ??= gear.chestCore.position.y) + Math.sin(elapsed * 2.1) * 0.008;
      }
      if (bones.Spine2) {
        bones.Spine2.rotation.x = Math.sin(elapsed * 2.1) * 0.022;
      }
      const breathe = Math.sin(elapsed * 1.9) * 0.015;
      const ry = charGroup.rotation.y;
      const sidePole = new THREE.Vector3(0, 0, 1).applyAxisAngle(UP, ry);
      const lEl = new THREE.Vector3(0.28 + breathe, 0.90, 0.02).applyAxisAngle(UP, ry);
      const lWr = new THREE.Vector3(0.32 + breathe * 1.2, 0.62, 0.08).applyAxisAngle(UP, ry);
      const rEl = new THREE.Vector3(-0.28 - breathe, 0.90, 0.02).applyAxisAngle(UP, ry);
      const rWr = new THREE.Vector3(-0.32 - breathe * 1.2, 0.62, 0.08).applyAxisAngle(UP, ry);
      charGroup.updateMatrixWorld(true);
      aimBone(bones.LeftArm, lEl);
      aimBone(bones.LeftForeArm, lWr, sidePole);
      aimBone(bones.RightArm, rEl);
      aimBone(bones.RightForeArm, rWr, sidePole);
      if (bones.Neck) {
        bones.Neck.rotation.y = curLook.x * 0.18;
        bones.Neck.rotation.x = curLook.y * 0.06;
      }
      if (bones.Head) {
        bones.Head.rotation.y = curLook.x * 0.36 + Math.sin(elapsed * 0.8) * 0.05;
        bones.Head.rotation.x = curLook.y * 0.10;
      }

      if (blinkRig) blinkRig.updateBlink(elapsed, dt);
    }

    renderer.render(scene, camera);
  };

  animate();
}

initLobby3D();
