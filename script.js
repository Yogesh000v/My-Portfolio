(() => {
  'use strict';

  /* =====================================================================
     REAL PROFILE DATA (NO INVENTED PROJECTS, METRICS OR LINKS)
  ===================================================================== */
  const PROFILE = {
    site: { url: 'https://yogesh000v.github.io/My-Portfolio/' },
    name: 'YOGESH KUMAR',
    links: {
      github: 'https://github.com/yogesh000v',
      githubDisplay: 'github.com/yogesh000v',
      emailParts: ['yogesh000v', 'gmail.com'],
      phoneMasked: '+91 90xxxxxxxx',
      resume: 'Yogesh_Kumar_Resume.pdf?v=72',
      linkedin: 'https://www.linkedin.com/in/yogesh000v',
      linkedinDisplay: 'in/yogesh000v'
    },
    projects: [
      {
        id: 'agri-assistant',
        featured: true,
        hostedOnRender: true,
        simulatedNote: 'Sensor and IoT data in the demo is simulated.',
        title: 'AI Smart Agriculture Assistant',
        tag: '01 / FEATURED · AI VISION & FASTAPI',
        screenshot: './assets/project-agri.png',
        tech: ['Python', 'FastAPI', 'JavaScript', 'SQLite', 'PostgreSQL', 'Open-Meteo API', 'Vision AI'],
        problem: 'Farmers need fast crop disease diagnosis, localized language support, and live weather-aware irrigation guidance in one accessible interface.',
        solution: 'Built a 50+ endpoint FastAPI backend, SQLite/PostgreSQL persistence, vision AI analysis for 38 crops, Open-Meteo weather, 3-zone irrigation control, TOTP 2FA admin auth, and a 9-language UI.',
        role: 'Sole full-stack developer — architecture, API endpoints, database persistence, admin security, and responsive frontend.',
        liveUrl: 'https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/',
        repoUrl: 'https://github.com/Yogesh000v/Ai-smart-Agriculture-Assistant'
      },
      {
        id: 'ems',
        honestBadge: 'Front-end demo · simulated OTP/RBAC',
        title: 'Staff Room – Employee Management System',
        tag: '02 / WEB PORTAL · RBAC & CRUD',
        screenshot: './assets/project-ems.png',
        tech: ['JavaScript', 'HTML', 'CSS', 'EmailJS'],
        problem: 'HR teams and employees need structured directory workflows, role-gated access, and verifiable login security without heavy setup.',
        solution: 'Created a 4-module portal (dashboard, employees, departments, login history) with full CRUD operations, EmailJS OTP verification, 3-role RBAC (Admin, HR, Employee), search/filtering, and CSV export.',
        role: 'End-to-end frontend & auth flow developer — CRUD state management, role guards, themes, and OTP flow.',
        liveUrl: 'https://yogesh000v.github.io/staffroom000v/',
        repoUrl: 'https://github.com/Yogesh000v/staffroom000v'
      },
      {
        id: 'stayhub',
        title: 'StayHub (Airbnb Clone)',
        tag: '03 / WEB APP · HOSPITALITY',
        tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
        problem: 'Property renters and hosts need clear, responsive listing navigation backed by structured relational storage.',
        solution: 'Built a property rental and listing platform with responsive UI layouts, structured navigation, and Node.js + SQL backend architecture.',
        role: 'Collaborated on frontend views, navigation structure, and Node.js / SQL integration.',
        liveUrl: '[FILL: Live URL]',
        repoUrl: '[FILL: GitHub repo]'
      }
    ],
    timeline: [
      {
        verified: true,
        ts: '2026-12',
        status: 'CERTIFIED',
        role: 'Data Analytics Job Simulation',
        org: 'Deloitte Australia (Forage)',
        summary: 'Completed a Deloitte job simulation involving data analysis and forensic technology, built a data dashboard using Tableau, and used Excel to classify data and draw business conclusions.'
      },
      {
        verified: true,
        ts: "2023 – '27",
        status: 'CURRENT · IN PROGRESS',
        role: 'B.Tech in Computer Science & Engineering',
        org: 'Gateway Institute of Engineering and Technology, Sonipat',
        summary: 'Undergraduate degree in Computer Science & Engineering (CGPA: 6.74 / 10). Core focus: Full-Stack Web Systems, FastAPI backends, and SQL analytics.'
      }
    ],
    certifications: [
      { title: 'Data Analytics Job Simulation', issuer: 'Deloitte (Forage)', code: 'Verification: 6b1fe2feec54a042802e08e', fullCredential: 'Enrolment Code: 6b1fe3bdec54a042802e0329 | User Code: 6b1fe2feec54a042802e08e', date: '21 Dec 2026', preview: 'certificates/deloitte-data-analytics.png', file: 'certificates/deloitte-data-analytics.pdf', downloadName: 'Yogesh_Deloitte_Data_Analytics.pdf' },
      { title: 'Getting Started with Full Stack Java Development', issuer: 'Simplilearn SkillUp', code: 'Code: 10610714', date: '17 Aug 2026', preview: 'certificates/simplilearn-fullstack-java.png', file: 'certificates/simplilearn-fullstack-java.pdf', downloadName: 'Yogesh_Simplilearn_FullStack_Java.pdf' },
      { title: 'Chegg Certified Expert — Authoring PS Computer Science', issuer: 'Chegg', code: 'Serial: CheggIndia18367', date: '02 Nov 2025', preview: 'certificates/chegg-certified-expert.jpg', file: 'certificates/chegg-certified-expert.pdf', downloadName: 'Yogesh_Chegg_Certified_Expert.pdf' },
      { title: 'Working with Computers and Devices', issuer: 'LinkedIn Learning', code: 'ID: a3f43e...c21eb1a', fullCredential: 'Certificate ID: a3f43e627d46a673ce760e2c70ac9187f2d9f3e93b67a02f951e10247c21eb1a', date: '05 Nov 2024', preview: 'certificates/linkedin-computers-devices.jpg', file: 'certificates/linkedin-computers-devices.pdf', downloadName: 'Yogesh_LinkedIn_Computers_Devices.pdf' }
    ]
  };

  /* =====================================================================
     HELPERS
  ===================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const isPlaceholder = (v) => typeof v === 'string' && v.trim().startsWith('[FILL');
  const getEmail = () => PROFILE.links.emailParts.join('@');

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  const toastEl = $('#toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  };

  const copyText = async (txt, msg = 'Copied') => {
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(txt); showToast(msg); return; }
    } catch (_) {}
    try {
      const ta = el('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); showToast(msg);
    } catch (_) { showToast('Copy unavailable'); }
  };

  /* =====================================================================
     HEADER DRAWER, SEND REQUEST & SCROLL-SPY
  ===================================================================== */
  const drawerBtn = $('#navDrawerBtn');
  const drawer = $('#navDrawer');
  const closeDrawer = () => { if (drawer) { drawer.hidden = true; drawerBtn?.setAttribute('aria-expanded', 'false'); } };
  drawerBtn?.addEventListener('click', () => {
    if (!drawer) return;
    const open = drawer.hidden;
    drawer.hidden = !open;
    drawerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('.drawer-link').forEach((a) => a.addEventListener('click', closeDrawer));

  $('#sendRequestBtn')?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('yk:packet-launch'));
    $('#scene-frontend')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  const readoutEl = $('#sceneReadout');
  const initScrollSpy = () => {
    const sections = $$('section.scene[id]');
    if (!('IntersectionObserver' in window) || !sections.length) return;
    const spy = new IntersectionObserver((ents) => {
      ents.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = en.target.id;
        let sceneText = '';
        $$('.top-link').forEach((a) => {
          const match = a.getAttribute('href') === `#${id}`;
          a.classList.toggle('is-active', match);
          if (match) sceneText = a.dataset.scene || '';
        });
        if (readoutEl && sceneText) readoutEl.textContent = sceneText;
      });
    }, { rootMargin: '-42% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  };

  /* =====================================================================
     SCENE 6: FULL-SCREEN CASE STUDIES
  ===================================================================== */
  const buildStayHubSchematic = () => {
    const box = el('div', 'stayhub-schematic');
    box.innerHTML = `
      <svg viewBox="0 0 320 180" fill="none" aria-hidden="true">
        <rect x="20" y="20" width="280" height="140" stroke="#9ca3af" stroke-opacity="0.45"/>
        <path d="M56 96 L108 52 L160 96 V142 H56 V96 Z" stroke="#c8ff00" stroke-width="1.6"/>
        <rect x="96" y="106" width="24" height="36" stroke="#f3f3ef"/>
        <text x="180" y="84" fill="#c8ff00" font-family="monospace" font-size="13">STAYHUB</text>
        <text x="180" y="106" fill="#9ca3af" font-family="monospace" font-size="12">NODE.JS + SQL</text>
        <text x="180" y="126" fill="#f3f3ef" font-family="monospace" font-size="12">LISTING UI</text>
      </svg>`;
    return box;
  };

  const renderProjects = () => {
    const grid = $('#projectsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    PROFILE.projects.forEach((p) => {
      const article = el('article', 'case-study');

      const copy = el('div', 'case-copy');
      const kicker = el('div', 'case-kicker mono');
      kicker.append(el('span', '', p.tag), el('span', '', p.featured ? 'FEATURED' : 'CASE STUDY'));
      copy.append(kicker, el('h3', 'case-title', p.title));

      const dl = el('dl', 'case-dl');
      [['PROBLEM', p.problem], ['SOLUTION & ROLE', `${p.solution} ${p.role}`]].forEach(([label, val]) => {
        dl.append(el('dt', 'mono', label), el('dd', '', val));
      });
      copy.appendChild(dl);

      const tech = el('div', 'case-tech');
      p.tech.forEach((t) => tech.appendChild(el('span', '', t)));
      copy.appendChild(tech);

      if (p.honestBadge) copy.appendChild(el('div', 'case-note', p.honestBadge));
      else if (p.simulatedNote) copy.appendChild(el('div', 'case-note', `${p.simulatedNote} Free-tier backend may wake in ~60s.`));
      else if (isPlaceholder(p.liveUrl) && isPlaceholder(p.repoUrl)) {
        copy.appendChild(el('div', 'case-note', 'Live deployment and repository links pending upload.'));
      }

      const actions = el('div', 'case-actions');
      if (!isPlaceholder(p.liveUrl)) {
        const liveBtn = el('a', 'btn btn--lime', 'Live Demo ↗');
        liveBtn.href = p.liveUrl;
        liveBtn.target = '_blank';
        liveBtn.rel = 'noopener noreferrer';
        actions.appendChild(liveBtn);
      }
      if (!isPlaceholder(p.repoUrl)) {
        const ghBtn = el('a', 'btn btn--outline', 'GitHub ↗');
        ghBtn.href = p.repoUrl;
        ghBtn.target = '_blank';
        ghBtn.rel = 'noopener noreferrer';
        actions.appendChild(ghBtn);
      }
      if (actions.children.length) copy.appendChild(actions);

      const media = el('div', 'case-media-frame');
      const bar = el('div', 'case-media-bar mono');
      bar.append(el('span', '', p.id.toUpperCase()), el('span', '', p.screenshot ? 'LIVE SCREENSHOT' : 'ARCHITECTURE PREVIEW'));
      media.appendChild(bar);

      if (p.screenshot) {
        const img = document.createElement('img');
        img.className = 'case-shot';
        img.src = p.screenshot;
        img.alt = `${p.title} application screenshot`;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 1280;
        img.height = 800;
        img.addEventListener('error', () => img.replaceWith(buildStayHubSchematic()), { once: true });
        media.appendChild(img);
      } else {
        media.appendChild(buildStayHubSchematic());
      }

      article.append(copy, media);
      grid.appendChild(article);
    });
  };

  /* =====================================================================
     SCENE 7: SERVER-LOG TIMELINE & CERTIFICATES LIGHTBOX
  ===================================================================== */
  const renderCareer = () => {
    const list = $('#timelineList');
    if (!list) return;
    list.innerHTML = '';

    PROFILE.timeline.filter((item) => item.verified).forEach((item) => {
      const row = el('article', 'log-row');
      const head = el('div', 'log-head mono');
      head.append(el('span', 'log-ts', `[${item.ts}]`), el('span', 'log-flag', item.status));
      row.append(
        head,
        el('h3', 'log-role', item.role),
        el('div', 'log-org', item.org),
        el('p', 'log-summary', item.summary)
      );
      list.appendChild(row);
    });
  };

  let lastFocus = null;
  const certModal = $('#certModal');
  const getFocusable = (c) => $$('a[href], button:not([disabled]), textarea, input', c);

  const closeCertModal = () => {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus?.focus) lastFocus.focus();
    lastFocus = null;
  };

  const openCertModal = (c) => {
    const body = $('#certModalBody');
    if (!certModal || !body) return;
    lastFocus = document.activeElement;
    $('#certModalIssuer').textContent = `${c.issuer} · ${c.date}`;
    $('#certModalTitle').textContent = c.title;
    body.innerHTML = '';
    const img = document.createElement('img');
    img.src = c.preview;
    img.alt = c.title;
    img.style.width = '100%';
    const code = el('p', 'mono muted-note', c.fullCredential || c.code);
    const dl = el('a', 'btn btn--lime btn--full', 'Download Certificate PDF');
    dl.href = c.file;
    dl.download = c.downloadName;
    body.append(img, code, dl);
    certModal.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#certModalClose')?.focus();
  };

  $('#certModalClose')?.addEventListener('click', closeCertModal);
  certModal?.addEventListener('click', (e) => { if (e.target.id === 'certModal') closeCertModal(); });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeCertModal();
      return;
    }
    if (e.key === 'Tab' && certModal && !certModal.hidden) {
      const f = getFocusable(certModal);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  const renderCertificates = () => {
    const grid = $('#certsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    PROFILE.certifications.forEach((c) => {
      const card = el('article', 'cert-row');

      const thumb = el('button', 'cert-thumb-btn');
      thumb.type = 'button';
      thumb.setAttribute('aria-label', `Preview ${c.title}`);
      const img = document.createElement('img');
      img.src = c.preview;
      img.alt = c.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.width = 640;
      img.height = 400;
      img.addEventListener('error', () => img.replaceWith(el('span', 'mono', c.issuer)), { once: true });
      thumb.appendChild(img);
      thumb.addEventListener('click', () => openCertModal(c));

      const info = el('div', 'cert-info');
      const meta = el('div', 'cert-meta mono');
      meta.append(el('span', 'cert-issuer', c.issuer), el('span', 'cert-date', c.date));
      info.append(meta, el('h4', 'cert-name', c.title), el('div', 'cert-code mono', c.code));

      const acts = el('div', 'cert-actions');
      const vb = el('button', 'btn btn--outline btn--sm', 'Verify / Preview');
      vb.type = 'button';
      vb.addEventListener('click', () => openCertModal(c));
      const db = el('a', 'btn btn--lime btn--sm', 'Download PDF');
      db.href = c.file;
      db.download = c.downloadName;
      acts.append(vb, db);
      info.appendChild(acts);

      card.append(thumb, info);
      grid.appendChild(card);
    });
  };

  /* =====================================================================
     SCENE 8: CONTACT FORM ("200 OK, LET'S TALK") & ENDPOINTS
  ===================================================================== */
  const initContact = () => {
    const list = $('#channelList');
    if (list) {
      const email = getEmail();
      const eb = el('button', 'channel-btn');
      eb.type = 'button';
      eb.append(el('span', '', 'Copy Email'), el('span', 'mono channel-meta', email));
      eb.addEventListener('click', () => copyText(email, 'Email copied'));
      list.prepend(eb);

      const pb = el('button', 'channel-btn');
      pb.type = 'button';
      pb.append(el('span', '', 'Phone (Protected)'), el('span', 'mono channel-meta', PROFILE.links.phoneMasked));
      pb.addEventListener('click', () => showToast(`Protected: ${PROFILE.links.phoneMasked}`));
      list.appendChild(pb);
    }

    const form = $('#contactForm');
    if (!form) return;
    const nameEl = $('#contactName'), emailEl = $('#contactEmail'), msgEl = $('#contactMessage');
    const submitBtn = $('#contactSubmitBtn'), statusEl = $('#formStatus');
    let sending = false;

    const checkField = (fieldEl, errId, testFn, errMsg) => {
      const errEl = document.getElementById(errId);
      const bad = !testFn(fieldEl.value.trim());
      if (errEl) errEl.textContent = bad ? errMsg : '';
      fieldEl.setAttribute('aria-invalid', bad ? 'true' : 'false');
      return !bad;
    };

    const rules = [
      [nameEl, 'errName', (v) => v.length >= 2, 'Enter your name (min 2 characters).'],
      [emailEl, 'errEmail', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address.'],
      [msgEl, 'errMessage', (v) => v.length >= 10, 'Enter a message (min 10 characters).']
    ];

    rules.forEach(([f, errId, fn, msg]) => {
      f?.addEventListener('blur', () => {
        if (f.value.trim().length > 0 || f.getAttribute('aria-invalid') === 'true') checkField(f, errId, fn, msg);
      });
      f?.addEventListener('input', () => {
        if (f.getAttribute('aria-invalid') === 'true') checkField(f, errId, fn, msg);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (sending || $('#contactWebsite')?.value) return;

      let firstBad = null;
      rules.forEach(([f, errId, fn, msg]) => {
        if (!checkField(f, errId, fn, msg) && !firstBad) firstBad = f;
      });
      if (firstBad) {
        if (statusEl) {
          statusEl.className = 'form-status mono is-err';
          statusEl.textContent = '400 Bad Request — fix highlighted fields above.';
        }
        firstBad.focus();
        return;
      }

      const n = nameEl.value.trim(), em = emailEl.value.trim(), msg = msgEl.value.trim();
      sending = true;
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending...'; }
      if (statusEl) {
        statusEl.className = 'form-status mono';
        statusEl.textContent = 'Dispatching payload to your mail client...';
      }
      window.dispatchEvent(new CustomEvent('yk:packet-launch'));

      setTimeout(() => {
        sending = false;
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Send Another Message'; }
        if (statusEl) {
          statusEl.className = 'form-status mono is-ok';
          statusEl.textContent = `200 OK — Opening your mail app (or copy ${getEmail()}).`;
        }
        const mailto = `mailto:${getEmail()}?subject=${encodeURIComponent(`Portfolio Inquiry from ${n}`)}&body=${encodeURIComponent(`${msg}\n\nReply: ${em}`)}`;
        form.reset();
        rules.forEach(([f]) => f.setAttribute('aria-invalid', 'false'));
        window.location.href = mailto;
      }, 450);
    });
  };

  /* =====================================================================
     LAZY LOADER FOR SHARED 3D SCENE (STATIC UNDER REDUCED MOTION / NO WEBGL)
  ===================================================================== */
  const init3DEngine = () => {
    const params = new URLSearchParams(window.location.search);
    const forceStatic = prefersReducedMotion || params.get('rm') === '1';
    const hasWebGL = (() => {
      try {
        const c = document.createElement('canvas');
        return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
      } catch (_) { return false; }
    })();

    if (forceStatic || !hasWebGL || navigator.connection?.saveData) {
      document.documentElement.classList.add('is-static');
      return;
    }

    const load3D = () => {
      import('./follow-request-3d.js?v=72').catch(() => {
        document.documentElement.classList.add('is-static');
      });
    };

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(load3D, { timeout: 250 });
    } else {
      setTimeout(load3D, 80);
    }
  };

  renderProjects();
  renderCareer();
  renderCertificates();
  initContact();
  initScrollSpy();
  init3DEngine();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  }
})();
