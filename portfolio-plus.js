/* =========================================================================
   YOGESH KUMAR — PORTFOLIO PLUS MODULE (v114)
   • Scroll progress bar & subtle scroll-reveal observer
   • Hero animated role typing effect (never touches 3D character)
   • Project Case-Study Details modal (features, challenges & solutions)
   • Live GitHub API integration & Developer Dashboard (real data + cache)
   • AI Lab interactive chat (supports secure backend endpoint via
     window.PORTFOLIO_AI_ENDPOINT; honestly falls back to structured
     Local Knowledge Mode on static GitHub Pages — zero exposed API keys!)
   ========================================================================= */

(function () {
  'use strict';

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GITHUB_USER = 'yogesh000v';
  const GH_CACHE_KEY = 'yk_gh_cache_v1';
  const GH_CACHE_TTL = 1000 * 60 * 30; // 30 min

  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  /* -----------------------------------------------------------------------
     1. SCROLL PROGRESS BAR & NAVBAR GLASS STATE
     ----------------------------------------------------------------------- */
  function initScrollChrome() {
    const bar = document.getElementById('scrollProgressBar');
    const nav = document.getElementById('navbar');
    let ticking = false;

    const update = () => {
      const y = window.scrollY || 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, y / max).toFixed(4)})`;
      if (nav) nav.classList.toggle('is-scrolled', y > 24);
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* -----------------------------------------------------------------------
     2. SUBTLE SCROLL-REVEAL ANIMATIONS
     ----------------------------------------------------------------------- */
  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;
    if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    targets.forEach((el) => io.observe(el));
  }

  /* -----------------------------------------------------------------------
     3. HERO TYPING / CYCLING ROLE TEXT
     ----------------------------------------------------------------------- */
  function initTypingRole() {
    const el = document.getElementById('typedRole');
    if (!el) return;
    const phrases = [
      'Full-Stack Developer',
      'AI & Vision Builder',
      'FastAPI Backend Engineer',
      'Data Analytics Enthusiast'
    ];
    if (REDUCED_MOTION) {
      el.textContent = phrases[0];
      return;
    }
    let pIdx = 0;
    let cIdx = 0;
    let deleting = false;

    const tick = () => {
      const word = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        el.textContent = word.slice(0, cIdx);
        if (cIdx === word.length) {
          deleting = true;
          setTimeout(tick, 1750);
          return;
        }
        setTimeout(tick, 68);
      } else {
        cIdx--;
        el.textContent = word.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 34);
      }
    };
    tick();
  }

  /* -----------------------------------------------------------------------
     4. PROJECT CASE-STUDY DETAILS MODAL
     ----------------------------------------------------------------------- */
  const CASE_STUDIES = {
    agri: {
      title: 'AI Smart Agriculture Assistant',
      tag: 'Python · FastAPI · Vision AI · IoT',
      summary:
        'An end-to-end smart farming web platform combining 38-crop disease scanning, crop recommendations, 3-zone irrigation controls, Open-Meteo live weather integration, and a 9-language interface backed by a 50+ endpoint FastAPI server.',
      features: [
        '50+ RESTful API endpoints built with FastAPI & SQLite/PostgreSQL persistence',
        'Image-based crop disease diagnosis pipeline covering 38 crops',
        'Live weather forecasting via Open-Meteo API',
        '3-zone irrigation scheduling dashboard with simulated IoT sensor telemetry',
        'TOTP 2FA admin authentication and 9-language localized UI'
      ],
      challenges: [
        {
          challenge: 'Keeping the live demo reliable without physical IoT hardware attached.',
          solution: 'Implemented a clean simulated sensor telemetry fallback layer so every dashboard widget stays functional and testable online.'
        },
        {
          challenge: 'Supporting accessible interaction across regional farmers.',
          solution: 'Structured UI copy around a 9-language translation dictionary and mobile-friendly layouts.'
        }
      ],
      stack: ['Python', 'FastAPI', 'JavaScript', 'SQLite', 'PostgreSQL', 'Open-Meteo API', 'Vision AI'],
      live: 'https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/',
      github: 'https://github.com/yogesh000v/Ai-smart-Agriculture-Assistant'
    },
    ems: {
      title: 'Staff Room — Employee Management System',
      tag: 'JavaScript · RBAC · CRUD · EmailJS',
      summary:
        'A responsive 4-module HR & employee operations portal covering Dashboard overview, Employee CRUD, Department management, and Login History with EmailJS OTP verification and 3-role RBAC.',
      features: [
        '4 structured modules: Dashboard, Employees, Departments, Login History',
        'Full Create, Read, Update, Delete (CRUD) employee workflows',
        '3-role access control (Admin, HR, Employee) & OTP verification flow via EmailJS',
        'Live search, department filtering, and one-click CSV data export'
      ],
      challenges: [
        {
          challenge: 'Demonstrating role-based access and OTP workflows in a static browser demo.',
          solution: 'Designed modular client-side state & simulated RBAC/EmailJS OTP flows with clear separation between UI modules and data helpers.'
        }
      ],
      stack: ['JavaScript', 'HTML5', 'CSS3', 'EmailJS'],
      live: 'https://yogesh000v.github.io/staffroom000v/',
      github: 'https://github.com/yogesh000v/staffroom000v'
    },
    stayhub: {
      title: 'StayHub (Property Rental Platform)',
      tag: 'Full-Stack · Node.js · SQL',
      summary:
        'A responsive property listing and rental platform architected around structured navigation, dynamic listing views, and a relational Node.js + SQL backend.',
      features: [
        'Responsive property discovery & listing views',
        'Structured relational schema design for properties and users',
        'Modular Node.js + Express backend planning'
      ],
      challenges: [
        {
          challenge: 'Balancing clean browsing UX with relational SQL listing filters.',
          solution: 'Normalized listing attributes for clear filtering and predictable navigation states.'
        }
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
      live: '',
      github: ''
    }
  };

  function initCaseStudyModal() {
    const modal = document.getElementById('caseStudyModal');
    const body = document.getElementById('caseStudyBody');
    const title = document.getElementById('caseStudyTitle');
    const kicker = document.getElementById('caseStudyKicker');
    const closeBtn = document.getElementById('caseStudyClose');
    if (!modal || !body) return;

    let lastFocus = null;

    const open = (id) => {
      const p = CASE_STUDIES[id];
      if (!p) return;
      lastFocus = document.activeElement;
      kicker.textContent = p.tag;
      title.textContent = p.title;
      const featuresHtml = p.features.map((f) => `<li>${esc(f)}</li>`).join('');
      const challengesHtml = p.challenges
        .map(
          (c) => `
          <div class="cs-pair">
            <p class="cs-label mono">Challenge</p>
            <p class="card-text">${esc(c.challenge)}</p>
            <p class="cs-label mono cs-label--sol">Solution</p>
            <p class="card-text">${esc(c.solution)}</p>
          </div>`
        )
        .join('');
      const stackHtml = p.stack.map((s) => `<span>${esc(s)}</span>`).join('');
      const links = [];
      if (p.live) links.push(`<a class="btn btn--primary btn--sm" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`);
      if (p.github) links.push(`<a class="btn btn--secondary btn--sm" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>`);
      if (!links.length) links.push('<span class="btn btn--secondary btn--sm" aria-disabled="true">Links Coming Soon</span>');

      body.innerHTML = `
        <p class="card-text cs-summary">${esc(p.summary)}</p>
        <div class="cs-block">
          <h4 class="cs-heading">Key Features</h4>
          <ul class="cs-list">${featuresHtml}</ul>
        </div>
        <div class="cs-block">
          <h4 class="cs-heading">Challenges &amp; Solutions</h4>
          ${challengesHtml}
        </div>
        <div class="cs-block">
          <h4 class="cs-heading">Tech Stack</h4>
          <div class="pill-group">${stackHtml}</div>
        </div>
        <div class="cs-actions">${links.join('')}</div>`;

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    };

    const close = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus?.focus) lastFocus.focus();
    };

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-case]');
      if (btn) {
        open(btn.getAttribute('data-open-case'));
        return;
      }
      if (e.target === modal) close();
    });
    closeBtn?.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  /* -----------------------------------------------------------------------
     5. LIVE GITHUB API INTEGRATION & DEVELOPER DASHBOARD
     ----------------------------------------------------------------------- */
  async function initGitHubDashboard() {
    const statsEl = document.getElementById('ghStats');
    const reposEl = document.getElementById('ghRepos');
    const langBarEl = document.getElementById('ghLangBars');
    const statusEl = document.getElementById('ghStatus');
    if (!statsEl || !reposEl) return;

    const LANG_COLORS = {
      JavaScript: '#facc15',
      Python: '#38bdf8',
      HTML: '#fb7185',
      CSS: '#818cf8',
      Java: '#f97316',
      'C++': '#60a5fa',
      'C#': '#a78bfa',
      TypeScript: '#3b82f6'
    };

    function render(user, repos, fromCache) {
      const ownRepos = (repos || []).filter((r) => !r.fork);
      const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

      statsEl.innerHTML = `
        <div class="stat-tile">
          <span class="stat-value">${esc(user.public_repos ?? ownRepos.length)}</span>
          <span class="stat-label mono">Public Repos</span>
        </div>
        <div class="stat-tile">
          <span class="stat-value">${esc(user.followers ?? 0)}</span>
          <span class="stat-label mono">Followers</span>
        </div>
        <div class="stat-tile">
          <span class="stat-value">${esc(totalStars)}</span>
          <span class="stat-label mono">Total Stars</span>
        </div>
        <div class="stat-tile">
          <span class="stat-value">${esc(user.following ?? 0)}</span>
          <span class="stat-label mono">Following</span>
        </div>`;

      // Real language frequency from public repos
      if (langBarEl) {
        const counts = {};
        ownRepos.forEach((r) => {
          if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
        });
        const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        const total = entries.reduce((s, [, n]) => s + n, 0) || 1;
        if (entries.length) {
          langBarEl.innerHTML = entries
            .slice(0, 6)
            .map(([lang, count]) => {
              const pct = Math.round((count / total) * 100);
              const color = LANG_COLORS[lang] || '#60a5fa';
              return `
                <div class="lang-row">
                  <div class="lang-meta mono">
                    <span><i class="lang-dot" style="background:${color}"></i>${esc(lang)}</span>
                    <span>${pct}% (${count})</span>
                  </div>
                  <div class="lang-track"><div class="lang-fill" style="width:${pct}%;background:${color}"></div></div>
                </div>`;
            })
            .join('');
        } else {
          langBarEl.innerHTML = '<p class="card-text">No language metadata reported yet.</p>';
        }
      }

      // Top 6 recently updated public repositories
      const top = ownRepos.slice(0, 6);
      if (top.length) {
        reposEl.innerHTML = top
          .map((r) => {
            const color = LANG_COLORS[r.language] || '#60a5fa';
            return `
              <a class="card repo-card" href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">
                <div class="repo-head">
                  <h4 class="repo-name">${esc(r.name)}</h4>
                  <span class="repo-ext mono">↗</span>
                </div>
                <p class="card-text repo-desc">${esc(r.description || 'Public GitHub repository by Yogesh Kumar.')}</p>
                <div class="repo-meta mono">
                  ${r.language ? `<span><i class="lang-dot" style="background:${color}"></i>${esc(r.language)}</span>` : '<span>Code</span>'}
                  <span>★ ${esc(r.stargazers_count || 0)}</span>
                  <span>⑂ ${esc(r.forks_count || 0)}</span>
                </div>
              </a>`;
          })
          .join('');
      } else {
        reposEl.innerHTML = `<a class="card repo-card" href="https://github.com/${GITHUB_USER}" target="_blank" rel="noopener noreferrer"><h4 class="repo-name">github.com/${GITHUB_USER} ↗</h4><p class="card-text">View all public repositories on GitHub.</p></a>`;
      }

      if (statusEl) {
        statusEl.textContent = fromCache
          ? 'Synced from cached GitHub API response'
          : 'Live data from GitHub API';
      }
    }

    let staleCache = null;
    try {
      const raw = localStorage.getItem(GH_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.user && parsed.repos) {
          staleCache = parsed;
          if (Date.now() - parsed.ts < GH_CACHE_TTL) {
            render(parsed.user, parsed.repos, true);
            return;
          }
        }
      }
    } catch (_) {}

    const FALLBACK_USER = { public_repos: 4, followers: 0, following: 0 };
    const FALLBACK_REPOS = [
      {
        name: 'Ai-smart-Agriculture-Assistant',
        html_url: 'https://github.com/yogesh000v/Ai-smart-Agriculture-Assistant',
        description: 'Full-stack smart farming platform with FastAPI (50+ endpoints), Vision AI & Open-Meteo.',
        language: 'Python',
        stargazers_count: 0,
        forks_count: 0
      },
      {
        name: 'staffroom000v',
        html_url: 'https://github.com/yogesh000v/staffroom000v',
        description: 'Staff Room Employee Management System with 3-role RBAC, CRUD & EmailJS OTP.',
        language: 'JavaScript',
        stargazers_count: 0,
        forks_count: 0
      },
      {
        name: 'My-Portfolio',
        html_url: 'https://github.com/yogesh000v/My-Portfolio',
        description: 'Interactive 3D developer portfolio built with Three.js, HTML5, CSS3 and vanilla JS.',
        language: 'JavaScript',
        stargazers_count: 0,
        forks_count: 0
      }
    ];

    try {
      const [uRes, rRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USER}`, { headers: { Accept: 'application/vnd.github+json' } }),
        fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=12`, { headers: { Accept: 'application/vnd.github+json' } })
      ]);
      if (!uRes.ok || !rRes.ok) throw new Error('GitHub API rate limit');
      const user = await uRes.json();
      const repos = await rRes.json();
      try {
        localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), user, repos }));
      } catch (_) {}
      render(user, repos, false);
    } catch (_) {
      if (staleCache) {
        render(staleCache.user, staleCache.repos, true);
      } else {
        render(FALLBACK_USER, FALLBACK_REPOS, true);
      }
      if (statusEl) statusEl.textContent = 'Showing cached GitHub snapshot (live API rate-limited or offline).';
    }
  }

  /* -----------------------------------------------------------------------
     6. AI LAB — INTERACTIVE ASSISTANT (SECURE BACKEND + LOCAL KNOWLEDGE)
     ----------------------------------------------------------------------- */
  function initAiLab() {
    const log = document.getElementById('aiChatLog');
    const form = document.getElementById('aiChatForm');
    const input = document.getElementById('aiChatInput');
    const clearBtn = document.getElementById('aiClearBtn');
    const sendBtn = document.getElementById('aiSendBtn');
    const modeEl = document.getElementById('aiModeBadge');
    if (!log || !form || !input) return;

    // Optional secure backend endpoint (e.g. FastAPI proxy hosted on Render/Cloudflare)
    // API keys MUST live only on that backend — NEVER in frontend JavaScript!
    const BACKEND_URL = window.PORTFOLIO_AI_ENDPOINT || '';
    if (modeEl) {
      modeEl.textContent = BACKEND_URL ? 'Live AI Backend' : 'Local Knowledge Mode (No Key Exposed)';
    }

    const WELCOME =
      "Hi! I'm Yogesh's portfolio assistant. Ask me about his projects (Smart Agriculture Assistant, Staff Room EMS, StayHub), technical skills, B.Tech education, Deloitte simulation, certifications, or contact details.";

    let history = [];

    function appendMsg(role, text) {
      const div = document.createElement('div');
      div.className = `ai-msg ai-msg--${role}`;
      const body = document.createElement('p');
      body.textContent = text;
      div.appendChild(body);
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
      return body;
    }

    async function streamText(targetEl, fullText) {
      if (REDUCED_MOTION) {
        targetEl.textContent = fullText;
        log.scrollTop = log.scrollHeight;
        return;
      }
      targetEl.textContent = '';
      const words = fullText.split(' ');
      for (let i = 0; i < words.length; i++) {
        targetEl.textContent += (i === 0 ? '' : ' ') + words[i];
        log.scrollTop = log.scrollHeight;
        await new Promise((r) => setTimeout(r, 22));
      }
    }

    function answerLocally(q) {
      const s = q.toLowerCase();
      if (/agri|farm|crop|disease|weather|iot|open-meteo/.test(s)) {
        return 'AI Smart Agriculture Assistant is Yogesh’s flagship project: a 50+ endpoint FastAPI backend with SQLite/PostgreSQL, 38-crop disease scanning, Open-Meteo live weather, 3-zone irrigation control, TOTP 2FA admin auth, and a 9-language UI. Live demo: https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/';
      }
      if (/staff|ems|employee|hr|rbac|otp/.test(s)) {
        return 'Staff Room (EMS) is a 4-module HR portal (Dashboard, Employees, Departments, Login History) with full CRUD operations, EmailJS OTP verification, 3-role RBAC (Admin, HR, Employee), search/filtering, and CSV export. Live demo: https://yogesh000v.github.io/staffroom000v/';
      }
      if (/stayhub|rental|property|hospitality/.test(s)) {
        return 'StayHub is a responsive property rental platform built around structured navigation, dynamic listing views, and a Node.js + SQL relational backend architecture (live demo & repo coming soon).';
      }
      if (/project|work|build|built|portfolio/.test(s)) {
        return 'Yogesh has 3 featured projects: (1) AI Smart Agriculture Assistant (FastAPI, Vision AI, SQL), (2) Staff Room — Employee Management System (JS, RBAC, CRUD, EmailJS), and (3) StayHub (Node.js + SQL property rental platform). Scroll to Work to open full Case Studies!';
      }
      if (/skill|stack|tech|language|python|react|sql|fastapi|java|power bi|tableau/.test(s)) {
        return 'Yogesh’s core stack spans Frontend (HTML5, CSS3, JavaScript ES6+), Backend (Python, FastAPI with 50+ APIs, Node.js, Express.js, Java, C#, C++), AI/Vision (OpenRouter AI, Vision Models, Open-Meteo API), Data & Databases (PostgreSQL, SQLite, SQL, Power BI, Tableau, MS Excel), and Tools (Git, GitHub, VS Code, Visual Studio 2022, Render).';
      }
      if (/deloitte|forage|simulation|intern|experience|career/.test(s)) {
        return 'Yogesh completed the Deloitte Australia Data Analytics Job Simulation on Forage (Dec 2026), covering data analysis, forensic technology, Tableau dashboards, and Excel business classification.';
      }
      if (/cert|certificate|credential|chegg|simplilearn|linkedin/.test(s)) {
        return 'Yogesh holds 4 verified certificates: (1) Deloitte Australia — Data Analytics Job Simulation (Dec 2026), (2) Simplilearn SkillUp — Full Stack Java Development (Aug 2026), (3) Chegg Certified Expert — CS Authoring (Nov 2025), and (4) LinkedIn Learning — Working with Computers & Devices (Nov 2024).';
      }
      if (/edu|college|degree|cgpa|btech|b\.tech|gateway|sonipat|school/.test(s)) {
        return 'Yogesh is pursuing B.Tech in Computer Science & Engineering (2023–2027) at Gateway Institute of Engineering and Technology, Sonipat, with a current CGPA of 6.74 / 10.';
      }
      if (/contact|email|phone|mobile|reach|hire|github|linkedin|location|where/.test(s)) {
        return 'You can reach Yogesh at yogesh000v@gmail.com, GitHub (github.com/yogesh000v), or LinkedIn (linkedin.com/in/yogesh000v). He is based in Charkhi Dadri, Haryana, India, and open to entry-level Full-Stack Developer & Data Analytics roles.';
      }
      if (/resume|cv|pdf/.test(s)) {
        return 'Click the "Resume" button in the top navbar to preview Yogesh’s PDF resume inline, or click "Download PDF" in the Hero or Contact section.';
      }
      if (/^(hi|hello|hey|namaste)/.test(s)) {
        return WELCOME;
      }
      return 'I can answer questions about Yogesh’s background, projects (Smart Agriculture Assistant, Staff Room EMS, StayHub), skills, B.Tech education, Deloitte simulation, 4 certificates, resume, or contact channels. Try asking one of the suggested prompts below!';
    }

    async function ask(question) {
      const q = question.trim();
      if (!q) return;

      appendMsg('user', q);
      history.push({ role: 'user', content: q });
      input.value = '';
      sendBtn.disabled = true;

      const replyEl = appendMsg('assistant', 'Thinking...');
      replyEl.parentElement.classList.add('is-loading');

      try {
        let replyText = '';
        if (BACKEND_URL) {
          const res = await fetch(BACKEND_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: q, history: history.slice(-6) })
          });
          if (!res.ok) throw new Error(`Backend responded ${res.status}`);
          const data = await res.json();
          replyText = data.reply || data.response || answerLocally(q);
        } else {
          await new Promise((r) => setTimeout(r, 260));
          replyText = answerLocally(q);
        }

        replyEl.parentElement.classList.remove('is-loading');
        await streamText(replyEl, replyText);
        history.push({ role: 'assistant', content: replyText });
      } catch (_) {
        replyEl.parentElement.classList.remove('is-loading');
        const fallback = 'Live AI backend could not be reached right now — showing verified info instead:\n\n' + answerLocally(q);
        await streamText(replyEl, fallback);
      } finally {
        sendBtn.disabled = false;
        input.focus();
      }
    }

    appendMsg('assistant', WELCOME);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      ask(input.value);
    });

    document.querySelectorAll('[data-ai-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ask(btn.getAttribute('data-ai-prompt') || '');
      });
    });

    clearBtn?.addEventListener('click', () => {
      history = [];
      log.innerHTML = '';
      appendMsg('assistant', WELCOME);
    });
  }

  initScrollChrome();
  initScrollReveal();
  initTypingRole();
  initCaseStudyModal();
  initGitHubDashboard();
  initAiLab();
})();
