import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

/* =========================================================================
   YOGESH KUMAR — #RESUME 3D PPT PRESENTATION STAGE (v92)
   Full-body standing character beside a 4-slide PPT screen powered by
   THREE.AnimationMixer + embedded IdleV4.2 + clean crossfaded clips for
   Wave, Point at Screen, Explaining (alternating palms), and Thank You nod.
   ========================================================================= */

const MODEL_URL = './assets/model.glb?v=132';
const FADE_SEC = 0.38;

const SLIDES = [
  {
    index: 0,
    tag: 'SLIDE 01 / 04 · INTRO',
    title: 'Yogesh Kumar',
    subtitle: "Full-Stack Developer & Data Analytics Enthusiast · B.Tech CSE '27",
    bullets: [
      'Entry-level Full-Stack Developer candidate based in Charkhi Dadri, Haryana, India.',
      'Builds end-to-end web apps, REST APIs (FastAPI / Node.js), and SQL/BI dashboards.',
      'Passionate about practical Vision AI pipelines and clean, responsive UI.'
    ],
    caption:
      'Hello everyone! I am Yogesh Kumar, a B.Tech CSE student graduating in 2027, focused on Full-Stack Web Development and Data Analytics.'
  },
  {
    index: 1,
    tag: 'SLIDE 02 / 04 · SKILLS',
    title: 'Technical Arsenal',
    subtitle: 'Languages, Backend APIs, Data Analytics & Developer Tools',
    bullets: [
      'Frontend: HTML5, CSS3, JavaScript (ES6+), Responsive UI.',
      'Backend: Python, FastAPI (50+ REST APIs), Node.js, Express.js, Java, C#, C++.',
      'Data & Tools: PostgreSQL, SQLite, SQL, Power BI, Tableau, MS Excel, Git & GitHub.'
    ],
    caption:
      'Here are my core technical skills — spanning Python and FastAPI backends, JavaScript frontends, SQL databases, and Power BI and Tableau analytics.'
  },
  {
    index: 2,
    tag: 'SLIDE 03 / 04 · PROJECTS',
    title: 'Key Projects',
    subtitle: 'Shipped Full-Stack Applications & AI Demos',
    bullets: [
      'AI Smart Agriculture Assistant — 50+ FastAPI endpoints, 38-crop disease scan, Open-Meteo weather, 9 languages.',
      'Staff Room EMS — 4-module HR portal with CRUD, EmailJS OTP, 3-role RBAC, search/filter & CSV export.',
      'StayHub — Responsive property rental platform with Node.js + SQL architecture.'
    ],
    caption:
      'My flagship project is the AI Smart Agriculture Assistant with over 50 REST APIs and 38-crop disease scanning, alongside Staff Room EMS and StayHub.'
  },
  {
    index: 3,
    tag: 'SLIDE 04 / 04 · EDUCATION',
    title: 'Education & Certifications',
    subtitle: 'Academic Foundation & Verified Industry Credentials',
    bullets: [
      'B.Tech CSE (2023 – 2027) — Gateway Institute of Engineering and Technology, Sonipat · CGPA 6.74/10.',
      'Deloitte Australia (Forage) — Data Analytics Job Simulation (Dec 2026).',
      '4 Verified Certificates: Deloitte, Simplilearn Full-Stack Java, Chegg CS Expert, LinkedIn Learning.'
    ],
    caption:
      'I am pursuing B.Tech CSE with a 6.74 CGPA and hold four verified certifications including the Deloitte Australia Data Analytics simulation. Thank you!'
  }
];

function createRoundedRectGeo(w, h, r) {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const cr = Math.min(r, hw * 0.45, hh * 0.45);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + cr, -hh);
  shape.lineTo(hw - cr, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  shape.lineTo(hw, hh - cr);
  shape.quadraticCurveTo(hw, hh, hw - cr, hh);
  shape.lineTo(-hw + cr, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  shape.lineTo(-hw, -hh + cr);
  shape.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);

  const geo = new THREE.ShapeGeometry(shape, 16);
  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = (pos.getX(i) + hw) / w;
    uvs[i * 2 + 1] = (pos.getY(i) + hh) / h;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return geo;
}

function createBackdropScreen() {
  const group = new THREE.Group();
  // Positioned right behind & slightly to the side so character stands cleanly in front without hiding text
  group.position.set(0.24, 1.24, -0.58);
  group.rotation.y = -0.08;

  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x0f131d, roughness: 0.32, metalness: 0.72 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x0c0f17, roughness: 0.4, metalness: 0.8 });

  // Slim rounded smart-display bezel (extruded rounded rectangle)
  const bw = 2.34, bh = 1.32, br = 0.085;
  const bhw = bw * 0.5, bhh = bh * 0.5;
  const bezelShape = new THREE.Shape();
  bezelShape.moveTo(-bhw + br, -bhh);
  bezelShape.lineTo(bhw - br, -bhh);
  bezelShape.quadraticCurveTo(bhw, -bhh, bhw, -bhh + br);
  bezelShape.lineTo(bhw, bhh - br);
  bezelShape.quadraticCurveTo(bhw, bhh, bhw - br, bhh);
  bezelShape.lineTo(-bhw + br, bhh);
  bezelShape.quadraticCurveTo(-bhw, bhh, -bhw, bhh - br);
  bezelShape.lineTo(-bhw, -bhh + br);
  bezelShape.quadraticCurveTo(-bhw, -bhh, -bhw + br, -bhh);

  const frameGeo = new THREE.ExtrudeGeometry(bezelShape, {
    depth: 0.036,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 3,
    curveSegments: 14
  });
  frameGeo.center();
  const frame = new THREE.Mesh(frameGeo, bezelMat);
  group.add(frame);

  // Slim floor stand legs
  [-0.76, 0.76].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.60, 12), legMat);
    leg.position.set(lx, -0.96, 0);
    group.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.022, 0.16), legMat);
    foot.position.set(lx, -1.24, 0.04);
    group.add(foot);
  });

  // High-res (up to 2x crisp) CanvasTexture for Yogesh's smart display
  const CW = 1536;
  const CH = 864;
  const c = document.createElement('canvas');
  c.width = CW;
  c.height = CH;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4;

  // Rounded neon border + soft outer glow CanvasTexture (6s loop)
  const GW = 1024;
  const GH = 576;
  const gc = document.createElement('canvas');
  gc.width = GW;
  gc.height = GH;
  const gctx = gc.getContext('2d');
  const glowTex = new THREE.CanvasTexture(gc);
  glowTex.colorSpace = THREE.SRGBColorSpace;

  const glowMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.58, 1.50),
    new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  glowMesh.position.set(0, 0, 0.028);
  group.add(glowMesh);

  const wrapLines = (text, maxW) => {
    const words = String(text || '').split(' ');
    const lines = [];
    let line = '';
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  };

  let currentIdx = 0;
  let slideStartMs = performance.now();
  let flashBoost = 0;
  let animDone = true;

  const drawContent = (idx, nowMs) => {
    const s = SLIDES[idx] || SLIDES[0];
    const age = Math.max(0, nowMs - slideStartMs);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headerP = reduced ? 1 : Math.min(1, age / 340);
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const hEase = easeOut(headerP);

    ctx.clearRect(0, 0, CW, CH);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(0, 0, CW, CH, 42);
    ctx.clip();

    // Deep navy glass background with soft gradient
    const bg = ctx.createLinearGradient(0, 0, CW, CH);
    bg.addColorStop(0, '#050915');
    bg.addColorStop(0.55, '#0b152b');
    bg.addColorStop(1, '#070f22');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CW, CH);

    // Top-right soft cyan-blue ambient glow
    const rad = ctx.createRadialGradient(CW * 0.82, CH * 0.18, 20, CW * 0.82, CH * 0.18, 560);
    rad.addColorStop(0, 'rgba(41, 151, 255, 0.22)');
    rad.addColorStop(1, 'rgba(41, 151, 255, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, CW, CH);

    // Faint diagonal glass reflection
    const refl = ctx.createLinearGradient(0, 0, CW * 0.72, CH * 0.72);
    refl.addColorStop(0, 'rgba(220, 238, 255, 0.08)');
    refl.addColorStop(0.38, 'rgba(220, 238, 255, 0.02)');
    refl.addColorStop(0.52, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = refl;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(CW * 0.64, 0);
    ctx.lineTo(CW * 0.18, CH);
    ctx.lineTo(0, CH);
    ctx.closePath();
    ctx.fill();

    // Slim top header bar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.fillRect(0, 0, CW, 88);

    ctx.fillStyle = '#5cb8ff';
    ctx.font = '600 28px system-ui, -apple-system, sans-serif';
    ctx.fillText(s.tag, 62, 54);

    // Slide indicator dots at top right, with active dot glowing
    for (let i = 0; i < SLIDES.length; i++) {
      const dx = CW - 210 + i * 42;
      const dy = 44;
      const active = i === idx;
      if (active) {
        ctx.save();
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 18;
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.roundRect(dx - 8, dy - 8, 28, 16, 8);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = 'rgba(220, 231, 255, 0.24)';
        ctx.beginPath();
        ctx.arc(dx + 4, dy, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Offset content cleanly right of standing character so nothing overlaps text
    const startX = 415;
    const maxTextW = 1040;

    // Title + Blue Subtitle (keep "CSE '27" together on one line)
    ctx.save();
    ctx.globalAlpha = hEase;
    const slideOffset = (1 - hEase) * 24;

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 84px system-ui, -apple-system, sans-serif';
    ctx.fillText(s.title, startX, 215 + slideOffset);

    ctx.fillStyle = '#4da6ff';
    ctx.font = '600 35px system-ui, -apple-system, sans-serif';
    const subSafe = String(s.subtitle || '').replace(/CSE\s+'27/g, "CSE\u00A0'27");
    const subLines = wrapLines(subSafe, maxTextW);
    let y = 278 + slideOffset;
    subLines.slice(0, 2).forEach((ln) => {
      ctx.fillText(ln, startX, y);
      y += 46;
    });
    ctx.restore();

    // Bullets appearing one by one with glowing dots & generous spacing
    y += 28;
    ctx.font = '400 33px system-ui, -apple-system, sans-serif';
    const bullets = s.bullets || [];
    bullets.forEach((b, bi) => {
      const bAge = Math.max(0, age - (180 + bi * 210));
      const bP = reduced ? 1 : Math.min(1, bAge / 300);
      const bEase = easeOut(bP);
      const bShift = (1 - bEase) * 20;

      ctx.save();
      ctx.globalAlpha = bEase;

      // Glowing bullet dot
      ctx.save();
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#60c8ff';
      ctx.beginPath();
      ctx.arc(startX + 10, y - 10 + bShift, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#e2e8f0';
      const lines = wrapLines(b, maxTextW - 44);
      lines.slice(0, 2).forEach((ln) => {
        ctx.fillText(ln, startX + 36, y + bShift);
        y += 44;
      });
      ctx.restore();
      y += 22;
    });

    ctx.fillStyle = 'rgba(203, 213, 225, 0.45)';
    ctx.font = '500 24px monospace';
    ctx.fillText('yogesh000v.github.io/My-Portfolio', startX, CH - 48);

    ctx.restore();
    tex.needsUpdate = true;
    animDone = reduced || age >= 1150;
  };

  // Draw rounded neon shooting-star border + opposite fainter beam
  const drawBorderGlow = (elapsed, hovered) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gctx.clearRect(0, 0, GW, GH);

    const pad = 42;
    const rw = GW - pad * 2;
    const rh = GH - pad * 2;
    const rr = 34;

    const brightness = (hovered ? 1.38 : 1.0) + flashBoost * 0.65;
    if (flashBoost > 0.005) flashBoost *= 0.93;
    else flashBoost = 0;

    gctx.save();
    gctx.beginPath();
    gctx.roundRect(pad, pad, rw, rh, rr);

    if (reduced) {
      gctx.shadowColor = 'rgba(41, 151, 255, 0.75)';
      gctx.shadowBlur = 18;
      gctx.strokeStyle = 'rgba(96, 165, 250, 0.75)';
      gctx.lineWidth = 5;
      gctx.stroke();
    } else {
      const ang = ((elapsed % 6) / 6) * Math.PI * 2;
      const cx = GW * 0.5;
      const cy = GH * 0.5;
      const grad = gctx.createConicGradient(ang, cx, cy);
      // Primary neon beam (blue -> cyan -> white tip) + opposite fainter beam
      grad.addColorStop(0.00, 'rgba(37, 99, 235, 0)');
      grad.addColorStop(0.28, 'rgba(37, 99, 235, 0)');
      grad.addColorStop(0.36, `rgba(37, 99, 235, ${Math.min(1, 0.42 * brightness)})`);
      grad.addColorStop(0.44, `rgba(34, 211, 238, ${Math.min(1, 0.85 * brightness)})`);
      grad.addColorStop(0.48, `rgba(255, 255, 255, ${Math.min(1, 1.0 * brightness)})`);
      grad.addColorStop(0.50, 'rgba(255, 255, 255, 0)');

      grad.addColorStop(0.84, 'rgba(37, 99, 235, 0)');
      grad.addColorStop(0.91, `rgba(37, 99, 235, ${Math.min(1, 0.24 * brightness)})`);
      grad.addColorStop(0.96, `rgba(56, 189, 248, ${Math.min(1, 0.46 * brightness)})`);
      grad.addColorStop(0.985, `rgba(224, 242, 254, ${Math.min(1, 0.55 * brightness)})`);
      grad.addColorStop(1.00, 'rgba(255, 255, 255, 0)');

      // Soft outer glow following rounded corners
      gctx.shadowColor = hovered ? 'rgba(56, 189, 248, 0.95)' : 'rgba(41, 151, 255, 0.78)';
      gctx.shadowBlur = hovered ? 26 : 18;
      gctx.strokeStyle = grad;
      gctx.lineWidth = hovered ? 7 : 5.5;
      gctx.stroke();
    }
    gctx.restore();
    glowTex.needsUpdate = true;
  };

  const draw = (idx) => {
    currentIdx = idx;
    slideStartMs = performance.now();
    flashBoost = 1.0;
    animDone = false;
    drawContent(idx, slideStartMs);
  };

  const update = (nowMs, elapsed, hovered) => {
    if (!animDone) drawContent(currentIdx, nowMs);
    drawBorderGlow(elapsed, hovered);
  };

  draw(0);
  drawBorderGlow(0, false);

  const screenMesh = new THREE.Mesh(
    createRoundedRectGeo(2.24, 1.24, 0.068),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
  );
  screenMesh.position.set(0, 0, 0.031);
  group.add(screenMesh);

  return { group, draw, update };
}

function createLipSyncRig(headBone, skinHex = '#9a6852') {
  if (!headBone) return { updateMouth: () => {}, pulseWord: () => {}, setSpeaking: () => {} };

  const mouthGroup = new THREE.Group();
  // Positioned right between chin and nose matching createBlinkRig eye coordinates
  mouthGroup.position.set(0, -0.022, 0.056);

  const cavityMat = new THREE.MeshBasicMaterial({
    color: 0x261212,
    transparent: true,
    opacity: 0.92
  });
  const cavity = new THREE.Mesh(new THREE.CircleGeometry(0.0115, 16), cavityMat);
  cavity.scale.set(1.25, 0.08, 1);
  mouthGroup.add(cavity);

  const teethMat = new THREE.MeshBasicMaterial({
    color: 0xf4f1ec,
    transparent: true,
    opacity: 0.85
  });
  const teeth = new THREE.Mesh(new THREE.PlaneGeometry(0.017, 0.0045), teethMat);
  teeth.position.set(0, 0.0032, 0.0005);
  teeth.visible = false;
  mouthGroup.add(teeth);

  const lipMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(skinHex).multiplyScalar(0.84),
    roughness: 0.55
  });
  const lowerLip = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.0042, 0.005), lipMat);
  lowerLip.position.set(0, -0.004, 0.0006);
  mouthGroup.add(lowerLip);

  mouthGroup.visible = false;
  headBone.add(mouthGroup);

  let speakingFlag = false;
  let wordBurst = 0;
  let openAmt = 0;

  return {
    setSpeaking(active) { speakingFlag = !!active; },
    pulseWord(strength = 1.0) { wordBurst = Math.max(wordBurst, Math.min(1.2, strength)); },
    updateMouth(elapsed, dt, isExplaining) {
      const talkActive = speakingFlag || isExplaining;
      let target = 0;
      if (talkActive) {
        const syl = Math.max(0, Math.sin(elapsed * 13.2)) * 0.65 +
                    Math.max(0, Math.sin(elapsed * 7.8 + 1.1)) * 0.35;
        const env = speakingFlag ? (0.35 + wordBurst * 0.72) : 0.62;
        target = Math.min(1.12, syl * env);
      }
      wordBurst = Math.max(0, wordBurst - dt * 4.2);
      openAmt += (target - openAmt) * Math.min(1, dt * 18);

      const visible = openAmt > 0.06;
      mouthGroup.visible = visible;
      if (!visible) return;
      cavity.scale.set(1.15 + openAmt * 0.18, 0.08 + openAmt * 0.78, 1);
      teeth.visible = openAmt > 0.36;
      lowerLip.position.y = -0.003 - openAmt * 0.0062;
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
  let nextBlinkAt = 2.5;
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

/* Strip Mixamo prefixes & keep ONLY clean quaternion tracks matching our GLB bones */
function retargetMixamoClip(rawClip, boneMap, name) {
  const validTracks = [];
  rawClip.tracks.forEach((track) => {
    const dotIdx = track.name.lastIndexOf('.');
    if (dotIdx === -1) return;
    const rawNode = track.name.slice(0, dotIdx);
    const prop = track.name.slice(dotIdx + 1);
    if (prop !== 'quaternion') return;

    const cleanName = rawNode.replace(/^mixamorig:?/i, '');
    if (!boneMap[cleanName]) return;
    // Skip Hips root rotation flips that sometimes rotate Mixamo FBX backwards
    if (cleanName === 'Hips') return;

    const cloned = track.clone();
    cloned.name = `${cleanName}.quaternion`;
    validTracks.push(cloned);
  });
  return new THREE.AnimationClip(name, rawClip.duration, validTracks);
}

/* Clean procedural gesture AnimationClips baked from bone rest quaternions */
function eulerOffsetQuat(baseQuat, rx, ry, rz) {
  const delta = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'XYZ'));
  return baseQuat.clone().multiply(delta);
}

function buildGestureClip(name, duration, boneMap, restQuats, keysByBone) {
  const tracks = [];
  Object.entries(keysByBone).forEach(([boneName, keyframes]) => {
    if (!boneMap[boneName] || !restQuats[boneName]) return;
    const times = [];
    const values = [];
    const base = restQuats[boneName];
    keyframes.forEach(([t, rx, ry, rz]) => {
      const q = eulerOffsetQuat(base, rx, ry, rz);
      times.push(t);
      values.push(q.x, q.y, q.z, q.w);
    });
    tracks.push(new THREE.QuaternionKeyframeTrack(`${boneName}.quaternion`, times, values));
  });
  return new THREE.AnimationClip(name, duration, tracks);
}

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

function initResumePresenter() {
  const section = document.getElementById('pptStage');
  const canvas = document.getElementById('pptCanvas');
  const slideTag = document.getElementById('pptSlideTag');
  const slideTitle = document.getElementById('pptSlideTitle');
  const slideSub = document.getElementById('pptSlideSub');
  const slideList = document.getElementById('pptSlideList');
  const captionEl = document.getElementById('pptCaption');
  const stateEl = document.getElementById('pptState');
  const prevBtn = document.getElementById('pptPrev');
  const nextBtn = document.getElementById('pptNext');
  const pauseBtn = document.getElementById('pptPause');
  const soundBtn = document.getElementById('pptSoundBtn');
  const dots = Array.from(document.querySelectorAll('.ppt-dot'));

  if (!section || !canvas) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasSpeech = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  let slideIdx = 0;
  let paused = false;
  let soundOn = false;
  let userMuted = true;
  let speechUnlocked = false;
  let speechPendingGesture = false;
  let loaded = false;
  let inView = false;
  let started = false;
  let headLookMode = 'viewer'; // 'viewer' | 'screen'
  let lipRig = null;
  let screenRig = null;
  let currentUtterance = null;
  let speechStartedAt = 0;
  let speakTimer = 0;
  let cachedVoices = hasSpeech ? (window.speechSynthesis.getVoices() || []) : [];

  if (hasSpeech && typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      cachedVoices = window.speechSynthesis.getVoices() || [];
      if (inView && soundOn && !userMuted && !paused && !speechUnlocked && !window.speechSynthesis.speaking) {
        speakSlide(slideIdx);
      }
    });
  }

  function pickVoice() {
    if (!hasSpeech) return null;
    if (!cachedVoices.length) cachedVoices = window.speechSynthesis.getVoices() || [];
    return (
      cachedVoices.find((v) => /en-IN/i.test(v.lang)) ||
      cachedVoices.find((v) => /en-(US|GB)/i.test(v.lang) && /natural|google|microsoft|neural|aria|guy|jenny|david|mark|daniel/i.test(v.name)) ||
      cachedVoices.find((v) => /^en/i.test(v.lang)) ||
      cachedVoices[0] ||
      null
    );
  }

  function stopSpeech() {
    if (speakTimer) {
      clearTimeout(speakTimer);
      speakTimer = 0;
    }
    if (hasSpeech) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    currentUtterance = null;
    window.__ykUtterance = null;
    if (lipRig) lipRig.setSpeaking(false);
  }

  function updateSoundButton() {
    if (!soundBtn) return;
    if (!hasSpeech) {
      soundBtn.disabled = true;
      soundBtn.textContent = 'No Audio';
      soundBtn.setAttribute('aria-pressed', 'false');
      soundBtn.classList.remove('is-sound-on');
      return;
    }
    const active = soundOn && !userMuted;
    soundBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    soundBtn.classList.toggle('is-sound-on', active);
    soundBtn.textContent = active ? 'Sound On' : 'Sound Off';
  }

  function speakSlide(idx) {
    if (!soundOn || userMuted || paused || !hasSpeech) return;
    const s = SLIDES[idx];
    if (!s || !s.caption) return;

    const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    stopSpeech();
    clearAutoSlide();

    const delay = wasBusy ? 65 : 15;
    speakTimer = setTimeout(() => {
      speakTimer = 0;
      if (!soundOn || userMuted || paused || !inView) return;
      try {
        try { window.speechSynthesis.resume(); } catch (_) {}
        const utt = new SpeechSynthesisUtterance(s.caption);
        const voice = pickVoice();
        if (voice) {
          utt.voice = voice;
          utt.lang = voice.lang;
        } else {
          utt.lang = 'en-US';
        }
        utt.volume = 1;
        utt.rate = 0.98;
        utt.pitch = 1.0;

        utt.onstart = () => {
          speechUnlocked = true;
          speechPendingGesture = false;
          speechStartedAt = performance.now();
          updateSoundButton();
          if (lipRig) lipRig.setSpeaking(true);
        };
        utt.onboundary = () => { if (lipRig) lipRig.pulseWord(0.85 + Math.random() * 0.35); };
        utt.onend = () => {
          if (currentUtterance === utt) {
            currentUtterance = null;
            window.__ykUtterance = null;
            if (lipRig) lipRig.setSpeaking(false);
            const spokeMs = speechStartedAt ? performance.now() - speechStartedAt : 0;
            speechStartedAt = 0;
            const waitMs = spokeMs >= 2500 ? AUTO_SLIDE_AFTER_VOICE_MS : AUTO_SLIDE_FALLBACK_MS;
            if (!paused && inView) scheduleAutoSlide(waitMs);
          }
        };
        utt.onerror = (ev) => {
          if (currentUtterance === utt) {
            currentUtterance = null;
            window.__ykUtterance = null;
            if (lipRig) lipRig.setSpeaking(false);
          }
          if (ev && (ev.error === 'not-allowed' || ev.error === 'interrupted') && soundOn && !userMuted) {
            speechPendingGesture = true;
            updateSoundButton();
          }
          if (!paused && inView) scheduleAutoSlide(AUTO_SLIDE_FALLBACK_MS);
        };

        currentUtterance = utt;
        window.__ykUtterance = utt;
        window.speechSynthesis.speak(utt);

        // Detect silent autoplay block if onstart never fires within 450ms
        setTimeout(() => {
          if (currentUtterance === utt && !speechUnlocked && !window.speechSynthesis.speaking) {
            speechPendingGesture = true;
            updateSoundButton();
          }
        }, 450);

        scheduleAutoSlide(Math.max(AUTO_SLIDE_FALLBACK_MS + 3500, s.caption.length * 85));
      } catch (_) {
        speechPendingGesture = true;
        updateSoundButton();
        scheduleAutoSlide(AUTO_SLIDE_FALLBACK_MS);
      }
    }, delay);
  }

  function setSound(enabled, fromUser = false) {
    soundOn = !!enabled && hasSpeech;
    if (fromUser) userMuted = !soundOn;
    if (!soundOn) speechPendingGesture = false;
    updateSoundButton();
    if (soundOn && !paused && inView) speakSlide(slideIdx);
    else stopSpeech();
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      // If autoplay was blocked while visually Sound On, clicking retries speech immediately instead of muting!
      if (soundOn && !userMuted && speechPendingGesture) {
        speechPendingGesture = false;
        updateSoundButton();
        speakSlide(slideIdx);
        return;
      }
      setSound(!soundOn, true);
    });
  }
  updateSoundButton();

  // Persistent gesture unlock: fires on ANY click/tap/key until speech actually starts playing
  const unlockSpeech = () => {
    if (speechUnlocked) {
      document.removeEventListener('pointerdown', unlockSpeech);
      document.removeEventListener('keydown', unlockSpeech);
      return;
    }
    if (soundOn && !userMuted && !paused && inView && !window.speechSynthesis?.speaking) {
      speechPendingGesture = false;
      updateSoundButton();
      speakSlide(slideIdx);
    }
  };
  document.addEventListener('pointerdown', unlockSpeech, { passive: true });
  document.addEventListener('touchstart', unlockSpeech, { passive: true });
  document.addEventListener('keydown', unlockSpeech, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopSpeech();
  });

  function renderSlideContent(idx) {
    const s = SLIDES[idx];
    if (!s) return;
    slideTag.textContent = s.tag;
    slideTitle.textContent = s.title;
    slideSub.textContent = s.subtitle;
    slideList.innerHTML = s.bullets.map((b) => `<li>${b}</li>`).join('');
    captionEl.textContent = s.caption;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= SLIDES.length - 1;
    if (screenRig) screenRig.draw(idx);
  }
  renderSlideContent(0);

  if (reducedMotion) {
    if (stateEl) stateEl.textContent = 'STATIC MODE';
    prevBtn.addEventListener('click', () => { slideIdx = Math.max(0, slideIdx - 1); renderSlideContent(slideIdx); });
    nextBtn.addEventListener('click', () => { slideIdx = Math.min(SLIDES.length - 1, slideIdx + 1); renderSlideContent(slideIdx); });
    return;
  }

  let renderer, scene, camera, mixer, root, bones = {}, restQuats = {}, blinkRig = null;
  const actions = {};
  let activeAction = null;
  let seqTimer = null;
  let autoSlideTimer = null;
  let targetBodyYaw = 0.24;

  const AUTO_SLIDE_FALLBACK_MS = 6500;
  const AUTO_SLIDE_AFTER_VOICE_MS = 1100;

  function clearAutoSlide() {
    if (autoSlideTimer) {
      clearTimeout(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  function advanceToNextSlide() {
    clearAutoSlide();
    if (paused || !inView) return;
    slideIdx = (slideIdx + 1) % SLIDES.length;
    renderSlideContent(slideIdx);
    playSlideChoreography(slideIdx);
    if (soundOn && !userMuted) speakSlide(slideIdx);
    else scheduleAutoSlide(AUTO_SLIDE_FALLBACK_MS);
  }

  function scheduleAutoSlide(delayMs = AUTO_SLIDE_FALLBACK_MS) {
    clearAutoSlide();
    if (paused || !inView) return;
    autoSlideTimer = setTimeout(advanceToNextSlide, delayMs);
  }

  function fadeTo(name, loopOnce = false, onDone = null) {
    const next = actions[name];
    if (!next || !mixer) return;
    if (activeAction === next && !loopOnce) return;

    next.reset();
    next.setLoop(loopOnce ? THREE.LoopOnce : THREE.LoopRepeat, loopOnce ? 1 : Infinity);
    next.clampWhenFinished = loopOnce;
    next.fadeIn(FADE_SEC).play();
    if (activeAction && activeAction !== next) {
      activeAction.fadeOut(FADE_SEC);
    }
    activeAction = next;

    if (loopOnce && onDone) {
      if (seqTimer) clearTimeout(seqTimer);
      seqTimer = setTimeout(onDone, Math.max(400, next.getClip().duration * 1000 - FADE_SEC * 1000));
    }
  }

  function playSlideChoreography(idx) {
    if (!loaded || paused) return;
    if (seqTimer) clearTimeout(seqTimer);

    if (idx === SLIDES.length - 1) {
      // Final slide: explain briefly then nod & Thank You -> back to Idle
      targetBodyYaw = 0.34;
      headLookMode = 'screen';
      if (stateEl) stateEl.textContent = 'POINTING AT SLIDE';
      fadeTo('Point', true, () => {
        if (paused) return;
        targetBodyYaw = 0.12;
        headLookMode = 'viewer';
        if (stateEl) stateEl.textContent = 'EXPLAINING';
        fadeTo(actions.Meeting ? 'Meeting' : 'Explain', false);
        seqTimer = setTimeout(() => {
          if (paused) return;
          if (stateEl) stateEl.textContent = 'THANK YOU';
          fadeTo('ThankYou', true, () => {
            if (paused) return;
            if (stateEl) stateEl.textContent = 'IDLE';
            fadeTo('Idle', false);
          });
        }, 4200);
      });
    } else {
      targetBodyYaw = 0.42; // turn partly toward screen
      headLookMode = 'screen';
      if (stateEl) stateEl.textContent = 'POINTING AT SLIDE';
      fadeTo('Point', true, () => {
        if (paused) return;
        targetBodyYaw = 0.16;
        headLookMode = 'viewer';
        if (stateEl) stateEl.textContent = 'EXPLAINING';
        const explainClip = idx % 2 === 1 && actions.Meeting ? 'Meeting' : (actions.Talking ? 'Talking' : 'Idle');
        fadeTo(explainClip, false);
      });
    }
  }

  function loadScene() {
    if (loaded) return;
    loaded = true;
    if (stateEl) stateEl.textContent = 'LOADING 3D...';

    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (_) {
      if (stateEl) stateEl.textContent = 'WEBGL UNAVAILABLE';
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 30);
    camera.position.set(0.06, 1.18, 3.88);
    camera.lookAt(0.12, 1.00, -0.10);

    // Big sleek 3D presentation screen directly behind the speaker
    screenRig = createBackdropScreen();
    screenRig.draw(slideIdx);
    scene.add(screenRig.group);

    // Subtle floating ambient particles around the presenter & 3D screen
    const pCount = 90;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const pBaseY = new Float32Array(pCount);
    const pPhase = new Float32Array(pCount);
    const cBlue = new THREE.Color(0x2997ff);
    const cWhite = new THREE.Color(0xf5f5f7);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.45) * 4.2;
      pBaseY[i] = 0.08 + Math.random() * 2.25;
      pPos[i * 3 + 1] = pBaseY[i];
      pPos[i * 3 + 2] = -1.1 + Math.random() * 2.1;
      pPhase[i] = Math.random() * Math.PI * 2;
      const col = Math.random() < 0.48 ? cBlue : cWhite;
      pCol[i * 3] = col.r;
      pCol[i * 3 + 1] = col.g;
      pCol[i * 3 + 2] = col.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    const stageParticles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.028,
        vertexColors: true,
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    scene.add(stageParticles);

    scene.add(new THREE.HemisphereLight(0xf6f8fc, 0x0a0b10, 1.0));
    const key = new THREE.DirectionalLight(0xfff6ea, 1.85);
    key.position.set(1.6, 2.8, 2.6);
    scene.add(key);
    const goldRim = new THREE.DirectionalLight(0xB8F34A, 1.0);
    goldRim.position.set(-2.2, 2.0, -1.0);
    scene.add(goldRim);
    const iceRim = new THREE.DirectionalLight(0x9AA3AD, 0.9);
    iceRim.position.set(2.0, 1.8, -0.8);
    scene.add(iceRim);
    const screenBounce = new THREE.PointLight(0x38bdf8, 0.8, 3.0);
    screenBounce.position.set(0.32, 1.22, -0.22);
    scene.add(screenBounce);

    let screenHovered = false;
    canvas.addEventListener('pointerenter', () => { screenHovered = true; }, { passive: true });
    canvas.addEventListener('pointerleave', () => { screenHovered = false; }, { passive: true });

    // Subtle grounded stage shadow disc + faint blue screen reflection on the floor
    const discC = document.createElement('canvas');
    discC.width = 256; discC.height = 256;
    const dCtx = discC.getContext('2d');
    const rg = dCtx.createRadialGradient(128, 128, 12, 128, 128, 120);
    rg.addColorStop(0, 'rgba(41, 151, 255, 0.24)');
    rg.addColorStop(0.5, 'rgba(56, 189, 248, 0.11)');
    rg.addColorStop(1, 'rgba(10, 11, 16, 0)');
    dCtx.fillStyle = rg;
    dCtx.fillRect(0, 0, 256, 256);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(2.3, 2.1),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(discC), transparent: true, depthWrite: false })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0.12, 0.005, -0.18);
    scene.add(floor);

    const resize = () => {
      const parent = canvas.parentElement;
      const w = Math.max(1, parent.clientWidth);
      const h = Math.max(1, parent.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const gltfLoader = new GLTFLoader();
    gltfLoader.setMeshoptDecoder(MeshoptDecoder);

    gltfLoader.load(
      MODEL_URL,
      (gltf) => {
        root = gltf.scene;
        const box = new THREE.Box3().setFromObject(root);
        const size = box.getSize(new THREE.Vector3());
        const scale = 1.66 / Math.max(0.01, size.y);
        root.scale.setScalar(scale);
        const sb = new THREE.Box3().setFromObject(root);
        root.position.set(-0.48, -sb.min.y, 0.08);

        root.traverse((o) => {
          if (o.isMesh) o.frustumCulled = false;
          if (o.isBone) {
            bones[o.name] = o;
            restQuats[o.name] = o.quaternion.clone();
          }
        });
        scene.add(root);
        const skinHex = sampleAvatarSkinColor(root);
        blinkRig = createBlinkRig(bones.Head, skinHex);
        lipRig = createLipSyncRig(bones.Head, skinHex);
        mixer = new THREE.AnimationMixer(root);

        // 1. Embedded Idle clip (clean breathing + slight weight shift)
        if (gltf.animations && gltf.animations[0]) {
          actions.Idle = mixer.clipAction(gltf.animations[0]);
        } else {
          actions.Idle = mixer.clipAction(
            buildGestureClip('Idle', 3.2, bones, restQuats, {
              Spine2: [[0, 0, 0, 0], [1.6, 0.03, 0, 0], [3.2, 0, 0, 0]]
            })
          );
        }

        // 2. Clean Start Wave clip (relaxed left arm down, right arm raises & waves)
        actions.Wave = mixer.clipAction(
          buildGestureClip('Wave', 2.4, bones, restQuats, {
            LeftArm: [[0, 0, 0, 0.92], [2.4, 0, 0, 0.92]],
            RightArm: [[0, 0, 0, -0.92], [0.45, -0.25, 0, -0.25], [1.8, -0.25, 0, -0.25], [2.4, 0, 0, -0.92]],
            RightForeArm: [[0, 0, 0, 0], [0.45, -0.35, 0, -0.55], [0.85, -0.35, 0, -0.18], [1.25, -0.35, 0, -0.60], [1.65, -0.35, 0, -0.20], [2.4, 0, 0, 0]],
            Head: [[0, 0, 0, 0], [0.5, -0.03, 0.06, 0], [1.8, -0.03, -0.04, 0], [2.4, 0, 0, 0]]
          })
        );

        // 3. Clean Point at PPT Screen clip (turns subtly & extends left/screen-side arm toward slide!)
        actions.Point = mixer.clipAction(
          buildGestureClip('Point', 2.0, bones, restQuats, {
            RightArm: [[0, 0, 0, -0.92], [0.45, -0.35, 0.15, -0.35], [1.5, -0.35, 0.15, -0.35], [2.0, 0, 0, -0.92]],
            RightForeArm: [[0, 0, 0, 0], [0.45, -0.10, 0, -0.15], [1.5, -0.10, 0, -0.15], [2.0, 0, 0, 0]],
            LeftArm: [[0, 0, 0, 0.92], [0.45, 0.08, 0, 0.85], [1.5, 0.08, 0, 0.85], [2.0, 0, 0, 0.92]],
            Spine1: [[0, 0, 0, 0], [0.45, 0, 0.14, 0], [1.5, 0, 0.14, 0], [2.0, 0, 0, 0]]
          })
        );

        // 4. Clean Explaining clip (alternating open-palm gestures with BOTH hands, zero clipping!)
        const explainClip = buildGestureClip('Talking', 4.4, bones, restQuats, {
          Spine1: [[0, 0, 0, 0], [1.1, 0.02, 0.06, 0], [2.2, 0, 0, 0], [3.3, 0.02, -0.06, 0], [4.4, 0, 0, 0]],
          Spine2: [[0, 0, 0, 0], [2.2, 0.03, 0, 0], [4.4, 0, 0, 0]],
          LeftArm: [
            [0, 0, 0, 0.92],
            [0.9, -0.18, 0.10, 0.62],
            [1.8, -0.08, 0.05, 0.82],
            [3.1, -0.05, 0, 0.88],
            [4.4, 0, 0, 0.92]
          ],
          LeftForeArm: [
            [0, 0, 0, 0.05],
            [0.9, -0.45, 0, 0.25],
            [1.8, -0.25, 0, 0.12],
            [3.1, -0.15, 0, 0.08],
            [4.4, 0, 0, 0.05]
          ],
          RightArm: [
            [0, 0, 0, -0.92],
            [1.1, -0.05, 0, -0.88],
            [2.4, -0.22, -0.10, -0.58],
            [3.5, -0.10, -0.05, -0.80],
            [4.4, 0, 0, -0.92]
          ],
          RightForeArm: [
            [0, 0, 0, -0.05],
            [1.1, -0.15, 0, -0.08],
            [2.4, -0.48, 0, -0.28],
            [3.5, -0.25, 0, -0.12],
            [4.4, 0, 0, -0.05]
          ]
        });
        actions.Talking = mixer.clipAction(explainClip);
        actions.Meeting = mixer.clipAction(explainClip);

        // 5. Clean Thank You nod clip (polite bow + calm arms)
        actions.ThankYou = mixer.clipAction(
          buildGestureClip('ThankYou', 2.4, bones, restQuats, {
            Spine1: [[0, 0, 0, 0], [0.7, 0.14, 0, 0], [1.5, 0.14, 0, 0], [2.4, 0, 0, 0]],
            Head: [[0, 0, 0, 0], [0.7, 0.12, 0, 0], [1.5, 0.12, 0, 0], [2.4, 0, 0, 0]],
            RightArm: [[0, 0, 0, -0.92], [0.7, -0.16, 0.25, -0.78], [1.5, -0.16, 0.25, -0.78], [2.4, 0, 0, -0.92]],
            LeftArm: [[0, 0, 0, 0.92], [0.7, -0.16, -0.25, 0.78], [1.5, -0.16, -0.25, 0.78], [2.4, 0, 0, 0.92]]
          })
        );

        // Play initial Idle, then Start Wave -> Point -> Explaining immediately!
        fadeTo('Idle', false);
        section.classList.add('is-ppt-ready');
        if (!started) startPresentation();

        const clock = new THREE.Clock();
        const lEl = new THREE.Vector3(), lWr = new THREE.Vector3();
        const rEl = new THREE.Vector3(), rWr = new THREE.Vector3();
        const animate = () => {
          requestAnimationFrame(animate);
          if (document.hidden || !inView) return;
          const dt = Math.min(0.05, clock.getDelta());
          const elapsed = clock.getElapsedTime();

          if (!paused && mixer) mixer.update(dt);
          if (screenRig && screenRig.update) {
            screenRig.update(performance.now(), elapsed, screenHovered);
          }
          screenBounce.intensity = screenHovered ? 1.15 : 0.8;

          // Gently drift ambient 3D particles around the stage
          const attr = stageParticles.geometry.attributes.position;
          for (let i = 0; i < pCount; i++) {
            const ph = pPhase[i];
            attr.setY(i, pBaseY[i] + Math.sin(elapsed * 0.85 + ph) * 0.09);
            attr.setX(i, attr.getX(i) + Math.cos(elapsed * 0.3 + ph) * 0.0005);
          }
          attr.needsUpdate = true;
          stageParticles.rotation.y = Math.sin(elapsed * 0.14) * 0.06;

          if (root) {
            root.rotation.y += (targetBodyYaw - root.rotation.y) * 0.06;
            const ry = root.rotation.y;
            const sidePole = new THREE.Vector3(0, 0, 1).applyAxisAngle(UP, ry);
            const curName = stateEl ? stateEl.textContent : 'IDLE';
            const breathe = Math.sin(elapsed * 2.0) * 0.014;

            // Default natural relaxed standing arms (ZERO T-pose!)
            let lElbow = [0.27 + breathe, 0.90, 0.02];
            let lWrist = [0.30 + breathe, 0.62, 0.08];
            let rElbow = [-0.27 - breathe, 0.90, 0.02];
            let rWrist = [-0.30 - breathe, 0.62, 0.08];

            if (!paused) {
              if (curName === 'WAVING') {
                const w = Math.sin(elapsed * 8.5) * 0.08;
                rElbow = [-0.34, 1.18, 0.14];
                rWrist = [-0.42 + w, 1.46, 0.22];
              } else if (curName === 'POINTING AT SLIDE') {
                // Character's LEFT side (+X) points clearly across toward the PPT screen on the right!
                lElbow = [0.36, 1.12, 0.14];
                lWrist = [0.64, 1.24, 0.26];
              } else if (curName === 'EXPLAINING') {
                // Alternating natural open-palm gestures at waist/chest level
                const gL = Math.max(0, Math.sin(elapsed * 2.2));
                const gR = Math.max(0, Math.sin(elapsed * 2.2 + Math.PI));
                lElbow = [0.28 + gL * 0.05, 0.90 + gL * 0.06, 0.06 + gL * 0.10];
                lWrist = [0.26 + gL * 0.04, 0.68 + gL * 0.26, 0.14 + gL * 0.16];
                rElbow = [-0.28 - gR * 0.05, 0.90 + gR * 0.06, 0.06 + gR * 0.10];
                rWrist = [-0.26 - gR * 0.04, 0.68 + gR * 0.26, 0.14 + gR * 0.16];
              } else if (curName === 'THANK YOU') {
                lElbow = [0.26, 0.92, 0.08];
                lWrist = [0.12, 0.96, 0.26];
                rElbow = [-0.26, 0.92, 0.08];
                rWrist = [-0.12, 0.96, 0.26];
              }
            }

            // World-space bone aim locked to the character's current facing yaw AND root.position!
            lEl.set(...lElbow).applyAxisAngle(UP, ry).add(root.position);
            lWr.set(...lWrist).applyAxisAngle(UP, ry).add(root.position);
            rEl.set(...rElbow).applyAxisAngle(UP, ry).add(root.position);
            rWr.set(...rWrist).applyAxisAngle(UP, ry).add(root.position);
            root.updateMatrixWorld(true);
            aimBone(bones.LeftArm, lEl);
            aimBone(bones.LeftForeArm, lWr, sidePole);
            aimBone(bones.RightArm, rEl);
            aimBone(bones.RightForeArm, rWr, sidePole);

            if (bones.Head && !paused) {
              // Periodically glance back toward the big screen while speaking, then look at viewer
              const glanceBack = curName === 'EXPLAINING' && (elapsed % 6.0) > 3.6;
              const wantY = (headLookMode === 'screen' || glanceBack) ? 0.34 : Math.sin(elapsed * 0.65) * 0.12;
              bones.Head.rotation.y += (wantY - bones.Head.rotation.y) * 0.06;
              bones.Head.rotation.x = curName === 'THANK YOU' ? 0.16 : Math.sin(elapsed * 1.4) * 0.025;
            }
            if (blinkRig) blinkRig.updateBlink(elapsed, dt);
            if (lipRig) lipRig.updateMouth(elapsed, dt, !paused && curName === 'EXPLAINING');
          }

          renderer.render(scene, camera);
        };
        animate();
      },
      undefined,
      () => { if (stateEl) stateEl.textContent = 'MODEL ERROR'; }
    );
  }

  function startPresentation() {
    if (started || !loaded || !mixer) return;
    started = true;
    targetBodyYaw = 0.06;
    headLookMode = 'viewer';
    if (stateEl) stateEl.textContent = 'WAVING';
    if (soundOn && !paused && inView && !userMuted && !window.speechSynthesis?.speaking && !speakTimer) {
      speakSlide(slideIdx);
    } else if (!paused && inView && !autoSlideTimer) {
      scheduleAutoSlide(AUTO_SLIDE_FALLBACK_MS);
    }
    fadeTo('Wave', true, () => {
      if (!paused) playSlideChoreography(slideIdx);
    });
  }

  // Lazy-load & auto-start presentation + voice + auto-slide whenever #pptStage scrolls into view
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        const nowVisible = entries[0].isIntersecting;
        const entered = nowVisible && !inView;
        inView = nowVisible;
        if (inView) {
          loadScene();
          if (entered && !paused) {
            if (soundOn && !userMuted) speakSlide(slideIdx);
            else scheduleAutoSlide(AUTO_SLIDE_FALLBACK_MS);
          }
        } else {
          clearAutoSlide();
          stopSpeech();
        }
      },
      { rootMargin: '120px 0px', threshold: 0.15 }
    ).observe(section);
  } else {
    inView = true;
    loadScene();
  }

  prevBtn.addEventListener('click', () => {
    slideIdx = Math.max(0, slideIdx - 1);
    renderSlideContent(slideIdx);
    clearAutoSlide();
    if (!paused) {
      playSlideChoreography(slideIdx);
      if (soundOn) speakSlide(slideIdx);
      else scheduleAutoSlide(AUTO_SLIDE_FALLBACK_MS);
    }
  });

  nextBtn.addEventListener('click', () => {
    slideIdx = Math.min(SLIDES.length - 1, slideIdx + 1);
    renderSlideContent(slideIdx);
    clearAutoSlide();
    if (!paused) {
      playSlideChoreography(slideIdx);
      if (soundOn) speakSlide(slideIdx);
      else scheduleAutoSlide(AUTO_SLIDE_FALLBACK_MS);
    }
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      slideIdx = i;
      renderSlideContent(slideIdx);
      clearAutoSlide();
      if (!paused) {
        playSlideChoreography(slideIdx);
        if (soundOn) speakSlide(slideIdx);
        else scheduleAutoSlide(AUTO_SLIDE_FALLBACK_MS);
      }
    });
  });

  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Play' : 'Pause';
    if (paused) {
      if (seqTimer) clearTimeout(seqTimer);
      clearAutoSlide();
      stopSpeech();
    } else if (soundOn) {
      speakSlide(slideIdx);
    } else {
      scheduleAutoSlide(AUTO_SLIDE_FALLBACK_MS);
    }
    if (stateEl) stateEl.textContent = paused ? 'PAUSED' : 'EXPLAINING';
    if (!paused && actions.Talking) fadeTo('Talking', false);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initResumePresenter);
} else {
  initResumePresenter();
}
