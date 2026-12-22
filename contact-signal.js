import * as THREE from 'three';

function latLonToVec3(latDeg, lonDeg, radius) {
  const phi = THREE.MathUtils.degToRad(90 - latDeg);
  const theta = THREE.MathUtils.degToRad(lonDeg + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createPaperPlaneMesh(accentHex) {
  const group = new THREE.Group();
  const geo = new THREE.BufferGeometry();
  // Sleek folded origami dart pointing along +Z
  const verts = new Float32Array([
    0, 0, 0.22,    -0.14, 0.04, -0.14,   0, 0.01, -0.06,
    0, 0, 0.22,     0, 0.01, -0.06,      0.14, 0.04, -0.14,
    0, 0, 0.22,     0, 0.01, -0.06,      0, -0.07, -0.10,
    0, 0, 0.22,     0, -0.07, -0.10,     0, 0.01, -0.06
  ]);
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(accentHex),
    side: THREE.DoubleSide
  });
  const body = new THREE.Mesh(geo, mat);

  const edgeGeo = new THREE.EdgesGeometry(geo);
  const edges = new THREE.LineSegments(
    edgeGeo,
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })
  );
  group.add(body, edges);
  group.scale.setScalar(1.35);
  return group;
}

function initContactSignalScene() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const section = document.getElementById('contact');
  const stageEl = document.getElementById('signalStage');
  const canvas = document.getElementById('signalCanvas');
  const formEl = document.getElementById('contactForm');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const labelEl = document.getElementById('signalLabel');

  if (!section || !stageEl || !canvas) return;

  // Gentle mouse tilt on Contact Form (desktop fine pointer only, max 4 deg, off under reduced-motion)
  if (formEl && finePointer && !reducedMotion) {
    formEl.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = formEl.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
      const ny = ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
      const rx = (-ny * 4).toFixed(2);
      const ry = (nx * 4).toFixed(2);
      formEl.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }, { passive: true });
    formEl.addEventListener('pointerleave', () => {
      formEl.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg)';
    }, { passive: true });
  }

  if (reducedMotion) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (_) {
    return;
  }
  if (!renderer.getContext()) return;

  const cs = getComputedStyle(document.documentElement);
  const accentHex = cs.getPropertyValue('--accent').trim() || '#5eead4';
  const accentColor = new THREE.Color(accentHex);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  camera.position.set(0, 0, 10);
  camera.lookAt(0, 0, 0);

  // Soft particle field across entire #contact section with mouse parallax
  const isMobile = window.innerWidth < 768;
  const pCount = isMobile ? 38 : 96;
  const pPos = new Float32Array(pCount * 3);
  const pBase = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const x = (Math.random() - 0.5) * 18;
    const y = (Math.random() - 0.5) * 9.5;
    const z = (Math.random() - 0.5) * 5 - 1.5;
    pPos[i * 3] = x; pPos[i * 3 + 1] = y; pPos[i * 3 + 2] = z;
    pBase[i * 3] = x; pBase[i * 3 + 1] = y; pBase[i * 3 + 2] = z;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: accentColor,
    size: isMobile ? 0.065 : 0.055,
    transparent: true,
    opacity: 0.45,
    depthWrite: false
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Globe Root (dynamically synced to exact #signalStage DOM center)
  const globeAnchor = new THREE.Group();
  scene.add(globeAnchor);

  const globeRadius = 1.48;
  const globeGroup = new THREE.Group();
  // Orient India (21.5°N, 78.9°E) cleanly facing viewer initially
  const baseIndiaYaw = -THREE.MathUtils.degToRad(78.9 + 90);
  globeGroup.rotation.y = baseIndiaYaw;
  globeGroup.rotation.x = THREE.MathUtils.degToRad(14);
  globeAnchor.add(globeGroup);

  // Dark inner occlusion sphere + crisp low-poly wireframe globe
  const icoGeo = new THREE.IcosahedronGeometry(globeRadius, 2);
  const coreMesh = new THREE.Mesh(
    icoGeo,
    new THREE.MeshBasicMaterial({ color: 0x070a10, transparent: true, opacity: 0.88 })
  );
  const wireMat = new THREE.LineBasicMaterial({ color: accentColor, transparent: true, opacity: 0.42 });
  const wireMesh = new THREE.LineSegments(new THREE.WireframeGeometry(icoGeo), wireMat);
  const outerRingMat = new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.20 });
  const eqGeo = new THREE.EdgesGeometry(new THREE.RingGeometry(globeRadius * 1.18, globeRadius * 1.19, 48));
  const eqRing = new THREE.LineSegments(eqGeo, outerRingMat);
  eqRing.rotation.x = Math.PI * 0.46;
  globeGroup.add(coreMesh, wireMesh, eqRing);

  // Glowing marker on India (20.6°N, 78.9°E)
  const indiaPos = latLonToVec3(20.6, 78.9, globeRadius + 0.025);
  const indiaBeacon = new THREE.Group();
  indiaBeacon.position.copy(indiaPos);
  indiaBeacon.lookAt(indiaPos.clone().multiplyScalar(2));

  const indiaDotMat = new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 1 });
  const indiaDot = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 14), indiaDotMat);
  const indiaHaloMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
  const indiaHalo = new THREE.Mesh(new THREE.RingGeometry(0.09, 0.145, 24), indiaHaloMat);
  indiaBeacon.add(indiaDot, indiaHalo);
  globeGroup.add(indiaBeacon);

  // India Signal Ripples (triggered when paper plane arrives)
  const ripples = [0, 1].map(() => {
    const rm = new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.11, 0.17, 32), rm);
    mesh.visible = false;
    indiaBeacon.add(mesh);
    return { mesh, mat: rm };
  });

  // 3 Orbiting Nodes (GitHub, LinkedIn, Resume) reading href dynamically from existing links
  const getHref = (sel, fallback) => document.querySelector(sel)?.getAttribute('href') || fallback;
  const nodeConfigs = [
    {
      id: 'github',
      label: 'GitHub ↗',
      url: getHref('#channelList a[href*="github.com"]', 'https://github.com/yogesh000v'),
      download: false,
      radius: 2.02, speed: 0.42, phase: 0.4, tiltX: 0.36, tiltZ: -0.22, color: '#5eead4'
    },
    {
      id: 'linkedin',
      label: 'LinkedIn ↗',
      url: getHref('#channelList a[href*="linkedin.com"]', 'https://www.linkedin.com/in/yogesh000v'),
      download: false,
      radius: 2.24, speed: 0.34, phase: 2.5, tiltX: -0.32, tiltZ: 0.28, color: '#99f6e4'
    },
    {
      id: 'resume',
      label: 'Resume PDF ↗',
      url: getHref('#channelList a[href*="Yogesh_Kumar_Resume.pdf"]', 'Yogesh_Kumar_Resume.pdf'),
      download: false,
      radius: 2.42, speed: 0.29, phase: 4.5, tiltX: 0.22, tiltZ: 0.42, color: '#f8fafc'
    }
  ];

  const orbitNodes = [];
  const hitMeshes = [];
  nodeConfigs.forEach((cfg) => {
    const pivot = new THREE.Group();
    pivot.rotation.set(cfg.tiltX, 0, cfg.tiltZ);

    const orbitTrack = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: 56 }, (_, k) => {
          const a = (k / 56) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(a) * cfg.radius, 0, Math.sin(a) * cfg.radius);
        })
      ),
      new THREE.LineBasicMaterial({ color: accentColor, transparent: true, opacity: 0.14 })
    );
    pivot.add(orbitTrack);

    const holder = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.115, 1),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(cfg.color), transparent: true, opacity: 0.95 })
    );
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.15, 0.185, 20),
      new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(0.30, 8, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.userData.nodeIdx = orbitNodes.length;
    holder.add(core, ring, hit);
    pivot.add(holder);
    globeAnchor.add(pivot);

    hitMeshes.push(hit);
    orbitNodes.push({ ...cfg, holder, ring, scale: 1, angle: cfg.phase });
  });

  // Paper Plane for "Send Signal" animation
  const plane = createPaperPlaneMesh(accentHex);
  plane.visible = false;
  scene.add(plane);

  // Sync 3D coordinates of #signalStage & #contactForm inside full-section #signalCanvas
  const stageWorldPos = new THREE.Vector3(2.2, 0, 0);
  const formWorldPos = new THREE.Vector3(-2.4, -0.4, 0);
  let stageScaleFactor = 1;

  const domPointToWorld = (clientX, clientY, targetVec) => {
    const cr = canvas.getBoundingClientRect();
    if (!cr.width || !cr.height) return;
    const ndcX = ((clientX - cr.left) / cr.width) * 2 - 1;
    const ndcY = -(((clientY - cr.top) / cr.height) * 2 - 1);
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const halfH = Math.tan(vFov * 0.5) * camera.position.z;
    const halfW = halfH * camera.aspect;
    targetVec.set(ndcX * halfW, ndcY * halfH, 0);
  };

  const syncLayout = () => {
    const cr = section.getBoundingClientRect();
    const w = Math.max(1, cr.width);
    const h = Math.max(1, cr.height);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);

    const sr = stageEl.getBoundingClientRect();
    domPointToWorld(sr.left + sr.width * 0.5, sr.top + sr.height * 0.5, stageWorldPos);
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const worldHeight = 2 * Math.tan(vFov * 0.5) * camera.position.z;
    const pxToWorld = worldHeight / h;
    stageScaleFactor = Math.max(0.24, Math.min(0.98, (Math.min(sr.width, sr.height) * pxToWorld) / 5.45));

    const br = (submitBtn || formEl)?.getBoundingClientRect();
    if (br) domPointToWorld(br.left + br.width * 0.5, br.top + br.height * 0.5, formWorldPos);
  };
  syncLayout();
  window.addEventListener('resize', syncLayout, { passive: true });

  // Interactions state
  let inView = false;
  let hasEntered = false;
  let enterTime = -1;
  let enterEase = 0;

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((ents) => {
      inView = ents[0].isIntersecting;
      if (inView) {
        syncLayout();
        if (!hasEntered) { hasEntered = true; enterTime = performance.now(); }
      }
    }, { rootMargin: '80px 0px' }).observe(section);
  } else {
    inView = true;
    hasEntered = true;
    enterEase = 1;
  }

  let fieldFocused = false;
  const focusFields = ['#contactName', '#contactEmail', '#contactMessage']
    .map((s) => document.querySelector(s))
    .filter(Boolean);
  focusFields.forEach((inp) => {
    inp.addEventListener('focus', () => { fieldFocused = true; });
    inp.addEventListener('blur', () => {
      fieldFocused = focusFields.some((el) => document.activeElement === el);
    });
  });

  const ptr = { x: 0, y: 0 };
  const raycaster = new THREE.Raycaster();
  const mouseNdc = new THREE.Vector2(-9, -9);
  let hoveredIdx = -1;

  section.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = section.getBoundingClientRect();
    ptr.x = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
    ptr.y = ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
  }, { passive: true });

  stageEl.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const cr = canvas.getBoundingClientRect();
    mouseNdc.x = ((e.clientX - cr.left) / Math.max(1, cr.width)) * 2 - 1;
    mouseNdc.y = -(((e.clientY - cr.top) / Math.max(1, cr.height)) * 2 - 1);
  }, { passive: true });

  stageEl.addEventListener('pointerleave', () => {
    mouseNdc.set(-9, -9);
    hoveredIdx = -1;
    stageEl.style.cursor = 'default';
    if (labelEl) labelEl.hidden = true;
  }, { passive: true });

  stageEl.addEventListener('click', () => {
    if (hoveredIdx < 0) return;
    const node = orbitNodes[hoveredIdx];
    if (!node || !node.url) return;
    window.open(node.url, '_blank', 'noopener,noreferrer');
  });

  // Signal flight state (triggered ONLY on valid Contact Form submit)
  let flightStart = -1;
  let rippleStart = -1;
  const flightDuration = 1850;
  const rippleDuration = 1400;
  let flightCurve = null;

  const launchSignalFlight = () => {
    syncLayout();
    const start = formWorldPos.clone().add(new THREE.Vector3(0, 0, 1.4));
    const mid1 = stageWorldPos.clone().add(new THREE.Vector3(-1.4 * stageScaleFactor, 1.55 * stageScaleFactor, 1.9 * stageScaleFactor));
    const loopBack = stageWorldPos.clone().add(new THREE.Vector3(1.9 * stageScaleFactor, 0.95 * stageScaleFactor, -1.6 * stageScaleFactor));
    const loopSide = stageWorldPos.clone().add(new THREE.Vector3(-1.7 * stageScaleFactor, -0.75 * stageScaleFactor, -1.4 * stageScaleFactor));
    const indiaW = new THREE.Vector3();
    indiaBeacon.getWorldPosition(indiaW);

    flightCurve = new THREE.CatmullRomCurve3([start, mid1, loopBack, loopSide, indiaW]);
    flightStart = performance.now();
    plane.visible = true;
  };
  window.addEventListener('yk:contact-signal', launchSignalFlight);

  stageEl.classList.add('is-signal-ready');

  const tmpVec = new THREE.Vector3();
  const nextVec = new THREE.Vector3();
  const clock = new THREE.Clock();
  let curFocusShift = 0;

  const animate = () => {
    requestAnimationFrame(animate);
    if (document.hidden || !inView) return;

    const now = performance.now();
    const dt = Math.min(0.05, clock.getDelta());
    const elapsed = clock.getElapsedTime();

    // Scroll-in 1s ease-out entrance
    if (hasEntered && enterEase < 1) {
      const p = enterTime < 0 ? 1 : Math.min(1, (now - enterTime) / 1000);
      enterEase = 1 - Math.pow(1 - p, 3);
    }

    // Soft particle drift + subtle mouse parallax
    const posAttr = pGeo.getAttribute('position');
    for (let i = 0; i < pCount; i++) {
      posAttr.array[i * 3] = pBase[i * 3] + ptr.x * 0.28 + Math.sin(elapsed * 0.35 + i) * 0.08;
      posAttr.array[i * 3 + 1] = pBase[i * 3 + 1] - ptr.y * 0.22 + Math.cos(elapsed * 0.3 + i) * 0.08;
    }
    posAttr.needsUpdate = true;
    pMat.opacity = 0.42 * enterEase;

    // Globe placement, slow rotation + gentle turn toward focused form field
    globeAnchor.position.copy(stageWorldPos);
    globeAnchor.scale.setScalar(stageScaleFactor * (0.64 + 0.36 * enterEase));
    wireMat.opacity = 0.42 * enterEase;
    indiaDotMat.opacity = enterEase;

    const targetFocusShift = fieldFocused ? -0.42 : 0;
    curFocusShift += (targetFocusShift - curFocusShift) * 0.07;

    if (!fieldFocused) {
      globeGroup.rotation.y += dt * 0.18;
    } else {
      const desiredY = baseIndiaYaw + curFocusShift;
      globeGroup.rotation.y += (desiredY - globeGroup.rotation.y) * 0.08;
    }

    // India pulse glow
    const pulse = 1 + Math.sin(elapsed * 3.4) * 0.18;
    indiaHalo.scale.setScalar(pulse);
    indiaHaloMat.opacity = (0.45 + Math.sin(elapsed * 3.4) * 0.28) * enterEase;

    // Raycast hover detection on 3 orbiting nodes
    if (mouseNdc.x > -2) {
      raycaster.setFromCamera(mouseNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      hoveredIdx = hits.length ? hits[0].object.userData.nodeIdx : -1;
    } else {
      hoveredIdx = -1;
    }

    stageEl.style.cursor = hoveredIdx >= 0 ? 'pointer' : 'default';

    // Update 3 orbiting nodes
    orbitNodes.forEach((n, idx) => {
      const isHov = idx === hoveredIdx;
      n.angle += dt * n.speed * (isHov ? 0.15 : 1);
      n.holder.position.set(Math.cos(n.angle) * n.radius, 0, Math.sin(n.angle) * n.radius);
      n.holder.lookAt(camera.position);
      n.ring.rotation.z += dt * 0.9;
      n.scale += ((isHov ? 1.48 : 1) - n.scale) * 0.16;
      n.holder.scale.setScalar(n.scale);
    });

    // Update floating hover label over #signalStage
    if (labelEl) {
      if (hoveredIdx >= 0) {
        const hn = orbitNodes[hoveredIdx];
        hn.holder.getWorldPosition(tmpVec);
        tmpVec.project(camera);
        const cr = canvas.getBoundingClientRect();
        const sr = stageEl.getBoundingClientRect();
        const sx = cr.left + (tmpVec.x * 0.5 + 0.5) * cr.width - sr.left;
        const sy = cr.top + (-tmpVec.y * 0.5 + 0.5) * cr.height - sr.top;
        labelEl.textContent = hn.label;
        labelEl.style.transform = `translate3d(${Math.round(sx)}px, ${Math.round(sy - 28)}px, 0) translateX(-50%)`;
        labelEl.hidden = false;
      } else {
        labelEl.hidden = true;
      }
    }

    // Update flying paper plane & India arrival ripple
    if (flightStart >= 0 && flightCurve) {
      const t = (now - flightStart) / flightDuration;
      if (t >= 1) {
        flightStart = -1;
        plane.visible = false;
        rippleStart = now;
      } else {
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        flightCurve.getPointAt(eased, tmpVec);
        flightCurve.getPointAt(Math.min(1, eased + 0.02), nextVec);
        plane.position.copy(tmpVec);
        plane.lookAt(nextVec);
        plane.scale.setScalar(1.35 * stageScaleFactor * (1 - 0.35 * eased));
      }
    }

    if (rippleStart >= 0) {
      const rt = (now - rippleStart) / rippleDuration;
      if (rt >= 1) {
        rippleStart = -1;
        ripples.forEach((rp) => { rp.mesh.visible = false; });
      } else {
        ripples.forEach((rp, ri) => {
          const p = Math.max(0, Math.min(1, (rt - ri * 0.22) / 0.78));
          rp.mesh.visible = p > 0 && p < 1;
          rp.mesh.scale.setScalar(1 + p * 7.5);
          rp.mat.opacity = (1 - p) * 0.85;
        });
      }
    }

    renderer.render(scene, camera);
  };
  animate();
}

initContactSignalScene();
