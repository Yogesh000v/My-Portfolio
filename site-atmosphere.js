import * as THREE from 'three';

function initSiteAtmosphere() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('ambient3dCanvas');
  if (!canvas || reducedMotion) return;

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
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.set(0, 0, 10);

  const isMobile = window.innerWidth < 768;
  const pCount = isMobile ? 42 : 108;
  const pPos = new Float32Array(pCount * 3);
  const pBase = new Float32Array(pCount * 3);

  for (let i = 0; i < pCount; i++) {
    const x = (Math.random() - 0.5) * 18;
    const y = (Math.random() - 0.5) * 11;
    const z = (Math.random() - 0.5) * 5 - 1.2;
    pPos[i * 3] = x; pPos[i * 3 + 1] = y; pPos[i * 3 + 2] = z;
    pBase[i * 3] = x; pBase[i * 3 + 1] = y; pBase[i * 3 + 2] = z;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: accentColor,
    size: isMobile ? 0.065 : 0.052,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Subtle ambient low-poly wireframes along the side margins matching the Contact 3D globe style
  const wireNodes = [];
  const nodeConfigs = isMobile
    ? [
        { geo: new THREE.IcosahedronGeometry(0.55, 1), pos: [-2.4, 2.2, -2.5], speed: [0.16, 0.22], op: 0.14 },
        { geo: new THREE.OctahedronGeometry(0.38, 0), pos: [2.3, -2.1, -2.0], speed: [-0.2, 0.15], op: 0.15 }
      ]
    : [
        { geo: new THREE.IcosahedronGeometry(0.74, 1), pos: [-5.6, 2.1, -2.4], speed: [0.14, 0.22], op: 0.16 },
        { geo: new THREE.OctahedronGeometry(0.48, 0), pos: [5.5, -1.6, -1.8], speed: [-0.18, 0.16], op: 0.16 },
        { geo: new THREE.IcosahedronGeometry(0.36, 0), pos: [-4.8, -2.4, -1.4], speed: [0.22, -0.14], op: 0.14 },
        { geo: new THREE.TorusGeometry(0.58, 0.015, 8, 36), pos: [5.2, 2.4, -2.6], speed: [0.12, 0.18], op: 0.16 }
      ];

  nodeConfigs.forEach((cfg) => {
    const wire = new THREE.WireframeGeometry(cfg.geo);
    const mat = new THREE.LineBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: cfg.op
    });
    const mesh = new THREE.LineSegments(wire, mat);
    mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    scene.add(mesh);
    wireNodes.push({
      mesh,
      baseX: cfg.pos[0],
      baseY: cfg.pos[1],
      speedX: cfg.speed[0],
      speedY: cfg.speed[1]
    });
  });

  const resize = () => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    window.addEventListener('pointermove', (e) => {
      ptr.tx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      ptr.ty = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    }, { passive: true });
  }

  let scrollY = window.scrollY || 0;
  let smoothScroll = scrollY;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY || 0;
  }, { passive: true });

  const contactEl = document.getElementById('contact');
  const isContactDominant = () => {
    if (!contactEl) return false;
    const r = contactEl.getBoundingClientRect();
    return r.top <= 40 && r.bottom >= window.innerHeight * 0.75;
  };

  canvas.classList.add('is-ready');

  const clock = new THREE.Clock();
  const wrapRange = 11;
  const halfWrap = wrapRange * 0.5;

  const animate = () => {
    requestAnimationFrame(animate);
    if (document.hidden || isContactDominant()) return;

    const dt = Math.min(0.05, clock.getDelta());
    const elapsed = clock.getElapsedTime();

    ptr.x += (ptr.tx - ptr.x) * 0.05;
    ptr.y += (ptr.ty - ptr.y) * 0.05;
    smoothScroll += (scrollY - smoothScroll) * 0.08;
    const scrollOffset = smoothScroll * 0.0022;

    const posAttr = pGeo.getAttribute('position');
    for (let i = 0; i < pCount; i++) {
      const ix = i * 3;
      const iy = ix + 1;
      const rawY = pBase[iy] + scrollOffset + Math.cos(elapsed * 0.28 + i) * 0.1;
      const wrappedY = ((((rawY + halfWrap) % wrapRange) + wrapRange) % wrapRange) - halfWrap;
      posAttr.array[ix] = pBase[ix] + ptr.x * 0.32 + Math.sin(elapsed * 0.32 + i) * 0.1;
      posAttr.array[iy] = wrappedY - ptr.y * 0.24;
    }
    posAttr.needsUpdate = true;

    wireNodes.forEach((n, idx) => {
      n.mesh.rotation.x += dt * n.speedX;
      n.mesh.rotation.y += dt * n.speedY;
      n.mesh.position.x = n.baseX + ptr.x * (0.24 + idx * 0.05);
      n.mesh.position.y = n.baseY - ptr.y * 0.18 + Math.sin(elapsed * 0.45 + idx * 1.4) * 0.16;
    });

    renderer.render(scene, camera);
  };
  animate();
}

initSiteAtmosphere();
