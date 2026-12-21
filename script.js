(() => {
  'use strict';

  /* =====================================================================
     SINGLE SOURCE OF TRUTH: ALL PORTFOLIO CONTENT
  ===================================================================== */
  const PROFILE = {
    site: {
      url: 'https://yogesh000v.github.io/My-Portfolio/'
    },
    education: {
      cgpa: '6.74 / 10'
    },
    name: 'YOGESH KUMAR',
    monogram: 'YK',
    availability: 'AVAILABLE FOR OPPORTUNITIES · HARYANA, INDIA',
    tabAwayTitle: 'Come back, Yogesh is still building',
    graduationYear: 2027,
    replyHours: '[FILL: hours]',
    roles: [
      'Full-Stack Web Developer',
      'AI & FastAPI Builder',
      'Data & SQL Enthusiast',
      "B.Tech CSE '27"
    ],
    intro: 'Motivated B.Tech CSE undergraduate building full-stack web applications, FastAPI REST APIs, and data-driven solutions. Currently shipping live AI and portal projects while seeking an entry-level Full-Stack Developer role.',
    identityCard: {
      role: 'CSE Undergraduate',
      based_in: 'Charkhi Dadri, Haryana, India',
      institute: 'Gateway Institute of Engineering and Technology, Sonipat',
      focus: ['Full-Stack', 'AI Apps', 'Data Analytics'],
      status: 'Building Live Products'
    },
    orbitChips: ['Python', 'FastAPI', 'React.js', 'SQL'],
    tldr: {
      lookingFor: 'Entry-Level Full-Stack Developer',
      basedIn: 'Charkhi Dadri, Haryana, India',
      availableFrom: '[FILL: available from]',
      coreStack: 'Python · FastAPI · React · SQL'
    },
    about: {
      story: 'B.Tech Computer Science & Engineering student (Class of 2027) focused on building full-stack web applications, REST APIs, and data-driven tools. Experienced across Python (FastAPI), JavaScript, SQL/PostgreSQL, and responsive interfaces through full-stack projects and shipped builds.'
    },
    now: {
      building: 'Full-stack AI & role-based web applications',
      learning: 'React.js architecture, SQL analytics & system design'
    },
    links: {
      github: 'https://github.com/yogesh000v',
      githubDisplay: 'github.com/yogesh000v',
      emailParts: ['yogesh000v', 'gmail.com'],
      phoneMasked: '+91 90xxxxxxxx',
      whatsapp: '[FILL: wa.me link]',
      resume: 'Yogesh_Kumar_Resume.pdf?v=49',
      linkedin: 'https://www.linkedin.com/in/yogesh000v',
      linkedinDisplay: 'in/yogesh000v'
    },
    openTo: [
      'Full-Stack Developer',
      'Backend / FastAPI',
      'Data Analytics',
      'Internships'
    ],
    stats: [
      { label: 'REST Endpoints', target: 50, suffix: '+' },
      { label: 'Crops Scanned', target: 38, suffix: '' },
      { label: 'Languages', target: 9, suffix: '' },
      { label: 'Real Tech', target: null, suffix: '' },
      { label: 'Graduation', target: 2027, suffix: '', start: 2020 }
    ],
    sections: [
      { id: 'overview', label: 'Overview' },
      { id: 'missions', label: 'Missions' },
      { id: 'arsenal', label: 'Arsenal' },
      { id: 'journey', label: 'Journey' },
      { id: 'terminal', label: 'Terminal' },
      { id: 'contact', label: 'Contact' }
    ],
    projects: [
      {
        id: 'agri-assistant',
        featured: true,
        hostedOnRender: true,
        simulatedNote: 'Sensor and IoT data in the demo is simulated.',
        hasCropDemo: true,
        title: 'AI Smart Agriculture Assistant',
        tag: 'AI / Vision',
        status: 'Nov 2026 · Live',
        description: 'Full-stack farming web platform featuring crop recommendation, plant disease scanning (38 crops), 3-zone irrigation control, produce marketplace, live Open-Meteo weather, vision AI analysis, and 9 language options.',
        tech: ['Python', 'FastAPI', 'JavaScript', 'HTML', 'CSS', 'SQLite', 'PostgreSQL', 'Open-Meteo API', 'Vision AI'],
        featureTags: ['50+ REST Endpoints', 'TOTP 2FA', '9 Languages'],
        problem: 'Farmers need fast crop disease diagnosis, localized language support, and live weather-aware irrigation guidance in one accessible interface.',
        solution: 'Built a FastAPI + vanilla JS platform integrating vision AI models for 38-crop disease scanning, Open-Meteo live weather, 3-zone irrigation control, and a 9-language interface.',
        role: 'Sole full-stack developer — designed the 50+ endpoint FastAPI backend, SQLite/PostgreSQL persistence, hashed auth with admin TOTP 2FA, and responsive UI.',
        challenges: 'Handling sensor/weather fallback reliability and securing admin operations while supporting 9 languages including Hindi and Punjabi.',
        result: 'Delivered an end-to-end agricultural web system with simulated-data fallback, multilingual UX, and live deployment.',
        features: [
          'Crop recommendation, plant disease scanning across 38 crops, 3-zone irrigation control, and produce marketplace',
          'FastAPI backend with 50+ REST API endpoints, SQLite/PostgreSQL support, hashed passwords, and TOTP 2FA for admins',
          'Integrated Open-Meteo API for live weather and vision AI models for image-based crop disease analysis',
          '9 language options (including Hindi and Punjabi) and a sensor dashboard with simulated-data fallback'
        ],
        artType: 'agriculture',
        diagram: [
          { label: 'Browser', sub: 'Crop Scan UI' },
          { label: 'FastAPI', sub: '50+ Endpoints' },
          { label: 'Vision & Weather', sub: 'AI + Open-Meteo' },
          { label: 'Browser', sub: '9-Lang Insights' }
        ],
        liveUrl: 'https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/',
        repoUrl: 'https://github.com/Yogesh000v/Ai-smart-Agriculture-Assistant'
      },
      {
        id: 'ems',
        featured: false,
        honestBadge: 'Front-end demo · simulated OTP/RBAC',
        title: 'Staff Room – Employee Management System',
        tag: 'Full-Stack Portal',
        status: 'Nov 2026 · Live',
        description: 'Responsive web application featuring 4 modules (dashboard, employees, departments, login history), full CRUD operations, EmailJS OTP verification, and 3-role RBAC (Admin, HR, Employee).',
        tech: ['JavaScript', 'HTML', 'CSS', 'EmailJS'],
        featureTags: ['4 Modules', 'OTP Auth', 'RBAC', 'CSV Export'],
        problem: 'HR teams and employees need structured directory workflows, role-gated access, and verifiable login security without heavy setup.',
        solution: 'Created a 4-module portal (dashboard, employees, departments, login history) with EmailJS OTP verification, 3-role RBAC, search/filtering, and CSV export.',
        role: 'End-to-end frontend & auth flow developer — built CRUD state management, role guards, theme switching, and OTP verification.',
        challenges: 'Coordinating role permissions cleanly across Admin, HR, and Employee views with reliable client-side persistence and CSV export.',
        result: 'Shipped a responsive multi-role portal with dark/light themes, login audit history, and live GitHub Pages deployment.',
        features: [
          '4 modules: dashboard, employees, departments, and login history with full CRUD operations',
          'Email OTP verification via EmailJS and role-based access control for Admin, HR, and Employee',
          'Search, filtering, CSV export, dark/light themes, and client-side data persistence'
        ],
        artType: 'ems',
        diagram: [
          { label: 'Portal UI', sub: '4 Modules' },
          { label: 'EmailJS', sub: 'OTP Verify' },
          { label: 'RBAC', sub: 'Admin/HR/Staff' },
          { label: 'Records', sub: 'CRUD & CSV' }
        ],
        liveUrl: 'https://yogesh000v.github.io/staffroom000v/',
        repoUrl: 'https://github.com/Yogesh000v/staffroom000v'
      },
      {
        id: 'stayhub',
        featured: false,
        title: 'StayHub (Airbnb Clone)',
        tag: 'Web App, Hospitality',
        status: '',
        description: 'A modern property rental and listing platform with responsive UI, structured navigation and collaborative architecture.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
        featureTags: ['Listings UI', 'Node.js + SQL'],
        problem: 'Property renters and hosts need clear, responsive listing navigation backed by structured relational storage.',
        solution: 'Built a property rental and listing platform with responsive UI layouts, structured navigation, and a Node.js + SQL backend.',
        role: 'Collaborated on frontend views, navigation structure, and Node.js / SQL integration.',
        challenges: 'Keeping property cards, navigation routes, and relational listing queries consistent across screen sizes.',
        result: 'Delivered a structured hospitality listing web application with clean responsive architecture.',
        features: [
          'Property rental and listing platform experience',
          'Responsive UI with structured navigation',
          'Collaborative architecture backed by Node.js and SQL'
        ],
        artType: 'stayhub',
        diagram: [
          { label: 'Client UI', sub: 'Responsive' },
          { label: 'Node.js', sub: 'App Server' },
          { label: 'SQL', sub: 'Listing Store' },
          { label: 'Client UI', sub: 'Property Feed' }
        ],
        liveUrl: '[FILL: Live URL]',
        repoUrl: '[FILL: GitHub repo]'
      },
      {
        id: 'data-build',
        featured: false,
        isPlaceholderBuild: true,
        title: 'Data Analytics Build',
        tag: 'Data / Analytics',
        status: 'NEXT BUILD',
        description: 'Dedicated slot queued for an upcoming Power BI dashboard or SQL analytics case study.',
        tech: ['Power BI', 'SQL', 'MS Excel', 'Tableau'],
        featureTags: ['Coming Soon'],
        features: [],
        artType: 'data',
        diagram: [
          { label: 'Raw Data', sub: 'CSV / SQL' },
          { label: 'Clean & Model', sub: 'Excel / SQL' },
          { label: 'Dashboard', sub: 'Power BI / Tableau' },
          { label: 'Insights', sub: 'Decision Ready' }
        ],
        liveUrl: '[FILL: Live URL]',
        repoUrl: '[FILL: GitHub repo]'
      }
    ],
    skills: [
      {
        category: 'Languages',
        realTech: true,
        items: [
          { name: 'Python', glyph: 'Py' },
          { name: 'C++', glyph: 'C+' },
          { name: 'C#', glyph: 'C#' },
          { name: 'Java', glyph: 'Jv' },
          { name: 'JavaScript', glyph: 'JS' },
          { name: 'SQL', glyph: 'SQ' }
        ]
      },
      {
        category: 'Frontend',
        realTech: true,
        items: [
          { name: 'HTML5', glyph: 'H5' },
          { name: 'CSS3', glyph: 'C3' },
          { name: 'React.js', glyph: 'Rc', learning: true }
        ]
      },
      {
        category: 'Backend & APIs',
        realTech: true,
        items: [
          { name: 'Node.js', glyph: 'Nd' },
          { name: 'Express.js', glyph: 'Ex' },
          { name: 'FastAPI', glyph: 'FA' },
          { name: '.NET', glyph: '.N' },
          { name: 'REST APIs', glyph: 'AP' },
          { name: 'EmailJS', glyph: 'EJ' }
        ]
      },
      {
        category: 'Databases',
        realTech: true,
        items: [
          { name: 'SQL', glyph: 'SQ' },
          { name: 'SQLite', glyph: 'SL' },
          { name: 'PostgreSQL', glyph: 'PG' }
        ]
      },
      {
        category: 'AI',
        realTech: true,
        items: [
          { name: 'OpenRouter AI', glyph: 'OR' },
          { name: 'Vision Models', glyph: 'VM' }
        ]
      },
      {
        category: 'Tools',
        realTech: true,
        items: [
          { name: 'Git', glyph: 'Gt' },
          { name: 'GitHub', glyph: 'GH' },
          { name: 'VS Code', glyph: 'VS' },
          { name: 'VS 2022', glyph: 'V2' },
          { name: 'Render', glyph: 'Rn' },
          { name: 'Power BI', glyph: 'PB' },
          { name: 'Tableau', glyph: 'Tb' },
          { name: 'MS Excel', glyph: 'XL' }
        ]
      },
      {
        category: 'CS Fundamentals',
        realTech: false,
        items: [
          { name: 'DSA', glyph: 'DS' },
          { name: 'OOP', glyph: 'OO' },
          { name: 'Data Analysis', glyph: 'DA' },
          { name: 'Problem Solving', glyph: 'PS' }
        ]
      }
    ],
    timeline: [
      {
        kind: 'internship',
        verified: true,
        role: 'Data Analytics Job Simulation (Forage)',
        org: 'Deloitte Australia',
        period: '21 Dec 2026',
        summary: 'Completed a Deloitte job simulation involving data analysis and forensic technology, created a data dashboard using Tableau, and used Excel to classify data and draw business conclusions.'
      },
      {
        kind: 'internship',
        verified: false,
        role: 'Web Development Intern',
        org: 'Codec Technology',
        period: '[FILL: dates]',
        summary: 'Hands-on internship on real-world frontend implementation.'
      },
      {
        kind: 'education',
        verified: true,
        current: true,
        role: 'B.Tech in Computer Science & Engineering',
        org: 'Gateway Institute of Engineering and Technology, Sonipat',
        period: '2023 – Present · Expected 2027',
        summary: 'Bachelor of Technology in Computer Science and Engineering · CGPA: 6.74 / 10.'
      }
    ],
    certifications: [
      {
        title: 'Data Analytics Job Simulation',
        issuer: 'Deloitte (Forage)',
        code: 'Verification: 6b1fe2feec54a042802e08e',
        fullCredential: 'Enrolment Code: 6b1fe3bdec54a042802e0329 | User Code: 6b1fe2feec54a042802e08e | Tasks: Data analysis, Forensic technology',
        date: '21 Dec 2026',
        preview: 'certificates/deloitte-data-analytics.png',
        file: 'certificates/deloitte-data-analytics.pdf',
        downloadName: 'Yogesh_Deloitte_Data_Analytics.pdf'
      },
      {
        title: 'Getting Started with Full Stack Java Development',
        issuer: 'Simplilearn SkillUp',
        code: 'Code: 10610714',
        date: '17 Aug 2026',
        preview: 'certificates/simplilearn-fullstack-java.png',
        file: 'certificates/simplilearn-fullstack-java.pdf',
        downloadName: 'Yogesh_Simplilearn_FullStack_Java.pdf'
      },
      {
        title: 'Chegg Certified Expert — Authoring PS Computer Science',
        issuer: 'Chegg',
        code: 'Serial: CheggIndia18367',
        date: '02 Nov 2025',
        preview: 'certificates/chegg-certified-expert.jpg',
        file: 'certificates/chegg-certified-expert.pdf',
        downloadName: 'Yogesh_Chegg_Certified_Expert.pdf'
      },
      {
        title: 'Working with Computers and Devices',
        issuer: 'LinkedIn Learning',
        code: 'ID: a3f43e...c21eb1a',
        fullCredential: 'Certificate ID: a3f43e627d46a673ce760e2c70ac9187f2d9f3e93b67a02f951e10247c21eb1a',
        date: '05 Nov 2024',
        preview: 'certificates/linkedin-computers-devices.jpg',
        file: 'certificates/linkedin-computers-devices.pdf',
        downloadName: 'Yogesh_LinkedIn_Computers_Devices.pdf'
      }
    ],
    footerCredit: 'Designed & Engineered by Yogesh Kumar · 2026'
  };

  /* =====================================================================
     UTILITIES & STATE
  ===================================================================== */
  const ACCENTS = {
    crimson: { hex: '#ff2e4c', rgb: [255, 46, 76], warm: [249, 115, 22], blue: [56, 189, 248] },
    cyan:    { hex: '#00f0ff', rgb: [0, 240, 255], warm: [125, 211, 252], blue: [129, 140, 248] },
    violet:  { hex: '#a855f7', rgb: [168, 85, 247], warm: [232, 121, 249], blue: [56, 189, 248] }
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const saveDataEnabled = Boolean(navigator.connection && navigator.connection.saveData);
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const isPlaceholder = (v) => typeof v === 'string' && v.trim().startsWith('[FILL');
  const getEmail = () => PROFILE.links.emailParts.join('@');

  const safeGet = (type, key) => {
    try { return (type === 'local' ? localStorage : sessionStorage).getItem(key); } catch (_) { return null; }
  };
  const safeSet = (type, key, val) => {
    try { (type === 'local' ? localStorage : sessionStorage).setItem(key, val); } catch (_) {}
  };

  let currentAccent = safeGet('local', 'yk-accent') || 'crimson';
  if (!ACCENTS[currentAccent]) currentAccent = 'crimson';
  document.documentElement.setAttribute('data-accent', currentAccent);

  let perfMode = safeGet('local', 'yk-perf') || 'auto';
  let resolvedPerfTier = 'full';
  const computePerfTier = () => {
    if (perfMode === 'lite') return 'lite';
    if (perfMode === 'full') return 'full';
    const lowCpu = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
    const lowMem = navigator.deviceMemory && navigator.deviceMemory <= 4;
    return (prefersReducedMotion || saveDataEnabled || lowCpu || lowMem) ? 'lite' : 'full';
  };
  resolvedPerfTier = computePerfTier();
  document.documentElement.setAttribute('data-perf', resolvedPerfTier);

  const toastEl = $('#toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2500);
  };

  const copyText = async (text, msg = 'Copied to clipboard') => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(msg);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(msg);
      return true;
    } catch (_) {
      showToast('Copy failed');
      return false;
    }
  };

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  /* Shared single rAF loop */
  const rafCallbacks = new Set();
  const registerRaf = (fn) => { rafCallbacks.add(fn); return () => rafCallbacks.delete(fn); };
  let rafId = 0;
  const tick = (now) => {
    rafCallbacks.forEach((fn) => fn(now));
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  /* Accent Switcher */
  const setAccent = (key, announce = false) => {
    if (!ACCENTS[key]) return;
    currentAccent = key;
    document.documentElement.setAttribute('data-accent', key);
    safeSet('local', 'yk-accent', key);
    $$('[data-accent-btn]').forEach((b) => b.classList.toggle('is-active', b.dataset.accentBtn === key));
    if (announce) showToast(`Theme switched: ${key.toUpperCase()}`);
  };
  setAccent(currentAccent, false);
  $$('[data-accent-btn]').forEach((b) => b.addEventListener('click', () => setAccent(b.dataset.accentBtn, true)));

  /* Tab Away Title */
  const baseTitle = document.title;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? PROFILE.tabAwayTitle : baseTitle;
  });

  /* Tap Ripple */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ripple]');
    if (!btn || prefersReducedMotion) return;
    const r = btn.getBoundingClientRect();
    const s = Math.max(r.width, r.height);
    const wave = el('span', 'tap-ripple');
    wave.style.width = `${s}px`;
    wave.style.height = `${s}px`;
    wave.style.left = `${e.clientX - r.left - s / 2}px`;
    wave.style.top = `${e.clientY - r.top - s / 2}px`;
    btn.appendChild(wave);
    setTimeout(() => wave.remove(), 460);
  });

  /* =====================================================================
     0. BOOT LOADER
  ===================================================================== */
  const initBoot = () => {
    const loader = $('#bootLoader');
    if (!loader) return;
    const seen = safeGet('session', 'yk-boot-v4');
    if (seen || prefersReducedMotion || saveDataEnabled) {
      loader.classList.add('is-done');
      loader.remove();
      return;
    }
    const lines = $$('.boot-line', loader);
    const fill = $('#bootFill');
    const maxMs = window.innerWidth < 768 ? 1100 : 1650;
    const start = performance.now();
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      safeSet('session', 'yk-boot-v4', '1');
      if (fill) fill.style.transform = 'scaleX(1)';
      lines.forEach((l) => l.classList.add('is-on'));
      loader.classList.add('is-done');
      setTimeout(() => loader.remove(), 480);
    };

    $('#bootSkip')?.addEventListener('click', finish);
    loader.addEventListener('click', finish);
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !done) finish(); }, { once: true });

    const step = (now) => {
      if (done) return;
      const p = Math.min(1, (now - start) / maxMs);
      if (fill) fill.style.transform = `scaleX(${p.toFixed(3)})`;
      if (p > 0.08) lines[0]?.classList.add('is-on');
      if (p > 0.42) lines[1]?.classList.add('is-on');
      if (p > 0.78) lines[2]?.classList.add('is-on');
      if (p >= 1) finish();
      else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  initBoot();

  /* =====================================================================
     1. GLOBAL NEURAL CONSTELLATION CANVAS (Full Viewport)
  ===================================================================== */
  const initParticles = () => {
    const canvas = $('#fxCanvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    let pts = [];

    const makeParticles = () => {
      const mobile = window.innerWidth < 768;
      const count = resolvedPerfTier === 'lite' ? (mobile ? 18 : 30) : (mobile ? 38 : 84);
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: 1.2 + Math.random() * 1.6,
        isBlue: Math.random() > 0.5
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, resolvedPerfTier === 'lite' ? 1 : (window.innerWidth < 768 ? 1.5 : 2));
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!pts.length) makeParticles();
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });
    window.addEventListener('pointerleave', () => { pointer.active = false; }, { passive: true });

    const maxDist = () => (window.innerWidth < 768 ? 92 : 124);

    registerRaf(() => {
      if (document.hidden || document.body.classList.contains('modal-open') || document.body.classList.contains('palette-open')) return;
      const ac = ACCENTS[currentAccent];
      const distLimit = maxDist();
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        if (pointer.active && resolvedPerfTier !== 'lite') {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < 150 && d > 1) {
            p.x -= (dx / d) * 0.45;
            p.y -= (dy / d) * 0.45;
          }
        }

        ctx.fillStyle = p.isBlue
          ? `rgba(${ac.blue[0]},${ac.blue[1]},${ac.blue[2]},0.65)`
          : `rgba(${ac.rgb[0]},${ac.rgb[1]},${ac.rgb[2]},0.68)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (resolvedPerfTier !== 'lite') {
          for (let j = i + 1; j < pts.length; j++) {
            const q = pts[j];
            const d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < distLimit) {
              const alpha = (1 - d / distLimit) * 0.22;
              ctx.strokeStyle = p.isBlue
                ? `rgba(${ac.blue[0]},${ac.blue[1]},${ac.blue[2]},${alpha.toFixed(3)})`
                : `rgba(${ac.rgb[0]},${ac.rgb[1]},${ac.rgb[2]},${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.85;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        }
      }
    });
  };
  initParticles();

  /* =====================================================================
     2. CUSTOM CURSOR & MAGNETIC BUTTONS (Pointer: Fine only)
  ===================================================================== */
  if (isFinePointer && !prefersReducedMotion) {
    document.body.classList.add('has-cursor');
    const dot = $('#cursorDot');
    const ring = $('#cursorRing');
    const label = $('#cursorRingLabel');
    let tx = -100, ty = -100, rx = -100, ry = -100;

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dot) dot.style.transform = `translate3d(${tx - 3}px, ${ty - 3}px, 0)`;

      const card = e.target.closest('.mission-card');
      const link = e.target.closest('a, button');
      if (card && !link) {
        ring?.classList.add('is-label');
        ring?.classList.remove('is-hover');
        if (label) label.textContent = 'VIEW';
      } else if (link) {
        ring?.classList.remove('is-label');
        ring?.classList.add('is-hover');
        if (label) label.textContent = '';
      } else {
        ring?.classList.remove('is-label', 'is-hover');
        if (label) label.textContent = '';
      }
    }, { passive: true });

    registerRaf(() => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      if (ring) {
        const size = ring.classList.contains('is-label') ? 34 : ring.classList.contains('is-hover') ? 24 : 17;
        ring.style.transform = `translate3d(${rx - size}px, ${ry - size}px, 0)`;
      }
    });

    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.16;
        const dy = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* =====================================================================
     3. CLOCK, SCROLL PROGRESS, SCROLL SPY & NAVBAR
  ===================================================================== */
  const clockEl = $('#istClock');
  const updateClock = () => {
    if (!clockEl || document.hidden) return;
    try {
      const s = new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      clockEl.textContent = `${s} IST`;
    } catch (_) {}
  };
  updateClock();
  setInterval(updateClock, 1000);

  const progressEl = $('#scrollProgress');
  const hudPctEl = $('#hudScrollPct');
  const navbar = $('#navbar');
  const timelineFill = $('#timelineFill');
  const timelineWrap = $('#timelineWrap');
  let lastY = window.scrollY;
  let scrollQueued = false;

  const onScrollFrame = () => {
    scrollQueued = false;
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, y / max));
    if (progressEl) progressEl.style.transform = `scaleX(${p.toFixed(4)})`;
    if (hudPctEl) hudPctEl.textContent = `${String(Math.round(p * 100)).padStart(2, '0')}%`;

    if (window.innerWidth < 1024 && navbar) {
      if (y > 90 && y - lastY > 12) navbar.classList.add('is-hidden');
      else if (lastY - y > 10 || y < 60) navbar.classList.remove('is-hidden');
    } else if (navbar) {
      navbar.classList.remove('is-hidden');
    }
    lastY = y;

    if (timelineFill && timelineWrap) {
      const r = timelineWrap.getBoundingClientRect();
      const tProg = Math.min(1, Math.max(0.08, (window.innerHeight * 0.72 - r.top) / Math.max(1, r.height)));
      timelineFill.style.transform = `scaleY(${tProg.toFixed(3)})`;
    }
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(onScrollFrame); }
  }, { passive: true });
  onScrollFrame();

  /* Scroll-spy + Sliding nav indicator */
  const navIndicator = $('#navIndicator');
  const moveNavIndicator = (activeLink) => {
    if (!navIndicator || !activeLink || window.innerWidth < 1024) return;
    navIndicator.style.width = `${activeLink.offsetWidth}px`;
    navIndicator.style.transform = `translate3d(${activeLink.offsetLeft}px, 0, 0)`;
  };
  const setActiveNav = (id) => {
    $$('.nav-link').forEach((a) => {
      const active = a.dataset.section === id;
      a.classList.toggle('is-active', active);
      if (active) moveNavIndicator(a);
    });
    $$('.nav-drawer-link').forEach((a) => {
      a.classList.toggle('is-active', a.dataset.section === id);
    });
    $$('.dock-item').forEach((a) => {
      const active = a.dataset.section === id;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  };
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActiveNav(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    PROFILE.sections.forEach((s) => { const node = document.getElementById(s.id); if (node) spy.observe(node); });
  }
  window.addEventListener('resize', () => {
    const active = $('.nav-link.is-active');
    if (active) moveNavIndicator(active);
  }, { passive: true });
  requestAnimationFrame(() => moveNavIndicator($('.nav-link.is-active')));

  /* Scroll Reveals */
  const revealObs = ('IntersectionObserver' in window)
    ? new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          revealObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 })
    : null;
  const observeReveals = () => {
    $$('.reveal').forEach((node) => {
      if (prefersReducedMotion || !revealObs) node.classList.add('is-in');
      else revealObs.observe(node);
    });
  };

  /* Logo 5x glitch Easter egg */
  let logoClicks = 0, logoReset = null;
  $('#logoBtn')?.addEventListener('click', () => {
    logoClicks++;
    clearTimeout(logoReset);
    logoReset = setTimeout(() => { logoClicks = 0; }, 1600);
    if (logoClicks >= 5) {
      logoClicks = 0;
      const hn = $('#heroName');
      hn?.classList.add('is-glitch');
      showToast('OVERDRIVE ENGAGED // YOGESH.OS');
      setTimeout(() => hn?.classList.remove('is-glitch'), 1200);
    }
  });

  /* Back to top */
  $('#backToTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));

  /* Responsive mobile/tablet nav drawer */
  const drawerBtn = $('#navDrawerBtn');
  const drawer = $('#navDrawer');
  const closeDrawer = () => {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    drawerBtn?.setAttribute('aria-expanded', 'false');
  };
  drawerBtn?.addEventListener('click', () => {
    if (!drawer) return;
    const open = drawer.hidden;
    drawer.hidden = !open;
    drawerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('.nav-drawer-link').forEach((a) => a.addEventListener('click', closeDrawer));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

  /* =====================================================================
     4. HERO: DECRYPT, TYPING, IDENTITY CARD, STATS, TL;DR, ABOUT/NOW
  ===================================================================== */
  const renderHero = () => {
    const avail = $('#heroAvailability');
    if (avail) avail.textContent = PROFILE.availability;
    const intro = $('#heroIntro');
    if (intro) intro.textContent = PROFILE.intro;

    // Name hover glitch
    const heroName = $('#heroName');
    if (heroName && isFinePointer) {
      heroName.addEventListener('pointerenter', () => heroName.classList.add('is-glitch'));
      heroName.addEventListener('pointerleave', () => heroName.classList.remove('is-glitch'));
    }

    // Decrypt effect on first load (<= 900ms)
    if (!prefersReducedMotion) {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&';
      $$('[data-name-word]').forEach((span) => {
        const target = span.dataset.nameWord;
        let frame = 0;
        const total = 18;
        const timer = setInterval(() => {
          frame++;
          const revealed = Math.floor((frame / total) * target.length);
          span.textContent = target.split('').map((ch, idx) =>
            idx < revealed ? ch : chars[Math.floor(Math.random() * chars.length)]
          ).join('');
          if (frame >= total) { span.textContent = target; clearInterval(timer); }
        }, 42);
      });
    }

    // Typing subtitle
    const typingEl = $('#typingRole');
    if (typingEl && !prefersReducedMotion) {
      let rIdx = 0, cIdx = PROFILE.roles[0].length, deleting = true;
      const loopType = () => {
        if (document.hidden) { setTimeout(loopType, 600); return; }
        const phrase = PROFILE.roles[rIdx];
        if (!deleting) {
          cIdx++;
          typingEl.textContent = phrase.slice(0, cIdx);
          if (cIdx >= phrase.length) { deleting = true; setTimeout(loopType, 1600); return; }
          setTimeout(loopType, 55);
        } else {
          cIdx--;
          typingEl.textContent = phrase.slice(0, cIdx);
          if (cIdx <= 0) { deleting = false; rIdx = (rIdx + 1) % PROFILE.roles.length; setTimeout(loopType, 260); return; }
          setTimeout(loopType, 32);
        }
      };
      setTimeout(loopType, 1700);
    }

    // Orbit chips
    const orbit = $('#heroOrbit');
    if (orbit) {
      orbit.innerHTML = '';
      PROFILE.orbitChips.forEach((label) => orbit.appendChild(el('span', 'orbit-chip', label)));
    }

    // Syntax-highlighted identity JSON
    const jsonEl = $('#identityJson');
    if (jsonEl) {
      const code = el('code');
      const entries = [
        ['role', `"${PROFILE.identityCard.role}"`],
        ['based_in', `"${PROFILE.identityCard.based_in}"`],
        ['institute', `"${PROFILE.identityCard.institute}"`],
        ['focus', `["${PROFILE.identityCard.focus.join('", "')}"]`],
        ['status', `"${PROFILE.identityCard.status}"`]
      ];
      const open = el('span', 'json-br', '{\n');
      code.appendChild(open);
      entries.forEach(([k, v], i) => {
        code.appendChild(document.createTextNode('  '));
        code.appendChild(el('span', 'json-key', `"${k}"`));
        code.appendChild(document.createTextNode(': '));
        code.appendChild(el('span', 'json-str', v));
        code.appendChild(document.createTextNode(i < entries.length - 1 ? ',\n' : '\n'));
      });
      code.appendChild(el('span', 'json-br', '}'));
      jsonEl.innerHTML = '';
      jsonEl.appendChild(code);
    }

    // 3D Tilt on Identity Card
    const card = $('#identityCard');
    if (card && isFinePointer && !prefersReducedMotion) {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        const ry = (px - 0.5) * 14;
        const rx = (0.5 - py) * 12;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    }

    // Real Tech count (unique excluding CS Fundamentals)
    const realTechSet = new Set();
    PROFILE.skills.filter((g) => g.realTech).forEach((g) => g.items.forEach((it) => realTechSet.add(it.name)));

    // Stats strip with animated counters
    const statsGrid = $('#statsStrip');
    if (statsGrid) {
      statsGrid.innerHTML = '';
      PROFILE.stats.forEach((s) => {
        const target = s.target === null ? realTechSet.size : s.target;
        const cardNode = el('div', 'stat-card hud-chamfer');
        const numNode = el('div', 'stat-num', prefersReducedMotion ? `${target}${s.suffix}` : `${s.start || 0}${s.suffix}`);
        cardNode.appendChild(numNode);
        cardNode.appendChild(el('div', 'stat-label', s.label));
        statsGrid.appendChild(cardNode);

        if (!prefersReducedMotion && 'IntersectionObserver' in window) {
          const io = new IntersectionObserver((ents) => {
            if (!ents[0].isIntersecting) return;
            io.disconnect();
            const startVal = s.start || 0;
            const t0 = performance.now();
            const dur = 1100;
            const stepCount = (now) => {
              const p = Math.min(1, (now - t0) / dur);
              const eased = 1 - Math.pow(1 - p, 3);
              const val = Math.round(startVal + (target - startVal) * eased);
              numNode.textContent = `${val}${s.suffix}`;
              if (p < 1) requestAnimationFrame(stepCount);
            };
            requestAnimationFrame(stepCount);
          }, { threshold: 0.3 });
          io.observe(cardNode);
        }
      });
    }

    // Recruiter TL;DR
    const tldr = $('#tldrBar');
    if (tldr) {
      tldr.innerHTML = '';
      const pairs = [
        ['ROLE', PROFILE.tldr.lookingFor],
        ['BASE', PROFILE.tldr.basedIn],
        ['AVAILABLE', PROFILE.tldr.availableFrom],
        ['STACK', PROFILE.tldr.coreStack]
      ];
      pairs.forEach(([k, v]) => {
        if (isPlaceholder(v)) return;
        const c = el('span', 'tldr-chip');
        c.appendChild(document.createTextNode(`${k}: `));
        c.appendChild(el('strong', '', v));
        tldr.appendChild(c);
      });
    }

    // About + Now
    const an = $('#aboutNowGrid');
    if (an) {
      an.innerHTML = '';
      const aboutP = el('div', 'info-panel hud-chamfer');
      aboutP.appendChild(el('div', 'info-panel-kicker', '// MISSION BRIEF'));
      aboutP.appendChild(el('p', '', PROFILE.about.story));

      const nowP = el('div', 'info-panel hud-chamfer');
      nowP.appendChild(el('div', 'info-panel-kicker', '// NOW TELEMETRY'));
      const r1 = el('div', 'now-row');
      r1.appendChild(el('span', 'now-key', 'BUILDING'));
      r1.appendChild(el('span', 'now-val', PROFILE.now.building));
      const r2 = el('div', 'now-row');
      r2.appendChild(el('span', 'now-key', 'LEARNING'));
      r2.appendChild(el('span', 'now-val', PROFILE.now.learning));
      nowP.append(r1, r2);
      an.append(aboutP, nowP);
    }

    // Launch terminal hero button
    $('#launchTerminalBtn')?.addEventListener('click', () => {
      document.getElementById('terminal')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      setTimeout(() => runTerminalCommand('help', true), 480);
    });
  };

  /* =====================================================================
     5. STICKY SCROLL-SCRUBBED DUAL-LIT 3D CRYSTAL CORE
  ===================================================================== */
  const initScrollyCore = () => {
    const showcase = $('#scrollyShowcase');
    const canvas = $('#scrollyCoreCanvas');
    const fillEl = $('#scrollyProgressFill');
    const frameEl = $('#scrollyFrameReadout');
    const overlays = $$('.scrolly-overlay[data-scrolly-beat]');
    if (!showcase || !canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cw = 0, ch = 0, inView = true, targetProg = 0, displayProg = 0;

    // 42-vertex / 80-face geodesic crystal
    const buildCrystal = () => {
      const phi = (1 + Math.sqrt(5)) / 2;
      const verts = [];
      const addV = (x, y, z) => {
        const l = Math.hypot(x, y, z) || 1;
        verts.push({ x: x / l, y: y / l, z: z / l });
        return verts.length - 1;
      };
      [
        [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
        [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
        [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
      ].forEach(([x, y, z]) => addV(x, y, z));

      const base = [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
      ];
      const cache = new Map();
      const mid = (a, b) => {
        const k = a < b ? `${a}_${b}` : `${b}_${a}`;
        if (cache.has(k)) return cache.get(k);
        const va = verts[a], vb = verts[b];
        const i = addV((va.x + vb.x) * 0.5, (va.y + vb.y) * 0.5, (va.z + vb.z) * 0.5);
        cache.set(k, i);
        return i;
      };
      const faces = [];
      base.forEach(([a, b, c]) => {
        const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
        faces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
      });
      return { verts, faces };
    };
    const crystal = buildCrystal();
    const streaks = Array.from({ length: 18 }, (_, i) => ({
      angle: (i / 18) * Math.PI * 2 + (i % 3) * 0.14,
      dist: 0.48 + (i % 5) * 0.12,
      len: 14 + (i % 4) * 10
    }));

    const resizeCore = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, resolvedPerfTier === 'lite' ? 1 : 1.75);
      cw = Math.max(1, r.width);
      ch = Math.max(1, r.height);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCore();
    window.addEventListener('resize', resizeCore, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; }, { rootMargin: '120px 0px' }).observe(showcase);
    }

    const updateOverlays = (p) => {
      const ranges = [[0.0, 0.28], [0.36, 0.64], [0.72, 1.0]];
      overlays.forEach((o, i) => {
        const [s, e] = ranges[i];
        let op = 0, ty = 0;
        if (i === 0 && p <= e) {
          op = p < 0.16 ? 1 : Math.max(0, 1 - (p - 0.16) / 0.12);
          ty = -(p / 0.28) * 22;
        } else if (i === 2 && p >= s) {
          op = p > 0.84 ? 1 : Math.max(0, (p - s) / 0.12);
          ty = ((1 - p) / 0.28) * 22;
        } else if (p >= s && p <= e) {
          const mid = (s + e) * 0.5;
          const half = (e - s) * 0.5;
          op = Math.min(1, Math.max(0, 1 - Math.abs(p - mid) / half) * 1.65);
          ty = ((mid - p) / half) * -22;
        }
        o.style.opacity = op.toFixed(3);
        o.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
      });
      if (fillEl) fillEl.style.transform = `scaleX(${Math.max(0.03, p).toFixed(3)})`;
      if (frameEl) frameEl.textContent = `FRAME ${String(Math.min(75, Math.max(1, Math.round(p * 74) + 1))).padStart(2, '0')}/75`;
    };

    registerRaf((now) => {
      if (document.hidden || !inView || document.body.classList.contains('modal-open') || document.body.classList.contains('palette-open')) return;
      const rect = showcase.getBoundingClientRect();
      const stickyH = showcase.firstElementChild ? showcase.firstElementChild.offsetHeight : window.innerHeight * 0.75;
      const span = Math.max(1, rect.height - stickyH - 48);
      targetProg = Math.min(1, Math.max(0, (72 - rect.top) / span));
      const vel = Math.abs(targetProg - displayProg);
      displayProg += (targetProg - displayProg) * 0.14;
      updateOverlays(displayProg);

      const ac = ACCENTS[currentAccent];
      const minDim = Math.min(cw, ch);
      const radius = minDim * (0.27 + displayProg * 0.13);
      const cx = cw * 0.5, cy = ch * 0.5;
      const rotY = displayProg * Math.PI * 2.4 + now * 0.00032;
      const rotX = 0.28 + Math.sin(displayProg * Math.PI) * 0.55 + displayProg * 0.45;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const explode = Math.sin(displayProg * Math.PI) * 0.14;

      ctx.clearRect(0, 0, cw, ch);

      const leftH = ctx.createRadialGradient(cx - radius * 0.85, cy, 4, cx - radius * 0.85, cy, radius * 1.9);
      leftH.addColorStop(0, `rgba(${ac.blue[0]},${ac.blue[1]},${ac.blue[2]},0.34)`);
      leftH.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = leftH;
      ctx.fillRect(0, 0, cw, ch);

      const rightH = ctx.createRadialGradient(cx + radius * 0.85, cy, 4, cx + radius * 0.85, cy, radius * 1.9);
      rightH.addColorStop(0, `rgba(${ac.rgb[0]},${ac.rgb[1]},${ac.rgb[2]},0.36)`);
      rightH.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rightH;
      ctx.fillRect(0, 0, cw, ch);

      if (resolvedPerfTier !== 'lite') {
        ctx.save();
        ctx.translate(cx, cy);
        const tickR = radius * 1.46;
        for (let t = 0; t < 36; t++) {
          const a = (t / 36) * Math.PI * 2 + rotY * 0.18;
          const maj = t % 3 === 0;
          ctx.strokeStyle = t % 2 === 0 ? ac.hex : `rgb(${ac.blue.join(',')})`;
          ctx.globalAlpha = maj ? 0.36 : 0.15;
          ctx.lineWidth = maj ? 1.5 : 1;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * tickR, Math.sin(a) * tickR);
          ctx.lineTo(Math.cos(a) * (tickR + (maj ? 11 : 5)), Math.sin(a) * (tickR + (maj ? 11 : 5)));
          ctx.stroke();
        }
        const boost = Math.min(28, vel * 380);
        streaks.forEach((s, idx) => {
          const d0 = minDim * s.dist;
          ctx.strokeStyle = idx % 2 === 0 ? `rgb(${ac.blue.join(',')})` : ac.hex;
          ctx.globalAlpha = 0.15 + Math.min(0.4, vel * 4.5);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(s.angle) * d0, Math.sin(s.angle) * d0);
          ctx.lineTo(Math.cos(s.angle) * (d0 + s.len + boost), Math.sin(s.angle) * (d0 + s.len + boost));
          ctx.stroke();
        });
        ctx.restore();
      }

      const coreR = radius * (0.58 + explode * 0.7);
      const cg = ctx.createRadialGradient(cx - coreR * 0.2, cy - coreR * 0.2, coreR * 0.08, cx, cy, coreR);
      cg.addColorStop(0, '#fff');
      cg.addColorStop(0.32, `rgba(${ac.warm.join(',')},0.9)`);
      cg.addColorStop(0.7, `rgba(${ac.rgb.join(',')},0.5)`);
      cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();

      const xf = crystal.verts.map((v) => {
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.x * sinY + v.z * cosY;
        return { x: x1, y: v.y * cosX - z1 * sinX, z: v.y * sinX + z1 * cosX };
      });

      const faces = [];
      for (let i = 0; i < crystal.faces.length; i++) {
        const [ia, ib, ic] = crystal.faces[i];
        const a = xf[ia], b = xf[ib], c = xf[ic];
        const cx3 = (a.x + b.x + c.x) / 3, cy3 = (a.y + b.y + c.y) / 3, cz3 = (a.z + b.z + c.z) / 3;
        const e1x = b.x - a.x, e1y = b.y - a.y, e1z = b.z - a.z;
        const e2x = c.x - a.x, e2y = c.y - a.y, e2z = c.z - a.z;
        let nx = e1y * e2z - e1z * e2y, ny = e1z * e2x - e1x * e2z, nz = e1x * e2y - e1y * e2x;
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl; ny /= nl; nz /= nl;
        if (nx * cx3 + ny * cy3 + nz * cz3 < 0) { nx = -nx; ny = -ny; nz = -nz; }
        if (nz < -0.14) continue;
        const ox = nx * explode, oy = ny * explode, oz = nz * explode;
        const proj = (v) => {
          const d = 2.85 / (2.85 - (v.z + oz) * 0.88);
          return { x: cx + (v.x + ox) * radius * d, y: cy + (v.y + oy) * radius * d };
        };
        faces.push({ z: cz3 + oz, nx, ny, nz, p0: proj(a), p1: proj(b), p2: proj(c) });
      }
      faces.sort((u, v) => u.z - v.z);

      for (let i = 0; i < faces.length; i++) {
        const f = faces[i];
        const bD = Math.max(0, f.nx * -0.85 + f.ny * -0.25 + f.nz * 0.46);
        const rD = Math.max(0, f.nx * 0.88 + f.ny * -0.16 + f.nz * 0.45);
        const rim = Math.pow(1 - Math.max(0, f.nz), 2.1);
        const bS = Math.pow(bD, 2.2), rS = Math.pow(rD, 2.2);
        const rr = Math.min(255, Math.round(10 + f.nz * 5 + ac.blue[0] * (bD * 0.2) + ac.rgb[0] * (rD * 0.6 + rS * 0.5) + ac.warm[0] * rS * rim * 0.6));
        const gg = Math.min(255, Math.round(12 + f.nz * 6 + ac.blue[1] * (bD * 0.62) + 80 * bS * rim + ac.rgb[1] * (rD * 0.42)));
        const bb = Math.min(255, Math.round(20 + f.nz * 10 + ac.blue[2] * (bD * 0.92 + bS * 0.65) + ac.rgb[2] * (rD * 0.4)));
        ctx.beginPath();
        ctx.moveTo(f.p0.x, f.p0.y);
        ctx.lineTo(f.p1.x, f.p1.y);
        ctx.lineTo(f.p2.x, f.p2.y);
        ctx.closePath();
        ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
        ctx.fill();
        ctx.strokeStyle = f.nx < 0
          ? `rgba(${ac.blue.join(',')},${(0.1 + rim * 0.35).toFixed(2)})`
          : `rgba(${ac.warm.join(',')},${(0.1 + rim * 0.35).toFixed(2)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      const drawOrbit = (rot, rxs, rys, spd, col, nodeCol) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        const rx = radius * rxs, ry = radius * rys;
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = 0.52;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        const t = now * spd + displayProg * Math.PI * 3.2;
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = nodeCol;
        ctx.beginPath();
        ctx.arc(Math.cos(t) * rx, Math.sin(t) * ry, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      drawOrbit(-0.42 + displayProg * 0.9, 1.34, 0.42, 0.0014, `rgb(${ac.blue.join(',')})`, '#e0f2fe');
      drawOrbit(0.54 - displayProg * 1.1, 1.44, 0.36, -0.0011, ac.hex, '#fff');
      ctx.globalAlpha = 1;
    });
  };

  /* =====================================================================
     6. MISSIONS BENTO GRID & MODAL
  ===================================================================== */
  const buildArt = (type) => {
    const wrap = el('div', 'mission-art');
    if (type === 'agriculture') {
      wrap.innerHTML = `
        <div class="art-scan-bar" aria-hidden="true"></div>
        <svg viewBox="0 0 360 150" aria-hidden="true">
          <defs>
            <pattern id="cropGrid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="360" height="150" fill="url(#cropGrid)"/>
          <g class="agri-reticle" stroke="var(--accent)" stroke-width="1.4" fill="none" opacity="0.85">
            <rect x="30" y="22" width="84" height="104" rx="4" stroke-dasharray="4 3"/>
            <path d="M30 36V22h14M100 22h14v14M30 112v14h14M100 126h14v-14" stroke-width="2.2"/>
            <rect x="132" y="30" width="82" height="86" rx="4" stroke-dasharray="4 3" opacity="0.7"/>
            <path d="M132 44V30h14M200 30h14v14M132 102v14h14M200 116h14v-14" stroke-width="2"/>
          </g>
          <g class="agri-sprout" fill="none" stroke="#22c55e" stroke-width="1.8" opacity="0.9">
            <path d="M72 106V64M72 84c-14 0-20-12-16-22 10 2 18 10 16 22zM72 74c14 0 20-12 16-22-10 2-18 10-16 22z"/>
            <path d="M173 102V64M173 80c-12 0-18-10-14-18 9 2 16 8 14 18z"/>
          </g>
          <g font-family="JetBrains Mono, monospace" font-size="12" fill="#a1a1aa">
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
          <path class="otp-shield" d="M88 30l24 9v18c0 16-10 29-24 35-14-6-24-19-24-35V39l24-9z" fill="rgba(var(--accent-rgb),0.14)" stroke="var(--accent)" stroke-width="1.8"/>
          <g font-family="JetBrains Mono, monospace" font-size="12" fill="#fafafa" text-anchor="middle">
            <rect x="142" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/>
            <text class="otp-digit" x="153" y="42">4</text>
            <rect x="168" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/>
            <text class="otp-digit" x="179" y="42">8</text>
            <rect x="194" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/>
            <text class="otp-digit" x="205" y="42">2</text>
            <rect x="220" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/>
            <text class="otp-digit" x="231" y="42">9</text>
          </g>
          <text x="144" y="76" font-family="JetBrains Mono, monospace" font-size="12" fill="#a1a1aa">OTP + RBAC</text>
          <text x="144" y="96" font-family="JetBrains Mono, monospace" font-size="12" fill="#fafafa">3 ROLES</text>
        </svg>`;
    } else if (type === 'stayhub') {
      wrap.innerHTML = `
        <svg viewBox="0 0 260 126" aria-hidden="true">
          <path class="stayhub-draw" d="M36 62L92 22l56 40v44H36V62z" fill="rgba(var(--accent-rgb),0.12)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>
          <rect class="stayhub-draw" x="80" y="74" width="24" height="32" rx="2" fill="none" stroke="#fafafa" stroke-width="1.8"/>
          <rect class="stayhub-window" x="52" y="64" width="16" height="16" rx="2" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
          <rect class="stayhub-window stayhub-window--alt" x="116" y="64" width="16" height="16" rx="2" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="164" y="56" font-family="JetBrains Mono, monospace" font-size="12" fill="#a1a1aa">LISTINGS</text>
          <text x="164" y="78" font-family="JetBrains Mono, monospace" font-size="12" fill="#fafafa">NODE + SQL</text>
        </svg>`;
    } else {
      wrap.innerHTML = `
        <div class="art-scan-bar art-scan-bar--subtle" aria-hidden="true"></div>
        <svg viewBox="0 0 260 126" aria-hidden="true">
          <rect class="placeholder-frame" x="26" y="24" width="208" height="78" rx="8" fill="rgba(var(--accent-rgb),0.09)" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4"/>
          <text x="130" y="58" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#fafafa">NEXT BUILD SLOT</text>
          <text x="130" y="80" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#a1a1aa">POWER BI / SQL</text>
        </svg>`;
    }
    return wrap;
  };

  const renderMissions = () => {
    const grid = $('#missionsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    PROFILE.projects.forEach((p) => {
      const cls = p.featured ? 'mission-card mission-card--featured reveal' : 'mission-card reveal';
      const card = el('article', cls);

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });

      const top = el('div', 'mission-top');
      top.appendChild(el('span', 'mission-tag', p.tag));
      if (p.status) {
        const st = el('span', p.isPlaceholderBuild ? 'mission-status mission-status--build' : 'mission-status');
        if (!p.isPlaceholderBuild) st.appendChild(el('span', 'live-dot'));
        st.appendChild(document.createTextNode(p.status));
        top.appendChild(st);
      }

      card.append(top, buildArt(p.artType));
      card.appendChild(el('h3', 'mission-title', p.title));
      card.appendChild(el('p', 'mission-desc', p.description));

      const pills = el('div', 'pill-row');
      p.tech.slice(0, 6).forEach((t) => pills.appendChild(el('span', 'tech-pill', t)));
      (p.featureTags || []).slice(0, 3).forEach((f) => pills.appendChild(el('span', 'tech-pill tech-pill--feat', f)));
      card.appendChild(pills);

      const acts = el('div', 'mission-actions');
      const inspect = el('button', 'btn btn--glass btn--inspect', 'INSPECT DOSSIER');
      inspect.type = 'button';
      inspect.addEventListener('click', () => openProjectModal(p));
      acts.appendChild(inspect);

      if (!isPlaceholder(p.liveUrl)) {
        const liveA = el('a', 'mission-icon-btn mission-icon-btn--live');
        liveA.href = p.liveUrl;
        liveA.target = '_blank';
        liveA.rel = 'noopener noreferrer';
        liveA.setAttribute('aria-label', `Open live demo of ${p.title}`);
        liveA.appendChild(el('span', 'live-dot'));
        liveA.appendChild(document.createTextNode('LIVE'));
        acts.appendChild(liveA);
      }
      if (!isPlaceholder(p.repoUrl)) {
        const ghA = el('a', 'mission-icon-btn');
        ghA.href = p.repoUrl;
        ghA.target = '_blank';
        ghA.rel = 'noopener noreferrer';
        ghA.setAttribute('aria-label', `View GitHub repository for ${p.title}`);
        ghA.textContent = 'CODE';
        acts.appendChild(ghA);
      }
      card.appendChild(acts);
      grid.appendChild(card);
    });
  };

  /* Modal helpers */
  let activeModal = null;
  const closeModal = (modalEl) => {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    activeModal = null;
    document.body.classList.remove('modal-open', 'palette-open');
  };
  const openModal = (modalEl, isPalette = false) => {
    modalEl.hidden = false;
    activeModal = modalEl;
    document.body.classList.add(isPalette ? 'palette-open' : 'modal-open');
  };

  const openProjectModal = (p) => {
    const m = $('#projectModal');
    const body = $('#modalBody');
    if (!m || !body) return;
    $('#modalTag').textContent = p.tag.toUpperCase();
    $('#modalTitle').textContent = p.title;
    body.innerHTML = '';

    if (p.honestBadge) {
      body.appendChild(el('div', 'mission-tag', p.honestBadge));
    }
    if (p.simulatedNote) {
      body.appendChild(el('p', 'mono', `NOTE: ${p.simulatedNote}`));
    }
    if (p.hostedOnRender) {
      body.appendChild(el('p', 'mono', 'Free-tier hosting: first load may take up to a minute.'));
    }

    const cg = el('div', 'case-grid');
    [['PROBLEM', p.problem], ['SOLUTION', p.solution], ['MY ROLE', p.role], ['RESULT', p.result]].forEach(([k, v]) => {
      if (!v) return;
      const box = el('div', 'case-box');
      box.appendChild(el('h4', '', k));
      box.appendChild(el('p', '', v));
      cg.appendChild(box);
    });
    if (cg.children.length) body.appendChild(cg);

    if (p.diagram && p.diagram.length) {
      const diag = el('div', 'arch-diagram');
      p.diagram.forEach((n, i) => {
        const box = el('div', 'arch-node');
        box.appendChild(el('strong', '', n.label));
        box.appendChild(el('span', '', n.sub));
        diag.appendChild(box);
        if (i < p.diagram.length - 1) diag.appendChild(el('span', 'arch-arrow', '→'));
      });
      body.appendChild(diag);
    }

    if (p.hasCropDemo) {
      const demo = el('div', 'crop-demo');
      demo.appendChild(el('span', 'mono', 'SIMULATED DEMO // CROP VISION PIPELINE'));
      const runBtn = el('button', 'btn btn--primary', 'RUN SIMULATED SCAN');
      runBtn.type = 'button';
      const out = el('div', 'crop-demo-out', 'Ready to run sample leaf scan...');
      runBtn.addEventListener('click', () => {
        out.textContent = 'Scanning sample input → FastAPI pipeline → Vision model → Localized insights ready (SIMULATED).';
      });
      demo.append(runBtn, out);
      body.appendChild(demo);
    }

    if (p.features && p.features.length) {
      const ul = el('div', 'case-box');
      ul.appendChild(el('h4', '', 'KEY CAPABILITIES'));
      p.features.forEach((f) => ul.appendChild(el('p', '', `• ${f}`)));
      body.appendChild(ul);
    }

    const linksRow = el('div', 'mission-actions');
    if (!isPlaceholder(p.liveUrl)) {
      const a = el('a', 'btn btn--primary btn--inspect', 'OPEN LIVE');
      a.href = p.liveUrl; a.target = '_blank'; a.rel = 'noopener noreferrer';
      linksRow.appendChild(a);
    }
    if (!isPlaceholder(p.repoUrl)) {
      const a = el('a', 'btn btn--glass btn--inspect', 'VIEW GITHUB');
      a.href = p.repoUrl; a.target = '_blank'; a.rel = 'noopener noreferrer';
      linksRow.appendChild(a);
    }
    if (linksRow.children.length) body.appendChild(linksRow);

    openModal(m);
  };
  $('#modalClose')?.addEventListener('click', () => closeModal($('#projectModal')));
  $('#projectModal')?.addEventListener('click', (e) => { if (e.target.id === 'projectModal') closeModal($('#projectModal')); });

  /* =====================================================================
     7. ARSENAL (FILTER TABS, POPOVER, MARQUEE)
  ===================================================================== */
  const popover = $('#skillPopover');
  let activePopoverBtn = null;
  const hidePopover = () => { if (popover) popover.hidden = true; activePopoverBtn = null; };
  const findUsedIn = (name) => {
    const low = name.toLowerCase();
    return PROFILE.projects
      .filter((p) => p.tech.some((t) => t.toLowerCase().includes(low) || low.includes(t.toLowerCase())))
      .map((p) => p.title);
  };
  const showSkillPopover = (btn, name) => {
    if (!popover) return;
    const used = findUsedIn(name);
    popover.textContent = used.length ? `Used in: ${used.join(', ')}` : `${name} — core arsenal skill`;
    popover.hidden = false;
    const r = btn.getBoundingClientRect();
    popover.style.left = `${Math.min(window.innerWidth - 270, Math.max(12, r.left))}px`;
    popover.style.top = `${Math.max(12, r.top - 48)}px`;
    activePopoverBtn = btn;
  };
  document.addEventListener('click', (e) => { if (activePopoverBtn && !e.target.closest('.skill-orb')) hidePopover(); });
  window.addEventListener('scroll', hidePopover, { passive: true });

  const renderArsenal = () => {
    const tabsWrap = $('#arsenalTabs');
    const stage = $('#arsenalGrid');
    const marquee = $('#marqueeTrack');
    const tabInd = $('#tabIndicator');
    if (!tabsWrap || !stage) return;

    const cats = ['All', ...PROFILE.skills.map((g) => g.category)];
    const moveTabInd = (btn) => {
      if (!tabInd || !btn) return;
      tabInd.style.width = `${btn.offsetWidth}px`;
      tabInd.style.transform = `translate3d(${btn.offsetLeft - 5}px, 0, 0)`;
    };

    const drawGrid = (cat) => {
      stage.innerHTML = '';
      const groups = cat === 'All' ? PROFILE.skills : PROFILE.skills.filter((g) => g.category === cat);
      groups.forEach((g) => {
        const wrap = el('div', 'arsenal-group');
        if (cat === 'All') wrap.appendChild(el('div', 'arsenal-group-title', g.category));
        const grid = el('div', 'arsenal-grid');
        let orbCounter = 0;
        g.items.forEach((it) => {
          const b = el('button', 'skill-orb');
          b.type = 'button';
          b.style.setProperty('--orb-delay', `${-((orbCounter++ % 7) * 0.55).toFixed(2)}s`);
          const sphere = el('span', 'orb-sphere');
          sphere.appendChild(el('span', 'orb-glyph', it.glyph));
          const lbl = el('span', 'orb-label', it.name);
          b.append(sphere, lbl);
          if (it.learning) b.appendChild(el('span', 'orb-tag', 'LEARNING'));
          b.addEventListener('click', (e) => { e.stopPropagation(); showSkillPopover(b, it.name); });
          if (isFinePointer) {
            b.addEventListener('pointerenter', () => showSkillPopover(b, it.name));
            b.addEventListener('pointerleave', hidePopover);
          }
          grid.appendChild(b);
        });
        wrap.appendChild(grid);
        stage.appendChild(wrap);
      });
    };

    cats.forEach((cat, idx) => {
      const btn = el('button', `arsenal-tab${idx === 0 ? ' is-active' : ''}`, cat);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      btn.addEventListener('click', () => {
        $$('.arsenal-tab', tabsWrap).forEach((t) => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        moveTabInd(btn);
        drawGrid(cat);
      });
      tabsWrap.appendChild(btn);
    });
    drawGrid('All');
    requestAnimationFrame(() => moveTabInd($('.arsenal-tab.is-active', tabsWrap)));

    if (marquee) {
      const allNames = PROFILE.skills.flatMap((g) => g.items.map((i) => i.name));
      [...allNames, ...allNames].forEach((n) => marquee.appendChild(el('span', 'marquee-item', n)));
    }
  };

  /* =====================================================================
     8. JOURNEY, CERTIFICATIONS VAULT & GITHUB TELEMETRY
  ===================================================================== */
  const renderJourney = () => {
    const list = $('#timelineList');
    if (list) {
      list.innerHTML = '';
      PROFILE.timeline.filter((item) => item.verified && !isPlaceholder(item.period)).forEach((item) => {
        const card = el('article', 'tl-item hud-chamfer reveal');
        card.appendChild(el('span', 'tl-node'));
        const head = el('div', 'tl-head');
        head.appendChild(el('span', 'tl-period', item.period));
        if (item.current) {
          const b = el('span', 'tl-badge');
          b.appendChild(el('span', 'live-dot'));
          b.appendChild(document.createTextNode('CURRENT'));
          head.appendChild(b);
        }
        card.append(head, el('h3', 'tl-role', item.role), el('div', 'tl-org', item.org), el('p', 'tl-summary', item.summary));
        list.appendChild(card);
      });
    }

    const certsGrid = $('#certsGrid');
    if (certsGrid) {
      certsGrid.innerHTML = '';
      const countEl = $('#certsCount');
      if (countEl) countEl.textContent = `${String(PROFILE.certifications.length).padStart(2, '0')} VERIFIED`;
      PROFILE.certifications.forEach((c) => {
        const card = el('article', 'cert-card');
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        });

        const issuerColor = /deloitte/i.test(c.issuer) ? '#86bc25'
          : /simplilearn/i.test(c.issuer) ? '#f59e0b'
            : /chegg/i.test(c.issuer) ? '#ff6600'
              : '#0a66c2';

        const thumbBtn = el('button', 'cert-thumb-btn');
        thumbBtn.type = 'button';
        thumbBtn.setAttribute('aria-label', `Preview ${c.title}`);
        const vBadge = el('span', 'cert-verified-pill', '✓ VERIFIED');
        const img = document.createElement('img');
        img.src = c.preview;
        img.alt = `${c.title} certificate`;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('error', () => {
          img.replaceWith(el('span', 'mono', `${c.issuer} // CERTIFICATE PREVIEW`));
        }, { once: true });
        thumbBtn.append(vBadge, img);
        thumbBtn.addEventListener('click', () => openCertModal(c));

        const body = el('div', 'cert-body');
        const headRow = el('div', 'cert-head-row');
        const issuerEl = el('div', 'cert-issuer');
        const dot = el('span', 'cert-issuer-dot');
        dot.style.setProperty('--issuer-color', issuerColor);
        issuerEl.append(dot, document.createTextNode(c.issuer));
        headRow.append(issuerEl, el('span', 'cert-date', c.date));

        body.append(
          headRow,
          el('h4', 'cert-title', c.title),
          el('div', 'cert-code-box', c.code)
        );
        const acts = el('div', 'cert-actions');
        const vBtn = el('button', 'cert-btn', 'VIEW CERT');
        vBtn.type = 'button';
        vBtn.addEventListener('click', () => openCertModal(c));
        const dBtn = el('a', 'cert-btn cert-btn--dl', 'DOWNLOAD PDF');
        dBtn.href = c.file;
        dBtn.download = c.downloadName;
        acts.append(vBtn, dBtn);
        body.appendChild(acts);
        card.append(thumbBtn, body);
        certsGrid.appendChild(card);
      });
    }
  };

  const openCertModal = (c) => {
    const m = $('#certModal');
    const body = $('#certModalBody');
    if (!m || !body) return;
    $('#certModalIssuer').textContent = `${c.issuer} · ${c.date}`;
    $('#certModalTitle').textContent = c.title;
    body.innerHTML = '';
    const img = document.createElement('img');
    img.src = c.preview;
    img.alt = c.title;
    img.style.width = '100%';
    img.style.border = '1px solid var(--border-subtle)';
    body.appendChild(img);
    body.appendChild(el('p', 'mono', c.fullCredential || c.code));
    const dl = el('a', 'btn btn--primary btn--full', 'DOWNLOAD CERTIFICATE PDF');
    dl.href = c.file; dl.download = c.downloadName;
    body.appendChild(dl);
    openModal(m);
  };
  $('#certModalClose')?.addEventListener('click', () => closeModal($('#certModal')));
  $('#certModal')?.addEventListener('click', (e) => { if (e.target.id === 'certModal') closeModal($('#certModal')); });

  const loadGitHub = () => {
    const body = $('#githubBody');
    if (!body) return;
    const renderStats = (repos, stars, followers, lang) => {
      body.innerHTML = '';
      [[repos, 'Public Repos'], [stars, 'Stars'], [followers, 'Followers'], [lang, 'Top Focus']].forEach(([v, l]) => {
        const box = el('div', 'gh-stat');
        box.append(el('span', 'gh-val', String(v)), el('span', 'gh-lbl', l));
        body.appendChild(box);
      });
    };
    const cached = safeGet('session', 'yk-gh-v4');
    if (cached) {
      try { const d = JSON.parse(cached); renderStats(d.repos, d.stars, d.followers, d.lang); return; } catch (_) {}
    }
    Promise.all([
      fetch('https://api.github.com/users/yogesh000v').then((r) => r.ok ? r.json() : null),
      fetch('https://api.github.com/users/yogesh000v/repos?per_page=30&sort=updated').then((r) => r.ok ? r.json() : null)
    ]).then(([u, repos]) => {
      if (!u) return;
      const starSum = Array.isArray(repos) ? repos.reduce((s, r) => s + (r.stargazers_count || 0), 0) : 0;
      const data = { repos: u.public_repos ?? '—', stars: starSum, followers: u.followers ?? 0, lang: 'Python / JS' };
      safeSet('session', 'yk-gh-v4', JSON.stringify(data));
      renderStats(data.repos, data.stars, data.followers, data.lang);
    }).catch(() => {});
  };

  /* =====================================================================
     9. INTERACTIVE TERMINAL (XSS-Safe via textContent)
  ===================================================================== */
  const termOut = $('#termOutput');
  const termIn = $('#termInput');
  const termWin = $('#termWindow');
  const history = [];
  let histIdx = 0;
  let matrixTimer = null;

  const appendLine = (text, cls = '') => {
    if (!termOut) return;
    const div = el('div', cls, text);
    termOut.appendChild(div);
    termOut.scrollTop = termOut.scrollHeight;
  };

  const stopMatrix = () => {
    clearInterval(matrixTimer);
    matrixTimer = null;
    const c = $('#matrixCanvas');
    if (c) c.classList.remove('is-on');
  };

  const startMatrix = () => {
    const c = $('#matrixCanvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    c.width = termWin.clientWidth || 600;
    c.height = termWin.clientHeight || 380;
    c.classList.add('is-on');
    const cols = Math.floor(c.width / 16);
    const drops = Array(cols).fill(1);
    const ac = ACCENTS[currentAccent].hex;
    let ticks = 0;
    clearInterval(matrixTimer);
    matrixTimer = setInterval(() => {
      ticks++;
      ctx.fillStyle = 'rgba(4,6,11,0.12)';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = ac;
      ctx.font = '14px JetBrains Mono, monospace';
      drops.forEach((y, i) => {
        ctx.fillText(String.fromCharCode(0x30A0 + Math.random() * 96), i * 16, y * 16);
        if (y * 16 > c.height && Math.random() > 0.96) drops[i] = 0;
        drops[i]++;
      });
      if (ticks > 90) stopMatrix();
    }, 48);
  };

  const CMD_LIST = ['help', 'about', 'skills', 'projects', 'contact', 'resume', 'github', 'linkedin', 'neofetch', 'whoami', 'ls', 'date', 'history', 'theme', 'matrix', 'clear'];

  const runTerminalCommand = (raw, quiet = false) => {
    const cmd = raw.trim();
    if (!cmd) return;
    if (!quiet) history.push(cmd);
    histIdx = history.length;
    appendLine(`visitor@yogesh.os:~$ ${cmd}`, 't-cmd');
    const parts = cmd.toLowerCase().split(/\s+/);
    const base = parts[0];

    switch (base) {
      case 'help':
        appendLine('Available commands:', 't-key');
        appendLine('  about     skills    projects   contact');
        appendLine('  resume    github    linkedin   neofetch');
        appendLine('  whoami    ls        date       history');
        appendLine('  matrix    clear     theme [crimson|cyan|violet]');
        break;
      case 'about':
        appendLine(`${PROFILE.name} — ${PROFILE.roles[0]}`, 't-ok');
        appendLine(PROFILE.about.story, 't-muted');
        break;
      case 'skills':
        PROFILE.skills.forEach((g) => appendLine(`${g.category.padEnd(16)} : ${g.items.map((i) => i.name).join(', ')}`));
        break;
      case 'projects':
        PROFILE.projects.filter((p) => !p.isPlaceholderBuild).forEach((p, i) => {
          appendLine(`[0${i + 1}] ${p.title} — ${p.tag}`, 't-key');
        });
        break;
      case 'contact':
        appendLine(`Email    : ${getEmail()}`);
        appendLine(`GitHub   : ${PROFILE.links.githubDisplay}`);
        appendLine(`LinkedIn : ${PROFILE.links.linkedinDisplay}`);
        appendLine(`Phone    : ${PROFILE.links.phoneMasked}`);
        break;
      case 'resume':
        appendLine('Opening Yogesh_Kumar_Resume.pdf...', 't-ok');
        window.open(PROFILE.links.resume, '_blank', 'noopener');
        break;
      case 'github':
        appendLine(PROFILE.links.github, 't-key');
        break;
      case 'linkedin':
        appendLine(PROFILE.links.linkedin, 't-key');
        break;
      case 'whoami':
        appendLine('visitor@yogesh.os (recruiter_clearance: LEVEL_MAX)', 't-ok');
        break;
      case 'ls':
        appendLine('overview/  missions/  arsenal/  journey/  certs/  resume.pdf');
        break;
      case 'date':
        appendLine(new Date().toString());
        break;
      case 'history':
        appendLine(history.length ? history.join('\n') : '(empty)', 't-muted');
        break;
      case 'theme':
        if (ACCENTS[parts[1]]) { setAccent(parts[1], true); appendLine(`Theme set to ${parts[1]}`, 't-ok'); }
        else appendLine('Usage: theme crimson | cyan | violet', 't-muted');
        break;
      case 'neofetch':
        appendLine(' __  __  __ __ ', 't-cmd');
        appendLine(' \\ \\/ / | |/ /   YOGESH.OS v4.0', 't-key');
        appendLine('  \\  /  |   <    OS: Web Neural Deck', 't-key');
        appendLine('  / /   | .  \\   EDU: B.Tech CSE \'27 (6.74)', 't-key');
        appendLine(' /_/    |_|\\_\\   LOC: Haryana, India', 't-key');
        break;
      case 'matrix':
        appendLine('Initializing matrix rain (Esc or wait 4.5s to stop)...', 't-ok');
        startMatrix();
        break;
      case 'sudo':
        if (cmd.toLowerCase() === 'sudo hire yogesh') {
          appendLine('ACCESS GRANTED. Initiating offer letter protocol...', 't-ok');
          fireConfetti();
        } else appendLine('Permission denied: try `sudo hire yogesh`', 't-muted');
        break;
      case 'clear':
        if (termOut) termOut.innerHTML = '';
        break;
      default: {
        const hint = CMD_LIST.find((c) => c.startsWith(base[0]));
        appendLine(`command not found: ${base}${hint ? ` — did you mean \`${hint}\`?` : ''}`, 't-muted');
      }
    }
  };

  const initTerminal = () => {
    const chips = $('#termChips');
    if (chips) {
      ['help', 'about', 'skills', 'projects', 'contact', 'resume', 'github', 'linkedin', 'neofetch', 'matrix', 'clear'].forEach((cmd) => {
        const b = el('button', 'term-chip', cmd);
        b.type = 'button';
        b.addEventListener('click', () => runTerminalCommand(cmd));
        chips.appendChild(b);
      });
    }
    termIn?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        runTerminalCommand(termIn.value);
        termIn.value = '';
      } else if (e.key === 'ArrowUp' && histIdx > 0) {
        e.preventDefault(); histIdx--; termIn.value = history[histIdx] || '';
      } else if (e.key === 'ArrowDown') {
        e.preventDefault(); histIdx = Math.min(history.length, histIdx + 1); termIn.value = history[histIdx] || '';
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const match = CMD_LIST.find((c) => c.startsWith(termIn.value.toLowerCase()));
        if (match) termIn.value = match;
      } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        if (termOut) termOut.innerHTML = '';
      }
    });
    $('#termPrevBtn')?.addEventListener('click', () => { if (histIdx > 0) { histIdx--; termIn.value = history[histIdx] || ''; } });
    $('#termNextBtn')?.addEventListener('click', () => { histIdx = Math.min(history.length, histIdx + 1); termIn.value = history[histIdx] || ''; });
    $('#termTabBtn')?.addEventListener('click', () => {
      const m = CMD_LIST.find((c) => c.startsWith(termIn.value.toLowerCase()));
      if (m) termIn.value = m;
    });
    $('#termCollapseBtn')?.addEventListener('click', () => termWin?.classList.toggle('is-collapsed'));
    $('#termExpandBtn')?.addEventListener('click', () => termWin?.classList.toggle('is-fullscreen'));
    $('#termCloseFs')?.addEventListener('click', () => termWin?.classList.remove('is-fullscreen'));

    // Auto demo on first view
    if (termWin && 'IntersectionObserver' in window) {
      let ran = false;
      const io = new IntersectionObserver((ents) => {
        if (!ents[0].isIntersecting || ran) return;
        ran = true;
        io.disconnect();
        runTerminalCommand('help', true);
      }, { threshold: 0.25 });
      io.observe(termWin);
    }
  };

  /* =====================================================================
     10. CONTACT, CONFETTI & COMMAND PALETTE
  ===================================================================== */
  const fireConfetti = () => {
    const c = $('#confettiCanvas');
    if (!c || prefersReducedMotion) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    const ac = ACCENTS[currentAccent].hex;
    const colors = [ac, '#38bdf8', '#fafafa', '#facc15'];
    const n = window.innerWidth < 768 ? 50 : 90;
    const pieces = Array.from({ length: n }, () => ({
      x: c.width * 0.5,
      y: c.height * 0.58,
      vx: (Math.random() - 0.5) * 14,
      vy: -6 - Math.random() * 10,
      s: 4 + Math.random() * 5,
      col: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));
    const anim = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.life -= 0.018;
        if (p.life > 0) {
          alive = true;
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.col;
          ctx.fillRect(p.x, p.y, p.s, p.s);
        }
      });
      if (alive) requestAnimationFrame(anim);
      else ctx.clearRect(0, 0, c.width, c.height);
    };
    requestAnimationFrame(anim);
  };

  const initContact = () => {
    const openRow = $('#openToRow');
    if (openRow) {
      PROFILE.openTo.forEach((r) => openRow.appendChild(el('span', 'open-chip', r)));
    }
    const list = $('#channelList');
    if (list) {
      const email = getEmail();
      const emailBtn = el('button', 'channel-btn');
      emailBtn.type = 'button';
      emailBtn.append(el('span', '', 'Copy Email'), el('span', 'mono channel-meta', email));
      emailBtn.addEventListener('click', () => copyText(email, 'Email copied to clipboard'));
      list.prepend(emailBtn);

      const phoneBtn = el('button', 'channel-btn');
      phoneBtn.type = 'button';
      const pMeta = el('span', 'mono channel-meta', PROFILE.links.phoneMasked);
      phoneBtn.append(el('span', '', 'Phone (Protected)'), pMeta);
      phoneBtn.addEventListener('click', () => showToast(`Masked for privacy: ${PROFILE.links.phoneMasked}`));
      list.appendChild(phoneBtn);

      const shareBtn = el('button', 'channel-btn');
      shareBtn.type = 'button';
      shareBtn.append(el('span', '', 'Share Portfolio'), el('span', 'mono channel-meta', 'LINK'));
      shareBtn.addEventListener('click', async () => {
        if (navigator.share) {
          try { await navigator.share({ title: document.title, url: PROFILE.site.url }); return; } catch (_) {}
        }
        copyText(PROFILE.site.url, 'Portfolio link copied');
      });
      list.appendChild(shareBtn);
    }

    const form = $('#contactForm');
    const status = $('#formStatus');
    let lastSubmit = 0;
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if ($('#contactWebsite')?.value) return;
      const now = Date.now();
      if (now - lastSubmit < 30000) {
        status.textContent = 'Please wait a moment before sending again.';
        return;
      }
      const name = $('#contactName').value.trim();
      const email = $('#contactEmail').value.trim();
      const msg = $('#contactMessage').value.trim();
      let ok = true;
      $('#errName').textContent = name.length < 2 ? 'Enter your name.' : '';
      if (name.length < 2) ok = false;
      $('#errEmail').textContent = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Enter a valid email.' : '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ok = false;
      $('#errMessage').textContent = msg.length < 10 ? 'Message must be at least 10 characters.' : '';
      if (msg.length < 10) ok = false;
      if (!ok) {
        form.classList.remove('is-shake');
        void form.offsetWidth;
        form.classList.add('is-shake');
        return;
      }
      lastSubmit = now;
      fireConfetti();
      const mailto = `mailto:${getEmail()}?subject=${encodeURIComponent(`Portfolio Inquiry from ${name}`)}&body=${encodeURIComponent(`${msg}\n\nReply to: ${email}`)}`;
      status.textContent = 'Form relay not configured — opening your email app (nothing was sent automatically).';
      showToast('Opening mail client...');
      setTimeout(() => { window.location.href = mailto; }, 550);
    });
  };

  /* Command Palette */
  const initPalette = () => {
    const m = $('#paletteModal');
    const inp = $('#paletteInput');
    const list = $('#paletteList');
    if (!m || !inp || !list) return;

    const actions = [
      ...PROFILE.sections.map((s) => ({ label: `Jump to ${s.label}`, meta: 'SECTION', run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }) })),
      { label: 'Download Resume PDF', meta: 'PDF', run: () => window.open(PROFILE.links.resume, '_blank', 'noopener') },
      { label: 'Open GitHub Profile', meta: 'LINK', run: () => window.open(PROFILE.links.github, '_blank', 'noopener') },
      { label: 'Open LinkedIn (in/yogesh000v)', meta: 'LINK', run: () => window.open(PROFILE.links.linkedin, '_blank', 'noopener') },
      { label: 'Theme: Plasma Crimson', meta: 'THEME', run: () => setAccent('crimson', true) },
      { label: 'Theme: Quantum Cyan', meta: 'THEME', run: () => setAccent('cyan', true) },
      { label: 'Theme: Hyper Violet', meta: 'THEME', run: () => setAccent('violet', true) },
      { label: 'Performance: Auto', meta: 'PERF', run: () => { perfMode = 'auto'; safeSet('local', 'yk-perf', 'auto'); resolvedPerfTier = computePerfTier(); document.documentElement.setAttribute('data-perf', resolvedPerfTier); showToast('Performance: AUTO'); } },
      { label: 'Performance: Lite', meta: 'PERF', run: () => { perfMode = 'lite'; safeSet('local', 'yk-perf', 'lite'); resolvedPerfTier = 'lite'; document.documentElement.setAttribute('data-perf', 'lite'); showToast('Performance: LITE'); } },
      { label: 'Performance: Full', meta: 'PERF', run: () => { perfMode = 'full'; safeSet('local', 'yk-perf', 'full'); resolvedPerfTier = 'full'; document.documentElement.setAttribute('data-perf', 'full'); showToast('Performance: FULL'); } }
    ];

    const renderList = (q = '') => {
      list.innerHTML = '';
      const ql = q.toLowerCase();
      actions.filter((a) => a.label.toLowerCase().includes(ql)).forEach((a) => {
        const li = document.createElement('li');
        const b = el('button', 'palette-item');
        b.type = 'button';
        b.append(el('span', '', a.label), el('span', 'mono', a.meta));
        b.addEventListener('click', () => { closeModal(m); a.run(); });
        li.appendChild(b);
        list.appendChild(li);
      });
    };
    const open = () => { renderList(''); inp.value = ''; openModal(m, true); setTimeout(() => inp.focus(), 40); };
    $('#cmdBtn')?.addEventListener('click', open);
    $('#paletteClose')?.addEventListener('click', () => closeModal(m));
    m.addEventListener('click', (e) => { if (e.target === m) closeModal(m); });
    inp.addEventListener('input', () => renderList(inp.value));

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
      else if (e.key === 'Escape') {
        stopMatrix();
        if (activeModal) closeModal(activeModal);
        termWin?.classList.remove('is-fullscreen');
      }
    });
  };

  /* Keyboard dock hiding on mobile */
  if (window.visualViewport) {
    const baseH = window.visualViewport.height;
    window.visualViewport.addEventListener('resize', () => {
      document.body.classList.toggle('kb-open', window.visualViewport.height < baseH * 0.78);
    }, { passive: true });
  }

  /* Service Worker */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  }

  /* =====================================================================
     11. INTERACTIVE CURSOR-PHYSICS 3D TECH BALLS ("MY TECHSTACK")
  ===================================================================== */
  const initTechBalls = () => {
    const stage = $('#techBallsStage');
    const canvas = $('#techBallsCanvas');
    const tooltip = $('#techBallsTooltip');
    if (!stage || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = {
      'JS': ['#facc15', '#111827'],
      'Py': ['#3b82f6', '#fef08a'],
      'FA': ['#0d9488', '#ffffff'],
      'Rc': ['#38bdf8', '#082f49'],
      'SQ': ['#0284c7', '#ffffff'],
      'PG': ['#336791', '#ffffff'],
      'SL': ['#0ea5e9', '#ffffff'],
      'Nd': ['#22c55e', '#052e16'],
      'Ex': ['#1e293b', '#f8fafc'],
      'C+': ['#2563eb', '#ffffff'],
      'C#': ['#7c3aed', '#ffffff'],
      'Jv': ['#ea580c', '#ffffff'],
      'H5': ['#f97316', '#ffffff'],
      'C3': ['#2563eb', '#ffffff'],
      '.N': ['#6d28d9', '#ffffff'],
      'AP': ['#06b6d4', '#083344'],
      'EJ': ['#ef4444', '#ffffff'],
      'OR': ['#ec4899', '#ffffff'],
      'VM': ['#14b8a6', '#ffffff'],
      'Gt': ['#f05032', '#ffffff'],
      'GH': ['#0f172a', '#ffffff'],
      'VS': ['#007acc', '#ffffff'],
      'PB': ['#f59e0b', '#1c1917'],
      'Tb': ['#e11d48', '#ffffff'],
      'XL': ['#16a34a', '#ffffff'],
      'Rn': ['#4338ca', '#ffffff']
    };

    const items = [];
    const seen = new Set();
    PROFILE.skills.filter((g) => g.realTech).forEach((g) => {
      g.items.forEach((it) => {
        if (seen.has(it.name)) return;
        seen.add(it.name);
        items.push(it);
      });
    });

    let cw = 0, ch = 0, inView = true;
    const pointer = { x: -999, y: -999, active: false, r: 24 };
    let balls = [];

    const makeBalls = () => {
      const mobile = cw < 560;
      const baseR = mobile ? 30 : 42;
      const cx = cw * 0.5;
      const cy = ch * 0.58;
      balls = items.map((it, i) => {
        const angle = (i / items.length) * Math.PI * 2;
        const spread = mobile ? 105 : 220;
        const r = baseR + (i % 4 === 0 ? 7 : i % 3 === 0 ? -3 : 2);
        const [bg, fg] = palette[it.glyph] || ['#38bdf8', '#ffffff'];
        const shortLabel = it.name
          .replace('JavaScript', 'JS')
          .replace('PostgreSQL', 'Postgres')
          .replace('OpenRouter AI', 'OpenRouter')
          .replace('Vision Models', 'Vision AI')
          .replace('REST APIs', 'REST API')
          .replace('MS Excel', 'Excel')
          .replace('VS 2022', 'VS 2022');
        return {
          name: it.name,
          label: shortLabel,
          glyph: it.glyph,
          bg,
          fg,
          r,
          x: cx + Math.cos(angle) * spread * (0.45 + Math.random() * 0.55),
          y: cy + Math.sin(angle) * (spread * 0.42) * (0.5 + Math.random() * 0.5),
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.2,
          rot: (Math.random() - 0.5) * 0.55,
          vrot: (Math.random() - 0.5) * 0.012
        };
      });
    };

    const resize = () => {
      const r = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, resolvedPerfTier === 'lite' ? 1 : 2);
      cw = Math.max(1, r.width);
      ch = Math.max(1, r.height);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!balls.length) makeBalls();
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const setPointer = (clientX, clientY) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = clientX - r.left;
      pointer.y = clientY - r.top;
      pointer.active = true;
    };
    canvas.addEventListener('pointermove', (e) => setPointer(e.clientX, e.clientY), { passive: true });
    canvas.addEventListener('pointerdown', (e) => {
      setPointer(e.clientX, e.clientY);
      const hit = balls.find((b) => Math.hypot(pointer.x - b.x, pointer.y - b.y) <= b.r + 4);
      if (hit && tooltip) {
        const used = findUsedIn(hit.name);
        tooltip.textContent = used.length ? `${hit.name} · Used in ${used[0]}` : hit.name;
        tooltip.hidden = false;
      }
    }, { passive: true });
    canvas.addEventListener('pointerleave', () => { pointer.active = false; }, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; }, { rootMargin: '120px 0px' }).observe(stage);
    }

    registerRaf(() => {
      if (document.hidden || !inView) return;
      ctx.clearRect(0, 0, cw, ch);

      const cx = cw * 0.5;
      const cy = ch * 0.58;
      let hovered = null;

      // Physics step
      if (!prefersReducedMotion) {
        for (let i = 0; i < balls.length; i++) {
          const b = balls[i];
          // Soft horizontal cluster pull so balls bunch like a wide cloud
          b.vx += (cx - b.x) * 0.00075;
          b.vy += (cy - b.y) * 0.00145;

          // Cursor collider push
          if (pointer.active) {
            const dx = b.x - pointer.x;
            const dy = b.y - pointer.y;
            const d = Math.hypot(dx, dy) || 0.001;
            const minD = b.r + pointer.r + 18;
            if (d < minD) {
              const force = ((minD - d) / minD) * 2.1;
              b.vx += (dx / d) * force;
              b.vy += (dy / d) * force;
              b.vrot += (dx * 0.0008);
            }
            if (d < b.r + 4) hovered = b;
          }

          b.vx *= 0.962;
          b.vy *= 0.962;
          b.vrot *= 0.96;
          b.x += b.vx;
          b.y += b.vy;
          b.rot += b.vrot + b.vx * 0.004;

          // Wall bounds
          if (b.x - b.r < 12) { b.x = b.r + 12; b.vx = Math.abs(b.vx) * 0.72; }
          if (b.x + b.r > cw - 12) { b.x = cw - b.r - 12; b.vx = -Math.abs(b.vx) * 0.72; }
          if (b.y - b.r < 68) { b.y = b.r + 68; b.vy = Math.abs(b.vy) * 0.65; }
          if (b.y + b.r > ch - 28) { b.y = ch - b.r - 28; b.vy = -Math.abs(b.vy) * 0.68; }
        }

        // Ball-to-ball elastic collisions (2 passes for crisp stacking)
        for (let pass = 0; pass < 2; pass++) {
          for (let i = 0; i < balls.length; i++) {
            for (let j = i + 1; j < balls.length; j++) {
              const a = balls[i];
              const b = balls[j];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const dist = Math.hypot(dx, dy) || 0.001;
              const minDist = a.r + b.r + 2;
              if (dist < minDist) {
                const overlap = (minDist - dist) * 0.5;
                const nx = dx / dist;
                const ny = dy / dist;
                a.x -= nx * overlap;
                a.y -= ny * overlap;
                b.x += nx * overlap;
                b.y += ny * overlap;

                const dvx = b.vx - a.vx;
                const dvy = b.vy - a.vy;
                const rel = dvx * nx + dvy * ny;
                if (rel < 0) {
                  const imp = rel * 0.58;
                  a.vx += imp * nx;
                  a.vy += imp * ny;
                  b.vx -= imp * nx;
                  b.vy -= imp * ny;
                  a.vrot -= imp * 0.004;
                  b.vrot += imp * 0.004;
                }
              }
            }
          }
        }
      }

      if (tooltip && pointer.active) {
        if (hovered) {
          const used = findUsedIn(hovered.name);
          tooltip.textContent = used.length ? `${hovered.name} · Used in ${used[0]}` : hovered.name;
          tooltip.hidden = false;
        }
      }

      // Draw glossy 3D pearl-white spheres
      for (let i = 0; i < balls.length; i++) {
        const b = balls[i];
        ctx.save();
        ctx.translate(b.x, b.y);

        // Drop shadow
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath();
        ctx.ellipse(3, b.r * 0.85, b.r * 0.72, b.r * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pearl white 3D sphere shading
        const g = ctx.createRadialGradient(-b.r * 0.34, -b.r * 0.36, b.r * 0.08, 0, 0, b.r);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.56, '#eef2f6');
        g.addColorStop(0.86, '#cbd5e1');
        g.addColorStop(1, '#94a3b8');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.fill();

        // Clip rotated colored brand sticker on sphere
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, b.r - 1, 0, Math.PI * 2);
        ctx.clip();
        ctx.rotate(b.rot);

        const s = b.r * 1.28;
        ctx.fillStyle = b.bg;
        ctx.beginPath();
        ctx.roundRect(-s * 0.62, -b.r * 0.34, s * 1.24, b.r * 0.68, 8);
        ctx.fill();

        const lbl = b.label || b.glyph;
        const fSize = lbl.length >= 9 ? b.r * 0.27 : lbl.length >= 6 ? b.r * 0.32 : b.r * 0.42;
        ctx.fillStyle = b.fg;
        ctx.font = `700 ${Math.round(fSize)}px "Space Grotesk", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lbl, 0, 1);
        ctx.restore();

        // Top-left glossy highlight over sticker
        const spec = ctx.createRadialGradient(-b.r * 0.32, -b.r * 0.34, 1, -b.r * 0.32, -b.r * 0.34, b.r * 0.6);
        spec.addColorStop(0, 'rgba(255,255,255,0.62)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec;
        ctx.beginPath();
        ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // Draw purple/accent cursor collider ball (just like Image 1!)
      if (pointer.active) {
        const cg = ctx.createRadialGradient(pointer.x - 6, pointer.y - 7, 2, pointer.x, pointer.y, pointer.r);
        cg.addColorStop(0, '#c084fc');
        cg.addColorStop(0.55, '#6d28d9');
        cg.addColorStop(1, '#2e1065');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, pointer.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(216,180,254,0.65)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    });
  };

  const initCapAccordion = () => {
    const cards = $$('#capAccordion .cap-card');
    if (cards.length) {
      cards.forEach((card) => {
        const btn = $('.cap-trigger', card);
        btn?.addEventListener('click', () => {
          const willOpen = !card.classList.contains('is-open');
          cards.forEach((c) => {
            c.classList.remove('is-open');
            $('.cap-trigger', c)?.setAttribute('aria-expanded', 'false');
          });
          if (willOpen) {
            card.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });
    }

    // Alive cursor-tracking 3D tilt on developer character
    const charBox = $('#charVisual');
    const charImg = charBox ? $('.char-img', charBox) : null;
    if (charBox && charImg && isFinePointer && !prefersReducedMotion) {
      charBox.addEventListener('pointermove', (e) => {
        const r = charBox.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        charImg.style.animation = 'none';
        charImg.style.transform = `perspective(900px) rotateY(${(px * 14).toFixed(2)}deg) rotateX(${(-py * 10).toFixed(2)}deg) translate3d(${(px * 10).toFixed(1)}px, ${(py * 8).toFixed(1)}px, 0)`;
      });
      charBox.addEventListener('pointerleave', () => {
        charImg.style.transform = '';
        charImg.style.animation = '';
      });
    }
  };

  /* Boot Render */
  renderHero();
  initCapAccordion();
  renderMissions();
  renderArsenal();
  initTechBalls();
  renderJourney();
  initTerminal();
  initContact();
  initPalette();
  initScrollyCore();
  loadGitHub();
  observeReveals();
})();
