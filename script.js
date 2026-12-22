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
      resume: 'Yogesh_Kumar_Resume.pdf?v=59',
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
        tag: 'Featured Project · AI / Vision · Live',
        screenshot: './assets/project-agri.png',
        description: 'Full-stack farming web platform featuring crop recommendation, plant disease scanning (38 crops), 3-zone irrigation control, produce marketplace, live Open-Meteo weather, vision AI analysis, and 9 language options.',
        tech: ['Python', 'FastAPI', 'JavaScript', 'SQLite', 'PostgreSQL', 'Open-Meteo API', 'Vision AI'],
        problem: 'Farmers need fast crop disease diagnosis, localized language support, and live weather-aware irrigation guidance in one accessible interface.',
        solution: 'Built a 50+ endpoint FastAPI backend, SQLite/PostgreSQL persistence, vision AI analysis for 38 crops, Open-Meteo weather, 3-zone irrigation control, TOTP 2FA admin auth, and a 9-language UI.',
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
        tag: 'Full-Stack Portal · Live',
        screenshot: './assets/project-ems.png',
        description: 'Responsive web application featuring 4 modules (dashboard, employees, departments, login history), full CRUD operations, EmailJS OTP verification, and 3-role RBAC (Admin, HR, Employee).',
        tech: ['JavaScript', 'HTML', 'CSS', 'EmailJS'],
        problem: 'HR teams and employees need structured directory workflows, role-gated access, and verifiable login security without heavy setup.',
        solution: 'Created a 4-module portal (dashboard, employees, departments, login history) with full CRUD operations, EmailJS OTP verification, 3-role RBAC, search/filtering, and CSV export.',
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
        tag: 'Web App · Hospitality',
        description: 'A modern property rental and listing platform with responsive UI, structured navigation and collaborative architecture.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
        problem: 'Property renters and hosts need clear, responsive listing navigation backed by structured relational storage.',
        solution: 'Built a property rental and listing platform with responsive UI layouts, structured navigation, and a Node.js + SQL backend architecture.',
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
     HELPERS & SINGLE-ACCENT DESIGN SYSTEM
  ===================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const isPlaceholder = (v) => typeof v === 'string' && v.trim().startsWith('[FILL');
  const getEmail = () => PROFILE.links.emailParts.join('@');
  document.documentElement.setAttribute('data-accent', 'cyan');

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

  /* TL;DR Bar */
  const initHeroAndAbout = () => {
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

  /* Featured Projects Showcase (Right After Hero) */
  const renderProjectsGrid = () => {
    const grid = $('#projectsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    PROFILE.projects.forEach((p, idx) => {
      const card = el('article', `project-card reveal${p.featured ? ' project-card--featured' : ''}`);

      const media = el('div', 'project-media');
      if (p.featured) media.appendChild(el('span', 'project-badge', '★ FEATURED'));
      else media.appendChild(el('span', 'project-badge', `0${idx + 1}`));

      if (p.screenshot) {
        const img = document.createElement('img');
        img.className = 'project-shot';
        img.src = p.screenshot;
        img.alt = `${p.title} live interface screenshot`;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 1280;
        img.height = 800;
        img.addEventListener('error', () => img.replaceWith(buildArt(p.artType)), { once: true });
        media.appendChild(img);
      } else {
        media.appendChild(buildArt(p.artType));
      }

      const body = el('div', 'project-body');
      body.append(
        el('span', 'mono project-kicker', p.tag.toUpperCase()),
        el('h3', 'project-title', p.title)
      );

      const facts = el('div', 'project-facts');
      const probP = el('p', 'project-fact');
      probP.append(el('strong', '', 'PROBLEM:'), document.createTextNode(p.problem));
      const builtP = el('p', 'project-fact');
      builtP.append(el('strong', '', 'WHAT I BUILT:'), document.createTextNode(p.solution));
      facts.append(probP, builtP);
      body.appendChild(facts);

      const tags = el('div', 'project-tags');
      p.tech.forEach((t) => tags.appendChild(el('span', '', t)));
      body.appendChild(tags);

      if (p.honestBadge) body.appendChild(el('div', 'project-note', p.honestBadge));
      else if (p.simulatedNote) body.appendChild(el('div', 'project-note', `${p.simulatedNote} Free-tier backend may wake in ~60s.`));
      else if (isPlaceholder(p.liveUrl) && isPlaceholder(p.repoUrl)) {
        body.appendChild(el('div', 'project-note', 'Source & live deployment links pending upload.'));
      }

      const acts = el('div', 'work-actions');
      if (!isPlaceholder(p.liveUrl)) {
        const liveA = el('a', 'cta-pill cta-pill--primary');
        liveA.href = p.liveUrl; liveA.target = '_blank'; liveA.rel = 'noopener noreferrer';
        liveA.append(el('span', 'live-dot'), document.createTextNode('Live Demo'));
        acts.appendChild(liveA);
      }
      if (!isPlaceholder(p.repoUrl)) {
        const ghA = el('a', 'cta-pill', 'GitHub');
        ghA.href = p.repoUrl; ghA.target = '_blank'; ghA.rel = 'noopener noreferrer';
        acts.appendChild(ghA);
      }
      const insp = el('button', isPlaceholder(p.liveUrl) ? 'cta-pill cta-pill--primary' : 'cta-pill', 'Architecture & Details');
      insp.type = 'button';
      insp.addEventListener('click', () => openProjectModal(p));
      acts.appendChild(insp);
      body.appendChild(acts);

      card.append(media, body);
      grid.appendChild(card);
    });
  };

  /* Scannable Categorized Skills Grid */
  const findUsedIn = (name) => {
    const low = name.toLowerCase();
    return PROFILE.projects.filter((p) => p.tech.some((t) => t.toLowerCase().includes(low) || low.includes(t.toLowerCase()))).map((p) => p.title);
  };

  const CORE_STACK = new Set(['Python', 'FastAPI', 'JavaScript', 'React.js', 'SQL', 'PostgreSQL', 'Power BI']);

  const renderSkillsGrid = () => {
    const tabsEl = $('#stackTabs');
    const grid = $('#skillsGrid');
    if (!tabsEl || !grid) return;

    let activeCat = 'All';
    const categories = ['All', ...PROFILE.skills.map((g) => g.category)];

    const draw = () => {
      grid.innerHTML = '';
      const groups = activeCat === 'All' ? PROFILE.skills : PROFILE.skills.filter((g) => g.category === activeCat);
      groups.forEach((group) => {
        const card = el('article', 'stack-group reveal is-in');
        const head = el('div', 'stack-card-head');
        head.append(el('h3', 'stack-cat', group.category), el('span', 'stack-count', `0${group.items.length}`));

        const pills = el('div', 'stack-pills');
        group.items.forEach((it) => {
          const pill = el('span', `stack-pill${CORE_STACK.has(it.name) ? ' stack-pill--core' : ''}`, it.name);
          const used = findUsedIn(it.name);
          if (used.length) pill.title = `Used in: ${used.join(', ')}`;
          pills.appendChild(pill);
        });

        card.append(head, pills);
        grid.appendChild(card);
      });
      initInteractiveTilt(grid);

      $$('.stack-tab', tabsEl).forEach((b) => {
        const on = b.dataset.cat === activeCat;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    };

    categories.forEach((cat) => {
      const btn = el('button', `stack-tab${cat === activeCat ? ' is-active' : ''}`, cat);
      btn.type = 'button';
      btn.dataset.cat = cat;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', cat === activeCat ? 'true' : 'false');
      btn.addEventListener('click', () => { activeCat = cat; draw(); });
      tabsEl.appendChild(btn);
    });

    draw();
  };

  /* Certifications */
  const renderCerts = () => {
    const grid = $('#certsGrid');
    if (!grid) return;
    PROFILE.certifications.forEach((c) => {
      const card = el('article', 'cert-card reveal');
      const col = /deloitte/i.test(c.issuer) ? '#86bc25' : /simplilearn/i.test(c.issuer) ? '#f59e0b' : /chegg/i.test(c.issuer) ? '#ff6600' : '#0a66c2';
      const thumb = el('button', 'cert-thumb-btn'); thumb.type = 'button'; thumb.setAttribute('aria-label', `Preview ${c.title}`);
      const img = document.createElement('img'); img.src = c.preview; img.alt = c.title; img.decoding = 'async'; img.width = 640; img.height = 400;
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

  /* Modals with Accessible Focus Trap & Focus Restoration */
  let activeModal = null;
  let lastTriggerEl = null;
  const getFocusable = (c) => $$('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])', c);

  const closeModal = (m) => {
    if (!m || m.hidden) return;
    m.hidden = true;
    activeModal = null;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') lastTriggerEl.focus();
    lastTriggerEl = null;
  };
  const openModal = (m) => {
    lastTriggerEl = document.activeElement;
    m.hidden = false;
    activeModal = m;
    document.body.style.overflow = 'hidden';
    const focusables = getFocusable(m);
    if (focusables.length) focusables[0].focus();
  };

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      if (activeModal) closeModal(activeModal);
      $('#termWindow')?.classList.remove('is-fullscreen');
      return;
    }
    if (e.key === 'Tab' && activeModal) {
      const focusables = getFocusable(activeModal);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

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

  /* Terminal */
  const initTerminal = () => {
    const out = $('#termOutput'), inp = $('#termInput'), win = $('#termWindow'), chips = $('#termChips');
    if (!out || !inp) return;
    const print = (txt, cls = '') => { out.appendChild(el('div', cls, txt)); out.scrollTop = out.scrollHeight; };
    const run = (raw) => {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      print(`visitor@yogesh.os:~$ ${raw}`, 't-cmd');
      if (cmd === 'help') print('Commands: about, work, skills, contact, resume, clear', 't-key');
      else if (cmd === 'about') print(`${PROFILE.name} — B.Tech CSE '27 (CGPA 6.74/10), Gateway Institute, Sonipat`, 't-ok');
      else if (cmd === 'work') PROFILE.projects.forEach((p, i) => print(`0${i + 1}. ${p.title} (${p.tag})`));
      else if (cmd === 'skills') PROFILE.skills.forEach((g) => print(`${g.category.padEnd(10)}: ${g.items.map((i) => i.name).join(', ')}`));
      else if (cmd === 'contact') print(`Email: ${getEmail()} | GitHub: ${PROFILE.links.githubDisplay} | LinkedIn: ${PROFILE.links.linkedinDisplay}`);
      else if (cmd === 'resume') { print('Opening Resume PDF...', 't-ok'); window.open(PROFILE.links.resume, '_blank', 'noopener'); }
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
      const nameEl = $('#contactName'), emailEl = $('#contactEmail'), msgEl = $('#contactMessage');
      const n = nameEl.value.trim(), em = emailEl.value.trim(), msg = msgEl.value.trim();
      const badName = n.length < 2;
      const badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
      const badMsg = msg.length < 10;

      $('#errName').textContent = badName ? 'Enter your name.' : '';
      $('#errEmail').textContent = badEmail ? 'Enter a valid email.' : '';
      $('#errMessage').textContent = badMsg ? 'Min 10 characters.' : '';
      nameEl.setAttribute('aria-invalid', badName ? 'true' : 'false');
      emailEl.setAttribute('aria-invalid', badEmail ? 'true' : 'false');
      msgEl.setAttribute('aria-invalid', badMsg ? 'true' : 'false');

      const firstBad = badName ? nameEl : badEmail ? emailEl : badMsg ? msgEl : null;
      if (firstBad) { firstBad.focus(); return; }
      window.dispatchEvent(new CustomEvent('yk:contact-signal'));
      $('#formStatus').textContent = 'Signal launched — opening your mail app (nothing was sent automatically).';
      setTimeout(() => { window.location.href = `mailto:${getEmail()}?subject=${encodeURIComponent(`Portfolio Inquiry from ${n}`)}&body=${encodeURIComponent(`${msg}\n\nReply: ${em}`)}`; }, 1950);
    });
  };

  /* Fine-Pointer 3D Interactive Tilt & Spotlight Across All Sections */
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const attachTilt = (node, maxDeg = 3.5, noSpot = false) => {
    if (!node || !finePointer || prefersReducedMotion || node.dataset.tiltBound) return;
    node.dataset.tiltBound = '1';
    node.classList.add('tilt-card');
    if (noSpot) node.classList.add('tilt-no-spot');

    node.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = node.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const nx = (x / Math.max(1, r.width)) * 2 - 1;
      const ny = (y / Math.max(1, r.height)) * 2 - 1;
      const rx = (-ny * maxDeg).toFixed(2);
      const ry = (nx * maxDeg).toFixed(2);
      node.style.setProperty('--mx', `${Math.round(x)}px`);
      node.style.setProperty('--my', `${Math.round(y)}px`);
      node.classList.add('is-tilting');
      node.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }, { passive: true });

    node.addEventListener('pointerleave', () => {
      node.classList.remove('is-tilting');
      node.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg)';
    }, { passive: true });
  };

  const initInteractiveTilt = (root = document) => {
    if (!finePointer || prefersReducedMotion) return;
    $$('.project-card', root).forEach((el) => attachTilt(el, 3));
    $$('.cap-card', root).forEach((el) => attachTilt(el, 4));
    $$('.career-row', root).forEach((el) => attachTilt(el, 2.5, true));
    $$('.stack-group', root).forEach((el) => attachTilt(el, 4));
    $$('.cert-card', root).forEach((el) => attachTilt(el, 4));
    $$('.term-window', root).forEach((el) => attachTilt(el, 2));
    $$('.contact-side .channel-list', root).forEach((el) => attachTilt(el, 3.5));
  };

  /* Lazy Loader for Contact 3D Signal Module */
  const initContactSignalLoader = () => {
    const contactEl = $('#contact');
    const canvas = $('#signalCanvas');
    if (!contactEl || !canvas) return;

    const loadMod = () => {
      import('./contact-signal.js?v=59').catch(() => {});
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((ents) => {
        if (ents[0].isIntersecting) { io.disconnect(); loadMod(); }
      }, { rootMargin: '200px 0px' });
      io.observe(contactEl);
    } else {
      loadMod();
    }
  };

  /* Reveals & Scroll Spy */
  const initScrollSpyAndReveals = () => {
    if ('IntersectionObserver' in window) {
      if (!prefersReducedMotion) document.documentElement.classList.add('has-js');
      const ro = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } }), { threshold: 0, rootMargin: '160px 0px' });
      $$('.reveal').forEach((n) => prefersReducedMotion ? n.classList.add('is-in') : ro.observe(n));

      const spy = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (!en.isIntersecting) return;
          $$('.top-link').forEach((a) => a.classList.toggle('is-active', a.dataset.section === en.target.id));
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ['overview', 'missions', 'about', 'journey', 'arsenal', 'contact'].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
    } else {
      $$('.reveal').forEach((n) => n.classList.add('is-in'));
    }
  };

  /* Lazy 3D Loader with Weak-Device & Reduced-Motion Fallback */
  const initLazy3DLoader = () => {
    const stage = $('#stage3d');
    const canvas = $('#stage3dCanvas');
    const status = $('#stage3dStatus');
    const modeBtn = $('#stage3dModeBtn');
    const modeTxt = $('#stage3dModeText');
    if (!stage || !canvas) return;

    const hasWebGL = () => {
      try {
        const testC = document.createElement('canvas');
        return Boolean(testC.getContext('webgl2') || testC.getContext('webgl'));
      } catch (_) { return false; }
    };

    const params = new URLSearchParams(window.location.search);
    const forceStatic = params.get('rm') === '1' || prefersReducedMotion;
    const lowSpec = Boolean(
      params.get('lite') === '1' ||
      navigator.connection?.saveData ||
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 2)
    );

    let loaded = false;
    const mount3D = () => {
      if (loaded) return;
      loaded = true;
      if (status) { status.hidden = false; status.textContent = 'LOADING 3D...'; }
      if (modeTxt) modeTxt.textContent = '3D WORKSTATION';
      modeBtn?.classList.remove('live-pill--static');
      import('./glb-avatar.js?v=59').catch(() => {
        if (status) status.hidden = true;
        if (modeTxt) modeTxt.textContent = 'IMAGE PREVIEW';
        modeBtn?.classList.add('live-pill--static');
      });
    };

    if (forceStatic || !hasWebGL() || lowSpec) {
      if (status) status.hidden = true;
      modeBtn?.classList.add('live-pill--static');
      if (modeTxt) modeTxt.textContent = !forceStatic && hasWebGL() ? 'LITE · LOAD 3D' : 'STATIC PREVIEW';
      if (!forceStatic && hasWebGL() && modeBtn) {
        modeBtn.addEventListener('click', mount3D, { once: true });
      }
      return;
    }

    const scheduleMount = () => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(mount3D, { timeout: 350 });
      } else {
        setTimeout(mount3D, 120);
      }
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((ents) => {
        if (ents[0].isIntersecting) { io.disconnect(); scheduleMount(); }
      }, { rootMargin: '120px 0px' });
      io.observe(stage);
    } else {
      scheduleMount();
    }
  };

  const initAmbient3DLoader = () => {
    const canvas = $('#ambient3dCanvas');
    if (!canvas || prefersReducedMotion) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('rm') === '1' || params.get('lite') === '1' || navigator.connection?.saveData) return;
    try {
      const t = document.createElement('canvas');
      if (!t.getContext('webgl2') && !t.getContext('webgl')) return;
    } catch (_) { return; }

    const loadAtmo = () => import('./site-atmosphere.js?v=59').catch(() => {});
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(loadAtmo, { timeout: 650 });
    } else {
      setTimeout(loadAtmo, 250);
    }
  };

  initHeroAndAbout();
  initLazy3DLoader();
  initCapAccordion();
  renderProjectsGrid();
  renderCareer();
  renderSkillsGrid();
  renderCerts();
  initTerminal();
  initContact();
  initInteractiveTilt();
  initAmbient3DLoader();
  initContactSignalLoader();
  initScrollSpyAndReveals();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  }
})();
