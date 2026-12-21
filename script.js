(() => {
  'use strict';

  /* =====================================================================
     SINGLE SOURCE OF TRUTH: REAL PROFILE DATA (NO INVENTED FACTS)
  ===================================================================== */
  const PROFILE = {
    site: { url: 'https://yogesh000v.github.io/My-Portfolio/' },
    name: 'YOGESH KUMAR',
    roles: ['DEVELOPER', 'ENGINEER'],
    availability: 'OPEN TO WORK · HARYANA, INDIA',
    tldr: {
      lookingFor: 'Entry-Level Full-Stack Developer',
      basedIn: 'Charkhi Dadri, Haryana, India',
      coreStack: 'Python · FastAPI · React · SQL'
    },
    links: {
      github: 'https://github.com/yogesh000v',
      githubDisplay: 'github.com/yogesh000v',
      emailParts: ['yogesh000v', 'gmail.com'],
      phoneMasked: '+91 90xxxxxxxx',
      resume: 'Yogesh_Kumar_Resume.pdf?v=51',
      linkedin: 'https://www.linkedin.com/in/yogesh000v',
      linkedinDisplay: 'in/yogesh000v'
    },
    projects: [
      {
        id: 'agri-assistant',
        featured: true,
        hostedOnRender: true,
        simulatedNote: 'Sensor and IoT data in the demo is simulated.',
        hasCropDemo: true,
        title: 'AI Smart Agriculture Assistant',
        tag: 'AI / Vision · Nov 2026 · Live',
        description: 'Full-stack farming web platform featuring crop recommendation, plant disease scanning (38 crops), 3-zone irrigation control, produce marketplace, live Open-Meteo weather, vision AI analysis, and 9 language options.',
        tech: ['Python', 'FastAPI', 'JavaScript', 'SQLite', 'PostgreSQL', 'Open-Meteo API', 'Vision AI'],
        problem: 'Farmers need fast crop disease diagnosis, localized language support, and live weather-aware irrigation guidance in one accessible interface.',
        solution: 'Built a FastAPI + vanilla JS platform integrating vision AI models for 38-crop disease scanning, Open-Meteo live weather, 3-zone irrigation control, and a 9-language interface.',
        role: 'Sole full-stack developer — designed the 50+ endpoint FastAPI backend, SQLite/PostgreSQL persistence, hashed auth with admin TOTP 2FA, and responsive UI.',
        result: 'Delivered an end-to-end agricultural web system with simulated-data fallback, multilingual UX, and live deployment.',
        diagram: [
          { label: 'Browser', sub: 'Crop Scan UI' },
          { label: 'FastAPI', sub: '50+ Endpoints' },
          { label: 'Vision & Weather', sub: 'AI + Open-Meteo' },
          { label: 'Browser', sub: '9-Lang Insights' }
        ],
        artType: 'agriculture',
        liveUrl: 'https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/',
        repoUrl: 'https://github.com/Yogesh000v/Ai-smart-Agriculture-Assistant'
      },
      {
        id: 'ems',
        honestBadge: 'Front-end demo · simulated OTP/RBAC',
        title: 'Staff Room – Employee Management System',
        tag: 'Full-Stack Portal · Nov 2026 · Live',
        description: 'Responsive web application featuring 4 modules (dashboard, employees, departments, login history), full CRUD operations, EmailJS OTP verification, and 3-role RBAC (Admin, HR, Employee).',
        tech: ['JavaScript', 'HTML', 'CSS', 'EmailJS'],
        problem: 'HR teams and employees need structured directory workflows, role-gated access, and verifiable login security without heavy setup.',
        solution: 'Created a 4-module portal (dashboard, employees, departments, login history) with EmailJS OTP verification, 3-role RBAC, search/filtering, and CSV export.',
        role: 'End-to-end frontend & auth flow developer — built CRUD state management, role guards, theme switching, and OTP verification.',
        result: 'Shipped a responsive multi-role portal with dark/light themes, login audit history, and live GitHub Pages deployment.',
        diagram: [
          { label: 'Portal UI', sub: '4 Modules' },
          { label: 'EmailJS', sub: 'OTP Verify' },
          { label: 'RBAC', sub: 'Admin/HR/Staff' },
          { label: 'Records', sub: 'CRUD & CSV' }
        ],
        artType: 'ems',
        liveUrl: 'https://yogesh000v.github.io/staffroom000v/',
        repoUrl: 'https://github.com/Yogesh000v/staffroom000v'
      },
      {
        id: 'stayhub',
        title: 'StayHub (Airbnb Clone)',
        tag: 'Web App, Hospitality',
        description: 'A modern property rental and listing platform with responsive UI, structured navigation and collaborative architecture.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
        problem: 'Property renters and hosts need clear, responsive listing navigation backed by structured relational storage.',
        solution: 'Built a property rental and listing platform with responsive UI layouts, structured navigation, and a Node.js + SQL backend.',
        role: 'Collaborated on frontend views, navigation structure, and Node.js / SQL integration.',
        result: 'Delivered a structured hospitality listing web application with clean responsive architecture.',
        diagram: [
          { label: 'Client UI', sub: 'Responsive' },
          { label: 'Node.js', sub: 'App Server' },
          { label: 'SQL', sub: 'Listing Store' },
          { label: 'Client UI', sub: 'Property Feed' }
        ],
        artType: 'stayhub',
        liveUrl: '[FILL: Live URL]',
        repoUrl: '[FILL: GitHub repo]'
      },
      {
        id: 'data-build',
        isPlaceholderBuild: true,
        title: 'Data Analytics Build',
        tag: 'Data / Analytics · NEXT BUILD',
        description: 'Dedicated slot queued for an upcoming Power BI dashboard or SQL analytics case study.',
        tech: ['Power BI', 'SQL', 'MS Excel', 'Tableau'],
        diagram: [
          { label: 'Raw Data', sub: 'CSV / SQL' },
          { label: 'Clean & Model', sub: 'Excel / SQL' },
          { label: 'Dashboard', sub: 'Power BI / Tableau' },
          { label: 'Insights', sub: 'Decision Ready' }
        ],
        artType: 'data',
        liveUrl: '[FILL: Live URL]',
        repoUrl: '[FILL: GitHub repo]'
      }
    ],
    skills: [
      { category: 'Languages', items: [{ name: 'Python', glyph: 'Python' }, { name: 'JavaScript', glyph: 'JS' }, { name: 'Java', glyph: 'Java' }, { name: 'C++', glyph: 'C++' }, { name: 'C#', glyph: 'C#' }, { name: 'SQL', glyph: 'SQL' }] },
      { category: 'Frontend', items: [{ name: 'HTML5', glyph: 'HTML5' }, { name: 'CSS3', glyph: 'CSS3' }, { name: 'React.js', glyph: 'React' }] },
      { category: 'Backend', items: [{ name: 'FastAPI', glyph: 'FastAPI' }, { name: 'Node.js', glyph: 'Node.js' }, { name: 'Express.js', glyph: 'Express' }, { name: '.NET', glyph: '.NET' }, { name: 'REST APIs', glyph: 'REST' }, { name: 'EmailJS', glyph: 'EmailJS' }] },
      { category: 'Data & AI', items: [{ name: 'PostgreSQL', glyph: 'Postgres' }, { name: 'SQLite', glyph: 'SQLite' }, { name: 'OpenRouter AI', glyph: 'OpenRouter' }, { name: 'Vision Models', glyph: 'Vision AI' }, { name: 'Power BI', glyph: 'Power BI' }, { name: 'Tableau', glyph: 'Tableau' }, { name: 'MS Excel', glyph: 'Excel' }] },
      { category: 'Tools', items: [{ name: 'Git', glyph: 'Git' }, { name: 'GitHub', glyph: 'GitHub' }, { name: 'VS Code', glyph: 'VS Code' }, { name: 'Render', glyph: 'Render' }] }
    ],
    timeline: [
      {
        verified: true,
        role: 'Data Analytics Job Simulation',
        org: 'Deloitte Australia (Forage)',
        period: 'DEC 2026',
        summary: 'Completed a Deloitte job simulation involving data analysis and forensic technology, created a data dashboard using Tableau, and used Excel to classify data and draw business conclusions.'
      },
      {
        verified: true,
        current: true,
        role: 'B.Tech in Computer Science & Engineering',
        org: 'Gateway Institute of Engineering and Technology, Sonipat',
        period: "2023 – '27",
        summary: 'Undergraduate degree in Computer Science & Engineering · CGPA: 6.74 / 10. Focused on Full-Stack Web Systems, FastAPI backends, and SQL analytics.'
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
     HELPERS & THEME
  ===================================================================== */
  const ACCENTS = { cyan: '#5eead4', crimson: '#ff2e4c', violet: '#c084fc' };
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const isPlaceholder = (v) => typeof v === 'string' && v.trim().startsWith('[FILL');
  const getEmail = () => PROFILE.links.emailParts.join('@');

  const safeGet = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };

  let currentAccent = safeGet('yk-theme-v2') || 'cyan';
  if (!ACCENTS[currentAccent]) currentAccent = 'cyan';
  const setAccent = (key, announce = false) => {
    if (!ACCENTS[key]) return;
    currentAccent = key;
    document.documentElement.setAttribute('data-accent', key);
    safeSet('yk-theme-v2', key);
    $$('[data-accent-btn]').forEach((b) => b.classList.toggle('is-active', b.dataset.accentBtn === key));
    if (announce) showToast(`Theme: ${key.toUpperCase()}`);
  };
  setAccent(currentAccent, false);
  $$('[data-accent-btn]').forEach((b) => b.addEventListener('click', () => setAccent(b.dataset.accentBtn, true)));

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

  const copyText = async (txt, msg = 'Copied to clipboard') => {
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(txt); showToast(msg); return; }
    } catch (_) {}
    try {
      const ta = el('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); showToast(msg);
    } catch (_) { showToast('Copy unavailable'); }
  };

  /* Glowing Orb Cursor */
  if (isFinePointer && !prefersReducedMotion) {
    const orb = $('#cursorOrb');
    const lbl = $('#cursorOrbLabel');
    let tx = -100, ty = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      const hoverEl = e.target.closest('a, button, .cap-card');
      orb?.classList.toggle('is-big', Boolean(hoverEl));
      const slide = e.target.closest('.mission-art');
      orb?.classList.toggle('is-label', Boolean(slide));
      if (lbl) lbl.textContent = slide ? 'INSPECT' : '';
    }, { passive: true });
    const stepOrb = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      if (orb) {
        const s = orb.classList.contains('is-big') ? 29 : 17;
        orb.style.transform = `translate3d(${rx - s}px, ${ry - s}px, 0)`;
      }
      requestAnimationFrame(stepOrb);
    };
    requestAnimationFrame(stepOrb);
  }

  /* Tap Ripple */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ripple]');
    if (!btn || prefersReducedMotion) return;
    const r = btn.getBoundingClientRect();
    const s = Math.max(r.width, r.height);
    const w = el('span', 'tap-ripple');
    w.style.width = `${s}px`; w.style.height = `${s}px`;
    w.style.left = `${e.clientX - r.left - s / 2}px`; w.style.top = `${e.clientY - r.top - s / 2}px`;
    btn.appendChild(w);
    setTimeout(() => w.remove(), 460);
  });

  /* Header Email Copy, Mobile Drawer & Scroll Progress */
  $('#headerEmailBtn')?.addEventListener('click', () => copyText(getEmail(), 'Email copied'));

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

  const progEl = $('#scrollProgress');
  const spineFill = $('#timelineFill');
  const careerTimeline = $('#careerTimeline');
  window.addEventListener('scroll', () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progEl) progEl.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4)})`;
    if (spineFill && careerTimeline) {
      const r = careerTimeline.getBoundingClientRect();
      const tp = Math.min(1, Math.max(0.15, (window.innerHeight * 0.65 - r.top) / Math.max(1, r.height)));
      spineFill.style.transform = `scaleY(${tp.toFixed(3)})`;
    }
  }, { passive: true });

  $('#backToTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));

  /* Hero Role Swap + TL;DR */
  const initHeroAndAbout = () => {
    const stack = $('#heroRoleStack');
    const ghost = $('#roleGhost');
    const main = $('#typingRole');
    if (stack && ghost && main && !prefersReducedMotion) {
      let idx = 0;
      setInterval(() => {
        if (document.hidden) return;
        stack.classList.add('is-swapping');
        setTimeout(() => {
          idx = (idx + 1) % PROFILE.roles.length;
          ghost.textContent = PROFILE.roles[idx];
          main.textContent = PROFILE.roles[(idx + 1) % PROFILE.roles.length];
          stack.classList.remove('is-swapping');
        }, 280);
      }, 2600);
    }

    const tldr = $('#tldrBar');
    if (tldr) {
      [['ROLE', PROFILE.tldr.lookingFor], ['BASE', PROFILE.tldr.basedIn], ['STACK', PROFILE.tldr.coreStack]].forEach(([k, v]) => {
        const sp = el('span');
        sp.appendChild(document.createTextNode(`${k}: `));
        sp.appendChild(el('strong', '', v));
        tldr.appendChild(sp);
      });
    }
  };

  /* What I Do Accordion */
  const initCapAccordion = () => {
    const cards = $$('#capAccordion .cap-card');
    cards.forEach((card) => {
      $('.cap-trigger', card)?.addEventListener('click', () => {
        const open = !card.classList.contains('is-open');
        cards.forEach((c) => { c.classList.remove('is-open'); $('.cap-trigger', c)?.setAttribute('aria-expanded', 'false'); });
        if (open) { card.classList.add('is-open'); $('.cap-trigger', card)?.setAttribute('aria-expanded', 'true'); }
      });
    });
  };

  /* Career Timeline (Clip 3-Col Layout) */
  const renderCareer = () => {
    const list = $('#timelineList');
    if (!list) return;
    list.innerHTML = '';
    PROFILE.timeline.filter((t) => t.verified).forEach((item) => {
      const row = el('article', 'career-row reveal');
      const left = el('div');
      left.append(el('h3', 'career-role', item.role), el('div', 'career-org', item.org));

      const mid = el('div', 'career-year');
      mid.textContent = item.period;
      if (item.current) {
        const cur = el('div', 'career-current');
        cur.append(el('span', 'live-dot'), document.createTextNode('CURRENT'));
        mid.appendChild(cur);
      }

      const right = el('p', 'career-desc', item.summary);
      row.append(left, mid, right);
      list.appendChild(row);
    });
  };

  /* My Work Carousel + Previous SVG Art */
  const buildArt = (type) => {
    const wrap = el('div', 'mission-art');
    if (type === 'agriculture') {
      wrap.innerHTML = `
        <div class="art-scan-bar" aria-hidden="true"></div>
        <svg viewBox="0 0 360 150" aria-hidden="true">
          <defs><pattern id="cropGrid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/></pattern></defs>
          <rect width="360" height="150" fill="url(#cropGrid)"/>
          <g stroke="var(--accent)" stroke-width="1.4" fill="none" opacity="0.88">
            <rect x="30" y="22" width="84" height="104" rx="4" stroke-dasharray="4 3"/>
            <path d="M30 36V22h14M100 22h14v14M30 112v14h14M100 126h14v-14" stroke-width="2.2"/>
            <rect x="132" y="30" width="82" height="86" rx="4" stroke-dasharray="4 3" opacity="0.7"/>
          </g>
          <g fill="none" stroke="#22c55e" stroke-width="1.8">
            <path d="M72 106V64M72 84c-14 0-20-12-16-22 10 2 18 10 16 22zM72 74c14 0 20-12 16-22-10 2-18 10-16 22z"/>
            <path d="M173 102V64M173 80c-12 0-18-10-14-18 9 2 16 8 14 18z"/>
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12" fill="#9aa7bd">
            <text x="230" y="48">CROP_SCAN</text>
            <text x="230" y="72" fill="var(--accent)">38 CROPS</text>
            <text x="230" y="96">FASTAPI</text>
          </g>
        </svg>`;
    } else if (type === 'ems') {
      wrap.innerHTML = `
        <svg viewBox="0 0 260 126" aria-hidden="true">
          <circle cx="88" cy="64" r="42" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1.5"/>
          <circle class="otp-dial-ring" cx="88" cy="64" r="34" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 8"/>
          <path d="M88 30l24 9v18c0 16-10 29-24 35-14-6-24-19-24-35V39l24-9z" fill="rgba(var(--accent-rgb),0.14)" stroke="var(--accent)" stroke-width="1.8"/>
          <g font-family="JetBrains Mono, monospace" font-size="12" fill="#fafafa" text-anchor="middle">
            <rect x="142" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/><text x="153" y="42">4</text>
            <rect x="168" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/><text x="179" y="42">8</text>
            <rect x="194" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/><text x="205" y="42">2</text>
            <rect x="220" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/><text x="231" y="42">9</text>
          </g>
          <text x="144" y="76" font-family="JetBrains Mono, monospace" font-size="12" fill="#9aa7bd">OTP + RBAC</text>
          <text x="144" y="96" font-family="JetBrains Mono, monospace" font-size="12" fill="#fafafa">3 ROLES</text>
        </svg>`;
    } else if (type === 'stayhub') {
      wrap.innerHTML = `
        <svg viewBox="0 0 260 126" aria-hidden="true">
          <path d="M36 62L92 22l56 40v44H36V62z" fill="rgba(var(--accent-rgb),0.12)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>
          <rect x="80" y="74" width="24" height="32" rx="2" fill="none" stroke="#fafafa" stroke-width="1.8"/>
          <rect x="52" y="64" width="16" height="16" rx="2" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
          <rect x="116" y="64" width="16" height="16" rx="2" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="164" y="56" font-family="JetBrains Mono, monospace" font-size="12" fill="#9aa7bd">LISTINGS</text>
          <text x="164" y="78" font-family="JetBrains Mono, monospace" font-size="12" fill="#fafafa">NODE + SQL</text>
        </svg>`;
    } else {
      wrap.innerHTML = `
        <div class="art-scan-bar" aria-hidden="true"></div>
        <svg viewBox="0 0 260 126" aria-hidden="true">
          <rect x="26" y="24" width="208" height="78" rx="8" fill="rgba(var(--accent-rgb),0.09)" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4"/>
          <text x="130" y="58" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#fafafa">NEXT BUILD SLOT</text>
          <text x="130" y="80" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#9aa7bd">POWER BI / SQL</text>
        </svg>`;
    }
    return wrap;
  };

  let curProjectIdx = 0;
  const initWorkCarousel = () => {
    const stage = $('#workStage');
    const dots = $('#workDots');
    if (!stage || !dots) return;

    const renderSlide = (idx) => {
      curProjectIdx = (idx + PROFILE.projects.length) % PROFILE.projects.length;
      const p = PROFILE.projects[curProjectIdx];
      stage.innerHTML = '';

      const slide = el('div', 'work-slide');
      const left = el('div');
      left.append(
        el('div', 'work-index', `0${curProjectIdx + 1}`),
        el('h3', 'work-name', p.title),
        el('div', 'work-cat', p.tag),
        el('p', 'work-desc', p.description),
        el('span', 'work-tools-lbl', 'TOOLS & FEATURES'),
        el('div', 'work-tools-txt', p.tech.join(', '))
      );

      const acts = el('div', 'work-actions');
      const insp = el('button', 'cta-pill cta-pill--primary', 'INSPECT DOSSIER');
      insp.type = 'button';
      insp.addEventListener('click', () => openProjectModal(p));
      acts.appendChild(insp);

      if (!isPlaceholder(p.liveUrl)) {
        const liveA = el('a', 'cta-pill');
        liveA.href = p.liveUrl; liveA.target = '_blank'; liveA.rel = 'noopener noreferrer';
        liveA.append(el('span', 'live-dot'), document.createTextNode('LIVE DEMO'));
        acts.appendChild(liveA);
      }
      if (!isPlaceholder(p.repoUrl)) {
        const ghA = el('a', 'cta-pill', 'GITHUB');
        ghA.href = p.repoUrl; ghA.target = '_blank'; ghA.rel = 'noopener noreferrer';
        acts.appendChild(ghA);
      }
      left.appendChild(acts);

      const right = buildArt(p.artType);
      right.style.cursor = 'pointer';
      right.addEventListener('click', () => openProjectModal(p));

      slide.append(left, right);
      stage.appendChild(slide);

      $$('.work-dot', dots).forEach((d, di) => {
        d.classList.toggle('is-active', di === curProjectIdx);
        d.setAttribute('aria-selected', di === curProjectIdx ? 'true' : 'false');
      });
    };

    PROFILE.projects.forEach((p, i) => {
      const d = el('button', 'work-dot');
      d.type = 'button';
      d.setAttribute('role', 'tab');
      d.setAttribute('aria-label', `Show project ${i + 1}: ${p.title}`);
      d.addEventListener('click', () => renderSlide(i));
      dots.appendChild(d);
    });

    $('#workPrevBtn')?.addEventListener('click', () => renderSlide(curProjectIdx - 1));
    $('#workNextBtn')?.addEventListener('click', () => renderSlide(curProjectIdx + 1));
    renderSlide(0);
  };

  /* Interactive Physics Tech Stack Balls */
  const findUsedIn = (name) => {
    const low = name.toLowerCase();
    return PROFILE.projects.filter((p) => p.tech.some((t) => t.toLowerCase().includes(low) || low.includes(t.toLowerCase()))).map((p) => p.title);
  };

  const initTechBalls = () => {
    const stage = $('#techBallsStage');
    const canvas = $('#techBallsCanvas');
    const tooltip = $('#techBallsTooltip');
    if (!stage || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = {
      JS: ['#facc15', '#111827'], Python: ['#3b82f6', '#fef08a'], FastAPI: ['#0d9488', '#ffffff'],
      React: ['#38bdf8', '#082f49'], SQL: ['#0284c7', '#ffffff'], Postgres: ['#336791', '#ffffff'],
      SQLite: ['#0ea5e9', '#ffffff'], 'Node.js': ['#22c55e', '#052e16'], Express: ['#1e293b', '#f8fafc'],
      'C++': ['#2563eb', '#ffffff'], 'C#': ['#7c3aed', '#ffffff'], Java: ['#ea580c', '#ffffff'],
      HTML5: ['#f97316', '#ffffff'], CSS3: ['#2563eb', '#ffffff'], '.NET': ['#6d28d9', '#ffffff'],
      REST: ['#06b6d4', '#083344'], EmailJS: ['#ef4444', '#ffffff'], OpenRouter: ['#ec4899', '#ffffff'],
      'Vision AI': ['#14b8a6', '#ffffff'], Git: ['#f05032', '#ffffff'], GitHub: ['#0f172a', '#ffffff'],
      'VS Code': ['#007acc', '#ffffff'], 'Power BI': ['#f59e0b', '#1c1917'], Tableau: ['#e11d48', '#ffffff'],
      Excel: ['#16a34a', '#ffffff'], Render: ['#4338ca', '#ffffff']
    };

    const items = [];
    const seen = new Set();
    PROFILE.skills.forEach((g) => g.items.forEach((it) => { if (!seen.has(it.name)) { seen.add(it.name); items.push(it); } }));

    let cw = 0, ch = 0, inView = true, balls = [];
    const pointer = { x: -999, y: -999, active: false, r: 24 };

    const makeBalls = () => {
      const mobile = cw < 560;
      const baseR = mobile ? 30 : 42;
      const cx = cw * 0.5, cy = ch * 0.58;
      balls = items.map((it, i) => {
        const a = (i / items.length) * Math.PI * 2;
        const spread = mobile ? 100 : 210;
        const [bg, fg] = palette[it.glyph] || ['#38bdf8', '#ffffff'];
        return {
          name: it.name, label: it.glyph, bg, fg, r: baseR + (i % 4 === 0 ? 7 : i % 3 === 0 ? -3 : 2),
          x: cx + Math.cos(a) * spread * (0.45 + Math.random() * 0.55),
          y: cy + Math.sin(a) * (spread * 0.42) * (0.5 + Math.random() * 0.5),
          vx: (Math.random() - 0.5) * 1.4, vy: (Math.random() - 0.5) * 1.2,
          rot: (Math.random() - 0.5) * 0.55, vrot: (Math.random() - 0.5) * 0.012
        };
      });
    };

    const resize = () => {
      const r = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, r.width); ch = Math.max(1, r.height);
      canvas.width = Math.floor(cw * dpr); canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!balls.length) makeBalls();
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const setPtr = (x, y) => { const r = canvas.getBoundingClientRect(); pointer.x = x - r.left; pointer.y = y - r.top; pointer.active = true; };
    canvas.addEventListener('pointermove', (e) => setPtr(e.clientX, e.clientY), { passive: true });
    canvas.addEventListener('pointerdown', (e) => {
      setPtr(e.clientX, e.clientY);
      const hit = balls.find((b) => Math.hypot(pointer.x - b.x, pointer.y - b.y) <= b.r + 4);
      if (hit && tooltip) { const u = findUsedIn(hit.name); tooltip.textContent = u.length ? `${hit.name} · Used in ${u[0]}` : hit.name; tooltip.hidden = false; }
    }, { passive: true });
    canvas.addEventListener('pointerleave', () => { pointer.active = false; }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; }, { rootMargin: '120px 0px' }).observe(stage);
    }

    const frame = () => {
      requestAnimationFrame(frame);
      if (document.hidden || !inView) return;
      ctx.clearRect(0, 0, cw, ch);
      const cx = cw * 0.5, cy = ch * 0.58;
      let hovered = null;

      if (!prefersReducedMotion) {
        balls.forEach((b) => {
          b.vx += (cx - b.x) * 0.00075; b.vy += (cy - b.y) * 0.00145;
          if (pointer.active) {
            const dx = b.x - pointer.x, dy = b.y - pointer.y, d = Math.hypot(dx, dy) || 0.001;
            const minD = b.r + pointer.r + 18;
            if (d < minD) { const f = ((minD - d) / minD) * 2.1; b.vx += (dx / d) * f; b.vy += (dy / d) * f; b.vrot += dx * 0.0008; }
            if (d < b.r + 4) hovered = b;
          }
          b.vx *= 0.962; b.vy *= 0.962; b.vrot *= 0.96; b.x += b.vx; b.y += b.vy; b.rot += b.vrot + b.vx * 0.004;
          if (b.x - b.r < 12) { b.x = b.r + 12; b.vx = Math.abs(b.vx) * 0.72; }
          if (b.x + b.r > cw - 12) { b.x = cw - b.r - 12; b.vx = -Math.abs(b.vx) * 0.72; }
          if (b.y - b.r < 68) { b.y = b.r + 68; b.vy = Math.abs(b.vy) * 0.65; }
          if (b.y + b.r > ch - 24) { b.y = ch - b.r - 24; b.vy = -Math.abs(b.vy) * 0.68; }
        });

        for (let pass = 0; pass < 2; pass++) {
          for (let i = 0; i < balls.length; i++) {
            for (let j = i + 1; j < balls.length; j++) {
              const a = balls[i], b = balls[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001, md = a.r + b.r + 2;
              if (d < md) {
                const ov = (md - d) * 0.5, nx = dx / d, ny = dy / d;
                a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
                const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
                if (rel < 0) { const imp = rel * 0.58; a.vx += imp * nx; a.vy += imp * ny; b.vx -= imp * nx; b.vy -= imp * ny; }
              }
            }
          }
        }
      }

      if (tooltip && hovered) { const u = findUsedIn(hovered.name); tooltip.textContent = u.length ? `${hovered.name} · Used in ${u[0]}` : hovered.name; tooltip.hidden = false; }

      balls.forEach((b) => {
        ctx.save(); ctx.translate(b.x, b.y);
        ctx.fillStyle = 'rgba(0,0,0,0.34)'; ctx.beginPath(); ctx.ellipse(3, b.r * 0.85, b.r * 0.72, b.r * 0.22, 0, 0, Math.PI * 2); ctx.fill();
        const g = ctx.createRadialGradient(-b.r * 0.34, -b.r * 0.36, b.r * 0.08, 0, 0, b.r);
        g.addColorStop(0, '#fff'); g.addColorStop(0.56, '#eef2f6'); g.addColorStop(0.86, '#cbd5e1'); g.addColorStop(1, '#94a3b8');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.arc(0, 0, b.r - 1, 0, Math.PI * 2); ctx.clip(); ctx.rotate(b.rot);
        const s = b.r * 1.28; ctx.fillStyle = b.bg; ctx.beginPath(); ctx.roundRect(-s * 0.62, -b.r * 0.34, s * 1.24, b.r * 0.68, 8); ctx.fill();
        const fSize = b.label.length >= 9 ? b.r * 0.27 : b.label.length >= 6 ? b.r * 0.32 : b.r * 0.42;
        ctx.fillStyle = b.fg; ctx.font = `700 ${Math.round(fSize)}px "Space Grotesk", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(b.label, 0, 1);
        ctx.restore();
        const spec = ctx.createRadialGradient(-b.r * 0.32, -b.r * 0.34, 1, -b.r * 0.32, -b.r * 0.34, b.r * 0.6);
        spec.addColorStop(0, 'rgba(255,255,255,0.62)'); spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec; ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      if (pointer.active) {
        const cg = ctx.createRadialGradient(pointer.x - 6, pointer.y - 7, 2, pointer.x, pointer.y, pointer.r);
        cg.addColorStop(0, '#c084fc'); cg.addColorStop(0.55, '#6d28d9'); cg.addColorStop(1, '#2e1065');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(pointer.x, pointer.y, pointer.r, 0, Math.PI * 2); ctx.fill();
      }
    };
    requestAnimationFrame(frame);
  };

  /* Certifications */
  const renderCerts = () => {
    const grid = $('#certsGrid');
    if (!grid) return;
    PROFILE.certifications.forEach((c) => {
      const card = el('article', 'cert-card reveal');
      const col = /deloitte/i.test(c.issuer) ? '#86bc25' : /simplilearn/i.test(c.issuer) ? '#f59e0b' : /chegg/i.test(c.issuer) ? '#ff6600' : '#0a66c2';
      const thumb = el('button', 'cert-thumb-btn'); thumb.type = 'button'; thumb.setAttribute('aria-label', `Preview ${c.title}`);
      const img = document.createElement('img'); img.src = c.preview; img.alt = c.title; img.loading = 'lazy'; img.decoding = 'async';
      img.addEventListener('error', () => img.replaceWith(el('span', 'mono', `${c.issuer} // PREVIEW`)), { once: true });
      thumb.append(el('span', 'cert-verified-pill', '✓ VERIFIED'), img);
      thumb.addEventListener('click', () => openCertModal(c));

      const body = el('div', 'cert-body');
      const hr = el('div', 'cert-head-row');
      const iss = el('div', 'cert-issuer');
      const dot = el('span', 'cert-issuer-dot'); dot.style.setProperty('--issuer-color', col);
      iss.append(dot, document.createTextNode(c.issuer));
      hr.append(iss, el('span', 'cert-date', c.date));
      body.append(hr, el('h3', 'cert-title', c.title), el('div', 'cert-code-box', c.code));

      const acts = el('div', 'cert-actions');
      const vb = el('button', 'cert-btn', 'VIEW CERT'); vb.type = 'button'; vb.addEventListener('click', () => openCertModal(c));
      const db = el('a', 'cert-btn cert-btn--dl', 'DOWNLOAD PDF'); db.href = c.file; db.download = c.downloadName;
      acts.append(vb, db);
      body.appendChild(acts);
      card.append(thumb, body);
      grid.appendChild(card);
    });
  };

  /* Modals */
  let activeModal = null;
  const closeModal = (m) => { if (m && !m.hidden) { m.hidden = true; activeModal = null; document.body.style.overflow = ''; } };
  const openModal = (m) => { m.hidden = false; activeModal = m; document.body.style.overflow = 'hidden'; };

  const openProjectModal = (p) => {
    const m = $('#projectModal'), body = $('#modalBody');
    if (!m || !body) return;
    $('#modalTag').textContent = p.tag.toUpperCase();
    $('#modalTitle').textContent = p.title;
    body.innerHTML = '';
    if (p.honestBadge) body.appendChild(el('p', 'mono', p.honestBadge));
    if (p.simulatedNote) body.appendChild(el('p', 'mono', `NOTE: ${p.simulatedNote}`));
    if (p.hostedOnRender) body.appendChild(el('p', 'mono', 'Free-tier hosting: first load may take up to a minute.'));
    const cg = el('div', 'case-grid');
    [['PROBLEM', p.problem], ['SOLUTION', p.solution], ['MY ROLE', p.role], ['RESULT', p.result]].forEach(([k, v]) => {
      if (!v) return;
      const box = el('div', 'case-box'); box.append(el('h4', '', k), el('p', '', v)); cg.appendChild(box);
    });
    if (cg.children.length) body.appendChild(cg);
    if (p.diagram) {
      const diag = el('div', 'arch-diagram');
      p.diagram.forEach((n, i) => {
        const nd = el('div', 'arch-node'); nd.append(el('strong', '', n.label), el('span', '', n.sub)); diag.appendChild(nd);
        if (i < p.diagram.length - 1) diag.appendChild(el('span', 'arch-arrow', '→'));
      });
      body.appendChild(diag);
    }
    if (p.hasCropDemo) {
      const demo = el('div', 'crop-demo');
      const btn = el('button', 'cta-pill cta-pill--primary', 'RUN SIMULATED SCAN'); btn.type = 'button';
      const out = el('div', 'crop-demo-out', 'Ready to run sample leaf scan (SIMULATED DEMO).');
      btn.addEventListener('click', () => { out.textContent = 'Scanning sample input → FastAPI pipeline → Vision model → Localized insights ready (SIMULATED).'; });
      demo.append(btn, out); body.appendChild(demo);
    }
    const row = el('div', 'work-actions');
    if (!isPlaceholder(p.liveUrl)) { const a = el('a', 'cta-pill cta-pill--primary', 'OPEN LIVE'); a.href = p.liveUrl; a.target = '_blank'; a.rel = 'noopener noreferrer'; row.appendChild(a); }
    if (!isPlaceholder(p.repoUrl)) { const a = el('a', 'cta-pill', 'VIEW GITHUB'); a.href = p.repoUrl; a.target = '_blank'; a.rel = 'noopener noreferrer'; row.appendChild(a); }
    if (row.children.length) body.appendChild(row);
    openModal(m);
  };

  const openCertModal = (c) => {
    const m = $('#certModal'), body = $('#certModalBody');
    if (!m || !body) return;
    $('#certModalIssuer').textContent = `${c.issuer} · ${c.date}`;
    $('#certModalTitle').textContent = c.title;
    body.innerHTML = '';
    const img = document.createElement('img'); img.src = c.preview; img.alt = c.title; img.style.width = '100%'; img.style.borderRadius = '10px';
    const dl = el('a', 'cta-pill cta-pill--primary cta-pill--full', 'DOWNLOAD CERTIFICATE PDF'); dl.href = c.file; dl.download = c.downloadName;
    body.append(img, el('p', 'mono', c.fullCredential || c.code), dl);
    openModal(m);
  };

  $('#modalClose')?.addEventListener('click', () => closeModal($('#projectModal')));
  $('#projectModal')?.addEventListener('click', (e) => { if (e.target.id === 'projectModal') closeModal($('#projectModal')); });
  $('#certModalClose')?.addEventListener('click', () => closeModal($('#certModal')));
  $('#certModal')?.addEventListener('click', (e) => { if (e.target.id === 'certModal') closeModal($('#certModal')); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDrawer(); if (activeModal) closeModal(activeModal); $('#termWindow')?.classList.remove('is-fullscreen'); } });

  /* Terminal */
  const initTerminal = () => {
    const out = $('#termOutput'), inp = $('#termInput'), win = $('#termWindow'), chips = $('#termChips');
    if (!out || !inp) return;
    const print = (txt, cls = '') => { out.appendChild(el('div', cls, txt)); out.scrollTop = out.scrollHeight; };
    const run = (raw) => {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      print(`visitor@yogesh.os:~$ ${raw}`, 't-cmd');
      if (cmd === 'help') print('Commands: about, work, skills, contact, resume, theme [cyan|crimson|violet], clear', 't-key');
      else if (cmd === 'about') print(`${PROFILE.name} — B.Tech CSE '27 (CGPA 6.74/10), Gateway Institute, Sonipat`, 't-ok');
      else if (cmd === 'work') PROFILE.projects.forEach((p, i) => print(`0${i + 1}. ${p.title} (${p.tag})`));
      else if (cmd === 'skills') PROFILE.skills.forEach((g) => print(`${g.category.padEnd(10)}: ${g.items.map((i) => i.name).join(', ')}`));
      else if (cmd === 'contact') print(`Email: ${getEmail()} | GitHub: ${PROFILE.links.githubDisplay} | LinkedIn: ${PROFILE.links.linkedinDisplay}`);
      else if (cmd === 'resume') { print('Opening Resume PDF...', 't-ok'); window.open(PROFILE.links.resume, '_blank', 'noopener'); }
      else if (cmd.startsWith('theme ')) { const k = cmd.split(' ')[1]; if (ACCENTS[k]) { setAccent(k, true); print(`Theme set: ${k}`, 't-ok'); } }
      else if (cmd === 'clear') out.innerHTML = '';
      else print(`command not found: ${cmd} (try \`help\`)`, 't-muted');
    };
    ['help', 'about', 'work', 'skills', 'contact', 'resume', 'clear'].forEach((c) => {
      const b = el('button', 'term-chip', c); b.type = 'button'; b.addEventListener('click', () => run(c)); chips?.appendChild(b);
    });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { run(inp.value); inp.value = ''; } });
    $('#termCollapseBtn')?.addEventListener('click', () => win?.classList.toggle('is-collapsed'));
    $('#termExpandBtn')?.addEventListener('click', () => win?.classList.toggle('is-fullscreen'));
    $('#termCloseFs')?.addEventListener('click', () => win?.classList.remove('is-fullscreen'));
    run('help');
  };

  /* Contact + Channels */
  const initContact = () => {
    const list = $('#channelList');
    if (list) {
      const email = getEmail();
      const eb = el('button', 'channel-btn'); eb.type = 'button'; eb.append(el('span', '', 'Copy Email'), el('span', 'mono channel-meta', email));
      eb.addEventListener('click', () => copyText(email, 'Email copied'));
      list.prepend(eb);
      const pb = el('button', 'channel-btn'); pb.type = 'button'; pb.append(el('span', '', 'Phone (Protected)'), el('span', 'mono channel-meta', PROFILE.links.phoneMasked));
      pb.addEventListener('click', () => showToast(`Masked: ${PROFILE.links.phoneMasked}`));
      list.appendChild(pb);
    }
    const form = $('#contactForm');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if ($('#contactWebsite')?.value) return;
      const n = $('#contactName').value.trim(), em = $('#contactEmail').value.trim(), msg = $('#contactMessage').value.trim();
      $('#errName').textContent = n.length < 2 ? 'Enter your name.' : '';
      $('#errEmail').textContent = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) ? 'Enter a valid email.' : '';
      $('#errMessage').textContent = msg.length < 10 ? 'Min 10 characters.' : '';
      if (n.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) || msg.length < 10) return;
      $('#formStatus').textContent = 'Form relay not configured — opening your mail app (nothing was sent automatically).';
      setTimeout(() => { window.location.href = `mailto:${getEmail()}?subject=${encodeURIComponent(`Portfolio Inquiry from ${n}`)}&body=${encodeURIComponent(`${msg}\n\nReply: ${em}`)}`; }, 450);
    });
  };

  /* Reveals & Scroll Spy */
  const initScrollSpyAndReveals = () => {
    if ('IntersectionObserver' in window) {
      const ro = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } }), { threshold: 0.08 });
      $$('.reveal').forEach((n) => prefersReducedMotion ? n.classList.add('is-in') : ro.observe(n));

      const spy = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (!en.isIntersecting) return;
          $$('.top-link').forEach((a) => a.classList.toggle('is-active', a.dataset.section === en.target.id));
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ['about', 'missions', 'arsenal', 'journey', 'contact'].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
    } else {
      $$('.reveal').forEach((n) => n.classList.add('is-in'));
    }
  };

  initHeroAndAbout();
  initCapAccordion();
  renderCareer();
  initWorkCarousel();
  initTechBalls();
  renderCerts();
  initTerminal();
  initContact();
  initScrollSpyAndReveals();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  }
})();
