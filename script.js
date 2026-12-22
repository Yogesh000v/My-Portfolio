/* =========================================================================
   YOGESH KUMAR — INTERVIEW-READY DEVELOPER PORTFOLIO (TACTICAL LOBBY UI v80)
   100% Resume & Project Data · Zero Gaming Account Data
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
        tier: 'FLAGSHIP PROJECT',
        tag: 'AI Vision · FastAPI · Nov 2026',
        summary:
          'Full-stack farming platform featuring crop recommendation, 38-crop disease scanning, 3-zone irrigation control, and a marketplace. Built on a FastAPI backend (50+ REST APIs, SQLite/PostgreSQL) with hashed passwords, admin TOTP 2FA, Open-Meteo live weather, vision AI models, 9 language options (including Hindi & Punjabi), and a sensor dashboard with simulated-data fallback.',
        stack: ['Python (FastAPI)', 'JavaScript', 'HTML', 'CSS', 'SQLite/PostgreSQL', 'Open-Meteo API'],
        note: 'Simulated IoT/sensor data fallback included for demo reliability.',
        live: 'https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/',
        github: 'https://github.com/yogesh000v/Ai-smart-Agriculture-Assistant',
        image: 'assets/project-agri.png?v=88',
        imageAlt: 'AI Smart Agriculture Assistant interface screenshot'
      },
      {
        id: 'ems',
        title: 'Staff Room — Employee Management System',
        featured: false,
        tier: 'FULL-STACK APP',
        tag: 'RBAC · CRUD · Nov 2026',
        summary:
          'Responsive web application with 4 modules (Dashboard, Employees, Departments, Login History) and full CRUD operations. Includes email OTP verification, role-based access control for 3 roles (Admin, HR, Employee), search, filtering, CSV export, dark/light themes, and client-side data persistence.',
        stack: ['JavaScript', 'HTML', 'CSS', 'EmailJS'],
        note: 'Front-end demo featuring simulated OTP and RBAC workflows.',
        live: 'https://yogesh000v.github.io/staffroom000v/',
        github: 'https://github.com/yogesh000v/staffroom000v',
        image: 'assets/project-ems.png?v=88',
        imageAlt: 'Staff Room Employee Management System dashboard screenshot'
      },
      {
        id: 'stayhub',
        title: 'StayHub (Property Rental Platform)',
        featured: false,
        tier: 'IN PROGRESS',
        tag: 'Web Architecture · SQL',
        summary:
          'Responsive property listing and rental platform with structured navigation, dynamic listing views, and Node.js + SQL relational backend architecture.',
        stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
        note: 'Live deployment & repository link coming soon.',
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
        credential: 'Credential ID: 6b1fe2feec54a042802e08e',
        image: 'certificates/deloitte-data-analytics.png',
        pdf: 'certificates/deloitte-data-analytics.pdf'
      },
      {
        id: 'simplilearn',
        issuer: 'Simplilearn SkillUp',
        title: 'Getting Started with Full Stack Java Development',
        date: '17 Aug 2026',
        credential: 'Certificate Code: 10610714',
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
        credential: 'Credential ID: a3f43e...c21eb1a',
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
     OPTIONAL SUBTLE UI SFX (OFF BY DEFAULT)
     ----------------------------------------------------------------------- */
  let sfxEnabled = false;
  let audioCtx = null;

  function playTick(freq = 760, dur = 0.04) {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.55, audioCtx.currentTime + dur);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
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
      if (sfxEnabled) playTick(920, 0.05);
      showToast(sfxEnabled ? 'UI SOUND: ON' : 'UI SOUND: OFF');
    });
    document.addEventListener('click', (e) => {
      if (e.target.closest('.sfx-tap')) playTick(740, 0.035);
    });
  }

  /* -----------------------------------------------------------------------
     STATUS TOAST
     ----------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2500);
  }

  /* -----------------------------------------------------------------------
     FAST, SKIPPABLE INTRO SPLASH (PERSONAL YK LOGO)
     ----------------------------------------------------------------------- */
  function initSplash() {
    const splash = document.getElementById('ffSplash');
    const fill = document.getElementById('ffSplashFill');
    const status = document.getElementById('ffSplashStatus');
    const skipBtn = document.getElementById('ffSplashSkip');
    const replayBtn = document.getElementById('replaySplashBtn');
    if (!splash) return;

    let timer = null;
    let closed = false;

    const closeSplash = () => {
      if (closed) return;
      closed = true;
      if (timer) clearInterval(timer);
      splash.classList.add('is-hidden');
      try { sessionStorage.setItem('yk_intro_seen_v80', '1'); } catch (_) {}
    };

    const runSplash = () => {
      closed = false;
      splash.classList.remove('is-hidden');
      let pct = 0;
      if (fill) fill.style.width = '0%';
      if (status) status.textContent = 'INITIALIZING PORTFOLIO...';
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        pct = Math.min(100, pct + 18);
        if (fill) fill.style.width = pct + '%';
        if (status) {
          if (pct > 65) status.textContent = 'READY';
          else if (pct > 30) status.textContent = 'LOADING PROJECTS & RESUME...';
        }
        if (pct >= 100) {
          clearInterval(timer);
          setTimeout(closeSplash, 200);
        }
      }, 130);
    };

    if (skipBtn) skipBtn.addEventListener('click', closeSplash);
    splash.addEventListener('click', (e) => { if (e.target === splash) closeSplash(); });
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        runSplash();
      });
    }

    let alreadySeen = false;
    try { alreadySeen = sessionStorage.getItem('yk_intro_seen_v80') === '1'; } catch (_) {}
    if (REDUCED_MOTION || alreadySeen) splash.classList.add('is-hidden');
    else runSplash();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !splash.classList.contains('is-hidden')) closeSplash();
    });
  }

  /* -----------------------------------------------------------------------
     COPY HELPER (EMAIL / PHONE)
     ----------------------------------------------------------------------- */
  function copyText(text, msg) {
    const done = () => {
      playTick(960, 0.045);
      showToast(msg || 'COPIED TO CLIPBOARD');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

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

  document.addEventListener('click', (e) => {
    const copyEl = e.target.closest('[data-copy]');
    if (!copyEl) return;
    copyText(copyEl.getAttribute('data-copy'), copyEl.getAttribute('data-copy-msg'));
  });

  /* -----------------------------------------------------------------------
     DEVELOPER PROFILE SIDEBAR TABS
     ----------------------------------------------------------------------- */
  function initVaultTabs() {
    const btns = Array.from(document.querySelectorAll('.vault-nav-btn'));
    const panels = Array.from(document.querySelectorAll('.vault-panel'));
    if (!btns.length) return;

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-vault-tab');
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach((p) => {
          const show = p.id === `vault-${target}`;
          p.hidden = !show;
          p.classList.toggle('is-active', show);
        });
      });
    });
  }

  /* -----------------------------------------------------------------------
     RENDER PROJECTS & CERTIFICATES
     ----------------------------------------------------------------------- */
  function renderStayHubMock() {
    return (
      '<div class="stayhub-mock" role="img" aria-label="StayHub architectural preview">' +
        '<svg viewBox="0 0 420 260" width="100%" height="100%" style="max-width:360px" aria-hidden="true">' +
          '<rect x="18" y="20" width="384" height="220" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,183,3,0.3)" />' +
          '<rect x="18" y="20" width="384" height="34" rx="10" fill="rgba(255,183,3,0.06)" />' +
          '<circle cx="38" cy="37" r="4.5" fill="#ffb703" />' +
          '<circle cx="54" cy="37" r="4.5" fill="#ff6b00" />' +
          '<circle cx="70" cy="37" r="4.5" fill="#ef233c" />' +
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
        if (p.live) actionsHtml += `<a class="ff-btn ff-btn--sm ff-btn--gold magnetic sfx-tap" href="${escapeHtml(p.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`;
        if (p.github) actionsHtml += `<a class="ff-btn ff-btn--sm ff-btn--glass magnetic sfx-tap" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>`;
        if (!p.live && !p.github) actionsHtml = '<span class="ff-btn ff-btn--sm ff-btn--glass" aria-disabled="true" style="opacity:0.65;cursor:default;">Coming Soon</span>';

        return `
          <article class="project-card${p.featured ? ' project-card--featured' : ''} spotlight-card reveal">
            <div class="project-media"><div class="project-frame">${mediaHtml}</div></div>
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
          </article>`;
      })
      .join('');
  }

  function renderCertificates() {
    const grid = document.getElementById('certsGrid');
    if (!grid) return;

    grid.innerHTML = PROFILE.certificates
      .map(
        (c) => `
        <article class="cert-card spotlight-card reveal">
          <button type="button" class="cert-preview-btn sfx-tap" data-open-cert="${escapeHtml(c.id)}" aria-label="View ${escapeHtml(c.title)} certificate">
            <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.issuer)} — ${escapeHtml(c.title)}" loading="lazy" decoding="async">
          </button>
          <div class="cert-meta-row mono">
            <span class="cert-issuer">${escapeHtml(c.issuer)}</span>
            <span class="cert-date">${escapeHtml(c.date)}</span>
          </div>
          <h4 class="cert-title">${escapeHtml(c.title)}</h4>
          <p class="cert-id mono">${escapeHtml(c.credential)}</p>
          <div class="cert-actions">
            <button type="button" class="ff-btn ff-btn--sm ff-btn--glass sfx-tap" data-open-cert="${escapeHtml(c.id)}">Preview</button>
            <a class="ff-btn ff-btn--sm ff-btn--gold sfx-tap" href="${escapeHtml(c.pdf)}" download>Download PDF</a>
          </div>
        </article>`
      )
      .join('');
  }

  /* -----------------------------------------------------------------------
     CERTIFICATE LIGHTBOX & EMBEDDED RESUME PDF MODAL
     ----------------------------------------------------------------------- */
  const mediaModal = document.getElementById('mediaModal');
  const mediaKicker = document.getElementById('mediaModalKicker');
  const mediaTitle = document.getElementById('mediaModalTitle');
  const mediaBody = document.getElementById('mediaModalBody');
  const mediaClose = document.getElementById('mediaModalClose');
  const pdfModal = document.getElementById('pdfModal');
  const pdfClose = document.getElementById('pdfModalClose');
  let lastFocus = null;

  function openMediaModal({ kicker, title, image, sub, pdf }) {
    if (!mediaModal) return;
    lastFocus = document.activeElement;
    mediaKicker.textContent = kicker || 'CERTIFICATE';
    mediaTitle.textContent = title || 'Inspect Credential';
    const pdfBtn = pdf
      ? `<a class="ff-btn ff-btn--sm ff-btn--gold sfx-tap" href="${escapeHtml(pdf)}" download>Download PDF ↓</a>`
      : '';
    mediaBody.innerHTML = `
      <img src="${escapeHtml(image)}" alt="${escapeHtml(title)}" style="width:100%;max-height:66vh;object-fit:contain;border:1px solid rgba(255,183,3,0.28);background:#07080d;margin-bottom:14px;">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <span class="mono" style="font-size:12px;color:#cbd5e1;overflow-wrap:anywhere;">${escapeHtml(sub || '')}</span>
        ${pdfBtn}
      </div>`;
    mediaModal.hidden = false;
    document.body.style.overflow = 'hidden';
    mediaClose.focus();
  }

  function closeMediaModal() {
    if (!mediaModal || mediaModal.hidden) return;
    mediaModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function openPdfModal() {
    if (!pdfModal) return;
    lastFocus = document.activeElement;
    pdfModal.hidden = false;
    document.body.style.overflow = 'hidden';
    pdfClose.focus();
  }

  function closePdfModal() {
    if (!pdfModal || pdfModal.hidden) return;
    pdfModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  document.addEventListener('click', (e) => {
    const certTrig = e.target.closest('[data-open-cert]');
    if (certTrig) {
      const c = PROFILE.certificates.find((x) => x.id === certTrig.getAttribute('data-open-cert'));
      if (c) openMediaModal({ kicker: `${c.issuer} · ${c.date}`, title: c.title, image: c.image, sub: c.credential, pdf: c.pdf });
      return;
    }
    if (e.target.closest('[data-open-pdf]')) {
      openPdfModal();
      return;
    }
    if (e.target === mediaModal) closeMediaModal();
    if (e.target === pdfModal) closePdfModal();
  });
  if (mediaClose) mediaClose.addEventListener('click', closeMediaModal);
  if (pdfClose) pdfClose.addEventListener('click', closePdfModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mediaModal && !mediaModal.hidden) closeMediaModal();
      else if (pdfModal && !pdfModal.hidden) closePdfModal();
    }
  });

  /* -----------------------------------------------------------------------
     AMBIENT EMBER & ICE PARTICLES
     ----------------------------------------------------------------------- */
  function initEmbers() {
    const canvas = document.getElementById('embersCanvas');
    if (!canvas || REDUCED_MOTION) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, rafId = 0;
    const isSmall = window.innerWidth < 768;
    const count = isSmall ? 26 : 48;
    const linkDist = isSmall ? 85 : 122;
    const pointer = { x: -9999, y: -9999, active: false };
    const embers = [];

    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      embers.length = 0;
      for (let i = 0; i < count; i++) {
        const pick = Math.random();
        embers.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vy: -(0.24 + Math.random() * 0.56),
          vx: (Math.random() - 0.5) * 0.36,
          r: 1.0 + Math.random() * 1.9,
          alpha: 0.25 + Math.random() * 0.48,
          crimson: pick >= 0.48 && pick < 0.78,
          color: pick < 0.48 ? '255,183,3' : pick < 0.78 ? '239,68,68' : '255,255,255'
        });
      }
    }
    function tick() {
      if (document.hidden) { rafId = 0; return; }
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < embers.length; i++) {
        const p = embers[i];
        if (pointer.active) {
          const dx = p.x - pointer.x, dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 115) {
            const f = (1 - dist / 115) * 0.22;
            p.x += (dx / dist) * f * 2;
            p.y += (dy / dist) * f * 2;
          }
        }
        p.x += p.vx; p.y += p.vy;
        if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }
      // Subtle constellation lines (blended from Obsidian edition)
      for (let i = 0; i < embers.length; i++) {
        for (let j = i + 1; j < embers.length; j++) {
          const a = embers[i], b = embers[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.13;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = (a.crimson || b.crimson)
              ? `rgba(239, 68, 68, ${alpha})`
              : `rgba(255, 183, 3, ${alpha * 0.72})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    }
    resize(); seed(); rafId = requestAnimationFrame(tick);
    window.addEventListener('resize', resize, { passive: true });
    if (FINE_POINTER) {
      window.addEventListener('pointermove', (e) => {
        pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
      }, { passive: true });
      window.addEventListener('pointerleave', () => { pointer.active = false; }, { passive: true });
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) rafId = requestAnimationFrame(tick);
    });
  }

  /* -----------------------------------------------------------------------
     LIVE SYNTAX-HIGHLIGHTED JSON TYPING (profile.json)
     ----------------------------------------------------------------------- */
  function initJsonTyping() {
    const el = document.getElementById('jsonCode');
    if (!el) return;
    const tokens = [
      { cls: 'tok-punc', text: '{\n' },
      { cls: 'tok-key', text: '  "name"' }, { cls: 'tok-punc', text: ': ' }, { cls: 'tok-str', text: '"Yogesh Kumar"' }, { cls: 'tok-punc', text: ',\n' },
      { cls: 'tok-key', text: '  "role"' }, { cls: 'tok-punc', text: ': ' }, { cls: 'tok-str', text: '"Full-Stack & AI"' }, { cls: 'tok-punc', text: ',\n' },
      { cls: 'tok-key', text: '  "stack"' }, { cls: 'tok-punc', text: ': [' },
      { cls: 'tok-str', text: '"FastAPI"' }, { cls: 'tok-punc', text: ', ' },
      { cls: 'tok-str', text: '"React"' }, { cls: 'tok-punc', text: ', ' },
      { cls: 'tok-str', text: '"SQL"' }, { cls: 'tok-punc', text: ', ' },
      { cls: 'tok-str', text: '"Vision AI"' }, { cls: 'tok-punc', text: '],\n' },
      { cls: 'tok-key', text: '  "status"' }, { cls: 'tok-punc', text: ': ' }, { cls: 'tok-str', text: '"200 OK"' }, { cls: 'tok-punc', text: '\n}' }
    ];
    if (REDUCED_MOTION) {
      el.innerHTML = tokens.map((t) => `<span class="${t.cls}">${escapeHtml(t.text)}</span>`).join('');
      return;
    }
    const chars = [];
    tokens.forEach((t) => { for (let i = 0; i < t.text.length; i++) chars.push({ cls: t.cls, ch: t.text[i] }); });
    let idx = 0, timer = null;
    function render(n) {
      let html = '', cur = '';
      for (let i = 0; i < n; i++) {
        if (chars[i].cls !== cur) {
          if (cur) html += '</span>';
          html += `<span class="${chars[i].cls}">`;
          cur = chars[i].cls;
        }
        html += escapeHtml(chars[i].ch);
      }
      if (cur) html += '</span>';
      el.innerHTML = html + '<span class="type-caret" aria-hidden="true"></span>';
    }
    function step() {
      if (document.hidden) { timer = setTimeout(step, 400); return; }
      idx++; render(idx);
      if (idx < chars.length) timer = setTimeout(step, chars[idx - 1].ch === '\n' ? 46 : 14);
      else timer = setTimeout(() => { idx = 0; step(); }, 6000);
    }
    step();
  }

  /* -----------------------------------------------------------------------
     CUSTOM TACTICAL CROSSHAIR CURSOR & SPOTLIGHTS
     ----------------------------------------------------------------------- */
  function initCursor() {
    if (!FINE_POINTER || REDUCED_MOTION) return;
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mx = -100, my = -100, rx = -100, ry = -100, active = false;
    document.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      if (!active) { active = true; dot.classList.add('is-active'); ring.classList.add('is-active'); }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    }, { passive: true });
    document.addEventListener('pointerleave', () => { active = false; dot.classList.remove('is-active'); ring.classList.remove('is-active'); }, { passive: true });
    document.addEventListener('mouseover', (e) => {
      ring.classList.toggle('is-hover', Boolean(e.target.closest('a, button, input, textarea')));
    }, { passive: true });
    function loop() {
      if (!document.hidden) {
        rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) rotate(45deg)`;
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  function initSpotlights() {
    if (!FINE_POINTER) return;
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* -----------------------------------------------------------------------
     SCROLL FX, REVEALS, SCROLL-SPY & STAT COUNTERS
     ----------------------------------------------------------------------- */
  function initScrollFX() {
    const progressBar = document.getElementById('scrollProgress');
    const timeline = document.getElementById('timeline');
    const timelineProgress = document.getElementById('timelineProgress');
    const navbar = document.getElementById('navbar');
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
        timelineProgress.style.transform = `scaleY(${Math.min(1, Math.max(0.14, raw)).toFixed(4)})`;
      }
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  function initObservers() {
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !REDUCED_MOTION) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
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
        { rootMargin: '-40% 0px -48% 0px' }
      );
      sections.forEach((s) => spy.observe(s));
    }

    const counters = document.querySelectorAll('.lstat-val[data-count]');
    if (counters.length && !REDUCED_MOTION) {
      counters.forEach((el) => {
        const target = Number(el.getAttribute('data-count')) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        const dur = 900;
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
     MOBILE DRAWER & CONTACT FORM
     ----------------------------------------------------------------------- */
  function initDrawer() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;
    const setOpen = (open) => { drawer.hidden = !open; toggle.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    toggle.addEventListener('click', () => setOpen(drawer.hidden));
    drawer.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth >= 1024 && !drawer.hidden) setOpen(false); }, { passive: true });
  }

  function initContact() {
    const email = getEmail();
    const emailDisplay = document.getElementById('emailDisplay');
    if (emailDisplay) emailDisplay.textContent = email;

    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) copyBtn.addEventListener('click', () => copyText(email, 'EMAIL COPIED TO CLIPBOARD'));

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
        errName.textContent = ok ? '' : 'Enter your name or company (min 2 chars).';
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
      const v1 = validate(nameInput), v2 = validate(emailInput), v3 = validate(msgInput);
      if (!v1 || !v2 || !v3) {
        statusEl.textContent = 'Please fix the highlighted fields.';
        (!v1 ? nameInput : !v2 ? emailInput : msgInput).focus();
        return;
      }
      submitBtn.disabled = true;
      submitText.textContent = 'PREPARING EMAIL...';
      statusEl.textContent = 'Opening your email client...';
      const subject = encodeURIComponent(`Opportunity / Inquiry from ${nameInput.value.trim()}`);
      const body = encodeURIComponent(`Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\n${msgInput.value.trim()}`);
      setTimeout(() => {
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        submitText.textContent = 'DRAFT READY ✓';
        statusEl.textContent = `Email draft opened for ${email}.`;
        playTick(1040, 0.07);
        showToast('EMAIL DRAFT READY');
        form.reset();
        [nameInput, emailInput, msgInput].forEach((i) => i.removeAttribute('aria-invalid'));
        setTimeout(() => { submitBtn.disabled = false; submitText.textContent = 'SEND MESSAGE'; }, 3000);
      }, 400);
    });
  }

  function registerSW() {
    if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js?v=88').catch(() => {});
      });
    }
  }

  renderProjects();
  renderCertificates();
  initSplash();
  initVaultTabs();
  initSfx();
  initDrawer();
  initObservers();
  initScrollFX();
  initSpotlights();
  initContact();
  registerSW();

  requestAnimationFrame(() => {
    initJsonTyping();
    initEmbers();
    initCursor();
  });
})();
