import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

const MODEL_URL = './assets/model.glb?v=50';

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
  return {
    bg: cs.getPropertyValue('--bg').trim() || '#070a10',
    bgElev: cs.getPropertyValue('--bg-elev').trim() || '#0d131f',
    accent: cs.getPropertyValue('--accent').trim() || '#5eead4',
    blue: cs.getPropertyValue('--blue').trim() || '#c084fc'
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

    const colMap = { blue: theme.blue, accent: theme.accent, text: '#f8fafc', soft: '#cbd5e1', muted: '#94a3b8', warm: '#fde68a', live: '#4ade80' };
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
  const deskMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(theme.bgElev), roughness: 0.48, metalness: 0.35 });
  const frameMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(theme.bg).lerp(new THREE.Color('#131c31'), 0.45), roughness: 0.38, metalness: 0.72 });
  const chairMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(theme.bgElev).lerp(new THREE.Color('#142038'), 0.35), roughness: 0.6, metalness: 0.22 });
  const accentGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.accent), transparent: true, opacity: 0.72 });
  const blueGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.blue), transparent: true, opacity: 0.52 });
  const backGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.accent), transparent: true, opacity: 0.32 });

  const top = new THREE.Mesh(createRoundedSlab(1.18, 0.042, 0.62, 0.04), deskMat);
  top.position.set(0, 0.72, 0.54);
  group.add(top);

  const neonFront = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.008, 0.008), accentGlowMat);
  neonFront.position.set(0, 0.72, 0.232);
  group.add(neonFront);

  const legGeo = new THREE.CylinderGeometry(0.022, 0.020, 0.72, 16);
  [[-0.51, 0.28], [0.51, 0.28], [-0.51, 0.78], [0.51, 0.78]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, frameMat);
    leg.position.set(lx, 0.36, lz);
    group.add(leg);
  });

  const seatGeo = createRoundedSlab(0.48, 0.068, 0.45, 0.08);
  const seat = new THREE.Mesh(seatGeo, chairMat);
  seat.position.set(0, 0.47, -0.02);
  group.add(seat);

  const seatTrimMat = new THREE.LineBasicMaterial({ color: new THREE.Color(theme.accent), transparent: true, opacity: 0.55 });
  const seatTrim = new THREE.LineSegments(new THREE.EdgesGeometry(seatGeo, 28), seatTrimMat);
  seatTrim.position.copy(seat.position);
  group.add(seatTrim);

  const backGeo = createVerticalRoundedSlab(0.42, 0.48, 0.052, 0.09);
  const back = new THREE.Mesh(backGeo, chairMat);
  back.position.set(0, 0.79, -0.23);
  back.rotation.x = -0.10;
  group.add(back);

  const backTrimMat = new THREE.LineBasicMaterial({ color: new THREE.Color(theme.accent), transparent: true, opacity: 0.55 });
  const backTrim = new THREE.LineSegments(new THREE.EdgesGeometry(backGeo, 28), backTrimMat);
  backTrim.position.copy(back.position);
  backTrim.rotation.copy(back.rotation);
  group.add(backTrim);

  const spineBar = new THREE.Mesh(createRoundedSlab(0.06, 0.032, 0.16, 0.012), frameMat);
  spineBar.position.set(0, 0.50, -0.22);
  spineBar.rotation.x = 0.25;
  group.add(spineBar);

  const armGeo = createRoundedSlab(0.055, 0.032, 0.28, 0.02);
  [-0.25, 0.25].forEach((ax) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.17, 12), frameMat);
    post.position.set(ax, 0.55, -0.04);
    group.add(post);
    const pad = new THREE.Mesh(armGeo, chairMat);
    pad.position.set(ax, 0.64, -0.02);
    group.add(pad);
  });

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

  monitorGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.43, 0.03), frameMat));

  const backGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.71, 0.37), backGlowMat);
  backGlow.position.set(0, 0, 0.021);
  monitorGroup.add(backGlow);

  const screenObj = createCodeScreenTexture(theme);
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.71, 0.39), new THREE.MeshBasicMaterial({ map: screenObj.tex }));
  screenMesh.position.set(0, 0, -0.018);
  screenMesh.rotation.y = Math.PI;
  monitorGroup.add(screenMesh);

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

function initDualGlbScenes() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const heroWrap = document.getElementById('heroAvatarWrap');
  const heroCanvas = document.getElementById('heroGlbCanvas');
  const heroStatus = document.getElementById('heroGlbStatus');

  const deskWrap = document.getElementById('charVisual');
  const deskCanvas = document.getElementById('glbAvatarCanvas');
  const deskStatus = document.getElementById('glbStatus');

  if (!heroCanvas && !deskCanvas) return;

  let theme = readThemePalette();
  const targetLook = { x: 0, y: 0 };
  const curLook = { x: 0, y: 0 };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    targetLook.x = Math.max(-1, Math.min(1, (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1));
    targetLook.y = Math.max(-1, Math.min(1, (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1));
  }, { passive: true });

  // Scene 1: Hero Centered Portrait Bust
  let heroObj = null;
  if (heroWrap && heroCanvas) {
    try {
      const renderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
      camera.position.set(0, 1.48, 1.38);
      camera.lookAt(0, 1.40, 0);

      scene.add(new THREE.HemisphereLight(0xdbeafe, 0x090b12, 1.0));
      const key = new THREE.DirectionalLight(0xfff4e6, 1.9);
      key.position.set(1.5, 2.5, 2.4);
      scene.add(key);

      const leftRim = new THREE.DirectionalLight(new THREE.Color(theme.accent), 1.8);
      leftRim.position.set(-2.2, 2.0, -1.2);
      scene.add(leftRim);

      const rightRim = new THREE.DirectionalLight(new THREE.Color(theme.blue), 1.8);
      rightRim.position.set(2.2, 1.8, -1.0);
      scene.add(rightRim);

      const resize = () => {
        const r = heroWrap.getBoundingClientRect();
        camera.aspect = Math.max(1, r.width) / Math.max(1, r.height);
        camera.updateProjectionMatrix();
        renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
      };
      resize();
      window.addEventListener('resize', resize, { passive: true });

      let inView = true;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; }, { rootMargin: '120px 0px' }).observe(heroWrap);
      }

      heroObj = { renderer, scene, camera, leftRim, rightRim, inView: () => inView, root: null, mixer: null, bones: {} };
    } catch (_) {}
  }

  // Scene 2: Workstation Seated Typing Scene
  let deskObj = null;
  if (deskWrap && deskCanvas) {
    try {
      const renderer = new THREE.WebGLRenderer({ canvas: deskCanvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
      camera.position.set(Math.sin(BASE_CAM_ANGLE) * CAM_DIST, 1.28, Math.cos(BASE_CAM_ANGLE) * CAM_DIST + 0.15);
      camera.lookAt(LOOK_AT);

      scene.add(new THREE.HemisphereLight(0xdbeafe, 0x090b12, 0.92));
      const key = new THREE.DirectionalLight(0xfff4e6, 1.75);
      key.position.set(2.4, 3.1, -1.6);
      scene.add(key);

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
        const r = deskWrap.getBoundingClientRect();
        camera.aspect = Math.max(1, r.width) / Math.max(1, r.height);
        camera.updateProjectionMatrix();
        renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
      };
      resize();
      window.addEventListener('resize', resize, { passive: true });

      let inView = true;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; }, { rootMargin: '120px 0px' }).observe(deskWrap);
      }

      let targetAngle = BASE_CAM_ANGLE, curAngle = BASE_CAM_ANGLE, curDist = CAM_DIST, curScroll = 1;
      let dragging = false, dragLocked = false, dragStartX = 0, dragStartY = 0, dragBase = BASE_CAM_ANGLE;

      deskCanvas.addEventListener('pointerdown', (e) => {
        dragging = true;
        dragLocked = e.pointerType !== 'touch';
        dragStartX = e.clientX; dragStartY = e.clientY;
        dragBase = targetAngle;
        if (dragLocked) deskCanvas.setPointerCapture?.(e.pointerId);
      }, { passive: true });
      deskCanvas.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - dragStartX, dy = e.clientY - dragStartY;
        if (!dragLocked) {
          if (Math.hypot(dx, dy) < 6) return;
          if (Math.abs(dy) >= Math.abs(dx)) { dragging = false; return; }
          dragLocked = true;
        }
        targetAngle = Math.max(MIN_CAM_ANGLE, Math.min(MAX_CAM_ANGLE, dragBase + dx * 0.006));
      }, { passive: true });
      const endDrag = () => { dragging = false; dragLocked = false; };
      deskCanvas.addEventListener('pointerup', endDrag);
      deskCanvas.addEventListener('pointercancel', endDrag);

      const getScrollProg = () => {
        const r = deskWrap.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        return Math.max(0, Math.min(1, (vh - r.top) / Math.max(1, vh * 0.5 + r.height * 0.5)));
      };
      curScroll = getScrollProg();

      deskObj = {
        renderer, scene, camera, ws, blueRim, accentRim, monitorLight,
        inView: () => inView, root: null, bones: {}, glbReady: false,
        getScrollProg,
        state: { targetAngle, curAngle, curDist, curScroll, dragging: () => dragging }
      };
    } catch (_) {}
  }

  // Sync theme changes dynamically to BOTH 3D scenes
  new MutationObserver(() => {
    theme = readThemePalette();
    if (heroObj) {
      heroObj.leftRim.color.set(theme.accent);
      heroObj.rightRim.color.set(theme.blue);
    }
    if (deskObj) {
      deskObj.accentRim.color.set(theme.accent);
      deskObj.monitorLight.color.set(theme.accent);
      deskObj.blueRim.color.set(theme.blue);
      deskObj.ws.updateTheme(theme);
      deskObj.ws.screenObj.redraw(theme);
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-accent'] });

  // Single GLB Download shared cleanly across both scenes!
  const loader = new GLTFLoader();
  loader.load(
    MODEL_URL,
    (gltf) => {
      if (heroObj) {
        const heroModel = gltf.scene;
        const box = new THREE.Box3().setFromObject(heroModel);
        const size = box.getSize(new THREE.Vector3());
        const scale = 1.66 / Math.max(0.01, size.y);
        heroModel.scale.setScalar(scale);
        heroModel.traverse((o) => {
          if (o.isMesh) o.frustumCulled = false;
          if (o.isBone) heroObj.bones[o.name] = o;
        });
        heroObj.scene.add(heroModel);
        heroObj.root = heroModel;
        if (gltf.animations && gltf.animations.length) {
          heroObj.mixer = new THREE.AnimationMixer(heroModel);
          heroObj.mixer.clipAction(gltf.animations[0]).play();
        }
        heroWrap.classList.add('is-glb-ready');
        if (heroStatus) heroStatus.hidden = true;
      }

      if (deskObj) {
        const deskModel = SkeletonUtils.clone(gltf.scene);
        const box = new THREE.Box3().setFromObject(deskModel);
        const size = box.getSize(new THREE.Vector3());
        const scale = 1.66 / Math.max(0.01, size.y);
        deskModel.scale.setScalar(scale);
        deskModel.traverse((o) => {
          if (o.isMesh) o.frustumCulled = false;
          if (o.isBone) deskObj.bones[o.name] = o;
        });
        deskObj.scene.add(deskModel);
        deskObj.root = deskModel;

        const b = deskObj.bones;
        if (b.Hips) { b.Hips.position.set(0, 0.56, -0.02); b.Hips.rotation.set(0.04, 0, 0); }
        if (b.Spine) b.Spine.rotation.set(0.07, 0, 0);
        if (b.Spine1) b.Spine1.rotation.set(0.06, 0, 0);
        if (b.Spine2) b.Spine2.rotation.set(0.05, 0, 0);

        const legPole = new THREE.Vector3(-1, 0, 0);
        aimBone(b.LeftUpLeg, new THREE.Vector3(0.11, 0.52, 0.34), legPole);
        aimBone(b.LeftLeg, new THREE.Vector3(0.11, 0.08, 0.36), legPole);
        aimBone(b.RightUpLeg, new THREE.Vector3(-0.11, 0.52, 0.34), legPole);
        aimBone(b.RightLeg, new THREE.Vector3(-0.11, 0.08, 0.36), legPole);

        deskObj.glbReady = true;
        deskWrap.classList.add('is-glb-ready');
        if (deskStatus) deskStatus.hidden = true;
      }
    },
    (xhr) => {
      if (xhr.total) {
        const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
        if (heroStatus) heroStatus.textContent = `LOADING 3D · ${pct}%`;
        if (deskStatus) deskStatus.textContent = `LOADING 3D · ${pct}%`;
      }
    },
    () => {
      if (heroStatus) heroStatus.hidden = true;
      if (deskStatus) deskStatus.hidden = true;
    }
  );

  const worldRight = new THREE.Vector3(1, 0, 0);
  const elbowL = new THREE.Vector3(), wristL = new THREE.Vector3();
  const elbowR = new THREE.Vector3(), wristR = new THREE.Vector3();
  const clock = new THREE.Clock();
  let frameCounter = 0;

  const animate = () => {
    requestAnimationFrame(animate);
    if (document.hidden) return;

    const dt = Math.min(0.05, clock.getDelta());
    const elapsed = clock.getElapsedTime();
    frameCounter++;

    curLook.x += (targetLook.x - curLook.x) * 0.08;
    curLook.y += (targetLook.y - curLook.y) * 0.08;

    if (heroObj && heroObj.inView()) {
      if (heroObj.mixer) heroObj.mixer.update(dt);
      const b = heroObj.bones;
      if (heroObj.root) heroObj.root.rotation.y = curLook.x * 0.14;
      if (b.Neck) {
        b.Neck.rotation.y = curLook.x * 0.18;
        b.Neck.rotation.x = curLook.y * 0.08;
      }
      if (b.Head) {
        b.Head.rotation.y = curLook.x * 0.36;
        b.Head.rotation.x = curLook.y * 0.16;
      }
      heroObj.renderer.render(heroObj.scene, heroObj.camera);
    }

    if (deskObj && deskObj.inView()) {
      const st = deskObj.state;
      if (frameCounter % 3 === 0) deskObj.ws.screenObj.redraw(theme);
      deskObj.ws.keys.forEach((k, idx) => {
        k.position.y = k.userData.baseY - (Math.sin(elapsed * 14 + idx * 1.9) > 0.88 ? 0.006 : 0);
      });

      const tScroll = deskObj.getScrollProg();
      st.curScroll += (tScroll - st.curScroll) * 0.1;
      const eased = 1 - Math.pow(1 - st.curScroll, 3);
      const inv = 1 - eased;

      if (!st.dragging()) {
        st.targetAngle = Math.max(MIN_CAM_ANGLE, Math.min(MAX_CAM_ANGLE, BASE_CAM_ANGLE + curLook.x * 0.45));
      }
      st.curAngle += (st.targetAngle + inv * 0.45 - st.curAngle) * 0.1;
      st.curDist += (CAM_DIST + inv * 0.8 - st.curDist) * 0.1;
      if (deskObj.glbReady) deskCanvas.style.opacity = (0.18 + eased * 0.82).toFixed(3);

      deskObj.camera.position.set(
        Math.sin(st.curAngle) * st.curDist,
        1.26 + curLook.y * -0.06,
        Math.cos(st.curAngle) * st.curDist + 0.15
      );
      deskObj.camera.lookAt(LOOK_AT);

      const b = deskObj.bones;
      if (deskObj.root) {
        if (b.Spine2) b.Spine2.rotation.x = 0.06 + Math.sin(elapsed * 2.1) * 0.022;
        const tapL = Math.max(0, Math.sin(elapsed * 13.5)) * 0.022;
        const tapR = Math.max(0, Math.sin(elapsed * 13.5 + Math.PI)) * 0.022;
        const driftL = Math.sin(elapsed * 3.1) * 0.032;
        const driftR = Math.cos(elapsed * 2.8) * 0.032;

        elbowL.set(0.24, 0.84, 0.12);
        wristL.set(0.095 + driftL, 0.795 + tapL, 0.31);
        aimBone(b.LeftArm, elbowL);
        aimBone(b.LeftForeArm, wristL, worldRight);
        if (b.LeftHand) aimBone(b.LeftHand, new THREE.Vector3(0.085 + driftL, 0.77 + tapL * 0.5, 0.41), worldRight);

        elbowR.set(-0.24, 0.84, 0.12);
        wristR.set(-0.095 + driftR, 0.795 + tapR, 0.31);
        aimBone(b.RightArm, elbowR);
        aimBone(b.RightForeArm, wristR, worldRight);
        if (b.RightHand) aimBone(b.RightHand, new THREE.Vector3(-0.085 + driftR, 0.77 + tapR * 0.5, 0.41), worldRight);

        ['Index', 'Middle', 'Ring'].forEach((fn, fi) => {
          const tL = 0.42 + Math.sin(elapsed * 15 + fi * 1.4) * 0.24;
          const tR = 0.42 + Math.cos(elapsed * 15 + fi * 1.6) * 0.24;
          if (b[`LeftHand${fn}1`]) b[`LeftHand${fn}1`].rotation.x = tL;
          if (b[`LeftHand${fn}2`]) b[`LeftHand${fn}2`].rotation.x = 0.45;
          if (b[`RightHand${fn}1`]) b[`RightHand${fn}1`].rotation.x = tR;
          if (b[`RightHand${fn}2`]) b[`RightHand${fn}2`].rotation.x = 0.45;
        });

        if (b.Neck) { b.Neck.rotation.y = curLook.x * 0.2; b.Neck.rotation.x = 0.14 + curLook.y * 0.06; }
        if (b.Head) { b.Head.rotation.y = curLook.x * 0.5 + Math.sin(elapsed * 1.2) * 0.03; b.Head.rotation.x = 0.06 + curLook.y * 0.12; }
      }
      deskObj.renderer.render(deskObj.scene, deskObj.camera);
    }
  };
  animate();
}

initDualGlbScenes();
