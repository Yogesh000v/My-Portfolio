/* =========================================================================
   YOGESH KUMAR — FREE FIRE LOBBY & TACTICAL HUD (v77)
   Rising Embers, Crosshair Cursor, Optional Web Audio SFX, Scroll Parallax,
   Count-Up Stats, Missions, Achievement Badges Lightbox, Squad Invite Form.
   ========================================================================= */

(function () {
  'use strict';

  document.documentElement.classList.add('has-js');

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const PROFILE = {
    emailParts: ['yogesh000v', 'gmail.com'],
    projects: [
      {
        id: 'agri',
        title: 'AI Smart Agriculture Assistant',
        featured: true,
        tier: 'MYTHIC MISSION',
        tag: 'AI Vision · FastAPI · IoT',
        summary:
          'Crop disease diagnosis across 38 crops, live Open-Meteo weather integration, 3-zone irrigation control, TOTP 2FA admin auth, and 9-language UI built on a 50+ endpoint FastAPI backend with SQLite/PostgreSQL.',
        stack: ['Python', 'FastAPI', 'JavaScript', 'SQLite', 'PostgreSQL', 'Open-Meteo API', 'Vision AI'],
        note: 'Simulated IoT/sensor data in demo.',
        live: 'https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/',
        github: 'https://github.com/yogesh000v/Ai-smart-Agriculture-Assistant',
        image: 'assets/project-agri.png?v=77',
        imageAlt: 'AI Smart Agriculture Assistant interface screenshot'
      },
      {
        id: 'ems',
        title: 'Staff Room — Employee Management System',
        featured: false,
        tier: 'EPIC MISSION',
        tag: 'RBAC · CRUD · Glassmorphism',
        summary:
          '4-module HR & employee portal (Dashboard, Employees, Departments, Login History) with full CRUD operations, EmailJS OTP verification, 3-role RBAC (Admin, HR, Employee), search/filtering, and CSV export.',
        stack: ['JavaScript', 'HTML5', 'CSS3', 'EmailJS'],
        note: 'Front-end demo · simulated OTP/RBAC.',
        live: 'https://yogesh000v.github.io/staffroom000v/',
        github: 'https://github.com/yogesh000v/staffroom000v',
        image: 'assets/project-ems.png?v=77',
        imageAlt: 'Staff Room Employee Management System dashboard screenshot'
      },
      {
        id: 'stayhub',
        title: 'StayHub (Property Rental Platform)',
        featured: false,
        tier: 'RARE MISSION',
        tag: 'Full-Stack · Hospitality',
        summary:
          'Responsive property listing and rental platform with structured navigation, dynamic listing views, and Node.js + SQL relational backend architecture.',
        stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
        note: 'Live deployment & repo link coming soon.',
        live: '',
        github: '',
        image: '',
        imageAlt: 'StayHub architectural preview'
      }
    ],
    certificates: [
      {
        id: 'deloitte',
        issuer: 'Deloitte (Forage)',
        title: 'Data Analytics Job Simulation',
        date: '21 Dec 2026',
        credential: 'ID: 6b1fe2feec54a042802e08e',
        image: 'certificates/deloitte-data-analytics.png',
        pdf: 'certificates/deloitte-data-analytics.pdf'
      },
      {
        id: 'simplilearn',
        issuer: 'Simplilearn SkillUp',
        title: 'Getting Started with Full Stack Java Development',
        date: '17 Aug 2026',
        credential: 'Code: 10610714',
        image: 'certificates/simplilearn-fullstack-java.png',
        pdf: 'certificates/simplilearn-fullstack-java.pdf'
      },
      {
        id: 'chegg',
        issuer: 'Chegg',
        title: 'Chegg Certified Expert: Authoring PS Computer Science',
        date: '02 Nov 2025',
        credential: 'Serial: CheggIndia18367',
        image: 'certificates/chegg-certified-expert.jpg',
        pdf: 'certificates/chegg-certified-expert.pdf'
      },
      {
        id: 'linkedin',
        issuer: 'LinkedIn Learning',
        title: 'Working with Computers and Devices',
        date: '05 Nov 2024',
        credential: 'ID: a3f43e...c21eb1a',
        image: 'certificates/linkedin-computers-devices.jpg',
        pdf: 'certificates/linkedin-computers-devices.pdf'
      }
    ]
  };

  const getEmail = () => PROFILE.emailParts.join('@');
  const escapeHtml = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  /* -----------------------------------------------------------------------
     OPTIONAL WEB AUDIO TACTICAL SFX (OFF BY DEFAULT)
     ----------------------------------------------------------------------- */
  let sfxEnabled = false;
  let audioCtx = null;

  function playTick(freq = 760, dur = 0.045) {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.55, audioCtx.currentTime + dur);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  function initSfx() {
    const btn = document.getElementById('sfxToggle');
    const l1 = document.getElementById('sfxMuteLine1');
    const l2 = document.getElementById('sfxMuteLine2');
    if (!btn) return;

    btn.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      btn.setAttribute('aria-pressed', sfxEnabled ? 'true' : 'false');
      if (l1) l1.style.display = sfxEnabled ? 'none' : '';
      if (l2) l2.style.display = sfxEnabled ? 'none' : '';
      if (sfxEnabled) {
        playTick(920, 0.06);
        showToast('SFX: ON');
      } else {
        showToast('SFX: OFF');
      }
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('.sfx-tap')) playTick(740, 0.04);
    });
  }

  /* -----------------------------------------------------------------------
     BOOYAH / TACTICAL TOAST
     ----------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  }

  /* -----------------------------------------------------------------------
     RENDER MISSIONS (FEATURED CASE STUDIES)
     ----------------------------------------------------------------------- */
  function renderStayHubMock() {
    return (
      '<div class="stayhub-mock" role="img" aria-label="StayHub architectural preview">' +
        '<svg viewBox="0 0 420 260" width="100%" height="100%" style="max-width:360px" aria-hidden="true">' +
          '<rect x="18" y="20" width="384" height="220" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,183,3,0.3)" />' +
          '<rect x="18" y="20" width="384" height="34" rx="10" fill="rgba(255,183,3,0.06)" />' +
          '<circle cx="38" cy="37" r="4.5" fill="#ffb703" />' +
          '<circle cx="54" cy="37" r="4.5" fill="#ff6b00" />' +
          '<circle cx="70" cy="37" r="4.5" fill="#ef4444" />' +
          '<text x="210" y="41" text-anchor="middle" fill="#ffd166" font-family="JetBrains Mono, monospace" font-size="10">STAYHUB // PLATFORM</text>' +
          '<rect x="38" y="74" width="110" height="72" rx="6" fill="rgba(255,183,3,0.12)" stroke="rgba(255,183,3,0.45)" />' +
          '<rect x="158" y="74" width="110" height="72" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />' +
          '<rect x="278" y="74" width="104" height="72" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />' +
          '<path d="M84 114 L93 102 L102 114 M88 112 V120 H98 V112" fill="none" stroke="#ffb703" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
          '<rect x="38" y="162" width="344" height="60" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" />' +
          '<text x="56" y="188" fill="#fafafa" font-family="Chakra Petch, sans-serif" font-size="20" font-weight="700">STAYHUB</text>' +
          '<text x="56" y="207" fill="#9ca3af" font-family="JetBrains Mono, monospace" font-size="10">Node.js · SQL · Dynamic Listings</text>' +
          '<rect x="282" y="178" width="84" height="28" rx="4" fill="rgba(255,183,3,0.18)" stroke="rgba(255,183,3,0.55)" />' +
          '<text x="324" y="196" text-anchor="middle" fill="#ffd166" font-family="JetBrains Mono, monospace" font-size="10">UPCOMING</text>' +
        '</svg>' +
      '</div>'
    );
  }

  function renderProjects() {
    const container = document.getElementById('projectsList');
    if (!container) return;

    container.innerHTML = PROFILE.projects
      .map((p, idx) => {
        const mediaHtml = p.image
          ? `<img class="project-img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" loading="lazy" decoding="async">`
          : renderStayHubMock();

        const stackHtml = p.stack.map((s) => `<span>${escapeHtml(s)}</span>`).join('');
        const noteHtml = p.note ? `<p class="project-note mono">${escapeHtml(p.note)}</p>` : '';

        let actionsHtml = '';
        if (p.live) {
          actionsHtml += `<a class="ff-btn ff-btn--sm ff-btn--gold magnetic sfx-tap" href="${escapeHtml(p.live)}" target="_blank" rel="noopener noreferrer">Deploy Live ↗</a>`;
        }
        if (p.github) {
          actionsHtml += `<a class="ff-btn ff-btn--sm ff-btn--glass magnetic sfx-tap" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer">Intel / Repo ↗</a>`;
        }
        if (!p.live && !p.github) {
          actionsHtml = '<span class="ff-btn ff-btn--sm ff-btn--glass" aria-disabled="true" style="opacity:0.65;cursor:default;">Coming Soon</span>';
        }

        return `
          <article class="project-card${p.featured ? ' project-card--featured' : ''} spotlight-card reveal">
            <div class="project-media">
              <div class="project-frame">${mediaHtml}</div>
            </div>
            <div class="project-body">
              <div class="project-tags-top">
                ${p.featured ? `<span class="project-badge-feat mono">${escapeHtml(p.tier)}</span>` : `<span class="project-tag mono">${escapeHtml(p.tier)}</span>`}
                <span class="project-tag mono">${escapeHtml(p.tag)}</span>
                <span class="project-index mono" aria-hidden="true">0${idx + 1}</span>
              </div>
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              <p class="project-summary">${escapeHtml(p.summary)}</p>
              <div class="pill-group">${stackHtml}</div>
              ${noteHtml}
              <div class="project-actions">${actionsHtml}</div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* -----------------------------------------------------------------------
     RENDER ACHIEVEMENT BADGES (CERTIFICATES) & LIGHTBOX MODAL
     ----------------------------------------------------------------------- */
  function renderCertificates() {
    const grid = document.getElementById('certsGrid');
    if (!grid) return;

    grid.innerHTML = PROFILE.certificates
      .map(
        (c) => `
        <article class="cert-card spotlight-card reveal">
          <button type="button" class="cert-preview-btn sfx-tap" data-open-cert="${escapeHtml(c.id)}" aria-label="Inspect ${escapeHtml(c.title)} badge">
            <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.issuer)} — ${escapeHtml(c.title)}" loading="lazy" decoding="async">
          </button>
          <div class="cert-meta-row mono">
            <span class="cert-issuer">${escapeHtml(c.issuer)}</span>
            <span class="cert-date">${escapeHtml(c.date)}</span>
          </div>
          <h4 class="cert-title">${escapeHtml(c.title)}</h4>
          <p class="cert-id mono">${escapeHtml(c.credential)}</p>
          <div class="cert-actions">
            <button type="button" class="ff-btn ff-btn--sm ff-btn--glass sfx-tap" data-open-cert="${escapeHtml(c.id)}">Inspect</button>
            <a class="ff-btn ff-btn--sm ff-btn--gold sfx-tap" href="${escapeHtml(c.pdf)}" download>Claim PDF</a>
          </div>
        </article>
      `
      )
      .join('');
  }

  const certModal = document.getElementById('certModal');
  const certModalIssuer = document.getElementById('certModalIssuer');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalBody = document.getElementById('certModalBody');
  const certModalClose = document.getElementById('certModalClose');
  let lastFocus = null;

  function openCert(id) {
    const cert = PROFILE.certificates.find((c) => c.id === id);
    if (!cert || !certModal) return;
    lastFocus = document.activeElement;
    certModalIssuer.textContent = `${cert.issuer} · ${cert.date}`;
    certModalTitle.textContent = cert.title;
    certModalBody.innerHTML = `
      <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.title)}" style="width:100%;max-height:62vh;object-fit:contain;border:1px solid rgba(255,183,3,0.28);background:#0a0b10;margin-bottom:14px;">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <span class="mono" style="font-size:12px;color:#9ca3af;overflow-wrap:anywhere;">${escapeHtml(cert.credential)}</span>
        <a class="ff-btn ff-btn--sm ff-btn--gold sfx-tap" href="${escapeHtml(cert.pdf)}" download>Claim PDF</a>
      </div>
    `;
    certModal.hidden = false;
    document.body.style.overflow = 'hidden';
    certModalClose.focus();
  }

  function closeCert() {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-cert]');
    if (trigger) {
      openCert(trigger.getAttribute('data-open-cert'));
      return;
    }
    if (e.target === certModal) closeCert();
  });
  if (certModalClose) certModalClose.addEventListener('click', closeCert);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal && !certModal.hidden) closeCert();
  });

  /* -----------------------------------------------------------------------
     RISING FIRE EMBERS CANVAS
     ----------------------------------------------------------------------- */
  function initEmbers() {
    const canvas = document.getElementById('embersCanvas');
    if (!canvas || REDUCED_MOTION) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let rafId = 0;
    const count = window.innerWidth < 768 ? 26 : 48;
    const embers = [];

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      embers.length = 0;
      for (let i = 0; i < count; i++) {
        const pick = Math.random();
        embers.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vy: -(0.35 + Math.random() * 0.85),
          vx: (Math.random() - 0.5) * 0.35,
          r: 1.0 + Math.random() * 2.0,
          alpha: 0.25 + Math.random() * 0.55,
          color: pick < 0.55 ? '255,183,3' : pick < 0.85 ? '255,107,0' : '239,68,68'
        });
      }
    }

    function tick() {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < embers.length; i++) {
        const p = embers[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -12) {
          p.y = h + 12;
          p.x = Math.random() * w;
        }
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    }

    resize();
    seed();
    rafId = requestAnimationFrame(tick);

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) rafId = requestAnimationFrame(tick);
    });
  }

  /* -----------------------------------------------------------------------
     CUSTOM TACTICAL CROSSHAIR CURSOR (FINE POINTER ONLY)
     ----------------------------------------------------------------------- */
  function initCursor() {
    if (!FINE_POINTER || REDUCED_MOTION) return;
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mx = -100, my = -100, rx = -100, ry = -100, active = false;

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      if (!active) {
        active = true;
        dot.classList.add('is-active');
        ring.classList.add('is-active');
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      active = false;
      dot.classList.remove('is-active');
      ring.classList.remove('is-active');
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
      ring.classList.toggle('is-hover', Boolean(e.target.closest('a, button, input, textarea')));
    }, { passive: true });

    function loop() {
      if (!document.hidden) {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) rotate(45deg)`;
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* -----------------------------------------------------------------------
     SPOTLIGHT HOVER & SUBTLE CERT 3D TILT
     ----------------------------------------------------------------------- */
  function initSpotlights() {
    if (!FINE_POINTER) return;
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      if (!REDUCED_MOTION && card.classList.contains('cert-card')) {
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg)`;
      }
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
      const card = e.target.closest('.cert-card');
      if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
    }, { passive: true });
  }

  /* -----------------------------------------------------------------------
     UNIFIED SCROLL FX (Progress, Timeline, Parallax, HUD Scroll State)
     ----------------------------------------------------------------------- */
  function initScrollFX() {
    const progressBar = document.getElementById('scrollProgress');
    const timeline = document.getElementById('timeline');
    const timelineProgress = document.getElementById('timelineProgress');
    const navbar = document.getElementById('navbar');
    const heroStage = document.querySelector('.hero-stage-wrap');
    const heroCopy = document.querySelector('.hero-copy');
    const glow1 = document.querySelector('.glow--gold');
    const glow2 = document.querySelector('.glow--fire');
    const glow3 = document.querySelector('.glow--crimson');
    const projectImgs = Array.from(document.querySelectorAll('.project-img'));
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY;
      const vh = Math.max(1, window.innerHeight);
      const docH = document.documentElement.scrollHeight - vh;
      const pct = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;

      if (progressBar) progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
      if (navbar) navbar.classList.toggle('is-scrolled', y > 48);

      if (timeline && timelineProgress) {
        const rect = timeline.getBoundingClientRect();
        const raw = (vh * 0.78 - rect.top) / Math.max(rect.height, 1);
        timelineProgress.style.transform = `scaleY(${Math.min(1, Math.max(0.12, raw)).toFixed(4)})`;
      }

      if (REDUCED_MOTION) return;

      if (y < vh * 1.25) {
        const hp = Math.min(1, Math.max(0, y / (vh * 0.95)));
        if (heroStage) {
          heroStage.style.transform = `translate3d(0, ${(hp * 38).toFixed(1)}px, 0) scale(${(1 - hp * 0.04).toFixed(3)})`;
          heroStage.style.opacity = (1 - hp * 0.48).toFixed(3);
        }
        if (heroCopy) {
          heroCopy.style.transform = `translate3d(0, ${(hp * 24).toFixed(1)}px, 0)`;
          heroCopy.style.opacity = (1 - hp * 0.42).toFixed(3);
        }
      }

      if (glow1) glow1.style.transform = `translate3d(0, ${(y * 0.06).toFixed(1)}px, 0)`;
      if (glow2) glow2.style.transform = `translate3d(0, ${(-y * 0.045).toFixed(1)}px, 0)`;
      if (glow3) glow3.style.transform = `translate3d(0, ${(y * 0.035).toFixed(1)}px, 0)`;

      for (let i = 0; i < projectImgs.length; i++) {
        const img = projectImgs[i];
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        const rel = ((r.top + r.height * 0.5) / vh - 0.5) * 2;
        img.style.transform = `scale(1.06) translate3d(0, ${(rel * -14).toFixed(1)}px, 0)`;
      }
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  /* -----------------------------------------------------------------------
     STAGGERED REVEALS, SCROLL-SPY & COUNT-UP STATS
     ----------------------------------------------------------------------- */
  function initObservers() {
    document.querySelectorAll('.loadout-grid, .projects-list, .certs-grid, .timeline').forEach((g) => {
      g.querySelectorAll('.reveal').forEach((el, idx) => {
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 75, 300)}ms`);
      });
    });

    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !REDUCED_MOTION) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-in');
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-in'));
    }

    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = navLinks.map((l) => document.getElementById(l.getAttribute('data-section'))).filter(Boolean);
    if ('IntersectionObserver' in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((l) => {
              const active = l.getAttribute('data-section') === entry.target.id;
              l.classList.toggle('is-active', active);
              if (active) l.setAttribute('aria-current', 'page');
              else l.removeAttribute('aria-current');
            });
          });
        },
        { rootMargin: '-42% 0px -48% 0px' }
      );
      sections.forEach((s) => spy.observe(s));
    }

    const counters = document.querySelectorAll('.lstat-val[data-count]');
    if (counters.length && !REDUCED_MOTION && 'IntersectionObserver' in window) {
      counters.forEach((el) => {
        const target = Number(el.getAttribute('data-count')) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        const dur = 850;
        const start = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur);
          el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }
  }

  /* -----------------------------------------------------------------------
     MOBILE DRAWER
     ----------------------------------------------------------------------- */
  function initDrawer() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', () => setOpen(drawer.hidden));
    drawer.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth >= 900 && !drawer.hidden) setOpen(false); }, { passive: true });
  }

  /* -----------------------------------------------------------------------
     SQUAD INVITE FORM & COPY EMAIL
     ----------------------------------------------------------------------- */
  function fallbackCopy(text, done) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      done();
    } catch (_) {
      showToast(text);
    }
  }

  function initContact() {
    const email = getEmail();
    const emailDisplay = document.getElementById('emailDisplay');
    if (emailDisplay) emailDisplay.textContent = email;

    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const done = () => {
          playTick(980, 0.05);
          showToast('EMAIL COPIED TO CLIPBOARD');
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(done).catch(() => fallbackCopy(email, done));
        } else {
          fallbackCopy(email, done);
        }
      });
    }

    const form = document.getElementById('contactForm');
    if (!form) return;

    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const msgInput = document.getElementById('contactMessage');
    const hp = document.getElementById('contactWebsite');
    const submitBtn = document.getElementById('contactSubmitBtn');
    const submitText = document.getElementById('submitBtnText');
    const statusEl = document.getElementById('formStatus');
    const errName = document.getElementById('errName');
    const errEmail = document.getElementById('errEmail');
    const errMsg = document.getElementById('errMessage');

    function validate(input) {
      if (input === nameInput) {
        const ok = nameInput.value.trim().length >= 2;
        errName.textContent = ok ? '' : 'Enter your callsign / name (min 2 chars).';
        nameInput.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      if (input === emailInput) {
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
        errEmail.textContent = ok ? '' : 'Enter a valid email address.';
        emailInput.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      if (input === msgInput) {
        const ok = msgInput.value.trim().length >= 10;
        errMsg.textContent = ok ? '' : 'Write a brief message (min 10 chars).';
        msgInput.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      return true;
    }

    [nameInput, emailInput, msgInput].forEach((i) => i && i.addEventListener('blur', () => validate(i)));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (hp && hp.value.trim()) return;

      const v1 = validate(nameInput);
      const v2 = validate(emailInput);
      const v3 = validate(msgInput);
      if (!v1 || !v2 || !v3) {
        statusEl.textContent = 'Fix highlighted fields before deploying.';
        (!v1 ? nameInput : !v2 ? emailInput : msgInput).focus();
        return;
      }

      submitBtn.disabled = true;
      submitText.textContent = 'DEPLOYING INVITE...';
      statusEl.textContent = 'Opening comms draft...';

      const subject = encodeURIComponent(`Squad Invite from ${nameInput.value.trim()}`);
      const body = encodeURIComponent(
        `Callsign: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\n${msgInput.value.trim()}`
      );

      setTimeout(() => {
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        submitText.textContent = 'BOOYAH! SENT ✓';
        statusEl.textContent = `Draft opened for ${email}.`;
        playTick(1080, 0.08);
        showToast('BOOYAH! INVITE READY');
        form.reset();
        [nameInput, emailInput, msgInput].forEach((i) => i.removeAttribute('aria-invalid'));

        setTimeout(() => {
          submitBtn.disabled = false;
          submitText.textContent = 'SEND INVITE';
        }, 3200);
      }, 420);
    });
  }

  function registerSW() {
    if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js?v=77').catch(() => {});
      });
    }
  }

  renderProjects();
  renderCertificates();
  initSfx();
  initDrawer();
  initObservers();
  initScrollFX();
  initSpotlights();
  initContact();
  registerSW();

  requestAnimationFrame(() => {
    initEmbers();
    initCursor();
  });
})();
