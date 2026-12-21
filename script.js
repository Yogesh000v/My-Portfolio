(() => {
  'use strict';

  /* =====================================================================
     SINGLE SOURCE OF TRUTH: EDIT ALL PORTFOLIO CONTENT HERE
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
      story: 'B.Tech Computer Science & Engineering student (Class of 2027) focused on building full-stack web applications, REST APIs, and data-driven tools. Experienced across Python (FastAPI), JavaScript, SQL/PostgreSQL, and responsive interfaces through full-stack projects and shipped builds.',
      photo: '[FILL: /assets/profile.webp]'
    },
    now: {
      building: 'Full-stack AI & role-based web applications',
      learning: 'React.js architecture, SQL analytics & system design'
    },
    codingProfiles: [
      { label: 'GitHub', handle: 'github.com/yogesh000v', url: 'https://github.com/yogesh000v' },
      { label: 'LinkedIn', handle: 'in/yogesh000v', url: 'https://www.linkedin.com/in/yogesh000v' },
      { label: 'LeetCode', handle: '[FILL: LeetCode]', url: '[FILL: LeetCode URL]' },
      { label: 'HackerRank', handle: '[FILL: HackerRank]', url: '[FILL: HackerRank URL]' }
    ],
    recommendation: {
      quote: '[FILL: mentor quote]',
      author: '[FILL: mentor name]',
      role: '[FILL: mentor role]'
    },
    links: {
      github: 'https://github.com/yogesh000v',
      githubDisplay: 'github.com/yogesh000v',
      emailParts: ['yogesh000v', 'gmail.com'],
      phoneMasked: '+91 90xxxxxxxx',
      whatsapp: '[FILL: wa.me link]',
      resume: 'Yogesh_Kumar_Resume.pdf?v=39',
      linkedin: 'https://www.linkedin.com/in/yogesh000v',
      linkedinDisplay: 'in/yogesh000v'
    },
    emailjs: {
      serviceId: '[FILL: EmailJS serviceId]',
      templateId: '[FILL: EmailJS templateId]',
      publicKey: '[FILL: EmailJS publicKey]'
    },
    analytics: {
      provider: '[FILL: plausible|umami]',
      src: '[FILL: analytics script src]',
      domain: '[FILL: analytics domain]'
    },
    openTo: [
      'Full-Stack Developer',
      'Backend / FastAPI',
      'Data Analytics',
      'Internships',
      '[FILL: additional role]'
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
        demoModeConfirmed: true,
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
        shots: [],
        video: '[FILL: 90s walkthrough URL]',
        features: [
          'Crop recommendation, plant disease scanning across 38 crops, 3-zone irrigation control, and produce marketplace',
          'FastAPI backend with 50+ REST API endpoints, SQLite/PostgreSQL support, hashed passwords, and TOTP 2FA for admins',
          'Integrated Open-Meteo API for live weather and vision AI models for image-based crop disease analysis',
          '9 language options (including Hindi and Punjabi) and a sensor dashboard with simulated-data fallback'
        ],
        artType: 'agriculture',
        diagram: {
          nodes: [
            { label: 'Browser', sub: 'Crop Scan UI' },
            { label: 'FastAPI', sub: '50+ Endpoints' },
            { label: 'Vision & Weather', sub: 'AI + Open-Meteo' },
            { label: 'Browser', sub: '9-Lang Insights' }
          ]
        },
        liveUrl: 'https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/',
        repoUrl: 'https://github.com/Yogesh000v/Ai-smart-Agriculture-Assistant'
      },
      {
        id: 'ems',
        featured: false,
        hostedOnRender: false,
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
        shots: [],
        video: '[FILL: 90s walkthrough URL]',
        features: [
          '4 modules: dashboard, employees, departments, and login history with full CRUD operations',
          'Email OTP verification via EmailJS and role-based access control for Admin, HR, and Employee',
          'Search, filtering, CSV export, dark/light themes, and client-side data persistence'
        ],
        artType: 'ems',
        diagram: {
          nodes: [
            { label: 'Portal UI', sub: '4 Modules' },
            { label: 'EmailJS', sub: 'OTP Verify' },
            { label: 'RBAC', sub: 'Admin/HR/Staff' },
            { label: 'Records', sub: 'CRUD & CSV' }
          ]
        },
        liveUrl: 'https://yogesh000v.github.io/staffroom000v/',
        repoUrl: 'https://github.com/Yogesh000v/staffroom000v'
      },
      {
        id: 'stayhub',
        featured: false,
        hostedOnRender: false,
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
        shots: [],
        features: [
          'Property rental and listing platform experience',
          'Responsive UI with structured navigation',
          'Collaborative architecture backed by Node.js and SQL'
        ],
        artType: 'stayhub',
        diagram: {
          nodes: [
            { label: 'Client UI', sub: 'Responsive' },
            { label: 'Node.js', sub: 'App Server' },
            { label: 'SQL', sub: 'Listing Store' },
            { label: 'Client UI', sub: 'Property Feed' }
          ]
        },
        liveUrl: '[FILL: Live URL]',
        repoUrl: '[FILL: GitHub repo]'
      },
      {
        id: 'data-build',
        featured: false,
        isPlaceholderBuild: true,
        title: '[FILL: Power BI or SQL project]',
        tag: 'Data / Analytics',
        status: 'NEXT BUILD',
        description: 'Dedicated slot queued for an upcoming Power BI dashboard or SQL analytics case study.',
        tech: ['Power BI', 'SQL', 'MS Excel'],
        featureTags: [],
        shots: [],
        features: [],
        artType: 'data',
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
        summary: 'Bachelor of Technology in Computer Science and Engineering.'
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
        fileType: 'pdf',
        downloadName: 'Yogesh_Deloitte_Data_Analytics.pdf'
      },
      {
        title: 'Getting Started with Full Stack Java Development',
        issuer: 'Simplilearn SkillUp',
        code: 'Code: 10610714',
        date: '17 Aug 2026',
        preview: 'certificates/simplilearn-fullstack-java.png',
        file: 'certificates/simplilearn-fullstack-java.pdf',
        fileType: 'pdf',
        downloadName: 'Yogesh_Simplilearn_FullStack_Java.pdf'
      },
      {
        title: 'Chegg Certified Expert — Authoring PS Computer Science',
        issuer: 'Chegg',
        code: 'Serial: CheggIndia18367',
        date: '02 Nov 2025',
        preview: 'certificates/chegg-certified-expert.jpg',
        file: 'certificates/chegg-certified-expert.pdf',
        fileType: 'pdf',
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
        fileType: 'pdf',
        downloadName: 'Yogesh_LinkedIn_Computers_Devices.pdf'
      }
    ],
    footerCredit: 'Designed & Engineered by Yogesh Kumar · 2026'
  };

  /* =====================================================================
     CORE UTILITIES & STATE
  ===================================================================== */
  const ACCENTS = {
    crimson: '#ef4444',
    cyan: '#06b6d4',
    violet: '#8b5cf6'
  };
  let currentAccentKey = 'crimson';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const saveDataEnabled = Boolean(navigator.connection && navigator.connection.saveData);

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const isPlaceholder = (val) => typeof val === 'string' && val.trim().startsWith('[FILL');
  const getEmail = () => PROFILE.links.emailParts.join('@');

  const safeStorageGet = (storeType, key) => {
    try {
      const store = storeType === 'local' ? window.localStorage : window.sessionStorage;
      return store ? store.getItem(key) : null;
    } catch (_) {
      return null;
    }
  };

  const safeStorageSet = (storeType, key, val) => {
    try {
      const store = storeType === 'local' ? window.localStorage : window.sessionStorage;
      if (store) store.setItem(key, val);
    } catch (_) {}
  };

  async function safeCopyText(text) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return Boolean(ok);
    } catch (_) {
      return false;
    }
  }

  function triggerHaptic(ms = 8) {
    if (isIOS || prefersReducedMotion) return;
    try {
      if (typeof navigator.vibrate === 'function') navigator.vibrate(ms);
    } catch (_) {}
  }

  const scheduleIdle = (cb) => {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(cb, { timeout: 300 });
    } else {
      setTimeout(cb, 45);
    }
  };

  // Performance Tiers: 'auto' | 'lite' | 'full'
  let perfModePref = safeStorageGet('local', 'yk_perf_mode') || 'auto';
  const detectHardwareLite = () => {
    if (prefersReducedMotion || saveDataEnabled) return true;
    const cores = navigator.hardwareConcurrency;
    const mem = navigator.deviceMemory;
    if (typeof cores === 'number' && cores <= 4) return true;
    if (typeof mem === 'number' && mem <= 4) return true;
    return false;
  };
  let resolvedPerfTier = perfModePref === 'auto' ? (detectHardwareLite() ? 'lite' : 'full') : perfModePref;
  document.documentElement.dataset.perf = resolvedPerfTier;
  const perfListeners = new Set();

  function setPerfMode(mode, persist = true) {
    if (!['auto', 'lite', 'full'].includes(mode)) return perfModePref;
    perfModePref = mode;
    if (persist) safeStorageSet('local', 'yk_perf_mode', mode);
    resolvedPerfTier = mode === 'auto' ? (detectHardwareLite() ? 'lite' : 'full') : mode;
    document.documentElement.dataset.perf = resolvedPerfTier;
    perfListeners.forEach((fn) => fn(resolvedPerfTier));
    return perfModePref;
  }

  function startFrameRateGuard() {
    if (perfModePref !== 'auto' || resolvedPerfTier === 'lite' || prefersReducedMotion) return;
    let frames = 0;
    let start = performance.now();
    const sample = (now) => {
      if (document.hidden) {
        start = now;
        frames = 0;
        requestAnimationFrame(sample);
        return;
      }
      frames++;
      if (frames >= 60) {
        const avgFps = 60000 / Math.max(now - start, 1);
        if (avgFps < 50 && perfModePref === 'auto') {
          resolvedPerfTier = 'lite';
          document.documentElement.dataset.perf = 'lite';
          perfListeners.forEach((fn) => fn('lite'));
        }
        return;
      }
      requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  }

  // History Stack for Mobile Sheets / Modals (Android Back / iOS Swipe-back)
  const sheetHandlers = new Map();
  const activeSheetStack = [];

  function pushSheetHistory(id, onPopClose) {
    sheetHandlers.set(id, onPopClose);
    if (!activeSheetStack.includes(id)) activeSheetStack.push(id);
    try {
      if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState({ ykSheet: id }, '');
      }
    } catch (_) {}
  }

  function popSheetHistory(id) {
    const idx = activeSheetStack.lastIndexOf(id);
    if (idx !== -1) activeSheetStack.splice(idx, 1);
    try {
      if (window.history && window.history.state && window.history.state.ykSheet === id) {
        window.history.back();
      }
    } catch (_) {}
  }

  window.addEventListener('popstate', () => {
    const topId = activeSheetStack.pop();
    if (topId) {
      const fn = sheetHandlers.get(topId);
      if (fn) fn(true);
    }
  });

  // iOS-safe Body Scroll Lock (preserves exact scrollY without page jump)
  let savedLockScrollY = 0;
  let scrollLockCount = 0;

  function lockBodyScroll(cls = 'modal-open') {
    document.body.classList.add(cls);
    if (scrollLockCount === 0) {
      savedLockScrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${savedLockScrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
    }
    scrollLockCount++;
  }

  function unlockBodyScroll(cls = 'modal-open') {
    document.body.classList.remove(cls);
    scrollLockCount = Math.max(0, scrollLockCount - 1);
    if (scrollLockCount === 0) {
      const y = savedLockScrollY;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      window.scrollTo({ top: y, behavior: 'auto' });
    }
  }

  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('is-visible'), 2500);
  }

  const ACCENT_TOKENS = {
    crimson: { hex: '#ef4444', hover: '#dc2626', soft: 'rgba(239, 68, 68, 0.16)', glow: 'rgba(239, 68, 68, 0.36)', border: 'rgba(239, 68, 68, 0.25)', strong: 'rgba(239, 68, 68, 0.52)' },
    cyan: { hex: '#06b6d4', hover: '#0891b2', soft: 'rgba(6, 182, 212, 0.16)', glow: 'rgba(6, 182, 212, 0.36)', border: 'rgba(6, 182, 212, 0.25)', strong: 'rgba(6, 182, 212, 0.52)' },
    violet: { hex: '#8b5cf6', hover: '#7c3aed', soft: 'rgba(139, 92, 246, 0.16)', glow: 'rgba(139, 92, 246, 0.36)', border: 'rgba(139, 92, 246, 0.25)', strong: 'rgba(139, 92, 246, 0.52)' }
  };

  function setAccent(name) {
    const key = String(name || '').toLowerCase();
    const tok = ACCENT_TOKENS[key];
    if (!tok) return false;
    currentAccentKey = key;
    const root = document.documentElement.style;
    root.setProperty('--accent', tok.hex);
    root.setProperty('--accent-hover', tok.hover);
    root.setProperty('--accent-soft', tok.soft);
    root.setProperty('--accent-glow', tok.glow);
    root.setProperty('--border', tok.border);
    root.setProperty('--border-strong', tok.strong);
    showToast(`Accent switched to ${key.toUpperCase()}`);
    return true;
  }

  async function handleResumeDownload(e) {
    const path = PROFILE.links.resume;
    if (isPlaceholder(path)) {
      if (e) e.preventDefault();
      showToast('Resume PDF path is not configured yet.');
      return;
    }
    const triggerDownload = () => {
      const a = document.createElement('a');
      a.href = path;
      a.download = 'Yogesh_Kumar_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
    };
    if (window.location.protocol.startsWith('http')) {
      if (e) e.preventDefault();
      try {
        const res = await fetch(path, { method: 'HEAD' });
        if (!res.ok) {
          showToast('Resume PDF not found yet — add Yogesh_Kumar_Resume.pdf.');
          return;
        }
        triggerDownload();
      } catch (_) {
        showToast('Resume PDF unavailable.');
      }
    } else if (!e) {
      triggerDownload();
    }
  }

  function computeRealTechCount() {
    const set = new Set();
    PROFILE.skills.forEach((group) => {
      if (!group.realTech) return;
      group.items.forEach((item) => set.add(item.name));
    });
    return set.size;
  }

  function computeSkillUsageMap() {
    const map = new Map();
    const aliases = {
      'HTML5': ['HTML', 'HTML5'],
      'CSS3': ['CSS', 'CSS3'],
      'Vision Models': ['Vision AI', 'Vision Models'],
      'VS 2022': ['Visual Studio 2022']
    };
    PROFILE.skills.forEach((g) => {
      g.items.forEach((item) => {
        const keys = aliases[item.name] || [item.name];
        const matched = PROFILE.projects
          .filter((p) => !p.isPlaceholderBuild && p.tech.some((t) => keys.includes(t)))
          .map((p) => p.title.split('–')[0].trim());
        if (matched.length > 0) map.set(item.name, matched);
      });
    });
    return map;
  }

  /* =====================================================================
     ONE SHARED REQUESTANIMATIONFRAME LOOP
  ===================================================================== */
  const rafTasks = new Set();
  let rafRunning = false;

  function runSharedRaf(now) {
    if (rafTasks.size === 0) {
      rafRunning = false;
      return;
    }
    rafTasks.forEach((fn) => fn(now));
    requestAnimationFrame(runSharedRaf);
  }

  function registerRaf(fn) {
    rafTasks.add(fn);
    if (!rafRunning) {
      rafRunning = true;
      requestAnimationFrame(runSharedRaf);
    }
  }

  function unregisterRaf(fn) {
    rafTasks.delete(fn);
  }

  /* =====================================================================
     OPTIONAL ANALYTICS (ONLY WHEN CONFIGURED)
  ===================================================================== */
  function initOptionalAnalytics() {
    const a = PROFILE.analytics;
    if (!a || isPlaceholder(a.src) || isPlaceholder(a.domain) || !a.src) return;
    const s = document.createElement('script');
    s.defer = true;
    s.src = a.src;
    if (a.provider === 'plausible') s.dataset.domain = a.domain;
    if (a.provider === 'umami') s.dataset.websiteId = a.domain;
    document.head.appendChild(s);
  }

  /* =====================================================================
     RENDER ALL SECTIONS FROM PROFILE
  ===================================================================== */
  function renderNavigation() {
    $('#navMonogram').textContent = PROFILE.monogram;
    $('#navAvailability').textContent = PROFILE.availability;

    const navLinks = $('#navLinks');
    const mobileDock = $('#mobileDock');
    const icons = {
      overview: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
      missions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
      arsenal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      journey: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="5" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="19" r="2.5"/><line x1="12" y1="7.5" x2="12" y2="9.5"/><line x1="12" y1="14.5" x2="12" y2="16.5"/></svg>',
      terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
      contact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
    };

    PROFILE.sections.forEach((sec, idx) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'nav-link' + (idx === 0 ? ' is-active' : '');
      a.href = `#${sec.id}`;
      a.dataset.section = sec.id;
      a.textContent = sec.label;
      li.appendChild(a);
      navLinks.appendChild(li);

      const dockA = document.createElement('a');
      dockA.className = 'dock-btn' + (idx === 0 ? ' is-active' : '');
      dockA.href = `#${sec.id}`;
      dockA.dataset.section = sec.id;
      dockA.setAttribute('aria-label', sec.label);
      if (idx === 0) dockA.setAttribute('aria-current', 'page');
      dockA.innerHTML = icons[sec.id] || '';
      const dockLbl = document.createElement('span');
      dockLbl.className = 'dock-label';
      dockLbl.textContent = sec.label;
      dockA.appendChild(dockLbl);
      dockA.addEventListener('click', () => triggerHaptic(8));
      mobileDock.appendChild(dockA);
    });
  }

  function renderHero() {
    const nameEl = $('#heroName');
    const words = PROFILE.name.trim().split(/\s+/);
    nameEl.innerHTML = '';
    words.forEach((w, idx) => {
      const span = document.createElement('span');
      span.className = 'hero-word';
      span.textContent = w;
      nameEl.appendChild(span);
      if (idx < words.length - 1) nameEl.appendChild(document.createTextNode(' '));
    });
    $('#heroIntro').textContent = PROFILE.intro;

    const resumeBtn = $('#heroResumeBtn');
    if (resumeBtn) {
      resumeBtn.href = PROFILE.links.resume;
      resumeBtn.addEventListener('click', handleResumeDownload);
    }

    const chipsWrap = $('#orbitChipsContainer');
    PROFILE.orbitChips.forEach((chip, i) => {
      const el = document.createElement('span');
      el.className = `orbit-chip orbit-chip--${(i % 4) + 1}`;
      el.textContent = chip;
      chipsWrap.appendChild(el);
    });

    const realTechCount = computeRealTechCount();
    const strip = $('#statsStrip');
    PROFILE.stats.forEach((st, idx) => {
      const card = document.createElement('div');
      card.className = 'stat-card glass reveal';
      card.style.setProperty('--stagger', String(idx));

      const targetVal = st.target === null ? realTechCount : st.target;
      const val = document.createElement('div');
      val.className = 'stat-value';
      val.dataset.target = String(targetVal);
      val.dataset.start = String(st.start ?? 0);
      val.dataset.suffix = st.suffix || '';
      val.textContent = prefersReducedMotion
        ? `${targetVal}${st.suffix || ''}`
        : `${st.start ?? 0}${st.suffix || ''}`;

      const lbl = document.createElement('div');
      lbl.className = 'stat-label';
      lbl.textContent = st.label;

      card.append(val, lbl);
      strip.appendChild(card);
    });

    // Recruiter TL;DR strip (only renders non-[FILL items)
    const tldrWrap = $('#recruiterTldr');
    const tldrItems = document.createElement('div');
    tldrItems.className = 'tldr-items';
    const entries = [
      { k: 'Looking for', v: PROFILE.tldr.lookingFor },
      { k: 'Based in', v: PROFILE.tldr.basedIn },
      { k: 'Available from', v: PROFILE.tldr.availableFrom },
      { k: 'Core stack', v: PROFILE.tldr.coreStack }
    ].filter((e) => e.v && !isPlaceholder(e.v));

    entries.forEach((e, idx) => {
      if (idx > 0) {
        const sep = document.createElement('span');
        sep.className = 'tldr-sep';
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = '·';
        tldrItems.appendChild(sep);
      }
      const sp = document.createElement('span');
      sp.className = 'tldr-item';
      const lbl = document.createTextNode(`${e.k}: `);
      const st = document.createElement('strong');
      st.textContent = e.v;
      sp.append(lbl, st);
      tldrItems.appendChild(sp);
    });

    const tldrBtn = document.createElement('a');
    tldrBtn.className = 'inspect-btn inspect-btn--live';
    tldrBtn.href = PROFILE.links.resume;
    tldrBtn.setAttribute('download', 'Yogesh_Kumar_Resume.pdf');
    tldrBtn.textContent = 'RESUME PDF';
    tldrBtn.addEventListener('click', handleResumeDownload);

    tldrWrap.append(tldrItems, tldrBtn);

    // Conditional About, Now, Coding Profiles, Mentor Recommendation
    const sigWrap = $('#profileSignals');
    let hasSignals = false;

    if (PROFILE.about && !isPlaceholder(PROFILE.about.story)) {
      hasSignals = true;
      const card = document.createElement('article');
      card.className = 'signal-card glass reveal';
      const head = document.createElement('div');
      head.className = 'signal-header';
      head.innerHTML = '<h3 class="signal-title">About</h3><span class="signal-tag">PROFILE</span>';

      const body = document.createElement('div');
      body.className = 'about-body';
      if (PROFILE.about.photo && !isPlaceholder(PROFILE.about.photo)) {
        const img = document.createElement('img');
        img.className = 'about-photo';
        img.src = PROFILE.about.photo;
        img.alt = 'Yogesh Kumar portrait';
        img.loading = 'lazy';
        body.appendChild(img);
      }
      const p = document.createElement('p');
      p.className = 'signal-text';
      p.textContent = PROFILE.about.story;
      body.appendChild(p);

      card.append(head, body);
      sigWrap.appendChild(card);
    }

    if (PROFILE.now && (!isPlaceholder(PROFILE.now.building) || !isPlaceholder(PROFILE.now.learning))) {
      hasSignals = true;
      const card = document.createElement('article');
      card.className = 'signal-card glass reveal';
      card.style.setProperty('--stagger', '1');
      card.innerHTML = '<div class="signal-header"><h3 class="signal-title">Now</h3><span class="signal-tag">ACTIVE FOCUS</span></div>';
      const ul = document.createElement('ul');
      ul.className = 'now-list';
      if (!isPlaceholder(PROFILE.now.building)) {
        const li = document.createElement('li');
        li.innerHTML = '<strong>BUILDING // </strong>';
        li.appendChild(document.createTextNode(PROFILE.now.building));
        ul.appendChild(li);
      }
      if (!isPlaceholder(PROFILE.now.learning)) {
        const li = document.createElement('li');
        li.innerHTML = '<strong>LEARNING // </strong>';
        li.appendChild(document.createTextNode(PROFILE.now.learning));
        ul.appendChild(li);
      }
      card.appendChild(ul);

      const validProfiles = (PROFILE.codingProfiles || []).filter(
        (cp) => cp.url && !isPlaceholder(cp.url) && !isPlaceholder(cp.handle)
      );
      if (validProfiles.length > 0) {
        const cpWrap = document.createElement('div');
        cpWrap.className = 'coding-chips';
        validProfiles.forEach((cp) => {
          const a = document.createElement('a');
          a.className = 'coding-chip';
          a.href = cp.url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = `${cp.label}: ${cp.handle}`;
          cpWrap.appendChild(a);
        });
        card.appendChild(cpWrap);
      }
      sigWrap.appendChild(card);
    }

    if (
      PROFILE.recommendation &&
      !isPlaceholder(PROFILE.recommendation.quote) &&
      !isPlaceholder(PROFILE.recommendation.author)
    ) {
      hasSignals = true;
      const rec = document.createElement('blockquote');
      rec.className = 'signal-card glass reveal';
      const q = document.createElement('p');
      q.className = 'signal-text';
      q.textContent = `"${PROFILE.recommendation.quote}"`;
      const by = document.createElement('footer');
      by.className = 'signal-tag';
      by.textContent = `${PROFILE.recommendation.author} · ${PROFILE.recommendation.role}`;
      rec.append(q, by);
      sigWrap.appendChild(rec);
    }

    if (!hasSignals) sigWrap.remove();
  }

  function buildProjectArt(artType) {
    if (artType === 'agriculture') {
      return `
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
          <g font-family="monospace" font-size="12" fill="#a1a1aa">
            <text x="230" y="48">CROP_SCAN</text>
            <text x="230" y="72" fill="var(--accent)">38 CROPS</text>
            <text x="230" y="96">FASTAPI</text>
          </g>
        </svg>`;
    }
    if (artType === 'ems') {
      return `
        <svg viewBox="0 0 260 126" aria-hidden="true">
          <circle cx="88" cy="64" r="42" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1.5"/>
          <circle class="otp-dial-ring" cx="88" cy="64" r="34" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 8"/>
          <path class="otp-shield" d="M88 30l24 9v18c0 16-10 29-24 35-14-6-24-19-24-35V39l24-9z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
          <g font-family="monospace" font-size="12" fill="#fafafa" text-anchor="middle">
            <rect x="142" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/>
            <text class="otp-digit" x="153" y="42">4</text>
            <rect x="168" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/>
            <text class="otp-digit" x="179" y="42">8</text>
            <rect x="194" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/>
            <text class="otp-digit" x="205" y="42">2</text>
            <rect x="220" y="24" width="22" height="28" rx="4" fill="rgba(255,255,255,0.05)" stroke="var(--accent)"/>
            <text class="otp-digit" x="231" y="42">9</text>
          </g>
          <text x="144" y="76" font-family="monospace" font-size="12" fill="#a1a1aa">OTP + RBAC</text>
          <text x="144" y="96" font-family="monospace" font-size="12" fill="#fafafa">3 ROLES</text>
        </svg>`;
    }
    if (artType === 'stayhub') {
      return `
        <svg viewBox="0 0 260 126" aria-hidden="true">
          <path class="stayhub-draw" d="M36 62L92 22l56 40v44H36V62z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>
          <rect class="stayhub-draw" x="80" y="74" width="24" height="32" rx="2" fill="none" stroke="#fafafa" stroke-width="1.8"/>
          <rect class="stayhub-window" x="52" y="64" width="16" height="16" rx="2" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
          <rect class="stayhub-window stayhub-window--alt" x="116" y="64" width="16" height="16" rx="2" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
          <text x="164" y="56" font-family="monospace" font-size="12" fill="#a1a1aa">LISTINGS</text>
          <text x="164" y="78" font-family="monospace" font-size="12" fill="#fafafa">NODE + SQL</text>
        </svg>`;
    }
    return `
      <div class="art-scan-bar art-scan-bar--subtle" aria-hidden="true"></div>
      <svg viewBox="0 0 260 126" aria-hidden="true">
        <rect class="placeholder-frame" x="26" y="24" width="208" height="78" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4"/>
        <text x="130" y="58" text-anchor="middle" font-family="monospace" font-size="12" fill="#fafafa">NEXT BUILD SLOT</text>
        <text x="130" y="80" text-anchor="middle" font-family="monospace" font-size="12" fill="#a1a1aa">POWER BI / SQL</text>
      </svg>`;
  }

  function buildStatusBadge(text) {
    const badge = document.createElement('span');
    badge.className = 'mission-status';
    if (/\blive\b/i.test(text)) {
      const dot = document.createElement('span');
      dot.className = 'live-dot';
      dot.setAttribute('aria-hidden', 'true');
      badge.appendChild(dot);
    }
    badge.appendChild(document.createTextNode(text));
    return badge;
  }

  function renderMissions() {
    const grid = $('#missionsGrid');
    grid.innerHTML = '';
    PROFILE.projects.forEach((proj, idx) => {
      const card = document.createElement('article');
      card.className = 'mission-card glass reveal' +
        (proj.featured ? ' mission-card--featured' : '') +
        (proj.isPlaceholderBuild ? ' mission-card--placeholder' : '');
      card.style.setProperty('--stagger', String(idx));
      card.dataset.projectId = proj.id;

      const beam = document.createElement('div');
      beam.className = 'border-beam';
      beam.setAttribute('aria-hidden', 'true');
      card.appendChild(beam);

      const spotlight = document.createElement('div');
      spotlight.className = 'card-spotlight';
      spotlight.setAttribute('aria-hidden', 'true');
      card.appendChild(spotlight);

      const inner = document.createElement('div');
      inner.className = 'mission-inner';

      const top = document.createElement('div');
      top.className = 'mission-top';
      const meta = document.createElement('div');
      meta.className = 'mission-meta';

      const tag = document.createElement('span');
      tag.className = 'mission-tag';
      tag.textContent = proj.tag;
      meta.appendChild(tag);

      if (proj.status && !isPlaceholder(proj.status)) {
        meta.appendChild(buildStatusBadge(proj.status));
      }
      top.appendChild(meta);

      const art = document.createElement('div');
      art.className = 'mission-art';
      if (Array.isArray(proj.shots) && proj.shots.length > 0 && !isPlaceholder(proj.shots[0])) {
        const bgShot = document.createElement('img');
        bgShot.className = 'mission-shot-bg';
        bgShot.src = proj.shots[0];
        bgShot.alt = '';
        bgShot.loading = 'lazy';
        bgShot.decoding = 'async';
        art.appendChild(bgShot);
      }
      const artSvgWrap = document.createElement('div');
      artSvgWrap.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;';
      artSvgWrap.innerHTML = buildProjectArt(proj.artType);
      art.appendChild(artSvgWrap);

      const body = document.createElement('div');
      body.className = 'mission-body';
      const title = document.createElement('h3');
      title.className = 'mission-title';
      title.textContent = proj.isPlaceholderBuild ? 'NEXT BUILD // DATA ANALYTICS' : proj.title;

      const desc = document.createElement('p');
      desc.className = 'mission-desc';
      desc.textContent = proj.description;
      body.append(title, desc);

      const pills = document.createElement('div');
      pills.className = 'pill-row';
      proj.tech.slice(0, 6).forEach((t) => {
        if (isPlaceholder(t)) return;
        const p = document.createElement('span');
        p.className = 'tech-pill';
        p.textContent = t;
        pills.appendChild(p);
      });
      (proj.featureTags || []).slice(0, 3).forEach((ft) => {
        const p = document.createElement('span');
        p.className = 'feature-pill';
        p.textContent = ft;
        pills.appendChild(p);
      });

      const actionRow = document.createElement('div');
      actionRow.className = 'mission-actions';

      if (!proj.isPlaceholderBuild) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'inspect-btn inspect-btn--primary';
        btn.dataset.inspect = proj.id;
        btn.setAttribute('aria-label', `Inspect ${proj.title}`);
        btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg><span>INSPECT</span>';
        actionRow.appendChild(btn);

        if (!isPlaceholder(proj.liveUrl)) {
          const liveBtn = document.createElement('a');
          liveBtn.className = 'inspect-btn inspect-btn--live inspect-btn--icon-only';
          liveBtn.href = proj.liveUrl;
          liveBtn.target = '_blank';
          liveBtn.rel = 'noopener noreferrer';
          liveBtn.setAttribute('aria-label', `Live demo for ${proj.title}`);
          liveBtn.innerHTML = '<span class="live-dot" aria-hidden="true"></span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg><span class="btn-txt-collapse">LIVE</span>';
          actionRow.appendChild(liveBtn);
        }

        if (!isPlaceholder(proj.repoUrl)) {
          const repoBtn = document.createElement('a');
          repoBtn.className = 'inspect-btn inspect-btn--icon-only';
          repoBtn.href = proj.repoUrl;
          repoBtn.target = '_blank';
          repoBtn.rel = 'noopener noreferrer';
          repoBtn.setAttribute('aria-label', `GitHub repository for ${proj.title}`);
          repoBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg><span class="btn-txt-collapse">GITHUB</span>';
          actionRow.appendChild(repoBtn);
        }
      } else {
        const badge = document.createElement('span');
        badge.className = 'mission-status';
        badge.textContent = 'IN PLANNING';
        actionRow.appendChild(badge);
      }

      inner.append(top, art, body, pills, actionRow);
      if (proj.hostedOnRender && !isPlaceholder(proj.liveUrl)) {
        const rn = document.createElement('div');
        rn.className = 'render-note-inline';
        rn.textContent = 'First load may take up to a minute.';
        inner.appendChild(rn);
      }
      card.appendChild(inner);
      grid.appendChild(card);
    });

    // Final "More on GitHub" Card
    const moreCard = document.createElement('article');
    moreCard.className = 'mission-card mission-card--more glass reveal';
    moreCard.style.setProperty('--stagger', String(PROFILE.projects.length));
    moreCard.innerHTML = `
      <div class="border-beam" aria-hidden="true"></div>
      <div class="card-spotlight" aria-hidden="true"></div>
      <div class="mission-inner">
        <div class="mission-top"><span class="mission-tag">OPEN SOURCE</span></div>
        <div>
          <h3 class="mission-title">More on GitHub</h3>
          <p class="mission-desc">Explore additional repositories, experiments, and code commits on ${PROFILE.links.githubDisplay}.</p>
        </div>
        <div class="mission-actions">
          <a class="inspect-btn inspect-btn--live" href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer">
            <span>OPEN GITHUB</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
          </a>
        </div>
      </div>`;
    grid.appendChild(moreCard);
  }

  /* =====================================================================
     GITHUB TELEMETRY STRIP (CACHED IN SESSIONSTORAGE, STATIC FALLBACK)
  ===================================================================== */
  async function initGitHubStrip() {
    const strip = $('#githubStrip');
    if (!strip) return;

    const renderData = (repos, isFallback = false) => {
      strip.innerHTML = '';
      const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
      const langCounts = {};
      repos.forEach((r) => {
        if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      });
      const topLangs = Object.entries(langCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([l]) => l)
        .join(' · ') || 'Python · JavaScript · HTML';

      const head = document.createElement('div');
      head.className = 'github-head';
      head.innerHTML = `
        <span class="signal-tag${isFallback ? '' : ' signal-tag--live'}">${isFallback ? '' : '<span class="live-dot" aria-hidden="true"></span>'}GITHUB TELEMETRY // @yogesh000v ${isFallback ? '(OFFLINE SNAPSHOT)' : '(LIVE API)'}</span>
        <div class="github-stats">
          <span>Repos: <strong>${repos.length}</strong></span>
          <span>Stars: <strong>${totalStars}</strong></span>
          <span>Top: <strong>${topLangs}</strong></span>
        </div>`;
      strip.appendChild(head);

      const list = document.createElement('div');
      list.className = 'github-repos';
      repos.slice(0, 3).forEach((repo) => {
        const a = document.createElement('a');
        a.className = 'repo-mini';
        a.href = repo.html_url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        const nm = document.createElement('div');
        nm.className = 'repo-mini-name';
        nm.textContent = repo.name;

        const meta = document.createElement('div');
        meta.className = 'repo-mini-meta';
        meta.innerHTML = `<span>${repo.language || 'Code'}</span><span>★ ${repo.stargazers_count || 0}</span>`;
        a.append(nm, meta);
        list.appendChild(a);
      });
      strip.appendChild(list);
    };

    const fallbackRepos = [
      {
        name: 'Ai-smart-Agriculture-Assistant',
        html_url: 'https://github.com/Yogesh000v/Ai-smart-Agriculture-Assistant',
        language: 'Python',
        stargazers_count: 0
      },
      {
        name: 'staffroom000v',
        html_url: 'https://github.com/Yogesh000v/staffroom000v',
        language: 'JavaScript',
        stargazers_count: 0
      }
    ];

    try {
      const cached = safeStorageGet('session', 'yk_gh_repos_v1');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < 600000 && Array.isArray(parsed.data)) {
          renderData(parsed.data, false);
          return;
        }
      }
    } catch (_) {}

    if (saveDataEnabled) {
      renderData(fallbackRepos, true);
      return;
    }

    try {
      const res = await fetch('https://api.github.com/users/yogesh000v/repos?sort=updated&per_page=6');
      if (!res.ok) throw new Error('API');
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) throw new Error('Empty');
      try {
        safeStorageSet('session', 'yk_gh_repos_v1', JSON.stringify({ ts: Date.now(), data }));
      } catch (_) {}
      renderData(data, false);
    } catch (_) {
      renderData(fallbackRepos, true);
    }
  }

  function renderArsenal() {
    const tabsWrap = $('#arsenalTabs');
    const categories = ['All', ...PROFILE.skills.map((s) => s.category)];

    categories.forEach((cat, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'arsenal-tab';
      btn.role = 'tab';
      btn.textContent = cat;
      btn.dataset.category = cat;
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      tabsWrap.appendChild(btn);
    });

    const usageMap = computeSkillUsageMap();
    const grid = $('#arsenalGrid');
    grid.innerHTML = '';
    const allItemsFlat = [];
    let globalIdx = 0;

    PROFILE.skills.forEach((group) => {
      const groupWrap = document.createElement('div');
      groupWrap.className = 'arsenal-group';
      groupWrap.dataset.category = group.category;

      const heading = document.createElement('h3');
      heading.className = 'arsenal-group-title';
      heading.textContent = group.category;

      const itemsGrid = document.createElement('div');
      itemsGrid.className = 'arsenal-group-items';

      group.items.forEach((sk, idxInGroup) => {
        allItemsFlat.push(sk);
        const badge = document.createElement('div');
        badge.className = 'skill-badge glass';
        badge.dataset.category = group.category;
        badge.tabIndex = 0;
        const row = Math.floor(idxInGroup / 4);
        const col = idxInGroup % 4;
        badge.style.setProperty('--diag-i', String(row + col + globalIdx));

        const usedIn = usageMap.get(sk.name);
        if (usedIn && usedIn.length > 0) {
          const tip = `Used in: ${usedIn.join(', ')}`;
          badge.setAttribute('title', tip);
          badge.dataset.used = tip;
        }

        const glyph = document.createElement('div');
        glyph.className = 'skill-glyph';
        glyph.setAttribute('aria-hidden', 'true');
        glyph.textContent = sk.glyph;

        const info = document.createElement('div');
        info.className = 'skill-info';
        const name = document.createElement('div');
        name.className = 'skill-name';
        name.textContent = sk.name;
        info.appendChild(name);
        if (sk.learning && (!usedIn || usedIn.length === 0)) {
          const sub = document.createElement('span');
          sub.className = 'skill-subtag';
          sub.textContent = 'Learning';
          info.appendChild(sub);
        }

        badge.append(glyph, info);
        itemsGrid.appendChild(badge);
      });

      globalIdx += 1;
      groupWrap.append(heading, itemsGrid);
      grid.appendChild(groupWrap);
    });

    // Unique skills for marquee
    const seen = new Set();
    const uniqueSkills = allItemsFlat.filter((s) => !seen.has(s.name) && seen.add(s.name));
    const marquee = $('#marqueeTrack');
    [0, 1].forEach(() => {
      uniqueSkills.forEach((sk) => {
        const item = document.createElement('span');
        item.className = 'marquee-item';
        const sep = document.createElement('span');
        sep.className = 'marquee-sep';
        sep.textContent = '//';
        const txt = document.createElement('span');
        txt.textContent = sk.name;
        item.append(sep, txt);
        marquee.appendChild(item);
      });
    });
  }

  function renderJourney() {
    const list = $('#timelineList');
    PROFILE.timeline.forEach((item) => {
      if (item.verified === false || isPlaceholder(item.period)) return;
      const li = document.createElement('li');
      li.className = 'timeline-item';

      const node = document.createElement('span');
      node.className = 'timeline-node';
      node.setAttribute('aria-hidden', 'true');

      const card = document.createElement('div');
      card.className = 'timeline-card glass';

      const metaRow = document.createElement('div');
      metaRow.className = 'timeline-meta-row';
      if (item.period && !isPlaceholder(item.period)) {
        const period = document.createElement('span');
        period.className = 'timeline-period';
        period.style.marginBottom = '0';
        period.textContent = item.period;
        metaRow.appendChild(period);
      }
      if (item.current) {
        const curr = document.createElement('span');
        curr.className = 'timeline-current';
        curr.textContent = 'CURRENT';
        metaRow.appendChild(curr);
      }

      const role = document.createElement('h3');
      role.className = 'timeline-role';
      role.textContent = item.role;

      const org = document.createElement('div');
      org.className = 'timeline-org';
      org.textContent = item.org;

      const summary = document.createElement('p');
      summary.className = 'timeline-summary';
      const cgpaNote = item.kind === 'education' && PROFILE.education && !isPlaceholder(PROFILE.education.cgpa)
        ? ` CGPA: ${PROFILE.education.cgpa}.`
        : '';
      summary.textContent = `${item.summary}${cgpaNote}`;

      if (metaRow.childNodes.length > 0) card.appendChild(metaRow);
      card.append(role, org, summary);
      li.append(node, card);
      list.appendChild(li);
    });

    const certsGrid = $('#certsGrid');
    const certsCount = $('#certsCount');
    if (certsCount && Array.isArray(PROFILE.certifications)) {
      certsCount.textContent = `${PROFILE.certifications.length} VERIFIED`;
    }
    if (certsGrid && Array.isArray(PROFILE.certifications)) {
      PROFILE.certifications.forEach((cert, idx) => {
        const card = document.createElement('article');
        card.className = 'cert-card glass reveal';
        card.style.setProperty('--stagger', String(idx));
        if (cert.file) {
          card.setAttribute('role', 'button');
          card.tabIndex = 0;
          card.setAttribute('aria-label', `Open certificate: ${cert.title}`);
          card.dataset.certIndex = String(idx);
        }

        const beam = document.createElement('div');
        beam.className = 'border-beam';
        beam.setAttribute('aria-hidden', 'true');

        const spotlight = document.createElement('div');
        spotlight.className = 'card-spotlight';
        spotlight.setAttribute('aria-hidden', 'true');

        const inner = document.createElement('div');
        inner.className = 'cert-inner';

        const top = document.createElement('div');
        top.className = 'cert-top';

        const seal = document.createElement('div');
        seal.className = 'cert-seal';
        seal.setAttribute('aria-hidden', 'true');
        seal.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>';

        const dt = document.createElement('span');
        dt.className = 'cert-date';
        dt.textContent = cert.date;
        top.append(seal, dt);

        const titleWrap = document.createElement('div');
        const title = document.createElement('h4');
        title.className = 'cert-title';
        title.textContent = cert.title;
        titleWrap.appendChild(title);

        if (cert.file) {
          const hint = document.createElement('div');
          hint.className = 'cert-open-hint';
          hint.innerHTML = '<span>VIEW CERTIFICATE</span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';
          titleWrap.appendChild(hint);
        }

        const footer = document.createElement('div');
        footer.className = 'cert-footer';

        const issuer = document.createElement('span');
        issuer.className = 'cert-issuer';
        issuer.textContent = cert.issuer;
        footer.appendChild(issuer);

        if (cert.code) {
          const code = document.createElement('span');
          code.className = 'cert-code';
          code.textContent = cert.code;
          footer.appendChild(code);
        } else {
          const badge = document.createElement('span');
          badge.className = 'cert-verified';
          badge.textContent = '● VERIFIED';
          footer.appendChild(badge);
        }

        inner.append(top, titleWrap, footer);
        card.append(beam, spotlight, inner);
        certsGrid.appendChild(card);
      });
    }
  }

  function renderContactLinks() {
    const noteEl = $('#contactNote');
    if (noteEl) {
      noteEl.textContent = isPlaceholder(PROFILE.replyHours)
        ? 'Best way to reach me is email.'
        : `Best way to reach me is email. I reply within ${PROFILE.replyHours}.`;
    }

    const openRow = $('#openToRow');
    if (openRow) {
      const validOpen = (PROFILE.openTo || []).filter((item) => item && !isPlaceholder(item));
      if (validOpen.length > 0) {
        const lbl = document.createElement('span');
        lbl.className = 'open-to-label';
        lbl.textContent = 'Open to:';
        openRow.appendChild(lbl);
        validOpen.forEach((role) => {
          const chip = document.createElement('span');
          chip.className = 'open-to-chip';
          chip.textContent = role;
          openRow.appendChild(chip);
        });
      }
    }

    const wrap = $('#contactLinks');
    wrap.innerHTML = '';
    const email = getEmail();

    // 1. Email + Copy button (with execCommand fallback)
    const emailRow = document.createElement('div');
    emailRow.className = 'channel-item';
    const emailBtn = document.createElement('a');
    emailBtn.className = 'glow-link-btn';
    emailBtn.href = `mailto:${email}`;
    emailBtn.innerHTML = '<span>Email</span>';
    const emailMeta = document.createElement('span');
    emailMeta.className = 'glow-link-meta';
    emailMeta.textContent = email;
    emailBtn.appendChild(emailMeta);

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'channel-action-btn';
    copyBtn.textContent = 'COPY';
    copyBtn.setAttribute('aria-label', 'Copy email address');
    copyBtn.addEventListener('click', async () => {
      const ok = await safeCopyText(email);
      showToast(ok ? 'Email copied' : email);
    });
    emailRow.append(emailBtn, copyBtn);
    wrap.appendChild(emailRow);

    // 2. Masked Phone (never exposes full digits)
    if (PROFILE.links.phoneMasked && !isPlaceholder(PROFILE.links.phoneMasked)) {
      const phoneRow = document.createElement('div');
      phoneRow.className = 'channel-item';
      const phoneBox = document.createElement('div');
      phoneBox.className = 'glow-link-btn';
      phoneBox.setAttribute('aria-label', 'Phone number masked for privacy');
      const pLeft = document.createElement('span');
      pLeft.textContent = 'Phone';
      const pRight = document.createElement('span');
      pRight.className = 'glow-link-meta';
      pRight.textContent = PROFILE.links.phoneMasked;
      phoneBox.append(pLeft, pRight);
      phoneRow.appendChild(phoneBox);
      wrap.appendChild(phoneRow);
    }

    // 3. WhatsApp (hidden until filled), GitHub, LinkedIn
    const linkEntries = [
      { label: 'WhatsApp', display: 'Message', url: PROFILE.links.whatsapp, external: true },
      { label: 'GitHub', display: PROFILE.links.githubDisplay, url: PROFILE.links.github, external: true },
      { label: 'LinkedIn', display: PROFILE.links.linkedinDisplay, url: PROFILE.links.linkedin, external: true, ariaLabel: 'LinkedIn profile', isLinkedin: true }
    ];

    linkEntries.forEach((entry) => {
      if (!entry.url || isPlaceholder(entry.url) || isPlaceholder(entry.display)) return;
      const a = document.createElement('a');
      a.className = 'glow-link-btn';
      a.href = entry.url;
      if (entry.ariaLabel) a.setAttribute('aria-label', entry.ariaLabel);
      if (entry.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      const left = document.createElement('span');
      if (entry.isLinkedin) {
        left.className = 'glow-link-title-wrap';
        left.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9z"/></svg>';
        left.appendChild(document.createTextNode(entry.label));
      } else {
        left.textContent = entry.label;
      }
      const right = document.createElement('span');
      right.className = 'glow-link-meta';
      right.textContent = entry.display;
      a.append(left, right);
      wrap.appendChild(a);
    });

    // 4. Resume View + Download (iOS/in-app browser fallback)
    if (PROFILE.links.resume && !isPlaceholder(PROFILE.links.resume)) {
      const resRow = document.createElement('div');
      resRow.className = 'channel-item';

      const viewRes = document.createElement('a');
      viewRes.className = 'glow-link-btn';
      viewRes.href = PROFILE.links.resume;
      viewRes.target = '_blank';
      viewRes.rel = 'noopener noreferrer';
      viewRes.innerHTML = '<span>Resume PDF</span><span class="glow-link-meta">VIEW</span>';

      const dlRes = document.createElement('a');
      dlRes.className = 'channel-action-btn';
      dlRes.href = PROFILE.links.resume;
      dlRes.setAttribute('download', 'Yogesh_Kumar_Resume.pdf');
      dlRes.setAttribute('aria-label', 'Download Resume PDF');
      dlRes.textContent = 'DOWNLOAD';
      dlRes.addEventListener('click', handleResumeDownload);

      resRow.append(viewRes, dlRes);
      wrap.appendChild(resRow);
    }

    // 5. Share Portfolio button (Web Share API with copy link fallback)
    const shareBtn = document.createElement('button');
    shareBtn.type = 'button';
    shareBtn.className = 'glow-link-btn';
    shareBtn.innerHTML = '<span>Share Portfolio</span><span class="glow-link-meta">LINK</span>';
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: `${PROFILE.name} — Portfolio`,
        text: 'Check out Yogesh Kumar’s Developer Command Center portfolio.',
        url: window.location.href
      };
      try {
        if (typeof navigator.share === 'function') {
          await navigator.share(shareData);
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
      const ok = await safeCopyText(window.location.href);
      showToast(ok ? 'Portfolio link copied' : 'Copy link from browser bar');
    });
    wrap.appendChild(shareBtn);
  }

  function renderFooter() {
    const wrap = $('#footerWordmarkWrap');
    wrap.innerHTML = '';
    let charIdx = 0;
    for (const ch of PROFILE.name) {
      if (ch === ' ') {
        const sp = document.createElement('span');
        sp.className = 'fw-space';
        sp.innerHTML = '&nbsp;';
        wrap.appendChild(sp);
      } else {
        const slot = document.createElement('span');
        slot.className = 'fw-char';
        slot.style.setProperty('--char-i', String(charIdx++));

        const outline = document.createElement('span');
        outline.className = 'fw-char-outline';
        outline.textContent = ch;

        const fill = document.createElement('span');
        fill.className = 'fw-char-fill';
        fill.textContent = ch;

        slot.append(outline, fill);
        wrap.appendChild(slot);
      }
    }
    if (prefersReducedMotion) wrap.classList.add('is-revealed');
    $('#footerCredit').textContent = PROFILE.footerCredit;

    const footerLinks = $('#footerLinks');
    if (footerLinks) {
      footerLinks.innerHTML = '';
      if (PROFILE.links.github && !isPlaceholder(PROFILE.links.github)) {
        const gh = document.createElement('a');
        gh.className = 'footer-icon-btn';
        gh.href = PROFILE.links.github;
        gh.target = '_blank';
        gh.rel = 'noopener noreferrer';
        gh.setAttribute('aria-label', 'GitHub profile');
        gh.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg><span>GitHub</span>';
        footerLinks.appendChild(gh);
      }
      if (PROFILE.links.linkedin && !isPlaceholder(PROFILE.links.linkedin)) {
        const li = document.createElement('a');
        li.className = 'footer-icon-btn';
        li.href = PROFILE.links.linkedin;
        li.target = '_blank';
        li.rel = 'noopener noreferrer';
        li.setAttribute('aria-label', 'LinkedIn profile');
        li.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9z"/></svg><span>${PROFILE.links.linkedinDisplay || 'LinkedIn'}</span>`;
        footerLinks.appendChild(li);
      }
    }
  }

  /* =====================================================================
     BOOT LOADER
  ===================================================================== */
  function initBootLoader(onComplete) {
    const loader = $('#bootLoader');
    const skipBtn = $('#bootSkip');
    const bar = $('#bootBarFill');
    const lines = $$('.boot-line', loader);

    const seen = safeStorageGet('session', 'yk_boot_done') === '1';

    if (prefersReducedMotion || saveDataEnabled || seen) {
      loader.classList.add('is-hidden');
      onComplete();
      return;
    }

    const isPhone = window.innerWidth < 1024;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      safeStorageSet('session', 'yk_boot_done', '1');
      loader.classList.add('is-exiting');
      setTimeout(() => {
        loader.classList.add('is-hidden');
        onComplete();
      }, isPhone ? 260 : 420);
    };

    const steps = isPhone
      ? [
          { delay: 60, line: 0, scale: 0.35 },
          { delay: 280, line: 1, scale: 0.72 },
          { delay: 560, line: 2, scale: 1 }
        ]
      : [
          { delay: 120, line: 0, scale: 0.35 },
          { delay: 560, line: 1, scale: 0.72 },
          { delay: 1050, line: 2, scale: 1 }
        ];

    const timers = steps.map((s) =>
      setTimeout(() => {
        if (finished) return;
        lines[s.line].classList.add('is-visible');
        bar.style.transform = `scaleX(${s.scale})`;
      }, s.delay)
    );
    timers.push(setTimeout(finish, isPhone ? 900 : 1750));

    const skip = () => {
      timers.forEach(clearTimeout);
      finish();
    };

    skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      skip();
    }, { once: true });
    loader.addEventListener('click', skip, { once: true });
    document.addEventListener('keydown', (e) => {
      if (!finished && e.key === 'Escape') skip();
    }, { once: true });
  }

  /* =====================================================================
     HERO EFFECTS: DECRYPT SCRAMBLE (<=900ms), TYPING SUBTITLE, JSON CARD TYPE-IN
  ===================================================================== */
  function runHeroSequence() {
    const nameEl = $('#heroName');
    const wordEls = $$('.hero-word', nameEl);
    const words = PROFILE.name.trim().split(/\s+/);
    const targetFull = words.join(' ');
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';
    if (!prefersReducedMotion) {
      let frame = 0;
      const totalFrames = 20;
      const interval = setInterval(() => {
        frame++;
        const revealed = Math.floor((frame / totalFrames) * targetFull.length);
        let charPos = 0;
        words.forEach((word, wIdx) => {
          let part = '';
          for (let i = 0; i < word.length; i++) {
            part += (charPos < revealed) ? word[i] : chars[Math.floor(Math.random() * chars.length)];
            charPos++;
          }
          charPos++; // space between words
          if (wordEls[wIdx]) wordEls[wIdx].textContent = part;
        });
        if (frame >= totalFrames) {
          clearInterval(interval);
          words.forEach((word, wIdx) => {
            if (wordEls[wIdx]) wordEls[wIdx].textContent = word;
          });
        }
      }, 36);
    }

    const typingEl = $('#typingText');
    const roles = PROFILE.roles;
    if (prefersReducedMotion) {
      typingEl.textContent = roles[0];
    } else {
      let roleIdx = 0;
      let charIdx = 0;
      let deleting = false;
      let typingTimer = null;
      const tick = () => {
        if (document.hidden) {
          typingTimer = setTimeout(tick, 400);
          return;
        }
        const current = roles[roleIdx];
        if (!deleting) {
          charIdx++;
          typingEl.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            deleting = true;
            typingTimer = setTimeout(tick, 1450);
            return;
          }
          typingTimer = setTimeout(tick, 58);
        } else {
          charIdx--;
          typingEl.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            typingTimer = setTimeout(tick, 320);
            return;
          }
          typingTimer = setTimeout(tick, 32);
        }
      };
      requestAnimationFrame(() => scheduleIdle(tick));
    }

    const jsonPre = $('#identityJson');
    const ic = PROFILE.identityCard;
    const jsonLines = [
      { type: 'brace', text: '{' },
      { type: 'kv', key: 'role', val: JSON.stringify(ic.role), comma: ',' },
      { type: 'kv', key: 'based_in', val: JSON.stringify(ic.based_in), comma: ',' },
      { type: 'kv', key: 'institute', val: JSON.stringify(ic.institute), comma: ',' },
      { type: 'kv', key: 'focus', val: JSON.stringify(ic.focus), comma: ',' },
      { type: 'kv', key: 'status', val: JSON.stringify(ic.status), comma: '' },
      { type: 'brace', text: '}' }
    ];

    jsonPre.innerHTML = '';
    jsonLines.forEach((ln, i) => {
      const span = document.createElement('span');
      span.className = 'json-line';
      if (ln.type === 'brace') {
        const b = document.createElement('span');
        b.className = 'j-brace';
        b.textContent = ln.text;
        span.appendChild(b);
      } else {
        const indent = document.createTextNode('  ');
        const k = document.createElement('span');
        k.className = 'j-key';
        k.textContent = `"${ln.key}"`;
        const colon = document.createElement('span');
        colon.className = 'j-punct';
        colon.textContent = ': ';
        const v = document.createElement('span');
        v.className = 'j-str';
        v.textContent = ln.val;
        const c = document.createElement('span');
        c.className = 'j-punct';
        c.textContent = ln.comma;
        span.append(indent, k, colon, v, c);
      }
      jsonPre.appendChild(span);
      if (prefersReducedMotion) {
        span.classList.add('is-visible');
      } else {
        setTimeout(() => span.classList.add('is-visible'), 200 + i * 190);
      }
    });
  }

  /* =====================================================================
     PARTICLE CANVAS (FULL VIEWPORT + SCROLL PARALLAX) - SHARED RAF LOOP
  ===================================================================== */
  function initParticleCanvas() {
    const canvas = $('#heroCanvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let connectDist = 120;
    const mouse = { x: -9999, y: -9999, active: false };
    const touchRipple = { x: -9999, y: -9999, power: 0 };

    const getCanvasConfig = () => {
      const mobile = window.innerWidth < 768;
      const lite = resolvedPerfTier === 'lite';
      if (mobile) {
        return lite
          ? { count: 24, dpr: 1, dist: 75 }
          : { count: 35, dpr: Math.min(window.devicePixelRatio || 1, 1.5), dist: 90 };
      }
      return lite
        ? { count: 35, dpr: 1, dist: 90 }
        : { count: 90, dpr: Math.min(window.devicePixelRatio || 1, 2), dist: 120 };
    };

    const buildParticles = () => {
      const cfg = getCanvasConfig();
      connectDist = cfg.dist;
      particles = Array.from({ length: cfg.count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.5 + 1
      }));
    };

    const resize = () => {
      const cfg = getCanvasConfig();
      width = Math.max(window.innerWidth, 1);
      height = Math.max(window.innerHeight, 1);
      canvas.width = Math.floor(width * cfg.dpr);
      canvas.height = Math.floor(height * cfg.dpr);
      ctx.setTransform(cfg.dpr, 0, 0, cfg.dpr, 0, 0);
      buildParticles();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    perfListeners.add(resize);

    if (isFinePointer) {
      window.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
      }, { passive: true });
      document.addEventListener('mouseleave', () => {
        mouse.active = false;
      });
    }

    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || !isFinePointer) {
        touchRipple.x = e.clientX;
        touchRipple.y = e.clientY;
        touchRipple.power = 1;
      }
    }, { passive: true });

    registerRaf(() => {
      if (
        document.hidden ||
        document.body.classList.contains('modal-open') ||
        document.body.classList.contains('palette-open') ||
        document.body.classList.contains('terminal-fs-open')
      ) return;

      const accent = ACCENTS[currentAccentKey] || '#ef4444';
      const parallaxY = resolvedPerfTier === 'full' ? (window.scrollY * 0.08) % height : 0;
      ctx.clearRect(0, 0, width, height);

      if (touchRipple.power > 0.02) {
        touchRipple.power *= 0.88;
      } else {
        touchRipple.power = 0;
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const py = (p.y - parallaxY + height) % height;
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = py - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 130) {
            const force = (130 - dist) / 130;
            p.vx += (dx / dist) * force * 0.06;
            p.vy += (dy / dist) * force * 0.06;
          }
        }
        if (touchRipple.power > 0) {
          const dx = p.x - touchRipple.x;
          const dy = py - touchRipple.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 150) {
            const impulse = ((150 - dist) / 150) * touchRipple.power * 0.35;
            p.vx += (dx / dist) * impulse;
            p.vy += (dy / dist) * impulse;
          }
        }
        p.vx *= 0.992;
        p.vy *= 0.992;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));

        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(p.x, py, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (connectDist > 0) {
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const qy = (q.y - parallaxY + height) % height;
            const d = Math.hypot(p.x - q.x, py - qy);
            if (d < connectDist) {
              ctx.strokeStyle = accent;
              ctx.globalAlpha = (1 - d / connectDist) * 0.2;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, py);
              ctx.lineTo(q.x, qy);
              ctx.stroke();
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    });
  }

  /* =====================================================================
     CUSTOM CURSOR (VIEW / OPEN / I-BEAM), MAGNETIC LINKS/BUTTONS, 3D TILT & ART PARALLAX
  ===================================================================== */
  function initPointerInteractions() {
    if (prefersReducedMotion) return;

    const identityCard = $('#identityCard');
    const tiltToggleBtn = $('#tiltToggleBtn');

    // Touch-drag tilt (max 6deg) + finger spotlight + optional DeviceOrientation TILT toggle on phones
    if (!isFinePointer) {
      let gyroEnabled = false;
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      if (tiltToggleBtn && hasTouch && 'DeviceOrientationEvent' in window) {
        tiltToggleBtn.hidden = false;
        const onOrientation = (ev) => {
          if (!gyroEnabled || document.hidden || !identityCard) return;
          const beta = Math.max(-25, Math.min(25, ev.beta || 0));
          const gamma = Math.max(-25, Math.min(25, ev.gamma || 0));
          const rotX = ((beta - 12) / 25) * 6;
          const rotY = (gamma / 25) * 6;
          identityCard.style.transform = `perspective(900px) rotateX(${Math.max(-6, Math.min(6, rotX)).toFixed(2)}deg) rotateY(${Math.max(-6, Math.min(6, rotY)).toFixed(2)}deg)`;
        };
        tiltToggleBtn.addEventListener('click', async () => {
          if (!gyroEnabled) {
            try {
              if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                const perm = await DeviceOrientationEvent.requestPermission();
                if (perm !== 'granted') {
                  showToast('Motion permission declined');
                  return;
                }
              }
              gyroEnabled = true;
              tiltToggleBtn.setAttribute('aria-pressed', 'true');
              tiltToggleBtn.textContent = 'TILT: ON';
              window.addEventListener('deviceorientation', onOrientation, { passive: true });
            } catch (_) {
              showToast('Device tilt unsupported');
            }
          } else {
            gyroEnabled = false;
            tiltToggleBtn.setAttribute('aria-pressed', 'false');
            tiltToggleBtn.textContent = 'TILT: OFF';
            window.removeEventListener('deviceorientation', onOrientation);
            if (identityCard) identityCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
          }
        });
      }

      const attachTouchTilt = (el, maxDeg = 6, isIdentity = false) => {
        let activeId = null;
        el.addEventListener('pointerdown', (e) => {
          if (e.pointerType !== 'touch') return;
          activeId = e.pointerId;
          el.classList.add('is-touch-tilting');
          const r = el.getBoundingClientRect();
          const px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
          const py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
          if (isIdentity) {
            el.style.setProperty('--sx', `${px * 100}%`);
            el.style.setProperty('--sy', `${py * 100}%`);
          } else {
            el.style.setProperty('--mx', `${e.clientX - r.left}px`);
            el.style.setProperty('--my', `${e.clientY - r.top}px`);
          }
        }, { passive: true });

        el.addEventListener('pointermove', (e) => {
          if (e.pointerId !== activeId || e.pointerType !== 'touch') return;
          const r = el.getBoundingClientRect();
          const px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
          const py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
          const rotY = ((px - 0.5) * maxDeg * 2).toFixed(2);
          const rotX = ((0.5 - py) * maxDeg * 2).toFixed(2);
          el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
          if (isIdentity) {
            el.style.setProperty('--sx', `${px * 100}%`);
            el.style.setProperty('--sy', `${py * 100}%`);
          } else {
            el.style.setProperty('--mx', `${e.clientX - r.left}px`);
            el.style.setProperty('--my', `${e.clientY - r.top}px`);
          }
        }, { passive: true });

        const reset = (e) => {
          if (activeId !== null && e.pointerId !== activeId) return;
          activeId = null;
          el.classList.remove('is-touch-tilting');
          el.style.transform = '';
        };
        el.addEventListener('pointerup', reset, { passive: true });
        el.addEventListener('pointercancel', reset, { passive: true });
      };

      if (identityCard) attachTouchTilt(identityCard, 6, true);
      $$('.mission-card').forEach((mc) => {
        attachTouchTilt(mc, 6, false);
        mc.addEventListener('click', () => {
          mc.classList.add('is-art-playing');
        });
      });

      if ('IntersectionObserver' in window) {
        const artObs = new IntersectionObserver((entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-art-playing');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.35 });
        $$('.mission-card').forEach((mc) => artObs.observe(mc));
      }
      return;
    }

    document.body.classList.add('has-custom-cursor');
    const dot = $('#cursorDot');
    const ring = $('#cursorRing');
    const ringLabel = $('#cursorRingLabel');
    let mx = -100;
    let my = -100;
    let dx = -100;
    let dy = -100;
    let rx = -100;
    let ry = -100;
    let ringScale = 1;
    let targetRingScale = 1;
    let isPressed = false;
    let visible = false;
    let lastNow = performance.now();

    document.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dx = mx;
        dy = my;
        rx = mx;
        ry = my;
      }

      const isInput = Boolean(e.target.closest('input, textarea, select'));
      dot.classList.toggle('is-ibeam', isInput);
      ring.classList.toggle('is-ibeam', isInput);
      dot.style.opacity = '1';
      ring.style.opacity = isInput ? '0' : '1';
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    document.addEventListener('pointerdown', () => { isPressed = true; }, { passive: true });
    document.addEventListener('pointerup', () => { isPressed = false; }, { passive: true });

    document.addEventListener('pointerover', (e) => {
      const mCard = e.target.closest('.mission-card');
      const link = e.target.closest('a[href]');
      const btn = e.target.closest('button, [role="tab"]');

      if (mCard && !e.target.closest('a, button')) {
        ringLabel.textContent = 'VIEW';
        ring.classList.add('has-label', 'is-hovering');
        targetRingScale = 1.75;
      } else if (link) {
        ringLabel.textContent = 'OPEN';
        ring.classList.add('has-label', 'is-hovering');
        targetRingScale = 1.65;
      } else if (btn) {
        ringLabel.textContent = '';
        ring.classList.remove('has-label');
        ring.classList.add('is-hovering');
        targetRingScale = 1.4;
      } else {
        ringLabel.textContent = '';
        ring.classList.remove('has-label', 'is-hovering');
        targetRingScale = 1;
      }
    });

    registerRaf((now) => {
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      if (!visible || document.hidden) return;

      const dotEase = 1 - Math.exp(-42 * dt);
      const ringEase = 1 - Math.exp(-13 * dt);
      const scaleEase = 1 - Math.exp(-16 * dt);

      dx += (mx - dx) * dotEase;
      dy += (my - dy) * dotEase;
      rx += (mx - rx) * ringEase;
      ry += (my - ry) * ringEase;

      const goalScale = isPressed ? 0.84 : targetRingScale;
      ringScale += (goalScale - ringScale) * scaleEase;

      dot.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0) scale(${ringScale.toFixed(3)})`;
    });

    // Magnetic buttons & magnetic nav links
    $$('.magnetic-btn, .nav-link').forEach((el) => {
      const strength = el.classList.contains('nav-link') ? 0.16 : 0.22;
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });

    // 3D Tilt & Holographic Sheen on System Identity Card
    const card = $('#identityCard');
    const sheen = $('#identitySheen');
    if (card && sheen) {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rotY = (px - 0.5) * 12;
        const rotX = (0.5 - py) * 12;
        card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        card.style.setProperty('--sx', `${px * 100}%`);
        card.style.setProperty('--sy', `${py * 100}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }

    // 3D Tilt + Inner Art Parallax + Spotlight on Mission Cards
    $$('.mission-card').forEach((mc) => {
      mc.addEventListener('pointermove', (e) => {
        const r = mc.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        mc.style.setProperty('--mx', `${e.clientX - r.left}px`);
        mc.style.setProperty('--my', `${e.clientY - r.top}px`);
        mc.style.setProperty('--art-x', `${((px - 0.5) * 12).toFixed(1)}px`);
        mc.style.setProperty('--art-y', `${((py - 0.5) * 8).toFixed(1)}px`);
        mc.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 6).toFixed(2)}deg) rotateY(${((px - 0.5) * 6).toFixed(2)}deg) translateY(-4px)`;
      });
      mc.addEventListener('pointerleave', () => {
        mc.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
        mc.style.setProperty('--art-x', '0px');
        mc.style.setProperty('--art-y', '0px');
      });
    });

    // Reactive Cursor Spotlight on Cert, Stat, Timeline, About & Now Cards
    $$('.cert-card, .stat-card, .timeline-card, .about-card, .now-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }, { passive: true });
    });
  }

  /* =====================================================================
     BUTTON & CARD TAP RIPPLE EFFECT (<= 400ms, GPU transform + opacity)
  ===================================================================== */
  function initRipples() {
    if (prefersReducedMotion) return;
    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest('.btn, .inspect-btn, .dock-btn, .t-chip, .arsenal-tab');
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 420);
    }, { passive: true });
  }

  /* =====================================================================
     LIVE IST CLOCK & TAB AWAY TITLE (PAUSES WHEN DOCUMENT HIDDEN)
  ===================================================================== */
  function initClockAndTitle() {
    const clockEl = $('#istClock');
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    const updateClock = () => {
      if (clockEl && !document.hidden) {
        clockEl.textContent = `${fmt.format(new Date())} IST`;
      }
    };
    let clockTimer = setInterval(updateClock, 1000);
    updateClock();

    const defaultTitle = document.title;
    document.addEventListener('visibilitychange', () => {
      document.title = document.hidden ? PROFILE.tabAwayTitle : defaultTitle;
      if (document.hidden) {
        clearInterval(clockTimer);
        clockTimer = null;
      } else {
        updateClock();
        if (!clockTimer) clockTimer = setInterval(updateClock, 1000);
      }
    });
  }

  /* =====================================================================
     HEADING SPLIT-WORD MASK REVEAL & EYEBROW TYPE-IN
  ===================================================================== */
  function initHeadingAnimations() {
    const headings = $$('.section-header .section-title, .certs-heading');
    headings.forEach((el) => {
      const text = el.textContent.trim();
      el.setAttribute('aria-label', text);
      el.classList.add('heading-anim');

      if (prefersReducedMotion) {
        el.classList.add('is-inview');
        return;
      }

      el.innerHTML = '';
      const words = text.split(' ');
      words.forEach((word, wIdx) => {
        const outer = document.createElement('span');
        outer.className = 'hd-word';
        outer.setAttribute('aria-hidden', 'true');

        const inner = document.createElement('span');
        inner.className = 'hd-word-inner';
        inner.style.setProperty('--hd-w', String(wIdx));
        inner.textContent = word;

        outer.appendChild(inner);
        el.appendChild(outer);

        if (wIdx < words.length - 1) {
          const sp = document.createElement('span');
          sp.className = 'hd-space';
          sp.setAttribute('aria-hidden', 'true');
          sp.innerHTML = '&nbsp;';
          el.appendChild(sp);
        }
      });
    });

    const eyebrows = $$('.section-header .section-eyebrow, .certs-header .section-eyebrow');
    eyebrows.forEach((eb) => {
      eb.dataset.fullText = eb.textContent.trim();
    });

    if (prefersReducedMotion) return;

    const typeEyebrow = (eb) => {
      const full = eb.dataset.fullText || '';
      clearInterval(eb._typeTimer);
      let i = 0;
      eb.textContent = '';
      eb._typeTimer = setInterval(() => {
        i += 2;
        eb.textContent = full.slice(0, i);
        if (i >= full.length) {
          eb.textContent = full;
          clearInterval(eb._typeTimer);
        }
      }, 22);
    };

    const isElInView = (el) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.98 && r.bottom > 0;
    };

    const hdObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const header = entry.target.closest('.section-header, .certs-header');
        const eb = header ? header.querySelector('.section-eyebrow') : null;
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          if (eb) {
            eb.classList.add('is-inview');
            typeEyebrow(eb);
          }
        } else {
          entry.target.classList.remove('is-inview');
          if (eb) {
            eb.classList.remove('is-inview');
            clearInterval(eb._typeTimer);
          }
        }
      });
    }, { rootMargin: '0px', threshold: 0 });

    headings.forEach((el) => {
      hdObs.observe(el);
      if (isElInView(el)) el.classList.add('is-inview');
    });
  }

  /* =====================================================================
     SCROLL REVEALS, SCROLL-SPY WITH SLIDING UNDERLINE, PARALLAX, DIVIDERS
  ===================================================================== */
  function initScrollEffects() {
    initHeadingAnimations();

    // Section scan-line dividers
    const dividers = $$('.section-scan-divider');
    if (prefersReducedMotion) {
      dividers.forEach((d) => d.classList.add('is-wiped'));
    } else {
      const divObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-wiped', entry.isIntersecting);
        });
      }, { threshold: 0.1 });
      dividers.forEach((d) => divObs.observe(d));
    }

    // Reveals (replay on scroll up & down below hero)
    const revealEls = $$('.reveal');
    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const heroRevealObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      const scrollRevealObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      }, { rootMargin: '0px', threshold: 0 });

      revealEls.forEach((el) => {
        if (el.closest('.hero')) heroRevealObs.observe(el);
        else scrollRevealObs.observe(el);
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-visible');
      });
    }

    // Animated Stat Counters
    const statVals = $$('.stat-value');
    const animateStat = (el) => {
      const target = Number(el.dataset.target);
      const start = Number(el.dataset.start || 0);
      const suffix = el.dataset.suffix || '';
      if (prefersReducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 900;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(start + (target - start) * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const statsObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateStat(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    requestAnimationFrame(() => scheduleIdle(() => {
      statVals.forEach((el) => statsObs.observe(el));
    }));

    // Journey items slide-in
    const timelineItems = $$('.timeline-item');
    if (prefersReducedMotion) {
      timelineItems.forEach((it) => it.classList.add('is-visible', 'is-reached'));
    } else {
      const tlObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      }, { rootMargin: '0px', threshold: 0 });
      timelineItems.forEach((it) => {
        tlObs.observe(it);
        const r = it.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) it.classList.add('is-visible');
      });
    }

    // Scroll-Spy with rootMargin "-45% 0px -50% 0px" & Sliding Nav / Dock Underline
    const sections = PROFILE.sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const navLinks = $$('.nav-link');
    const dockBtns = $$('.dock-btn');
    const navLinksWrap = $('.nav-links-wrap');
    const navIndicator = $('#navIndicator');
    const mobileDock = $('#mobileDock');
    const dockHighlight = $('#dockHighlight');
    const navbarWrap = $('.navbar-wrap');
    const floatingTopBtn = $('#floatingTopBtn');

    const moveNavUnderline = (activeLink) => {
      if (!navIndicator || !navLinksWrap || !activeLink) return;
      const wrapRect = navLinksWrap.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      if (linkRect.width === 0) return;
      navIndicator.style.width = `${Math.max(linkRect.width - 24, 16)}px`;
      navIndicator.style.transform = `translate3d(${linkRect.left - wrapRect.left + 12}px, 0, 0)`;
    };

    const moveDockHighlight = (activeDock) => {
      if (!dockHighlight || !mobileDock || !activeDock) return;
      const dockRect = mobileDock.getBoundingClientRect();
      const btnRect = activeDock.getBoundingClientRect();
      if (btnRect.width === 0) return;
      dockHighlight.style.width = `${btnRect.width}px`;
      dockHighlight.style.transform = `translate3d(${btnRect.left - dockRect.left}px, 0, 0)`;
    };

    const setActiveSection = (id) => {
      let activeDesktop = null;
      let activeDock = null;
      navLinks.forEach((a) => {
        const match = a.dataset.section === id;
        a.classList.toggle('is-active', match);
        if (match) activeDesktop = a;
      });
      dockBtns.forEach((a) => {
        const match = a.dataset.section === id;
        a.classList.toggle('is-active', match);
        if (match) {
          a.setAttribute('aria-current', 'page');
          activeDock = a;
        } else {
          a.removeAttribute('aria-current');
        }
      });
      if (activeDesktop) moveNavUnderline(activeDesktop);
      if (activeDock) requestAnimationFrame(() => moveDockHighlight(activeDock));
    };

    requestAnimationFrame(() => {
      moveNavUnderline(navLinks[0]);
      moveDockHighlight(dockBtns[0]);
    });
    window.addEventListener('resize', () => {
      const active = navLinks.find((a) => a.classList.contains('is-active')) || navLinks[0];
      const activeD = dockBtns.find((a) => a.classList.contains('is-active')) || dockBtns[0];
      moveNavUnderline(active);
      moveDockHighlight(activeD);
    }, { passive: true });

    const secObs = new IntersectionObserver((entries) => {
      if (window.scrollY < 80) {
        setActiveSection('overview');
        return;
      }
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach((s) => secObs.observe(s));

    // Footer Wordmark Reveal
    const wordmarkWrap = $('#footerWordmarkWrap');
    if (wordmarkWrap && !prefersReducedMotion) {
      const wmObs = new IntersectionObserver((entries) => {
        wordmarkWrap.classList.toggle('is-revealed', entries[0].isIntersecting);
      }, { threshold: 0.05 });
      wmObs.observe(wordmarkWrap);
    }

    // Shared passive, rAF-throttled Scroll Handler (Progress Bar, Navbar Hide, Back-to-Top, Parallax, Timeline)
    const progressBar = $('#scrollProgress');
    const railFill = $('#timelineRailFill');
    const timelineContainer = $('#timelineContainer');
    const bgGrid = $('#bgGrid');
    const bgGlow = $('#bgGlow');

    let lastScrollY = window.scrollY;
    let scrollAccum = 0;
    let scrollVelocity = 0;
    let ticking = false;

    const updateOnScroll = () => {
      ticking = false;
      const sy = window.scrollY;
      const dy = sy - lastScrollY;
      scrollVelocity = dy;
      lastScrollY = sy;

      if (sy < 80) setActiveSection('overview');

      // Mobile Top Bar Hide on Scroll-Down / Return on Scroll-Up (12px threshold)
      if (navbarWrap) {
        if (window.innerWidth < 1024 && !document.body.classList.contains('modal-open') && !document.body.classList.contains('palette-open')) {
          if (sy < 48) {
            navbarWrap.classList.remove('is-bar-hidden');
            scrollAccum = 0;
          } else {
            if ((dy > 0 && scrollAccum < 0) || (dy < 0 && scrollAccum > 0)) scrollAccum = 0;
            scrollAccum += dy;
            if (sy > 72 && scrollAccum > 12) navbarWrap.classList.add('is-bar-hidden');
            else if (scrollAccum < -12) navbarWrap.classList.remove('is-bar-hidden');
          }
        } else {
          navbarWrap.classList.remove('is-bar-hidden');
        }
      }

      // Floating Back-to-Top (after 1.5 screens)
      if (floatingTopBtn) {
        floatingTopBtn.classList.toggle('is-visible', sy > window.innerHeight * 1.5);
      }

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollRatio = docHeight > 0 ? Math.min(Math.max(sy / docHeight, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${scrollRatio})`;

      if (!prefersReducedMotion && resolvedPerfTier === 'full') {
        if (bgGrid) bgGrid.style.setProperty('--px-grid', `${(-sy * 0.04).toFixed(1)}px`);
        if (bgGlow) bgGlow.style.setProperty('--px-glow', `${(-sy * 0.07).toFixed(1)}px`);
      } else if (bgGrid && bgGlow) {
        bgGrid.style.setProperty('--px-grid', '0px');
        bgGlow.style.setProperty('--px-glow', '0px');
      }

      if (timelineContainer && railFill) {
        const rect = timelineContainer.getBoundingClientRect();
        const vh = window.innerHeight;
        const total = rect.height;
        const filledPx = Math.min(Math.max(vh * 0.6 - rect.top, 0), total);
        const ratio = total > 0 ? filledPx / total : 0;
        railFill.style.transform = `scaleY(${ratio})`;

        timelineItems.forEach((item) => {
          const nodeRect = item.querySelector('.timeline-node').getBoundingClientRect();
          item.classList.toggle('is-reached', nodeRect.top <= vh * 0.62);
        });
      }
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    }, { passive: true });
    updateOnScroll();

    // Virtual Keyboard & visualViewport Sync (hides dock, keeps focused input visible)
    const vv = window.visualViewport;
    if (vv) {
      let kbCheckTimer = null;
      const onViewportChange = () => {
        const kbOpen = vv.height < window.innerHeight * 0.78;
        document.body.classList.toggle('keyboard-open', kbOpen);
        if (kbOpen) {
          clearTimeout(kbCheckTimer);
          kbCheckTimer = setTimeout(() => {
            const active = document.activeElement;
            if (active && active.matches('input, textarea') && !active.closest('.palette-box')) {
              active.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
            }
          }, 250);
        }
      };
      vv.addEventListener('resize', onViewportChange, { passive: true });
      vv.addEventListener('scroll', onViewportChange, { passive: true });
    }

    document.addEventListener('focusin', (e) => {
      if (window.innerWidth < 1024 && e.target.matches('input, textarea') && !e.target.closest('.palette-box')) {
        setTimeout(() => {
          if (document.activeElement === e.target) {
            e.target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
          }
        }, 260);
      }
    });

    // Marquee driven by shared rAF loop (pauses off-screen, on hidden, and while touched; constant slow speed on phones)
    const marqueeTrack = $('#marqueeTrack');
    const marqueeWrap = marqueeTrack ? marqueeTrack.parentElement : null;
    if (marqueeTrack && marqueeWrap && !prefersReducedMotion) {
      let marqueeOffset = 0;
      let dir = -1;
      let hovered = false;
      let touched = false;
      let marqueeInView = true;

      marqueeWrap.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovered = true; }, { passive: true });
      marqueeWrap.addEventListener('pointerleave', () => { hovered = false; }, { passive: true });
      marqueeWrap.addEventListener('touchstart', () => { touched = true; }, { passive: true });
      marqueeWrap.addEventListener('touchend', () => { setTimeout(() => { touched = false; }, 350); }, { passive: true });
      marqueeWrap.addEventListener('touchcancel', () => { touched = false; }, { passive: true });

      if ('IntersectionObserver' in window) {
        const mqObs = new IntersectionObserver((entries) => {
          marqueeInView = entries[0].isIntersecting;
          marqueeTrack.classList.toggle('is-animating', marqueeInView);
        }, { threshold: 0.05 });
        mqObs.observe(marqueeWrap);
      }

      registerRaf(() => {
        if (document.hidden || hovered || touched || !marqueeInView) return;
        const halfWidth = marqueeTrack.scrollWidth / 2;
        if (halfWidth <= 0) return;

        const isPhone = window.innerWidth < 1024;
        if (isPhone) {
          marqueeOffset -= 0.55;
        } else {
          if (Math.abs(scrollVelocity) > 0.5) {
            dir = scrollVelocity >= 0 ? -1 : 1;
          }
          const speedBoost = Math.min(Math.abs(scrollVelocity) * 0.14, 4.5);
          scrollVelocity *= 0.9;
          marqueeOffset += dir * (0.65 + speedBoost);
        }

        if (marqueeOffset <= -halfWidth) marqueeOffset += halfWidth;
        if (marqueeOffset > 0) marqueeOffset -= halfWidth;
        marqueeTrack.style.transform = `translate3d(${marqueeOffset.toFixed(2)}px, 0, 0)`;
      });
    }
  }

  /* =====================================================================
     ARSENAL FILTERING (GROUPED ALL VIEW, FLIP, DIAGONAL REVEAL)
  ===================================================================== */
  function initArsenal() {
    const tabsWrap = $('#arsenalTabs');
    const tabs = $$('.arsenal-tab', tabsWrap);
    const indicator = $('#tabIndicator');
    const grid = $('#arsenalGrid');
    const groups = $$('.arsenal-group', grid);
    const badges = $$('.skill-badge', grid);

    if (!prefersReducedMotion) {
      const arsObs = new IntersectionObserver((entries) => {
        grid.classList.toggle('is-revealed', entries[0].isIntersecting);
      }, { rootMargin: '0px', threshold: 0 });
      arsObs.observe(grid);
      const gr = grid.getBoundingClientRect();
      if (gr.top < window.innerHeight && gr.bottom > 0) grid.classList.add('is-revealed');
    } else {
      grid.classList.add('is-revealed');
    }

    const moveIndicator = (tab) => {
      const wrapRect = tabsWrap.getBoundingClientRect();
      const tabRect = tab.getBoundingClientRect();
      indicator.style.width = `${tabRect.width}px`;
      indicator.style.height = `${tabRect.height}px`;
      indicator.style.top = `${tabRect.top - wrapRect.top}px`;
      indicator.style.transform = `translate3d(${tabRect.left - wrapRect.left + tabsWrap.scrollLeft}px, 0, 0)`;
    };

    requestAnimationFrame(() => moveIndicator(tabs[0]));
    window.addEventListener('resize', () => {
      const active = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
      moveIndicator(active);
    });

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const selectedCat = tab.dataset.category;
        tabs.forEach((t) => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
        moveIndicator(tab);
        tab.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });

        const firstRects = new Map();
        badges.forEach((b) => {
          if (b.offsetParent !== null) firstRects.set(b, b.getBoundingClientRect());
        });

        groups.forEach((grp) => {
          const show = selectedCat === 'All' || grp.dataset.category === selectedCat;
          grp.style.display = show ? 'grid' : 'none';
          const heading = grp.querySelector('.arsenal-group-title');
          if (heading) heading.style.display = selectedCat === 'All' ? 'block' : 'none';
        });

        if (prefersReducedMotion) return;

        badges.forEach((b) => {
          if (b.offsetParent === null) return;
          const first = firstRects.get(b);
          const last = b.getBoundingClientRect();
          if (first) {
            const dx = first.left - last.left;
            const dy = first.top - last.top;
            if (dx !== 0 || dy !== 0) {
              b.style.transition = 'none';
              b.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
            }
          } else {
            b.style.transition = 'none';
            b.style.opacity = '0';
            b.style.transform = 'scale(0.92)';
          }
        });

        void grid.offsetWidth;

        requestAnimationFrame(() => {
          badges.forEach((b) => {
            if (b.offsetParent === null) return;
            b.style.transition = 'transform 0.4s var(--ease), opacity 0.32s var(--ease)';
            b.style.opacity = '1';
            b.style.transform = 'translate3d(0, 0, 0) scale(1)';
          });
        });
      });
    });

    // Touch Popover for Arsenal "Used in:" (one at a time, closes on outside tap, Esc, or scroll)
    const popover = document.createElement('div');
    popover.className = 'used-in-popover';
    popover.setAttribute('role', 'tooltip');
    document.body.appendChild(popover);
    let activeBadge = null;

    const closePopover = () => {
      activeBadge = null;
      popover.classList.remove('is-open');
    };

    badges.forEach((badge) => {
      if (!badge.dataset.used) return;
      badge.addEventListener('click', (e) => {
        if (isFinePointer && window.innerWidth >= 1024) return;
        e.stopPropagation();
        if (activeBadge === badge && popover.classList.contains('is-open')) {
          closePopover();
          return;
        }
        activeBadge = badge;
        popover.textContent = badge.dataset.used;
        popover.classList.add('is-open');
        const br = badge.getBoundingClientRect();
        const pr = popover.getBoundingClientRect();
        const left = Math.max(12, Math.min(window.innerWidth - pr.width - 12, br.left + br.width / 2 - pr.width / 2));
        const top = br.top - pr.height - 8 > 64 ? br.top - pr.height - 8 : br.bottom + 8;
        popover.style.left = `${left}px`;
        popover.style.top = `${top}px`;
      });
    });

    document.addEventListener('click', (e) => {
      if (activeBadge && !e.target.closest('.skill-badge')) closePopover();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePopover();
    });
    window.addEventListener('scroll', () => {
      if (activeBadge) closePopover();
    }, { passive: true });
  }

  /* =====================================================================
     PROJECT CASE-STUDY MODAL (VIEW TRANSITIONS / FLIP, CAROUSEL, SIMULATED DEMO)
  ===================================================================== */
  function buildArchitectureSvg(project) {
    if (!project.diagram || !Array.isArray(project.diagram.nodes)) return '';
    const nodes = project.diagram.nodes;
    const boxW = 122;
    const boxH = 56;
    const y = 34;
    const xs = [16, 166, 316, 466];
    const svgW = 604;
    const svgH = 148;

    const paths = xs.slice(0, -1).map((x, idx) => {
      const x1 = x + boxW;
      const x2 = xs[idx + 1];
      const midY = y + boxH / 2;
      return `
        <path id="edge-${project.id}-${idx}" d="M ${x1} ${midY} L ${x2} ${midY}" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
        <circle r="4" fill="var(--accent)">
          <animateMotion dur="${1.4 + idx * 0.15}s" repeatCount="indefinite" begin="${idx * 0.3}s">
            <mpath href="#edge-${project.id}-${idx}"/>
          </animateMotion>
        </circle>`;
    }).join('');

    const retPath = `M ${xs[3] + boxW / 2} ${y + boxH} L ${xs[3] + boxW / 2} 124 L ${xs[0] + boxW / 2} 124 L ${xs[0] + boxW / 2} ${y + boxH}`;
    const returnRoute = `
      <path id="edge-${project.id}-ret" d="${retPath}" stroke="color-mix(in srgb, var(--accent) 45%, transparent)" stroke-width="1.8" stroke-dasharray="5 5" fill="none"/>
      <circle r="4" fill="#fafafa">
        <animateMotion dur="2.6s" repeatCount="indefinite">
          <mpath href="#edge-${project.id}-ret"/>
        </animateMotion>
      </circle>`;

    const nodeRects = nodes.map((nd, idx) => {
      const x = xs[idx];
      return `
        <g>
          <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="10" fill="rgba(17,17,20,0.95)" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="${x + boxW / 2}" y="${y + 24}" text-anchor="middle" fill="#fafafa" font-family="Space Grotesk, sans-serif" font-size="12" font-weight="600">${nd.label}</text>
          <text x="${x + boxW / 2}" y="${y + 42}" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="12">${nd.sub}</text>
        </g>`;
    }).join('');

    const desktopSvg = `<svg class="arch-svg--desktop" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="${project.title} data flow architecture">${paths}${returnRoute}${nodeRects}</svg>`;

    // Vertical top-to-bottom architecture SVG for phones (packets flow downward)
    const mW = 280;
    const mBoxW = 216;
    const mBoxH = 52;
    const mX = 16;
    const mGap = 28;
    const mH = nodes.length * mBoxH + (nodes.length - 1) * mGap + 24;

    const mEdges = nodes.slice(0, -1).map((_, idx) => {
      const y1 = 12 + idx * (mBoxH + mGap) + mBoxH;
      const y2 = y1 + mGap;
      const cx = mX + mBoxW / 2;
      return `
        <path id="medge-${project.id}-${idx}" d="M ${cx} ${y1} L ${cx} ${y2}" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
        <circle r="4" fill="var(--accent)">
          <animateMotion dur="1.3s" repeatCount="indefinite" begin="${idx * 0.3}s">
            <mpath href="#medge-${project.id}-${idx}"/>
          </animateMotion>
        </circle>`;
    }).join('');

    const mRetY1 = 12 + (nodes.length - 1) * (mBoxH + mGap) + mBoxH / 2;
    const mRetY2 = 12 + mBoxH / 2;
    const mRetX = mX + mBoxW;
    const mRetPath = `M ${mRetX} ${mRetY1} L ${mRetX + 26} ${mRetY1} L ${mRetX + 26} ${mRetY2} L ${mRetX} ${mRetY2}`;
    const mRet = `
      <path id="medge-${project.id}-ret" d="${mRetPath}" stroke="color-mix(in srgb, var(--accent) 45%, transparent)" stroke-width="1.8" stroke-dasharray="5 5" fill="none"/>
      <circle r="4" fill="#fafafa">
        <animateMotion dur="2.6s" repeatCount="indefinite">
          <mpath href="#medge-${project.id}-ret"/>
        </animateMotion>
      </circle>`;

    const mNodes = nodes.map((nd, idx) => {
      const ny = 12 + idx * (mBoxH + mGap);
      return `
        <g>
          <rect x="${mX}" y="${ny}" width="${mBoxW}" height="${mBoxH}" rx="10" fill="rgba(17,17,20,0.95)" stroke="var(--accent)" stroke-width="1.4"/>
          <text x="${mX + mBoxW / 2}" y="${ny + 22}" text-anchor="middle" fill="#fafafa" font-family="Space Grotesk, sans-serif" font-size="13" font-weight="600">${nd.label}</text>
          <text x="${mX + mBoxW / 2}" y="${ny + 40}" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="12">${nd.sub}</text>
        </g>`;
    }).join('');

    const mobileSvg = `<svg class="arch-svg--mobile" viewBox="0 0 ${mW} ${mH}" role="img" aria-label="${project.title} vertical architecture flow">${mEdges}${mRet}${mNodes}</svg>`;

    return `${desktopSvg}${mobileSvg}`;
  }

  function renderCropDemo(container) {
    container.hidden = false;
    container.innerHTML = `
      <div class="sim-demo-head">
        <div>
          <span class="mission-tag">SIMULATED DEMO</span>
          <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--muted);margin-left:8px;">Crop Scan Preview</span>
        </div>
        <button type="button" class="inspect-btn inspect-btn--live" id="runSimScanBtn">RUN SCAN</button>
      </div>
      <div class="sim-demo-stage" id="simStage">
        <div class="sim-scan-line" aria-hidden="true"></div>
        <svg viewBox="0 0 320 120" width="320" height="120" aria-hidden="true">
          <path d="M160 104V48M160 72c-22 0-32-18-26-34 16 3 28 16 26 34zM160 62c22 0 32-18 26-34-16 3-28 16-26 34z" fill="none" stroke="#22c55e" stroke-width="2.2"/>
          <g class="sim-box">
            <rect x="116" y="22" width="88" height="86" rx="4" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 3"/>
            <text x="160" y="16" text-anchor="middle" font-family="monospace" font-size="12" fill="var(--accent)">REGION LOCKED</text>
          </g>
        </svg>
      </div>
      <div class="sim-results" id="simResults"></div>`;

    const btn = $('#runSimScanBtn', container);
    const stage = $('#simStage', container);
    const results = $('#simResults', container);

    btn.addEventListener('click', () => {
      stage.classList.remove('is-scanning', 'is-done');
      results.innerHTML = '';
      void stage.offsetWidth;
      stage.classList.add('is-scanning');

      setTimeout(() => {
        stage.classList.add('is-done');
        const chips = ['Leaf Region Detected', 'Multilingual Advisory Ready', 'Open-Meteo Context Synced'];
        chips.forEach((txt, idx) => {
          setTimeout(() => {
            const sp = document.createElement('span');
            sp.className = 'feature-pill';
            sp.textContent = txt;
            results.appendChild(sp);
          }, idx * 180);
        });
      }, prefersReducedMotion ? 10 : 1200);
    });
  }

  function initMissionModal() {
    const backdrop = $('#missionModalBackdrop');
    const dialog = $('#missionModal');
    const handleBar = $('#modalDragHandle');
    const modalHead = $('#modalHead');
    const closeBtn = $('#modalCloseBtn');
    let lastTrigger = null;

    const populateModal = (proj) => {
      const meta = $('#modalMeta');
      meta.innerHTML = '';
      const tag = document.createElement('span');
      tag.className = 'mission-tag';
      tag.textContent = proj.tag;
      meta.appendChild(tag);
      if (proj.status && !isPlaceholder(proj.status)) {
        meta.appendChild(buildStatusBadge(proj.status));
      }
      if (proj.honestBadge) {
        const hb = document.createElement('span');
        hb.className = 'feature-pill';
        hb.textContent = proj.honestBadge;
        meta.appendChild(hb);
      }

      $('#modalTitle').textContent = proj.title;

      const renderNote = $('#modalRenderNote');
      const noteParts = [];
      if (proj.simulatedNote) noteParts.push(proj.simulatedNote);
      if (proj.hostedOnRender) {
        noteParts.push(
          proj.demoModeConfirmed
            ? 'Free-tier hosting: first load may take up to a minute. Demo mode available.'
            : 'Free-tier hosting: first load may take up to a minute.'
        );
      }
      if (noteParts.length > 0) {
        renderNote.hidden = false;
        renderNote.textContent = noteParts.join(' ');
      } else {
        renderNote.hidden = true;
      }

      // Lazy-loaded scroll-snap screenshot carousel with CSS art fallback
      const media = $('#modalMedia');
      media.innerHTML = '';
      if (Array.isArray(proj.shots) && proj.shots.length > 0) {
        const car = document.createElement('div');
        car.className = 'shot-carousel';
        const track = document.createElement('div');
        track.className = 'shot-track';
        proj.shots.forEach((src, i) => {
          const img = document.createElement('img');
          img.className = 'shot-slide';
          img.src = src;
          img.alt = `${proj.title} screenshot ${i + 1}`;
          img.loading = 'lazy';
          img.decoding = 'async';
          img.width = 1280;
          img.height = 720;
          track.appendChild(img);
        });
        car.appendChild(track);
        if (proj.shots.length > 1) {
          const ctrl = document.createElement('div');
          ctrl.className = 'shot-controls';
          const prevB = document.createElement('button');
          prevB.type = 'button';
          prevB.className = 'inspect-btn';
          prevB.textContent = 'PREV';
          const dotsWrap = document.createElement('div');
          dotsWrap.className = 'shot-dots';
          const dots = proj.shots.map((_, i) => {
            const d = document.createElement('button');
            d.type = 'button';
            d.className = 'shot-dot' + (i === 0 ? ' is-active' : '');
            d.setAttribute('aria-label', `Slide ${i + 1}`);
            d.addEventListener('click', () => {
              const targetSlide = track.children[i];
              if (targetSlide) track.scrollTo({ left: targetSlide.offsetLeft, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            });
            dotsWrap.appendChild(d);
            return d;
          });
          const nextB = document.createElement('button');
          nextB.type = 'button';
          nextB.className = 'inspect-btn';
          nextB.textContent = 'NEXT';

          let activeSlide = 0;
          const jumpSlide = (delta) => {
            activeSlide = (activeSlide + delta + proj.shots.length) % proj.shots.length;
            const targetSlide = track.children[activeSlide];
            if (targetSlide) track.scrollTo({ left: targetSlide.offsetLeft, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          };
          prevB.addEventListener('click', () => jumpSlide(-1));
          nextB.addEventListener('click', () => jumpSlide(1));
          track.addEventListener('scroll', () => {
            const w = track.children[0] ? track.children[0].offsetWidth : 1;
            activeSlide = Math.min(proj.shots.length - 1, Math.max(0, Math.round(track.scrollLeft / w)));
            dots.forEach((d, idx) => d.classList.toggle('is-active', idx === activeSlide));
          }, { passive: true });
          ctrl.append(prevB, dotsWrap, nextB);
          car.appendChild(ctrl);
        }
        media.appendChild(car);
      } else {
        const fallback = document.createElement('div');
        fallback.className = 'mission-art';
        fallback.innerHTML = buildProjectArt(proj.artType);
        media.appendChild(fallback);
      }

      $('#modalProblem').textContent = proj.problem || proj.description;
      $('#modalSolution').textContent = proj.solution || proj.description;
      $('#modalRole').textContent = proj.role || '';
      $('#modalChallenges').textContent = proj.challenges || '';
      $('#modalResult').textContent = proj.result || '';

      const featUl = $('#modalFeatures');
      featUl.innerHTML = '';
      (proj.features || []).forEach((f) => {
        const li = document.createElement('li');
        li.textContent = f;
        featUl.appendChild(li);
      });

      const pills = $('#modalPills');
      pills.innerHTML = '';
      proj.tech.forEach((t) => {
        if (isPlaceholder(t)) return;
        const sp = document.createElement('span');
        sp.className = 'tech-pill';
        sp.textContent = t;
        pills.appendChild(sp);
      });
      (proj.featureTags || []).forEach((ft) => {
        const sp = document.createElement('span');
        sp.className = 'feature-pill';
        sp.textContent = ft;
        pills.appendChild(sp);
      });

      $('#modalDiagram').innerHTML = buildArchitectureSvg(proj);

      const demoBox = $('#modalDemo');
      if (proj.hasCropDemo) {
        renderCropDemo(demoBox);
      } else {
        demoBox.hidden = true;
        demoBox.innerHTML = '';
      }

      const actions = $('#modalActions');
      actions.innerHTML = '';
      const addActionBtn = (label, url) => {
        if (!url || isPlaceholder(url)) return;
        const a = document.createElement('a');
        a.className = 'btn btn-primary';
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        const sp = document.createElement('span');
        if (/\blive\b/i.test(label)) {
          sp.style.display = 'inline-flex';
          sp.style.alignItems = 'center';
          sp.style.gap = '8px';
          const dot = document.createElement('span');
          dot.className = 'live-dot';
          dot.setAttribute('aria-hidden', 'true');
          sp.appendChild(dot);
        }
        sp.appendChild(document.createTextNode(label));
        a.appendChild(sp);
        actions.appendChild(a);
      };
      addActionBtn('OPEN LIVE DEPLOYMENT', proj.liveUrl);
      addActionBtn('VIEW GITHUB REPO', proj.repoUrl);
      if (proj.video && !isPlaceholder(proj.video)) {
        addActionBtn('Watch 90s walkthrough', proj.video);
      }
    };

    const closeModal = (fromPop = false) => {
      if (!backdrop.classList.contains('is-open')) return;
      dialog.style.transform = '';
      dialog.style.transition = '';
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      unlockBodyScroll('modal-open');
      if (!fromPop) popSheetHistory('mission');
      if (lastTrigger) lastTrigger.focus();
    };

    const openModal = (projectId, triggerEl) => {
      const proj = PROFILE.projects.find((p) => p.id === projectId);
      if (!proj) return;
      lastTrigger = triggerEl;
      const isDesktop = window.innerWidth >= 768;

      const reveal = () => {
        populateModal(proj);
        dialog.scrollTop = 0;
        lockBodyScroll('modal-open');
        backdrop.setAttribute('aria-hidden', 'false');
        backdrop.classList.add('is-open');
      };

      pushSheetHistory('mission', closeModal);

      if (isDesktop && typeof document.startViewTransition === 'function' && !prefersReducedMotion) {
        document.startViewTransition(reveal);
        closeBtn.focus();
        return;
      }

      reveal();
      const cardEl = isDesktop && triggerEl ? triggerEl.closest('.mission-card') : null;
      if (cardEl && !prefersReducedMotion) {
        const fromRect = cardEl.getBoundingClientRect();
        const toRect = dialog.getBoundingClientRect();
        const dx = (fromRect.left + fromRect.width / 2) - (toRect.left + toRect.width / 2);
        const dy = (fromRect.top + fromRect.height / 2) - (toRect.top + toRect.height / 2);
        const sx = Math.max(fromRect.width / toRect.width, 0.35);
        const sy = Math.max(fromRect.height / toRect.height, 0.35);
        dialog.style.transition = 'none';
        dialog.style.opacity = '0.4';
        dialog.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
        void dialog.offsetWidth;
        requestAnimationFrame(() => {
          dialog.style.transition = 'transform 0.42s var(--ease), opacity 0.3s var(--ease)';
          dialog.style.opacity = '1';
          dialog.style.transform = 'translate3d(0, 0, 0) scale(1)';
        });
      }

      closeBtn.focus();
    };

    // Mobile bottom-sheet swipe-down dismiss (only when scrolled to top & drag starts on handle or header)
    let dragStartY = null;
    let dragDy = 0;
    const onSheetStart = (e) => {
      if (window.innerWidth >= 768 || dialog.scrollTop > 2) return;
      if (e.target.closest('button, a')) return;
      dragStartY = e.clientY;
      dragDy = 0;
      dialog.style.transition = 'none';
    };
    const onSheetMove = (e) => {
      if (dragStartY === null) return;
      dragDy = Math.max(0, e.clientY - dragStartY);
      if (dragDy > 0) dialog.style.transform = `translate3d(0, ${dragDy}px, 0)`;
    };
    const onSheetEnd = () => {
      if (dragStartY === null) return;
      dragStartY = null;
      dialog.style.transition = '';
      if (dragDy > 90) closeModal();
      else dialog.style.transform = '';
    };
    [handleBar, modalHead].forEach((zone) => {
      if (!zone) return;
      zone.addEventListener('pointerdown', onSheetStart, { passive: true });
    });
    window.addEventListener('pointermove', onSheetMove, { passive: true });
    window.addEventListener('pointerup', onSheetEnd, { passive: true });
    window.addEventListener('pointercancel', onSheetEnd, { passive: true });

    $$('[data-inspect]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.inspect, btn));
    });

    closeBtn.addEventListener('click', () => closeModal());
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (!backdrop.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = $$('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])', dialog)
          .filter((el) => !el.disabled && el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* =====================================================================
     TERMINAL (SAFE TEXTCONTENT, COLOR-CODED NORMAL WEIGHT, MATRIX ESC STOP)
  ===================================================================== */
  function initTerminal() {
    const win = $('#terminalWindow');
    const log = $('#terminalLog');
    const form = $('#terminalForm');
    const input = $('#terminalInput');
    const chipsWrap = $('#terminalChips');
    const collapseBtn = $('#termCollapseBtn');
    const clearBtn = $('#termClearBtn');
    const fullscreenBtn = $('#termFullscreenBtn');
    const matrixCanvas = $('#matrixCanvas');

    const COMMAND_LIST = [
      'help', 'about', 'skills', 'projects', 'contact', 'resume', 'github', 'linkedin', 'clear',
      'whoami', 'ls', 'neofetch', 'theme', 'date', 'history', 'matrix', 'sudo hire yogesh'
    ];
    const cmdHistory = [];
    let historyIdx = -1;
    let typingQueue = Promise.resolve();
    let demoTriggered = false;

    const appendLine = (text, variant = '') => {
      const div = document.createElement('div');
      div.className = 't-line' + (variant ? ` t-line--${variant}` : '');
      div.textContent = text;
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
      return div;
    };

    const appendKV = (label, value) => {
      const div = document.createElement('div');
      div.className = 't-line';
      const lbl = document.createElement('span');
      lbl.className = 't-lbl';
      lbl.textContent = `${label.padEnd(14, ' ')}: `;
      const val = document.createElement('span');
      val.className = 't-val';
      val.textContent = value;
      div.append(lbl, val);
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
    };

    const typeLines = (lines, variant = '') => {
      if (prefersReducedMotion) {
        lines.forEach((ln) => {
          if (typeof ln === 'object' && ln.k) appendKV(ln.k, ln.v);
          else appendLine(ln, variant);
        });
        return Promise.resolve();
      }
      typingQueue = typingQueue.then(async () => {
        for (const item of lines) {
          if (typeof item === 'object' && item.k) {
            appendKV(item.k, item.v);
            await new Promise((r) => setTimeout(r, 28));
            continue;
          }
          const div = appendLine('', variant);
          const step = item.length > 48 ? 3 : 1;
          for (let i = 0; i <= item.length; i += step) {
            div.textContent = item.slice(0, i);
            log.scrollTop = log.scrollHeight;
            await new Promise((r) => setTimeout(r, 9));
          }
          div.textContent = item;
        }
      });
      return typingQueue;
    };

    const levenshtein = (a, b) => {
      const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
      for (let i = 0; i <= a.length; i++) dp[i][0] = i;
      for (let j = 0; j <= b.length; j++) dp[0][j] = j;
      for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
          dp[i][j] = a[i - 1] === b[j - 1]
            ? dp[i - 1][j - 1]
            : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
      }
      return dp[a.length][b.length];
    };

    let matrixActive = false;
    let matrixDrawFn = null;
    const stopMatrix = () => {
      if (!matrixActive) return;
      matrixActive = false;
      matrixCanvas.classList.remove('is-active');
      const ctx = matrixCanvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, matrixCanvas.width, matrixCanvas.height);
      if (matrixDrawFn) unregisterRaf(matrixDrawFn);
    };

    const startMatrix = () => {
      if (prefersReducedMotion) {
        appendLine('Matrix animation skipped due to prefers-reduced-motion.', 'muted');
        return;
      }
      const ctx = matrixCanvas.getContext('2d');
      if (!ctx) return;
      const isPhone = window.innerWidth < 768;
      const rect = $('#terminalBody').getBoundingClientRect();
      matrixCanvas.width = Math.max(rect.width, 280);
      matrixCanvas.height = Math.max(rect.height, 220);
      const stepX = isPhone ? 22 : 14;
      const maxDur = isPhone ? 3000 : 5000;
      const cols = Math.floor(matrixCanvas.width / stepX);
      const drops = Array(cols).fill(1);
      const glyphs = '01YKFASTAPISQLAI';
      matrixActive = true;
      matrixCanvas.classList.add('is-active');

      const startTime = performance.now();
      matrixDrawFn = (now) => {
        if (!matrixActive || document.hidden || now - startTime > maxDur) {
          stopMatrix();
          return;
        }
        const accent = ACCENTS[currentAccentKey] || '#ef4444';
        ctx.fillStyle = 'rgba(9, 9, 11, 0.14)';
        ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
        ctx.fillStyle = accent;
        ctx.font = '13px JetBrains Mono, monospace';
        for (let i = 0; i < drops.length; i++) {
          const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
          ctx.fillText(ch, i * stepX, drops[i] * 14);
          if (drops[i] * 14 > matrixCanvas.height && Math.random() > 0.97) drops[i] = 0;
          drops[i]++;
        }
      };
      registerRaf(matrixDrawFn);
      appendLine(`Executing ${maxDur / 1000}s matrix code rain (tap or press Esc to stop)...`, 'accent');
    };

    matrixCanvas.addEventListener('click', stopMatrix);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && matrixActive) stopMatrix();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && matrixActive) stopMatrix();
    });

    const executeCommand = (raw) => {
      const trimmed = raw.trim();
      appendLine(`visitor@yogesh.os:~$ ${trimmed}`, 'cmd');
      if (!trimmed) return;

      cmdHistory.push(trimmed);
      historyIdx = cmdHistory.length;

      const lower = trimmed.toLowerCase();
      const parts = lower.split(/\s+/);
      const cmd = parts[0];
      const arg = parts.slice(1).join(' ');

      if (lower === 'sudo hire yogesh') {
        typeLines([
          '[sudo] password for recruiter: ********',
          'Access granted. Dispatching offer packet to Yogesh Kumar...',
          { k: 'Status', v: PROFILE.availability },
          'Run `contact` to initiate connection immediately.'
        ], 'accent');
        triggerConfetti();
        return;
      }

      switch (cmd) {
        case 'help':
          typeLines([
            { k: 'Core', v: 'help, about, skills, projects, contact, resume, github, linkedin, clear' },
            { k: 'Extras', v: 'whoami, ls, neofetch, theme [crimson|cyan|violet], date, history, matrix' },
            { k: 'Easter Egg', v: 'sudo hire yogesh' }
          ]);
          break;
        case 'about':
          typeLines([
            { k: 'Name', v: PROFILE.name },
            { k: 'Role', v: PROFILE.identityCard.role },
            { k: 'Based In', v: PROFILE.identityCard.based_in },
            { k: 'Institute', v: PROFILE.identityCard.institute },
            { k: 'Focus', v: PROFILE.identityCard.focus.join(', ') },
            { k: 'Bio', v: PROFILE.intro }
          ]);
          break;
        case 'skills':
          typeLines(PROFILE.skills.map((g) => ({ k: g.category, v: g.items.map((i) => i.name).join(', ') })));
          break;
        case 'projects':
          typeLines(
            PROFILE.projects
              .filter((p) => !p.isPlaceholderBuild)
              .map((p, i) => ({ k: `Mission ${i + 1}`, v: `${p.title} (${p.tech.slice(0, 5).join(', ')})` }))
          );
          break;
        case 'contact': {
          const rows = [
            { k: 'Email', v: getEmail() },
            { k: 'GitHub', v: PROFILE.links.github },
            { k: 'LinkedIn', v: PROFILE.links.linkedin },
            { k: 'Resume', v: PROFILE.links.resume }
          ].filter((r) => r.v && !isPlaceholder(r.v));
          typeLines(rows);
          break;
        }
        case 'resume':
          typeLines([{ k: 'Resume', v: 'Triggering resume download...' }], 'accent');
          handleResumeDownload();
          break;
        case 'github':
          typeLines([{ k: 'GitHub', v: `Opening ${PROFILE.links.github}` }], 'accent');
          window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer');
          break;
        case 'linkedin':
          typeLines([
            { k: 'LinkedIn', v: PROFILE.links.linkedin },
            { k: 'Handle', v: PROFILE.links.linkedinDisplay }
          ], 'accent');
          window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer');
          break;
        case 'clear':
          log.innerHTML = '';
          break;
        case 'whoami':
          typeLines([{ k: 'Session', v: `visitor@yogesh.os -> inspecting ${PROFILE.name}` }]);
          break;
        case 'ls':
          typeLines([{ k: 'Sections', v: PROFILE.sections.map((s) => `${s.id}/`).join('   ') }]);
          break;
        case 'neofetch': {
          const realTech = computeRealTechCount();
          const built = PROFILE.projects.filter((p) => !p.isPlaceholderBuild).length;
          if (window.innerWidth < 480) {
            typeLines([
              '  __  __ _  __',
              '  \\ \\/ /| |/ /  yogesh.os',
              '   \\  / |   <   ---------',
              `    \\/  |_|\\_\\  Grad: ${PROFILE.graduationYear}`,
              `  Stack: ${realTech} tech · ${built} apps`,
              `  LinkedIn: ${PROFILE.links.linkedinDisplay}`,
              `  Accent: ${currentAccentKey}`
            ], 'accent');
          } else {
            typeLines([
              '  __   __ _  __    visitor@yogesh.os',
              '  \\ \\ / /| |/ /    -----------------',
              `   \\ V / | ' /     Host     : ${PROFILE.identityCard.institute}`,
              `    | |  | . \\     Grad     : ${PROFILE.graduationYear}`,
              `    |_|  |_|\\_\\    Stack    : ${realTech} technologies | ${built} missions`,
              `                   LinkedIn : ${PROFILE.links.linkedinDisplay}`,
              `                   Accent   : ${currentAccentKey}`
            ], 'accent');
          }
          break;
        }
        case 'theme':
          if (!arg) {
            typeLines([{ k: 'Theme', v: `${currentAccentKey} (usage: theme [crimson|cyan|violet])` }]);
          } else if (setAccent(arg)) {
            typeLines([{ k: 'Theme', v: `Accent updated to ${arg}` }], 'accent');
          } else {
            typeLines([`Unknown theme "${arg}". Available: crimson, cyan, violet.`], 'muted');
          }
          break;
        case 'date': {
          const ist = new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            dateStyle: 'full',
            timeStyle: 'medium'
          }).format(new Date());
          typeLines([{ k: 'IST', v: ist }]);
          break;
        }
        case 'history':
          typeLines(cmdHistory.map((c, i) => ({ k: `#${i + 1}`, v: c })));
          break;
        case 'matrix':
          startMatrix();
          break;
        default: {
          let best = null;
          let bestDist = Infinity;
          for (const candidate of COMMAND_LIST) {
            const d = levenshtein(lower, candidate);
            if (d < bestDist) {
              bestDist = d;
              best = candidate;
            }
          }
          const suggestion = best && bestDist <= 4 ? ` Did you mean "${best}"?` : '';
          typeLines([`command not found: ${trimmed}.${suggestion}`], 'muted');
        }
      }
    };

    ['help', 'about', 'skills', 'projects', 'contact', 'resume', 'github', 'linkedin', 'neofetch', 'matrix', 'clear'].forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 't-chip';
      btn.textContent = c;
      btn.addEventListener('click', () => {
        win.classList.remove('is-collapsed');
        executeCommand(c);
        if (isFinePointer && window.innerWidth >= 1024) input.focus();
      });
      chipsWrap.appendChild(btn);
    });

    const stepHistory = (delta) => {
      if (delta < 0 && cmdHistory.length > 0) {
        historyIdx = Math.max(0, historyIdx - 1);
        input.value = cmdHistory[historyIdx] || '';
      } else if (delta > 0) {
        if (historyIdx < cmdHistory.length - 1) {
          historyIdx++;
          input.value = cmdHistory[historyIdx];
        } else {
          historyIdx = cmdHistory.length;
          input.value = '';
        }
      }
    };

    const autocompleteCmd = () => {
      const val = input.value.trim().toLowerCase();
      if (!val) return;
      const match = COMMAND_LIST.find((c) => c.startsWith(val));
      if (match) input.value = match;
    };

    const prevBtn = $('#termPrevBtn');
    const nextBtn = $('#termNextBtn');
    const tabBtn = $('#termTabBtn');
    const fsCloseBtn = $('#termFsCloseBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => stepHistory(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepHistory(1));
    if (tabBtn) tabBtn.addEventListener('click', () => autocompleteCmd());

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value;
      input.value = '';
      executeCommand(val);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        stepHistory(-1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        stepHistory(1);
      } else if (e.key === 'Tab') {
        e.preventDefault();
        autocompleteCmd();
      } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        log.innerHTML = '';
      }
    });

    const setTermFullscreen = (open, fromPop = false) => {
      win.classList.remove('is-collapsed');
      if (open) {
        win.classList.add('is-fullscreen');
        lockBodyScroll('terminal-fs-open');
        pushSheetHistory('terminal-fs', (pop) => setTermFullscreen(false, pop));
        if (isFinePointer && window.innerWidth >= 1024) input.focus();
      } else {
        win.classList.remove('is-fullscreen');
        unlockBodyScroll('terminal-fs-open');
        if (!fromPop) popSheetHistory('terminal-fs');
      }
    };

    collapseBtn.addEventListener('click', () => {
      if (win.classList.contains('is-fullscreen')) setTermFullscreen(false);
      win.classList.toggle('is-collapsed');
    });
    clearBtn.addEventListener('click', () => {
      log.innerHTML = '';
    });
    fullscreenBtn.addEventListener('click', () => {
      setTermFullscreen(!win.classList.contains('is-fullscreen'));
    });
    if (fsCloseBtn) {
      fsCloseBtn.addEventListener('click', () => setTermFullscreen(false));
    }

    const autoRunHelp = async () => {
      if (demoTriggered) return;
      demoTriggered = true;
      win.classList.remove('is-collapsed');
      if (prefersReducedMotion) {
        executeCommand('help');
        return;
      }
      const cmd = 'help';
      input.value = '';
      for (let i = 1; i <= cmd.length; i++) {
        input.value = cmd.slice(0, i);
        await new Promise((r) => setTimeout(r, 95));
      }
      input.value = '';
      executeCommand(cmd);
    };

    const termObs = new IntersectionObserver((entries, obs) => {
      if (entries[0].isIntersecting) {
        obs.disconnect();
        autoRunHelp();
      }
    }, { threshold: 0.35 });
    termObs.observe(win);

    window.__launchTerminal = () => {
      win.classList.remove('is-collapsed');
      const alreadyRan = demoTriggered;
      $('#terminal').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      setTimeout(() => {
        if (isFinePointer && window.innerWidth >= 1024) input.focus();
        if (!demoTriggered) autoRunHelp();
        else if (alreadyRan) executeCommand('help');
      }, 420);
    };
  }

  /* =====================================================================
     CONFETTI BURST (SHARED RAF LOOP)
  ===================================================================== */
  function triggerConfetti() {
    if (prefersReducedMotion) return;
    const canvas = $('#confettiCanvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const accent = ACCENTS[currentAccentKey] || '#ef4444';
    const colors = [accent, '#fafafa', '#a1a1aa'];
    const totalPieces = window.innerWidth < 768 ? 55 : 70;
    const pieces = Array.from({ length: totalPieces }, () => ({
      x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 180,
      y: window.innerHeight * 0.65,
      vx: (Math.random() - 0.5) * 11,
      vy: -(Math.random() * 11 + 5),
      size: Math.random() * 6 + 4,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    }));

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;
      pieces.forEach((p) => {
        p.vy += 0.34;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.alpha -= 0.012;
        if (p.alpha > 0 && p.y < window.innerHeight + 40) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(p.alpha, 0);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      });
      if (alive === 0) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        canvas.width = 0;
        canvas.height = 0;
        unregisterRaf(tick);
      }
    };
    registerRaf(tick);
  }

  /* =====================================================================
     CONTACT FORM (EMAILJS, HONEYPOT, 30S RATE LIMIT, MAILTO FALLBACK)
  ===================================================================== */
  function initContactForm() {
    const form = $('#contactForm');
    const honeypot = $('#contactHoneypot');
    const nameEl = $('#contactName');
    const emailEl = $('#contactEmail');
    const msgEl = $('#contactMessage');
    const errName = $('#errName');
    const errEmail = $('#errEmail');
    const errMsg = $('#errMessage');
    const submitBtn = $('#submitBtn');
    const statusEl = $('#formStatus');

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let lastSubmitTime = 0;

    const setErr = (el, msg) => {
      el.innerHTML = '';
      if (!msg) return;
      el.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
      el.appendChild(document.createTextNode(msg));
    };

    const validateField = (type) => {
      if (type === 'name') {
        const ok = nameEl.value.trim().length >= 2;
        setErr(errName, ok ? '' : 'Enter at least 2 characters.');
        return ok;
      }
      if (type === 'email') {
        const ok = emailRe.test(emailEl.value.trim());
        setErr(errEmail, ok ? '' : 'Enter a valid email address.');
        return ok;
      }
      const ok = msgEl.value.trim().length >= 10;
      setErr(errMessage, ok ? '' : 'Message must be at least 10 characters.');
      return ok;
    };

    nameEl.addEventListener('blur', () => validateField('name'));
    emailEl.addEventListener('blur', () => validateField('email'));
    msgEl.addEventListener('blur', () => validateField('message'));

    nameEl.addEventListener('input', () => {
      submitBtn.classList.remove('is-done');
      if (errName.textContent && nameEl.value.trim().length >= 2) setErr(errName, '');
    });
    emailEl.addEventListener('input', () => {
      submitBtn.classList.remove('is-done');
      if (errEmail.textContent && emailRe.test(emailEl.value.trim())) setErr(errEmail, '');
    });
    msgEl.addEventListener('input', () => {
      submitBtn.classList.remove('is-done');
      if (errMessage.textContent && msgEl.value.trim().length >= 10) setErr(errMessage, '');
    });

    const shake = (fieldId) => {
      const el = $(fieldId);
      el.classList.remove('is-shaking');
      void el.offsetWidth;
      el.classList.add('is-shaking');
    };

    const showMailtoFallback = (reason) => {
      const targetEmail = getEmail();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${nameEl.value.trim()}`);
      const body = encodeURIComponent(`${msgEl.value.trim()}\n\nReply to: ${emailEl.value.trim()}`);
      const mailtoHref = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

      statusEl.innerHTML = '';
      const note = document.createTextNode(`${reason} Send directly via `);
      const link = document.createElement('a');
      link.href = mailtoHref;
      link.textContent = targetEmail;
      statusEl.append(note, link, document.createTextNode('.'));
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (honeypot && honeypot.value.trim() !== '') return;

      const now = Date.now();
      if (now - lastSubmitTime < 30000) {
        const waitSec = Math.ceil((30000 - (now - lastSubmitTime)) / 1000);
        statusEl.textContent = `Please wait ${waitSec}s before sending another message.`;
        return;
      }

      const okName = validateField('name');
      const okEmail = validateField('email');
      const okMsg = validateField('message');

      if (!okName) shake('#fieldName');
      if (!okEmail) shake('#fieldEmail');
      if (!okMsg) shake('#fieldMessage');
      if (!okName || !okEmail || !okMsg) {
        const firstInvalid = !okName ? nameEl : (!okEmail ? emailEl : msgEl);
        firstInvalid.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
        firstInvalid.focus({ preventScroll: true });
        return;
      }

      submitBtn.classList.remove('is-done');
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;

      const ej = PROFILE.emailjs;
      const emailJsReady = ej && !isPlaceholder(ej.serviceId) && !isPlaceholder(ej.templateId) && !isPlaceholder(ej.publicKey);

      if (!emailJsReady) {
        await new Promise((r) => setTimeout(r, 450));
        submitBtn.classList.remove('is-loading');
        submitBtn.classList.add('is-done');
        submitBtn.disabled = false;
        lastSubmitTime = Date.now();
        triggerConfetti();
        showMailtoFallback('No EmailJS keys configured yet — nothing was sent automatically.');
        return;
      }

      try {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: ej.serviceId,
            template_id: ej.templateId,
            user_id: ej.publicKey,
            template_params: {
              from_name: nameEl.value.trim(),
              from_email: emailEl.value.trim(),
              message: msgEl.value.trim()
            }
          })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        submitBtn.classList.remove('is-loading');
        submitBtn.classList.add('is-done');
        lastSubmitTime = Date.now();
        triggerConfetti();
        statusEl.textContent = 'Message transmitted successfully.';
        form.reset();
      } catch (err) {
        submitBtn.classList.remove('is-loading');
        showMailtoFallback(`Delivery failed (${err.message}) — nothing was sent.`);
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  /* =====================================================================
     COMMAND PALETTE (CTRL/CMD+K) & 5-CLICK LOGO GLITCH EASTER EGG
  ===================================================================== */
  function initCommandPaletteAndExtras() {
    const backdrop = $('#paletteBackdrop');
    const input = $('#paletteInput');
    const list = $('#paletteList');
    const closeBtn = $('#paletteCloseBtn');
    let selectedIdx = 0;

    let recentLabels = [];
    try {
      const saved = safeStorageGet('local', 'yk_recent_cmds');
      if (saved) recentLabels = JSON.parse(saved);
    } catch (_) {}

    const perfLabel = () => {
      const cap = perfModePref.charAt(0).toUpperCase() + perfModePref.slice(1);
      return perfModePref === 'auto' ? `Performance: Auto (${resolvedPerfTier.toUpperCase()})` : `Performance: ${cap}`;
    };

    const buildActions = () => [
      ...PROFILE.sections.map((s) => ({
        id: `sec-${s.id}`,
        label: `Jump to ${s.label}`,
        group: 'Section',
        run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
      })),
      {
        id: 'act-terminal',
        label: 'Launch Terminal (help)',
        group: 'Action',
        run: () => window.__launchTerminal?.()
      },
      {
        id: 'act-resume',
        label: 'Download Resume PDF',
        group: 'Document',
        run: () => handleResumeDownload()
      },
      {
        id: 'act-github',
        label: 'Open GitHub Profile',
        group: 'External',
        run: () => window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer')
      },
      ...(PROFILE.links.linkedin && !isPlaceholder(PROFILE.links.linkedin) ? [{
        id: 'act-linkedin',
        label: 'Open LinkedIn',
        group: 'External',
        run: () => window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer')
      }] : []),
      {
        id: 'act-share',
        label: 'Share Portfolio',
        group: 'Action',
        run: async () => {
          try {
            if (typeof navigator.share === 'function') {
              await navigator.share({ title: `${PROFILE.name} — Portfolio`, url: window.location.href });
              return;
            }
          } catch (_) {}
          const ok = await safeCopyText(window.location.href);
          showToast(ok ? 'Portfolio link copied' : window.location.href);
        }
      },
      {
        id: 'act-perf',
        label: perfLabel(),
        group: 'Performance',
        run: () => {
          const order = ['auto', 'lite', 'full'];
          const next = order[(order.indexOf(perfModePref) + 1) % order.length];
          setPerfMode(next, true);
          showToast(`Performance: ${next.toUpperCase()} (${resolvedPerfTier.toUpperCase()})`);
        }
      },
      { id: 'theme-crimson', label: 'Accent: Crimson (Default)', group: 'Theme', run: () => setAccent('crimson') },
      { id: 'theme-cyan', label: 'Accent: Cyan', group: 'Theme', run: () => setAccent('cyan') },
      { id: 'theme-violet', label: 'Accent: Violet', group: 'Theme', run: () => setAccent('violet') }
    ];

    let actions = buildActions();
    let filtered = [...actions];

    const recordRecent = (id) => {
      recentLabels = [id, ...recentLabels.filter((x) => x !== id)].slice(0, 4);
      safeStorageSet('local', 'yk_recent_cmds', JSON.stringify(recentLabels));
    };

    const getOrderedActions = () => {
      const all = buildActions();
      if (!recentLabels.length) return all;
      const recentSet = new Set(recentLabels);
      const top = recentLabels.map((id) => all.find((a) => a.id === id)).filter(Boolean);
      const rest = all.filter((a) => !recentSet.has(a.id));
      return [...top, ...rest];
    };

    const renderList = () => {
      list.innerHTML = '';
      filtered.forEach((act, idx) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'palette-item' + (idx === selectedIdx ? ' is-selected' : '');
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', idx === selectedIdx ? 'true' : 'false');

        const lbl = document.createElement('span');
        lbl.textContent = act.label;
        const grp = document.createElement('span');
        grp.className = 'palette-group';
        grp.textContent = recentLabels.includes(act.id) && !input.value.trim() ? 'Recent' : act.group;

        btn.append(lbl, grp);
        btn.addEventListener('click', () => {
          recordRecent(act.id);
          closePalette();
          act.run();
        });
        li.appendChild(btn);
        list.appendChild(li);
      });
    };

    const closePalette = (fromPop = false) => {
      if (!backdrop.classList.contains('is-open')) return;
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      unlockBodyScroll('palette-open');
      if (!fromPop) popSheetHistory('palette');
    };

    const openPalette = () => {
      actions = getOrderedActions();
      lockBodyScroll('palette-open');
      backdrop.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('is-open');
      pushSheetHistory('palette', closePalette);
      input.value = '';
      filtered = [...actions];
      selectedIdx = 0;
      renderList();
      setTimeout(() => input.focus(), 25);
    };

    $('#cmdChipBtn').addEventListener('click', openPalette);
    if (closeBtn) closeBtn.addEventListener('click', () => closePalette());
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closePalette();
    });

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      filtered = actions.filter((a) => `${a.label} ${a.group}`.toLowerCase().includes(q));
      selectedIdx = 0;
      renderList();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIdx = filtered.length ? (selectedIdx + 1) % filtered.length : 0;
        renderList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIdx = filtered.length ? (selectedIdx - 1 + filtered.length) % filtered.length : 0;
        renderList();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const act = filtered[selectedIdx];
        if (act) {
          recordRecent(act.id);
          closePalette();
          act.run();
        }
      } else if (e.key === 'Escape') {
        closePalette();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('is-open')) closePalette();
        else openPalette();
      } else if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closePalette();
      }
    });

    $('#launchTerminalBtn').addEventListener('click', () => {
      window.__launchTerminal?.();
    });

    const scrollTopFn = () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    $('#backToTop').addEventListener('click', scrollTopFn);
    const floatingTopBtn = $('#floatingTopBtn');
    if (floatingTopBtn) floatingTopBtn.addEventListener('click', scrollTopFn);

    let logoClicks = 0;
    let logoTimer = null;
    $('#logoBtn').addEventListener('click', () => {
      logoClicks++;
      clearTimeout(logoTimer);
      logoTimer = setTimeout(() => { logoClicks = 0; }, 1600);
      if (logoClicks >= 5) {
        logoClicks = 0;
        document.body.classList.add('glitch-active');
        showToast('OVERRIDE: GLITCH MODE ENGAGED');
        setTimeout(() => document.body.classList.remove('glitch-active'), 1100);
      } else {
        scrollTopFn();
      }
    });
  }

  /* =====================================================================
     INITIALIZE APPLICATION (DEFER HEAVY WORK UNTIL AFTER FIRST PAINT)
  ===================================================================== */
  initOptionalAnalytics();
  renderNavigation();
  renderHero();
  renderMissions();
  renderArsenal();
  renderJourney();
  renderContactLinks();
  renderFooter();

  function initCertModal() {
    const backdrop = $('#certModalBackdrop');
    const dialog = $('#certModal');
    const handleBar = $('#certDragHandle');
    const head = $('#certModalHead');
    const closeBtn = $('#certModalCloseBtn');
    const metaEl = $('#certModalMeta');
    const titleEl = $('#certModalTitle');
    const stageEl = $('#certViewerStage');
    const actionsEl = $('#certModalActions');
    if (!backdrop || !dialog) return;

    let lastTrigger = null;

    const closeCert = (fromPop = false) => {
      if (!backdrop.classList.contains('is-open')) return;
      dialog.style.transform = '';
      dialog.style.transition = '';
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      stageEl.innerHTML = '';
      unlockBodyScroll('modal-open');
      if (!fromPop) popSheetHistory('cert');
      if (lastTrigger) lastTrigger.focus();
    };

    const openCert = (cert, triggerEl) => {
      if (!cert || !cert.file) return;
      lastTrigger = triggerEl;

      metaEl.innerHTML = '';
      const issuerTag = document.createElement('span');
      issuerTag.className = 'mission-tag';
      issuerTag.textContent = cert.issuer;
      metaEl.appendChild(issuerTag);

      const dateTag = document.createElement('span');
      dateTag.className = 'mission-status';
      dateTag.textContent = cert.date;
      metaEl.appendChild(dateTag);

      if (cert.fullCredential || cert.code) {
        const credTag = document.createElement('span');
        credTag.className = 'cert-code';
        credTag.textContent = cert.fullCredential || cert.code;
        metaEl.appendChild(credTag);
      }

      titleEl.textContent = cert.title;

      stageEl.innerHTML = '';
      if (cert.preview || cert.fileType !== 'pdf') {
        const img = document.createElement('img');
        img.className = 'cert-viewer-img';
        img.src = cert.preview || cert.file;
        img.alt = `${cert.title} — ${cert.issuer}`;
        img.loading = 'eager';
        img.decoding = 'async';
        stageEl.appendChild(img);
      } else {
        const iframe = document.createElement('iframe');
        iframe.className = 'cert-viewer-pdf';
        iframe.src = `${cert.file}#toolbar=0&navpanes=0&scrollbar=0`;
        iframe.title = `${cert.title} PDF preview`;
        stageEl.appendChild(iframe);
      }

      actionsEl.innerHTML = '';
      const openTab = document.createElement('a');
      openTab.className = 'btn btn-primary';
      openTab.href = cert.file;
      openTab.target = '_blank';
      openTab.rel = 'noopener noreferrer';
      const openSpan = document.createElement('span');
      openSpan.textContent = cert.fileType === 'pdf' ? 'OPEN FULL PDF' : 'OPEN FULL IMAGE';
      openTab.appendChild(openSpan);

      const dlBtn = document.createElement('a');
      dlBtn.className = 'btn btn-outline';
      dlBtn.href = cert.file;
      dlBtn.setAttribute('download', cert.downloadName || '');
      const dlSpan = document.createElement('span');
      dlSpan.textContent = 'DOWNLOAD';
      dlBtn.appendChild(dlSpan);

      dlBtn.addEventListener('click', async (e) => {
        if (!window.location.protocol.startsWith('http')) {
          return;
        }
        e.preventDefault();
        try {
          const res = await fetch(cert.file);
          if (!res.ok) throw new Error('Download failed');
          const blob = await res.blob();
          const blobUrl = URL.createObjectURL(blob);
          const tmp = document.createElement('a');
          tmp.href = blobUrl;
          tmp.download = cert.downloadName || 'certificate.pdf';
          document.body.appendChild(tmp);
          tmp.click();
          tmp.remove();
          setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
          showToast('Downloading certificate PDF...');
        } catch (_) {
          window.open(cert.file, '_blank', 'noopener,noreferrer');
          showToast('Opened certificate PDF in new tab');
        }
      });

      actionsEl.append(openTab, dlBtn);

      dialog.scrollTop = 0;
      lockBodyScroll('modal-open');
      backdrop.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('is-open');
      pushSheetHistory('cert', closeCert);
      closeBtn.focus();
    };

    $$('[data-cert-index]').forEach((card) => {
      const idx = Number(card.dataset.certIndex);
      const cert = PROFILE.certifications[idx];
      if (!cert) return;
      card.addEventListener('click', () => openCert(cert, card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCert(cert, card);
        }
      });
    });

    closeBtn.addEventListener('click', () => closeCert());
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeCert();
    });

    // Swipe-down dismiss on mobile bottom sheet
    let dragStartY = null;
    let dragDy = 0;
    const onDragStart = (e) => {
      if (window.innerWidth >= 768 || dialog.scrollTop > 2) return;
      if (e.target.closest('button, a')) return;
      dragStartY = e.clientY;
      dragDy = 0;
      dialog.style.transition = 'none';
    };
    const onDragMove = (e) => {
      if (dragStartY === null) return;
      dragDy = Math.max(0, e.clientY - dragStartY);
      if (dragDy > 0) dialog.style.transform = `translate3d(0, ${dragDy}px, 0)`;
    };
    const onDragEnd = () => {
      if (dragStartY === null) return;
      dragStartY = null;
      dialog.style.transition = '';
      if (dragDy > 90) closeCert();
      else dialog.style.transform = '';
    };
    [handleBar, head].forEach((zone) => {
      if (zone) zone.addEventListener('pointerdown', onDragStart, { passive: true });
    });
    window.addEventListener('pointermove', onDragMove, { passive: true });
    window.addEventListener('pointerup', onDragEnd, { passive: true });
    window.addEventListener('pointercancel', onDragEnd, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (!backdrop.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        closeCert();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = $$('button, a[href], iframe, [tabindex]:not([tabindex="-1"])', dialog)
          .filter((el) => !el.disabled && el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function initScrollyCore() {
    const showcase = $('#scrollyShowcase');
    const canvas = $('#scrollyCoreCanvas');
    const fillEl = $('#scrollyProgressFill');
    const frameEl = $('#scrollyFrameReadout');
    const overlays = $$('.scrolly-overlay[data-scrolly-beat]');
    if (!showcase || !canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cw = 0;
    let ch = 0;
    let inView = true;
    let targetProg = 0;
    let displayProg = 0;

    // Subdivided geodesic obsidian crystal (42 vertices, 80 shaded triangular facets)
    const buildCrystal = () => {
      const phi = (1 + Math.sqrt(5)) / 2;
      const verts = [];
      const addV = (x, y, z) => {
        const len = Math.hypot(x, y, z) || 1;
        verts.push({ x: x / len, y: y / len, z: z / len });
        return verts.length - 1;
      };
      [
        [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
        [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
        [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
      ].forEach(([x, y, z]) => addV(x, y, z));

      const baseFaces = [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
      ];
      const midCache = new Map();
      const getMid = (a, b) => {
        const key = a < b ? `${a}_${b}` : `${b}_${a}`;
        if (midCache.has(key)) return midCache.get(key);
        const va = verts[a];
        const vb = verts[b];
        const idx = addV((va.x + vb.x) * 0.5, (va.y + vb.y) * 0.5, (va.z + vb.z) * 0.5);
        midCache.set(key, idx);
        return idx;
      };
      const faces = [];
      baseFaces.forEach(([a, b, c]) => {
        const ab = getMid(a, b);
        const bc = getMid(b, c);
        const ca = getMid(c, a);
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
    perfListeners.add(resizeCore);

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
      }, { rootMargin: '120px 0px 120px 0px', threshold: 0 });
      obs.observe(showcase);
    }

    const updateOverlays = (p) => {
      const ranges = [
        [0.0, 0.34],
        [0.32, 0.68],
        [0.66, 1.0]
      ];
      overlays.forEach((el, idx) => {
        const [start, end] = ranges[idx] || [0, 1];
        let op = 0;
        let ty = 0;
        if (idx === 0 && p < start + 0.08) {
          op = 1;
          ty = -(p / 0.34) * 26;
        } else if (idx === 2 && p > end - 0.08) {
          op = 1;
          ty = ((1 - p) / 0.34) * 26;
        } else if (p >= start - 0.06 && p <= end + 0.06) {
          const mid = (start + end) * 0.5;
          const half = (end - start) * 0.5 + 0.06;
          op = Math.max(0, 1 - Math.abs(p - mid) / half);
          op = Math.min(1, op * 1.45);
          ty = ((mid - p) / half) * -28;
        }
        el.style.opacity = op.toFixed(3);
        el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
      });
      if (fillEl) {
        fillEl.style.transform = `scaleX(${Math.max(0.03, p).toFixed(3)})`;
      }
      if (frameEl) {
        const frame = Math.min(75, Math.max(1, Math.round(p * 74) + 1));
        frameEl.textContent = `FRAME ${String(frame).padStart(2, '0')}/75`;
      }
    };

    registerRaf((now) => {
      if (
        document.hidden ||
        !inView ||
        document.body.classList.contains('modal-open') ||
        document.body.classList.contains('palette-open')
      ) return;

      const rect = showcase.getBoundingClientRect();
      const sticky = showcase.firstElementChild;
      const stickyH = sticky ? sticky.offsetHeight : window.innerHeight * 0.75;
      const span = Math.max(1, rect.height - stickyH - 48);
      targetProg = Math.min(1, Math.max(0, (64 - rect.top) / span));
      const vel = Math.abs(targetProg - displayProg);
      displayProg += (targetProg - displayProg) * 0.14;

      updateOverlays(displayProg);

      const accent = ACCENTS[currentAccentKey] || '#ef4444';
      const rightRgb = currentAccentKey === 'cyan'
        ? [34, 211, 238]
        : currentAccentKey === 'violet'
          ? [168, 85, 247]
          : [239, 68, 68];
      const rightWarm = currentAccentKey === 'cyan'
        ? [125, 211, 252]
        : currentAccentKey === 'violet'
          ? [232, 121, 249]
          : [249, 115, 22];

      const minDim = Math.min(cw, ch);
      const radius = minDim * (0.27 + displayProg * 0.13);
      const cx = cw * 0.5;
      const cy = ch * 0.5;
      const rotY = displayProg * Math.PI * 2.4 + now * 0.00032;
      const rotX = 0.28 + Math.sin(displayProg * Math.PI) * 0.55 + displayProg * 0.45;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const explode = Math.sin(displayProg * Math.PI) * 0.14;

      ctx.clearRect(0, 0, cw, ch);

      // 1. Dual-tone studio backlight halos behind core (Cobalt Left + Accent Right)
      const leftHalo = ctx.createRadialGradient(
        cx - radius * 0.85, cy - radius * 0.12, 4,
        cx - radius * 0.85, cy - radius * 0.12, radius * 1.9
      );
      leftHalo.addColorStop(0, 'rgba(59, 130, 246, 0.34)');
      leftHalo.addColorStop(0.55, 'rgba(59, 130, 246, 0.09)');
      leftHalo.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = leftHalo;
      ctx.fillRect(0, 0, cw, ch);

      const rightHalo = ctx.createRadialGradient(
        cx + radius * 0.85, cy + radius * 0.12, 4,
        cx + radius * 0.85, cy + radius * 0.12, radius * 1.95
      );
      rightHalo.addColorStop(0, `rgba(${rightRgb[0]}, ${rightRgb[1]}, ${rightRgb[2]}, 0.36)`);
      rightHalo.addColorStop(0.55, `rgba(${rightWarm[0]}, ${rightWarm[1]}, ${rightWarm[2]}, 0.10)`);
      rightHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rightHalo;
      ctx.fillRect(0, 0, cw, ch);

      // 2. Telemetry outer ring ticks + velocity depth streaks
      if (resolvedPerfTier !== 'lite') {
        ctx.save();
        ctx.translate(cx, cy);
        const tickR = radius * 1.46;
        for (let t = 0; t < 36; t++) {
          const a = (t / 36) * Math.PI * 2 + rotY * 0.18;
          const isMajor = t % 3 === 0;
          const len = isMajor ? 11 : 5;
          ctx.strokeStyle = t % 2 === 0 ? accent : '#3b82f6';
          ctx.globalAlpha = isMajor ? 0.36 : 0.15;
          ctx.lineWidth = isMajor ? 1.5 : 1;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * tickR, Math.sin(a) * tickR);
          ctx.lineTo(Math.cos(a) * (tickR + len), Math.sin(a) * (tickR + len));
          ctx.stroke();
        }
        const streakBoost = Math.min(28, vel * 380);
        streaks.forEach((s, idx) => {
          const d0 = minDim * s.dist;
          const d1 = d0 + s.len + streakBoost;
          ctx.strokeStyle = idx % 2 === 0 ? '#60a5fa' : accent;
          ctx.globalAlpha = 0.16 + Math.min(0.42, vel * 4.5);
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(Math.cos(s.angle) * d0, Math.sin(s.angle) * d0);
          ctx.lineTo(Math.cos(s.angle) * d1, Math.sin(s.angle) * d1);
          ctx.stroke();
        });
        ctx.restore();
      }

      // 3. Glowing inner core sphere (revealed when facets breathe outward mid-scroll)
      const coreR = radius * (0.58 + explode * 0.7);
      const coreGrad = ctx.createRadialGradient(
        cx - coreR * 0.25, cy - coreR * 0.2, coreR * 0.08,
        cx, cy, coreR
      );
      coreGrad.addColorStop(0, '#ffffff');
      coreGrad.addColorStop(0.28, `rgba(${rightWarm[0]}, ${rightWarm[1]}, ${rightWarm[2]}, 0.92)`);
      coreGrad.addColorStop(0.68, `rgba(${rightRgb[0]}, ${rightRgb[1]}, ${rightRgb[2]}, 0.55)`);
      coreGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();

      // 4. Transform 42 geodesic vertices in 3D
      const xform = crystal.verts.map((v) => {
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.x * sinY + v.z * cosY;
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = v.y * sinX + z1 * cosX;
        return { x: x1, y: y2, z: z2 };
      });

      // 5. Build, cull, and painter-sort 80 triangular obsidian facets
      const drawFaces = [];
      for (let i = 0; i < crystal.faces.length; i++) {
        const [ia, ib, ic] = crystal.faces[i];
        const a = xform[ia];
        const b = xform[ib];
        const c = xform[ic];

        const cx3 = (a.x + b.x + c.x) / 3;
        const cy3 = (a.y + b.y + c.y) / 3;
        const cz3 = (a.z + b.z + c.z) / 3;

        // Outward face normal from cross product, verified against centroid
        const e1x = b.x - a.x, e1y = b.y - a.y, e1z = b.z - a.z;
        const e2x = c.x - a.x, e2y = c.y - a.y, e2z = c.z - a.z;
        let nx = e1y * e2z - e1z * e2y;
        let ny = e1z * e2x - e1x * e2z;
        let nz = e1x * e2y - e1y * e2x;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen; ny /= nLen; nz /= nLen;
        if (nx * cx3 + ny * cy3 + nz * cz3 < 0) {
          nx = -nx; ny = -ny; nz = -nz;
        }
        if (nz < -0.14) continue;

        const ox = nx * explode;
        const oy = ny * explode;
        const oz = nz * explode;
        const projectV = (v) => {
          const vz = v.z + oz;
          const depth = 2.85 / (2.85 - vz * 0.88);
          return {
            x: cx + (v.x + ox) * radius * depth,
            y: cy + (v.y + oy) * radius * depth
          };
        };

        drawFaces.push({
          z: cz3 + oz,
          nx,
          ny,
          nz,
          p0: projectV(a),
          p1: projectV(b),
          p2: projectV(c)
        });
      }
      drawFaces.sort((u, v) => u.z - v.z);

      // Dual studio lighting on solid obsidian metal facets
      for (let i = 0; i < drawFaces.length; i++) {
        const f = drawFaces[i];
        const blueDiff = Math.max(0, f.nx * -0.85 + f.ny * -0.25 + f.nz * 0.46);
        const rightDiff = Math.max(0, f.nx * 0.88 + f.ny * -0.16 + f.nz * 0.45);
        const frontFill = Math.max(0, f.nz) * 0.25;
        const rim = Math.pow(1 - Math.max(0, f.nz), 2.1);
        const blueSpec = Math.pow(blueDiff, 2.2);
        const rightSpec = Math.pow(rightDiff, 2.2);

        const rCol = Math.min(255, Math.round(11 + frontFill * 18 + 42 * blueDiff + rightRgb[0] * (rightDiff * 0.58 + rightSpec * 0.55) + rightWarm[0] * rightSpec * rim * 0.65));
        const gCol = Math.min(255, Math.round(12 + frontFill * 20 + 115 * blueDiff + 95 * blueSpec * rim + rightRgb[1] * (rightDiff * 0.45 + rightSpec * 0.42)));
        const bCol = Math.min(255, Math.round(18 + frontFill * 28 + 215 * blueDiff + 185 * blueSpec * (0.4 + rim * 0.7) + rightRgb[2] * (rightDiff * 0.42)));

        ctx.beginPath();
        ctx.moveTo(f.p0.x, f.p0.y);
        ctx.lineTo(f.p1.x, f.p1.y);
        ctx.lineTo(f.p2.x, f.p2.y);
        ctx.closePath();
        ctx.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
        ctx.fill();

        const edgeAlpha = (0.09 + rim * 0.34).toFixed(2);
        ctx.strokeStyle = f.nx < 0
          ? `rgba(147, 197, 253, ${edgeAlpha})`
          : `rgba(${rightWarm[0]}, ${rightWarm[1]}, ${rightWarm[2]}, ${edgeAlpha})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // 6. Dual Orbital Gimbal Rings + glowing traveler nodes
      const drawOrbit = (tiltRot, rxScale, ryScale, speed, strokeCol, nodeCol) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tiltRot);
        const rx = radius * rxScale;
        const ry = radius * ryScale;
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = 0.52;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        const t = now * speed + displayProg * Math.PI * 3.2;
        const nx = Math.cos(t) * rx;
        const ny = Math.sin(t) * ry;
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = nodeCol;
        ctx.beginPath();
        ctx.arc(nx, ny, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.arc(nx, ny, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      drawOrbit(-0.42 + displayProg * 0.9, 1.34, 0.42, 0.0014, '#3b82f6', '#93c5fd');
      drawOrbit(0.54 - displayProg * 1.1, 1.44, 0.36, -0.0011, accent, '#fafafa');
      ctx.globalAlpha = 1;
    });
  }

  function syncSiteMetadata() {
    if (!PROFILE.site || !PROFILE.site.url || isPlaceholder(PROFILE.site.url)) return;
    const base = PROFILE.site.url.endsWith('/') ? PROFILE.site.url : `${PROFILE.site.url}/`;
    const ogImg = `${base}assets/og.png?v=3`;
    const setMeta = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.setAttribute(el.tagName === 'LINK' ? 'href' : 'content', val);
    };
    setMeta('link[rel="canonical"]', base);
    setMeta('meta[property="og:url"]', base);
    setMeta('meta[property="og:image"]', ogImg);
    setMeta('meta[name="twitter:image"]', ogImg);
  }

  syncSiteMetadata();
  initRipples();
  initPointerInteractions();
  initScrollEffects();
  initArsenal();
  initMissionModal();
  initCertModal();
  initTerminal();
  initContactForm();
  initCommandPaletteAndExtras();

  initBootLoader(() => {
    runHeroSequence();
    requestAnimationFrame(() => {
      scheduleIdle(() => {
        initClockAndTitle();
        initParticleCanvas();
        initScrollyCore();
        initGitHubStrip();
        startFrameRateGuard();
      });
    });
  });

  // Register minimal offline Service Worker ONLY on https (bypass HTTP cache for sw.js updates)
  if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      try { reg.update(); } catch (_) {}
    }).catch(() => {});
  }
})();
