import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LIME = 0xc8ff00;
const GREY = 0x525866;
const FAINT = 0x262932;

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
  const step = isMobile ? 6 : 4;
  for (let y = 0; y < c.height; y += step) {
    for (let x = 0; x < c.width; x += step) {
      if (img[(y * c.width + x) * 4 + 3] > 140) {
        pts.push(
          ((x - c.width * 0.5) / c.width) * 7.6,
          ((c.height * 0.5 - y) / c.height) * 2.9,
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

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0b0d, 0.022);

  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 140);
  camera.position.set(0, 0.35, 8);

  // Subtle architectural grid floor running along the full 8-scene path
  const grid = new THREE.GridHelper(320, isMobile ? 36 : 64, GREY, FAINT);
  grid.rotation.z = 0;
  grid.position.set(0, -3.4, -70);
  grid.scale.set(0.35, 1, 1);
  scene.add(grid);

  const ceilingGrid = new THREE.GridHelper(320, isMobile ? 32 : 52, FAINT, FAINT);
  ceilingGrid.position.set(0, 4.6, -70);
  ceilingGrid.scale.set(0.35, 1, 1);
  scene.add(ceilingGrid);

  // =========================================================================
  // THE GLOWING DATA PACKET (TRAVELS Z = -1 -> -140 WITH CAMERA)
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
  // SCENE 1 (z = 0): HERO PARTICLES -> BREAK INTO PACKET
  // =========================================================================
  const heroBase = createTextScatterData(isMobile);
  const heroCount = heroBase.length / 3;
  const heroPos = new Float32Array(heroBase);
  const heroDirs = new Float32Array(heroBase.length);
  for (let i = 0; i < heroCount; i++) {
    const ix = i * 3;
    const dx = heroBase[ix] * 0.55 + (Math.random() - 0.5) * 3.5;
    const dy = heroBase[ix + 1] * 0.65 + (Math.random() - 0.5) * 2.5;
    const dz = -4 - Math.random() * 10;
    heroDirs[ix] = dx; heroDirs[ix + 1] = dy; heroDirs[ix + 2] = dz;
  }
  const heroGeo = new THREE.BufferGeometry();
  heroGeo.setAttribute('position', new THREE.BufferAttribute(heroPos, 3));
  const heroMat = new THREE.PointsMaterial({
    color: LIME,
    size: isMobile ? 0.085 : 0.065,
    transparent: true,
    opacity: 0.88,
    depthWrite: false
  });
  const heroParticles = new THREE.Points(heroGeo, heroMat);
  heroParticles.position.set(0, 0.5, 0);
  scene.add(heroParticles);

  // =========================================================================
  // SCENE 2 (z = -20): FRONTEND UI LAYERS SNAPPING INTO GIANT BROWSER
  // =========================================================================
  const browserGroup = new THREE.Group();
  browserGroup.position.set(isMobile ? 0 : 1.75, 0, -20);
  scene.add(browserGroup);

  const uiLayers = [];
  const layerSpecs = [
    { w: 3.8, h: 2.5, start: [-1.4, 0.6, 4.2], end: [0, 0, 0], col: LIME },
    { w: 3.5, h: 0.34, start: [1.5, 1.3, 2.5], end: [0, 0.92, 0.14], col: 0xf3f3ef },
    { w: 1.0, h: 1.55, start: [-1.8, -0.7, -2.4], end: [-1.15, -0.22, 0.24], col: GREY },
    { w: 2.35, h: 1.55, start: [1.7, -0.8, -3.5], end: [0.58, -0.22, 0.32], col: LIME }
  ];
  layerSpecs.forEach((sp) => {
    const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(sp.w, sp.h, 0.04));
    const mat = new THREE.LineBasicMaterial({ color: sp.col, transparent: true, opacity: 0.85 });
    const mesh = new THREE.LineSegments(edges, mat);
    mesh.position.set(...sp.start);
    browserGroup.add(mesh);
    uiLayers.push({ mesh, start: sp.start, end: sp.end });
  });

  // =========================================================================
  // SCENE 3 (z = -40): BACKEND TUNNEL OF AUTH & FASTAPI GATES
  // =========================================================================
  const backendGroup = new THREE.Group();
  scene.add(backendGroup);
  const gates = [];
  const gateZ = [-33, -37.5, -42, -46.5];
  gateZ.forEach((gz, gi) => {
    const mat = new THREE.LineBasicMaterial({ color: GREY, transparent: true, opacity: 0.72 });
    const outer = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(4.4 - gi * 0.2, 3.2 - gi * 0.15, 0.22)), mat);
    outer.position.set(isMobile ? 0 : -1.2, 0, gz);
    backendGroup.add(outer);
    gates.push({ mesh: outer, mat, z: gz });
  });

  // =========================================================================
  // SCENE 4 (z = -60): AI VISION ROTATING 3D LEAF + SWEEPING SCAN PLANE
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
  const barHeights = [1.4, 2.5, 1.85, 3.1, 2.2, 2.85];
  barHeights.forEach((h, bi) => {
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
  // SCENE 6 (z = -102 .. -116): ARCHITECTURAL PROJECT CASE STUDY FRAMES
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
  // SCENE 7 (z = -126 .. -131): SERVER-LOG TIMELINE MILESTONES
  // =========================================================================
  const careerGroup = new THREE.Group();
  scene.add(careerGroup);
  const milestonePlates = [];
  [-125, -128.5, -132].forEach((mz, mi) => {
    const mat = new THREE.LineBasicMaterial({ color: GREY, transparent: true, opacity: 0.7 });
    const plate = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.6, 0.65, 0.08)), mat);
    plate.position.set(mi % 2 === 0 ? -1.8 : 1.8, -2.5, mz);
    careerGroup.add(plate);
    milestonePlates.push({ mesh: plate, mat, targetY: -0.2 + mi * 0.45 });
  });

  // =========================================================================
  // SCENE 8 (z = -142): ENVELOPE FOLDS & OPENS ("200 OK, LET'S TALK")
  // =========================================================================
  const envGroup = new THREE.Group();
  envGroup.position.set(isMobile ? 0 : 1.85, -0.1, -142);
  scene.add(envGroup);

  const envMat = new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.9 });
  const envBody = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.2, 2.0, 0.14)), envMat);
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
  // GSAP SCROLLTRIGGER STATE (SCRUB: TRUE, ZERO SCROLL HIJACK)
  // =========================================================================
  const state = {
    camZ: 8,
    camX: 0,
    s1: 0,
    s2: 0,
    s3: 0,
    s4: 0,
    s5: 0,
    s7: 0,
    s8: 0,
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

  // Case study screenshot swing-in from Z depth (Scene 6)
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

  // Trigger brief packet pulse when user clicks "Send Request" or submits valid contact form
  window.addEventListener('yk:packet-launch', () => {
    gsap.fromTo(state, { pulse: 1 }, { pulse: 0, duration: 0.9, ease: 'power2.out' });
  });

  const resize = () => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    ScrollTrigger.refresh();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Render loop paused when tab hidden
  const clock = new THREE.Clock();
  const limeColor = new THREE.Color(LIME);
  const greyColor = new THREE.Color(GREY);

  const animate = () => {
    requestAnimationFrame(animate);
    if (document.hidden) return;

    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.getElapsedTime();

    // Update camera & packet along main spline
    camera.position.z += (state.camZ - camera.position.z) * 0.14;
    const packetTargetZ = camera.position.z - 8.2;
    packetGroup.position.z = packetTargetZ;
    packetGroup.position.x = Math.sin(camera.position.z * 0.045) * (isMobile ? 0.35 : 0.75);
    packetGroup.position.y = 0.15 + Math.cos(t * 2.2) * 0.08;
    packetCore.rotation.y += dt * 2.4;
    packetCore.rotation.x += dt * 1.4;
    packetWire.rotation.z -= dt * 1.2;
    const pulseScale = 1 + state.pulse * 0.85;
    packetGroup.scale.setScalar(pulseScale);

    // 1. Hero particle burst into packet
    const s1Ease = Math.min(1, state.s1 * 1.45);
    const hAttr = heroGeo.getAttribute('position');
    for (let i = 0; i < heroCount; i++) {
      const ix = i * 3;
      hAttr.array[ix] = THREE.MathUtils.lerp(heroBase[ix], heroDirs[ix], s1Ease);
      hAttr.array[ix + 1] = THREE.MathUtils.lerp(heroBase[ix + 1], heroDirs[ix + 1], s1Ease);
      hAttr.array[ix + 2] = THREE.MathUtils.lerp(heroBase[ix + 2], heroDirs[ix + 2], s1Ease);
    }
    hAttr.needsUpdate = true;
    heroMat.opacity = Math.max(0.08, 0.88 - s1Ease * 0.72);

    // 2. Frontend UI plates lock cleanly into browser frame
    const s2Lock = Math.min(1, state.s2 * 1.1);
    uiLayers.forEach((l) => {
      l.mesh.position.set(
        THREE.MathUtils.lerp(l.start[0], l.end[0], s2Lock),
        THREE.MathUtils.lerp(l.start[1], l.end[1], s2Lock),
        THREE.MathUtils.lerp(l.start[2], l.end[2], s2Lock)
      );
    });
    browserGroup.rotation.y = (1 - s2Lock) * -0.35;

    // 3. Backend gates illuminate as packet crosses Z
    gates.forEach((g) => {
      const dist = Math.abs(packetTargetZ - g.z);
      const lit = Math.max(0, 1 - dist / 4.2);
      g.mat.color.copy(greyColor).lerp(limeColor, lit);
      g.mat.opacity = 0.45 + lit * 0.55;
      g.mesh.scale.setScalar(1 + lit * 0.08);
    });

    // 4. AI rotating leaf + scan plane sweep
    leafMesh.rotation.y = t * 0.55 + state.s4 * Math.PI;
    scanGroup.position.y = -1.6 + state.s4 * 3.2 + Math.sin(t * 1.6) * 0.12;

    // 5. Data bars rise into stacked table/chart columns
    chartBars.forEach((cb, idx) => {
      const localP = Math.max(0.06, Math.min(1, state.s5 * 1.35 - idx * 0.06));
      cb.bar.scale.y = localP * cb.targetH;
    });

    // 7. Career milestone slabs rise along spine
    milestonePlates.forEach((mp, idx) => {
      const p = Math.max(0, Math.min(1, state.s7 * 1.4 - idx * 0.15));
      mp.mesh.position.y = THREE.MathUtils.lerp(-2.5, mp.targetY, p);
      mp.mat.color.copy(greyColor).lerp(limeColor, p);
    });

    // 8. Envelope folds and opens top flap on Contact ("200 OK, let's talk")
    const flapOpen = Math.max(0, Math.min(1, state.s8 * 1.2));
    envFlapPivot.rotation.x = -flapOpen * (Math.PI * 0.72);
    envGroup.rotation.y = Math.sin(t * 0.6) * 0.08 + (1 - flapOpen) * 0.4;

    renderer.render(scene, camera);
  };
  animate();
}

initFollowTheRequest3D();
