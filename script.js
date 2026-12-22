/* =========================================================================
   YOGESH KUMAR — PORTFOLIO (Dark Obsidian & Crimson Edition)
   Clean, vanilla JS: Particles, Magnetic Cursor, Spotlight, JSON Typing,
   Scroll-Linked Timeline & Progress, Case Studies, Certificates Modal, Form.
   ========================================================================= */

(function () {
  'use strict';

  document.documentElement.classList.add('has-js');

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* -----------------------------------------------------------------------
     PROFILE & REAL DATA
     ----------------------------------------------------------------------- */
  const PROFILE = {
    name: 'Yogesh Kumar',
    emailParts: ['yogesh000v', 'gmail.com'],
    github: 'https://github.com/yogesh000v',
    linkedin: 'https://www.linkedin.com/in/yogesh000v',
    resumePdf: 'Yogesh_Kumar_Resume.pdf?v=76',
    projects: [
      {
        id: 'agri',
        title: 'AI Smart Agriculture Assistant',
        featured: true,
        tag: 'AI Vision · FastAPI · IoT',
        summary:
          'Crop disease diagnosis across 38 crops, live Open-Meteo weather integration, 3-zone irrigation control, TOTP 2FA admin auth, and 9-language UI built on a 50+ endpoint FastAPI backend with SQLite/PostgreSQL.',
        stack: ['Python', 'FastAPI', 'JavaScript', 'SQLite', 'PostgreSQL', 'Open-Meteo API', 'Vision AI'],
        note: 'Simulated IoT/sensor data in demo.',
        live: 'https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/',
        github: 'https://github.com/yogesh000v/Ai-smart-Agriculture-Assistant',
        image: 'assets/project-agri.png?v=76',
        imageAlt: 'AI Smart Agriculture Assistant interface screenshot'
      },
      {
        id: 'ems',
        title: 'Staff Room — Employee Management System',
        featured: false,
        tag: 'RBAC · CRUD · Glassmorphism',
        summary:
          '4-module HR & employee portal (Dashboard, Employees, Departments, Login History) with full CRUD operations, EmailJS OTP verification, 3-role RBAC (Admin, HR, Employee), search/filtering, and CSV export.',
        stack: ['JavaScript', 'HTML5', 'CSS3', 'EmailJS'],
        note: 'Front-end demo · simulated OTP/RBAC.',
        live: 'https://yogesh000v.github.io/staffroom000v/',
        github: 'https://github.com/yogesh000v/staffroom000v',
        image: 'assets/project-ems.png?v=76',
        imageAlt: 'Staff Room Employee Management System dashboard screenshot'
      },
      {
        id: 'stayhub',
        title: 'StayHub (Property Rental Platform)',
        featured: false,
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

  function getEmail() {
    return PROFILE.emailParts.join('@');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* -----------------------------------------------------------------------
     TOAST NOTIFICATION
     ----------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-on');
    }, 2600);
  }

  /* -----------------------------------------------------------------------
     RENDER FEATURED CASE STUDIES (ALTERNATING CARDS)
     ----------------------------------------------------------------------- */
  function renderStayHubMock() {
    return (
      '<div class="stayhub-mock" role="img" aria-label="StayHub property rental platform architectural preview">' +
        '<svg viewBox="0 0 420 260" width="100%" height="100%" style="max-width:360px" aria-hidden="true">' +
          '<rect x="18" y="20" width="384" height="220" rx="14" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" />' +
          '<rect x="18" y="20" width="384" height="34" rx="14" fill="rgba(255,255,255,0.04)" />' +
          '<circle cx="38" cy="37" r="4.5" fill="#ef4444" />' +
          '<circle cx="54" cy="37" r="4.5" fill="#f59e0b" />' +
          '<circle cx="70" cy="37" r="4.5" fill="#52525b" />' +
          '<rect x="148" y="29" width="124" height="16" rx="8" fill="rgba(255,255,255,0.06)" />' +
          '<text x="210" y="40" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="9">stayhub.app</text>' +
          '<rect x="38" y="72" width="110" height="72" rx="10" fill="rgba(239,68,68,0.12)" stroke="rgba(239,68,68,0.35)" />' +
          '<rect x="158" y="72" width="110" height="72" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />' +
          '<rect x="278" y="72" width="104" height="72" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />' +
          '<path d="M84 114 L93 102 L102 114 M88 112 V120 H98 V112" fill="none" stroke="#f87171" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
          '<rect x="174" y="96" width="54" height="6" rx="3" fill="rgba(255,255,255,0.22)" />' +
          '<rect x="174" y="110" width="76" height="5" rx="2.5" fill="rgba(255,255,255,0.1)" />' +
          '<rect x="294" y="96" width="48" height="6" rx="3" fill="rgba(255,255,255,0.22)" />' +
          '<rect x="294" y="110" width="68" height="5" rx="2.5" fill="rgba(255,255,255,0.1)" />' +
          '<rect x="38" y="160" width="344" height="62" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" />' +
          '<text x="58" y="188" fill="#fafafa" font-family="Space Grotesk, sans-serif" font-size="18" font-weight="700">StayHub</text>' +
          '<text x="58" y="207" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10">Node.js · SQL · Dynamic Listings</text>' +
          '<rect x="288" y="177" width="76" height="28" rx="14" fill="rgba(239,68,68,0.18)" stroke="rgba(239,68,68,0.45)" />' +
          '<text x="326" y="195" text-anchor="middle" fill="#fca5a5" font-family="JetBrains Mono, monospace" font-size="10">SOON</text>' +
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

        const featuredBadge = p.featured
          ? '<span class="project-badge-feat mono">FEATURED</span>'
          : '';

        const stackHtml = p.stack
          .map((item) => `<span>${escapeHtml(item)}</span>`)
          .join('');

        const noteHtml = p.note
          ? `<p class="project-note mono">${escapeHtml(p.note)}</p>`
          : '';

        let actionsHtml = '';
        if (p.live) {
          actionsHtml += `<a class="btn btn--primary btn--sm magnetic" href="${escapeHtml(p.live)}" target="_blank" rel="noopener noreferrer"><span>Live Demo ↗</span></a>`;
        }
        if (p.github) {
          actionsHtml += `<a class="btn btn--glass btn--sm magnetic" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer"><span>GitHub ↗</span></a>`;
        }
        if (!p.live && !p.github) {
          actionsHtml = '<span class="btn btn--glass btn--sm" aria-disabled="true" style="opacity:0.65;cursor:default;">Coming Soon</span>';
        }

        return `
          <article class="project-card${p.featured ? ' project-card--featured' : ''} spotlight-card reveal">
            <div class="project-media">
              <div class="project-frame">${mediaHtml}</div>
            </div>
            <div class="project-body">
              <div class="project-tags-top">
                ${featuredBadge}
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
     RENDER 2x2 CERTIFICATES GRID & ACCESSIBLE MODAL
     ----------------------------------------------------------------------- */
  function renderCertificates() {
    const grid = document.getElementById('certsGrid');
    if (!grid) return;

    grid.innerHTML = PROFILE.certificates
      .map(
        (c) => `
        <article class="cert-card spotlight-card reveal" data-cert-id="${escapeHtml(c.id)}">
          <button type="button" class="cert-preview-btn" data-open-cert="${escapeHtml(c.id)}" aria-label="Preview ${escapeHtml(c.title)} certificate">
            <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.issuer)} — ${escapeHtml(c.title)}" loading="lazy" decoding="async">
          </button>
          <div class="cert-meta-row mono">
            <span class="cert-issuer">${escapeHtml(c.issuer)}</span>
            <span class="cert-date">${escapeHtml(c.date)}</span>
          </div>
          <h4 class="cert-title">${escapeHtml(c.title)}</h4>
          <p class="cert-id mono">${escapeHtml(c.credential)}</p>
          <div class="cert-actions">
            <button type="button" class="btn btn--glass btn--sm" data-open-cert="${escapeHtml(c.id)}">Verify</button>
            <a class="btn btn--primary btn--sm" href="${escapeHtml(c.pdf)}" download>Download PDF</a>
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
  let lastFocusedEl = null;

  function openCertModal(certId) {
    const cert = PROFILE.certificates.find((c) => c.id === certId);
    if (!cert || !certModal) return;

    lastFocusedEl = document.activeElement;
    certModalIssuer.textContent = `${cert.issuer} · ${cert.date}`;
    certModalTitle.textContent = cert.title;
    certModalBody.innerHTML = `
      <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.issuer)} — ${escapeHtml(cert.title)}" style="width:100%;max-height:62vh;object-fit:contain;border-radius:10px;border:1px solid rgba(255,255,255,0.08);background:#0d0d10;margin-bottom:16px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <span class="mono" style="font-size:12.5px;color:#a1a1aa;overflow-wrap:anywhere;">${escapeHtml(cert.credential)}</span>
        <a class="btn btn--primary btn--sm" href="${escapeHtml(cert.pdf)}" download>Download PDF</a>
      </div>
    `;

    certModal.hidden = false;
    document.body.style.overflow = 'hidden';
    certModalClose.focus();
  }

  function closeCertModal() {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-cert]');
    if (trigger) {
      openCertModal(trigger.getAttribute('data-open-cert'));
      return;
    }
    if (e.target === certModal) {
      closeCertModal();
    }
  });

  if (certModalClose) {
    certModalClose.addEventListener('click', closeCertModal);
  }

  document.addEventListener('keydown', (e) => {
    if (!certModal || certModal.hidden) return;
    if (e.key === 'Escape') {
      closeCertModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusable = certModal.querySelectorAll('button, a[href]');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* -----------------------------------------------------------------------
     LIVE SYNTAX-HIGHLIGHTED JSON TYPING ANIMATION
     ----------------------------------------------------------------------- */
  function initJsonTyping() {
    const el = document.getElementById('jsonCode');
    if (!el) return;

    const tokens = [
      { cls: 'tok-punc', text: '{\n' },
      { cls: 'tok-key', text: '  "name"' },
      { cls: 'tok-punc', text: ': ' },
      { cls: 'tok-str', text: '"Yogesh Kumar"' },
      { cls: 'tok-punc', text: ',\n' },
      { cls: 'tok-key', text: '  "role"' },
      { cls: 'tok-punc', text: ': ' },
      { cls: 'tok-str', text: '"Full-Stack & AI"' },
      { cls: 'tok-punc', text: ',\n' },
      { cls: 'tok-key', text: '  "stack"' },
      { cls: 'tok-punc', text: ': [' },
      { cls: 'tok-str', text: '"FastAPI"' },
      { cls: 'tok-punc', text: ', ' },
      { cls: 'tok-str', text: '"React"' },
      { cls: 'tok-punc', text: ', ' },
      { cls: 'tok-str', text: '"SQL"' },
      { cls: 'tok-punc', text: ', ' },
      { cls: 'tok-str', text: '"Vision AI"' },
      { cls: 'tok-punc', text: '],\n' },
      { cls: 'tok-key', text: '  "status"' },
      { cls: 'tok-punc', text: ': ' },
      { cls: 'tok-str', text: '"200 OK"' },
      { cls: 'tok-punc', text: '\n}' }
    ];

    const fullHtml = tokens
      .map((t) => `<span class="${t.cls}">${escapeHtml(t.text)}</span>`)
      .join('');

    if (REDUCED_MOTION) {
      el.innerHTML = fullHtml;
      return;
    }

    const chars = [];
    tokens.forEach((t) => {
      for (let i = 0; i < t.text.length; i++) {
        chars.push({ cls: t.cls, ch: t.text[i] });
      }
    });

    let idx = 0;
    let timer = null;

    function renderSlice(count) {
      let html = '';
      let currentCls = '';
      for (let i = 0; i < count; i++) {
        const c = chars[i];
        if (c.cls !== currentCls) {
          if (currentCls) html += '</span>';
          html += `<span class="${c.cls}">`;
          currentCls = c.cls;
        }
        html += escapeHtml(c.ch);
      }
      if (currentCls) html += '</span>';
      html += '<span class="type-caret" aria-hidden="true"></span>';
      el.innerHTML = html;
    }

    function step() {
      if (document.hidden) {
        timer = setTimeout(step, 400);
        return;
      }
      idx++;
      renderSlice(idx);
      if (idx < chars.length) {
        const delay = chars[idx - 1].ch === '\n' ? 48 : 14;
        timer = setTimeout(step, delay);
      } else {
        timer = setTimeout(() => {
          idx = 0;
          step();
        }, 6500);
      }
    }

    step();
    window.addEventListener('beforeunload', () => {
      if (timer) clearTimeout(timer);
    });
  }

  /* -----------------------------------------------------------------------
     INTERACTIVE FLOATING DOT-PARTICLES CANVAS
     ----------------------------------------------------------------------- */
  function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas || REDUCED_MOTION) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const isSmall = window.innerWidth < 768;
    const count = isSmall ? 26 : 52;
    const linkDist = isSmall ? 85 : 125;
    const pointer = { x: -9999, y: -9999, active: false };
    const dots = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      dots.length = 0;
      for (let i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: Math.random() * 1.6 + 0.9,
          crimson: Math.random() < 0.34
        });
      }
    }

    function tick() {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 120) {
            const force = (1 - dist / 120) * 0.28;
            d.vx += (dx / dist) * force;
            d.vy += (dy / dist) * force;
          }
        }

        d.x += d.vx;
        d.y += d.vy;

        // Gentle velocity damping so dots stay medium-speed
        d.vx *= 0.992;
        d.vy *= 0.992;
        if (Math.abs(d.vx) < 0.12) d.vx += (Math.random() - 0.5) * 0.04;
        if (Math.abs(d.vy) < 0.12) d.vy += (Math.random() - 0.5) * 0.04;

        if (d.x < -10) d.x = width + 10;
        if (d.x > width + 10) d.x = -10;
        if (d.y < -10) d.y = height + 10;
        if (d.y > height + 10) d.y = -10;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.crimson ? 'rgba(239, 68, 68, 0.55)' : 'rgba(255, 255, 255, 0.28)';
        ctx.fill();
      }

      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i];
          const b = dots[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.13;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = (a.crimson || b.crimson)
              ? `rgba(239, 68, 68, ${alpha})`
              : `rgba(255, 255, 255, ${alpha * 0.85})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    resize();
    seed();
    rafId = requestAnimationFrame(tick);

    window.addEventListener('resize', () => {
      resize();
    }, { passive: true });

    if (FINE_POINTER) {
      window.addEventListener('pointermove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }, { passive: true });
      window.addEventListener('pointerleave', () => {
        pointer.active = false;
      }, { passive: true });
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    });
  }

  /* -----------------------------------------------------------------------
     CUSTOM MAGNETIC CURSOR & CRIMSON TRAIL (FINE POINTER ONLY)
     ----------------------------------------------------------------------- */
  function initCursor() {
    if (!FINE_POINTER || REDUCED_MOTION) return;

    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let active = false;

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
      const hoverable = e.target.closest('a, button, input, textarea, .cert-preview-btn');
      ring.classList.toggle('is-hover', Boolean(hoverable));
    }, { passive: true });

    function loop() {
      if (!document.hidden) {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    // Subtle magnetic pull on CTAs
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* -----------------------------------------------------------------------
     MOUSE-TRACKING SPOTLIGHT GLOW & SUBTLE CERT TILT
     ----------------------------------------------------------------------- */
  function initSpotlights() {
    if (!FINE_POINTER) return;

    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');

      if (!REDUCED_MOTION && card.classList.contains('cert-card')) {
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg)`;
      }
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
      const card = e.target.closest('.cert-card');
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = '';
      }
    }, { passive: true });
  }

  /* -----------------------------------------------------------------------
     UNIFIED SCROLL-LINKED EFFECTS (Progress, Timeline, Parallax, Navbar)
     ----------------------------------------------------------------------- */
  function initScrollFX() {
    const progressBar = document.getElementById('scrollProgress');
    const timeline = document.getElementById('timeline');
    const timelineProgress = document.getElementById('timelineProgress');
    const navbar = document.getElementById('navbar');
    const heroStage = document.querySelector('.hero-stage-wrap');
    const heroCopy = document.querySelector('.hero-copy');
    const glow1 = document.querySelector('.glow--1');
    const glow2 = document.querySelector('.glow--2');
    const glow3 = document.querySelector('.glow--3');
    const projectImgs = Array.from(document.querySelectorAll('.project-img'));
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY;
      const vh = Math.max(1, window.innerHeight);
      const docHeight = document.documentElement.scrollHeight - vh;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
      }

      if (navbar) {
        navbar.classList.toggle('is-scrolled', y > 48);
      }

      if (timeline && timelineProgress) {
        const rect = timeline.getBoundingClientRect();
        const start = vh * 0.78;
        const raw = (start - rect.top) / Math.max(rect.height, 1);
        const clamped = Math.min(1, Math.max(0.12, raw));
        timelineProgress.style.transform = `scaleY(${clamped.toFixed(4)})`;
      }

      if (REDUCED_MOTION) return;

      // Subtle hero depth drift & gentle fade as user scrolls past the fold
      if (y < vh * 1.25) {
        const hp = Math.min(1, Math.max(0, y / (vh * 0.95)));
        if (heroStage) {
          heroStage.style.transform = `translate3d(0, ${(hp * 42).toFixed(1)}px, 0) scale(${(1 - hp * 0.045).toFixed(3)})`;
          heroStage.style.opacity = (1 - hp * 0.52).toFixed(3);
        }
        if (heroCopy) {
          heroCopy.style.transform = `translate3d(0, ${(hp * 26).toFixed(1)}px, 0)`;
          heroCopy.style.opacity = (1 - hp * 0.45).toFixed(3);
        }
      }

      // Ambient crimson radial glow parallax drift
      if (glow1) glow1.style.transform = `translate3d(0, ${(y * 0.06).toFixed(1)}px, 0)`;
      if (glow2) glow2.style.transform = `translate3d(0, ${(-y * 0.045).toFixed(1)}px, 0)`;
      if (glow3) glow3.style.transform = `translate3d(0, ${(y * 0.035).toFixed(1)}px, 0)`;

      // Subtle inner parallax on project showcase screenshots
      for (let i = 0; i < projectImgs.length; i++) {
        const img = projectImgs[i];
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        const rel = ((r.top + r.height * 0.5) / vh - 0.5) * 2;
        img.style.transform = `scale(1.06) translate3d(0, ${(rel * -14).toFixed(1)}px, 0)`;
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  /* -----------------------------------------------------------------------
     INTERSECTION OBSERVER: STAGGERED SCROLL REVEALS & NAV SCROLL-SPY
     ----------------------------------------------------------------------- */
  function initObservers() {
    // Assign subtle staggered delays inside grids so cards cascade smoothly
    document.querySelectorAll('.bento-grid, .projects-list, .certs-grid, .timeline').forEach((group) => {
      group.querySelectorAll('.reveal').forEach((el, idx) => {
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 75, 300)}ms`);
      });
    });

    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !REDUCED_MOTION) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-in'));
    }

    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = navLinks
      .map((link) => document.getElementById(link.getAttribute('data-section')))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const active = link.getAttribute('data-section') === id;
              link.classList.toggle('is-active', active);
              if (active) link.setAttribute('aria-current', 'page');
              else link.removeAttribute('aria-current');
            });
          });
        },
        { rootMargin: '-42% 0px -48% 0px' }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* -----------------------------------------------------------------------
     MOBILE DRAWER NAVIGATION
     ----------------------------------------------------------------------- */
  function initDrawer() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggle.addEventListener('click', () => {
      setOpen(drawer.hidden);
    });

    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 880 && !drawer.hidden) setOpen(false);
    }, { passive: true });
  }

  /* -----------------------------------------------------------------------
     CONTACT FORM & COPY EMAIL
     ----------------------------------------------------------------------- */
  function initContact() {
    const copyBtn = document.getElementById('copyEmailBtn');
    const emailDisplay = document.getElementById('emailDisplay');
    const email = getEmail();
    if (emailDisplay) emailDisplay.textContent = email;

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const done = () => showToast('Email copied to clipboard');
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
    const honeypot = document.getElementById('contactWebsite');
    const submitBtn = document.getElementById('contactSubmitBtn');
    const submitText = document.getElementById('submitBtnText');
    const statusEl = document.getElementById('formStatus');

    const errName = document.getElementById('errName');
    const errEmail = document.getElementById('errEmail');
    const errMsg = document.getElementById('errMessage');

    function validateField(input) {
      if (input === nameInput) {
        const ok = nameInput.value.trim().length >= 2;
        errName.textContent = ok ? '' : 'Please enter your name (at least 2 characters).';
        nameInput.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      if (input === emailInput) {
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
        errEmail.textContent = ok ? '' : 'Please enter a valid email address.';
        emailInput.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      if (input === msgInput) {
        const ok = msgInput.value.trim().length >= 10;
        errMsg.textContent = ok ? '' : 'Please write a short message (min 10 characters).';
        msgInput.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      return true;
    }

    [nameInput, emailInput, msgInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('blur', () => validateField(input));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (honeypot && honeypot.value.trim()) return;

      const vName = validateField(nameInput);
      const vEmail = validateField(emailInput);
      const vMsg = validateField(msgInput);

      if (!vName || !vEmail || !vMsg) {
        statusEl.textContent = 'Please fix the highlighted fields above.';
        const firstInvalid = !vName ? nameInput : !vEmail ? emailInput : msgInput;
        firstInvalid.focus();
        return;
      }

      submitBtn.disabled = true;
      submitText.textContent = 'Opening Mail Client...';
      statusEl.textContent = 'Preparing your message...';

      const subject = encodeURIComponent(`Portfolio Inquiry from ${nameInput.value.trim()}`);
      const body = encodeURIComponent(
        `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\n${msgInput.value.trim()}`
      );

      setTimeout(() => {
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        submitText.textContent = 'Message Ready ✓';
        statusEl.textContent = `Draft opened for ${email}. You can also copy my email directly.`;
        showToast('Message draft ready!');
        form.reset();
        [nameInput, emailInput, msgInput].forEach((i) => i.removeAttribute('aria-invalid'));

        setTimeout(() => {
          submitBtn.disabled = false;
          submitText.textContent = 'Send Message';
        }, 3200);
      }, 450);
    });
  }

  function fallbackCopy(text, onDone) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      onDone();
    } catch (_) {
      showToast(text);
    }
  }

  /* -----------------------------------------------------------------------
     SERVICE WORKER REGISTRATION (HTTPS ONLY)
     ----------------------------------------------------------------------- */
  function registerSW() {
    if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js?v=76').catch(() => {});
      });
    }
  }

  /* -----------------------------------------------------------------------
     METRICS COUNT-UP ANIMATION
     ----------------------------------------------------------------------- */
  function initCounters() {
    const els = document.querySelectorAll('.metric-value[data-count]');
    if (!els.length || REDUCED_MOTION || !('IntersectionObserver' in window)) return;

    const runCounter = (el) => {
      const target = Number(el.getAttribute('data-count')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* -----------------------------------------------------------------------
     INIT
     ----------------------------------------------------------------------- */
  renderProjects();
  renderCertificates();
  initDrawer();
  initObservers();
  initCounters();
  initScrollFX();
  initSpotlights();
  initContact();
  registerSW();

  // Start visual loops after first paint
  requestAnimationFrame(() => {
    initJsonTyping();
    initParticles();
    initCursor();
  });
})();
