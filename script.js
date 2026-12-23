/* =========================================================================
   YOGESH KUMAR — CLEAN PORTFOLIO SCRIPT (v93)
   Projects, Certificates, Lightbox & PDF Modals, Mobile Drawer,
   Active Nav Scroll-Spy, Copy-to-Clipboard Toast, Contact Form.
   ========================================================================= */

(function () {
  'use strict';

  const PROFILE = {
    emailParts: ['yogesh000v', 'gmail.com'],
    projects: [
      {
        id: 'agri',
        title: 'AI Smart Agriculture Assistant',
        tag: 'Python · FastAPI · Vision AI',
        summary:
          'Full-stack farming platform featuring crop recommendation, 38-crop disease scanning, 3-zone irrigation control, Open-Meteo live weather, 9 language options, and a 50+ endpoint FastAPI backend with SQLite/PostgreSQL.',
        stack: ['Python', 'FastAPI', 'JavaScript', 'SQLite', 'PostgreSQL', 'Open-Meteo API'],
        note: 'Simulated IoT/sensor data fallback included for demo reliability.',
        live: 'https://yogesh000v.github.io/Ai-smart-Agriculture-Assistant/',
        github: 'https://github.com/yogesh000v/Ai-smart-Agriculture-Assistant',
        image: 'assets/project-agri.png?v=132',
        imageWidth: 1024,
        imageHeight: 640,
        imageAlt: 'AI Smart Agriculture Assistant screenshot'
      },
      {
        id: 'ems',
        title: 'Staff Room — Employee Management System',
        tag: 'JavaScript · RBAC · CRUD',
        summary:
          'Responsive 4-module HR & employee portal (Dashboard, Employees, Departments, Login History) with full CRUD operations, EmailJS OTP verification, 3-role RBAC (Admin, HR, Employee), search, filtering, and CSV export.',
        stack: ['JavaScript', 'HTML5', 'CSS3', 'EmailJS'],
        note: 'Front-end demo featuring simulated OTP and RBAC workflows.',
        live: 'https://yogesh000v.github.io/staffroom000v/',
        github: 'https://github.com/yogesh000v/staffroom000v',
        image: 'assets/project-ems.png?v=132',
        imageWidth: 1024,
        imageHeight: 640,
        imageAlt: 'Staff Room Employee Management System screenshot'
      },
      {
        id: 'stayhub',
        title: 'StayHub (Property Rental Platform)',
        tag: 'Full-Stack · SQL',
        summary:
          'Responsive property listing and rental platform with structured navigation, dynamic listing views, and Node.js + SQL relational backend architecture.',
        stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
        note: 'Live deployment and repository link coming soon.',
        live: '',
        github: '',
        image: '',
        imageAlt: 'StayHub preview'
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
        imageWidth: 1118,
        imageHeight: 794,
        pdf: 'certificates/deloitte-data-analytics.pdf'
      },
      {
        id: 'simplilearn',
        issuer: 'Simplilearn SkillUp',
        title: 'Getting Started with Full Stack Java Development',
        date: '17 Aug 2026',
        credential: 'Code: 10610714',
        image: 'certificates/simplilearn-fullstack-java.png',
        imageWidth: 1600,
        imageHeight: 1131,
        pdf: 'certificates/simplilearn-fullstack-java.pdf'
      },
      {
        id: 'chegg',
        issuer: 'Chegg',
        title: 'Chegg Certified Expert: Authoring PS Computer Science',
        date: '02 Nov 2025',
        credential: 'Serial: CheggIndia18367',
        image: 'certificates/chegg-certified-expert.jpg',
        imageWidth: 1123,
        imageHeight: 795,
        pdf: 'certificates/chegg-certified-expert.pdf'
      },
      {
        id: 'linkedin',
        issuer: 'LinkedIn Learning',
        title: 'Working with Computers and Devices',
        date: '05 Nov 2024',
        credential: 'ID: a3f43e...c21eb1a',
        image: 'certificates/linkedin-computers-devices.jpg',
        imageWidth: 1280,
        imageHeight: 989,
        pdf: 'certificates/linkedin-computers-devices.pdf'
      }
    ]
  };

  const getEmail = () => PROFILE.emailParts.join('@');
  const esc = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  /* Toast */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }

  /* Copy helper */
  function copyText(text, msg) {
    const done = () => showToast(msg || 'Copied');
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

  /* Render Projects */
  function renderProjects() {
    const el = document.getElementById('projectsList');
    if (!el) return;
    el.innerHTML = PROFILE.projects
      .map((p) => {
        const media = p.image
          ? `<img class="project-img" src="${esc(p.image)}" alt="${esc(p.imageAlt)}" width="${p.imageWidth || 1024}" height="${p.imageHeight || 640}" loading="lazy" decoding="async">`
          : '<div class="stayhub-mock">StayHub · Coming Soon</div>';
        const stack = p.stack.map((s) => `<span>${esc(s)}</span>`).join('');
        const actions = [];
        actions.push(`<button type="button" class="btn btn--secondary btn--sm" data-open-case="${esc(p.id)}">Case Study</button>`);
        if (p.live) actions.push(`<a class="btn btn--primary btn--sm" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`);
        if (p.github) actions.push(`<a class="btn btn--secondary btn--sm" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>`);
        if (!p.live && !p.github) actions.push('<span class="btn btn--secondary btn--sm" aria-disabled="true">In Progress</span>');

        return `
          <article class="card project-card glow-card${!p.live && !p.github ? ' project-card--wip' : ''}">
            <div class="project-frame">${media}</div>
            <div class="project-body">
              <p class="meta-label mono">${esc(p.tag)}</p>
              <h3 class="card-title">${esc(p.title)}</h3>
              <p class="card-text">${esc(p.summary)}</p>
              <div class="pill-group">${stack}</div>
              <p class="project-note mono">${esc(p.note)}</p>
              <div class="project-actions">${actions.join('')}</div>
            </div>
          </article>`;
      })
      .join('');
  }

  /* Render Certificates */
  function renderCertificates() {
    const el = document.getElementById('certsGrid');
    if (!el) return;
    el.innerHTML = PROFILE.certificates
      .map(
        (c) => `
        <article class="card cert-card glow-card">
          <button type="button" class="cert-preview-btn" data-open-cert="${esc(c.id)}" aria-label="Preview ${esc(c.title)}">
            <img src="${esc(c.image)}" alt="${esc(c.issuer)} — ${esc(c.title)}" width="${c.imageWidth || 1200}" height="${c.imageHeight || 850}" loading="lazy" decoding="async">
          </button>
          <div class="cert-meta mono">
            <span class="cert-issuer">${esc(c.issuer)}</span>
            <span>${esc(c.date)}</span>
          </div>
          <h3 class="card-title">${esc(c.title)}</h3>
          <p class="cert-id mono">${esc(c.credential)}</p>
          <div class="cert-actions">
            <button type="button" class="btn btn--secondary btn--sm" data-open-cert="${esc(c.id)}">Preview</button>
            <a class="btn btn--primary btn--sm" href="${esc(c.pdf)}" download>Download PDF</a>
          </div>
        </article>`
      )
      .join('');
  }

  /* Modals */
  const mediaModal = document.getElementById('mediaModal');
  const mediaKicker = document.getElementById('mediaModalKicker');
  const mediaTitle = document.getElementById('mediaModalTitle');
  const mediaBody = document.getElementById('mediaModalBody');
  const mediaClose = document.getElementById('mediaModalClose');
  const pdfModal = document.getElementById('pdfModal');
  const pdfClose = document.getElementById('pdfModalClose');
  let lastFocus = null;

  function openMedia(cert) {
    lastFocus = document.activeElement;
    mediaKicker.textContent = `${cert.issuer} · ${cert.date}`;
    mediaTitle.textContent = cert.title;
    mediaBody.innerHTML = `
      <img src="${esc(cert.image)}" alt="${esc(cert.title)}" style="width:100%;max-height:66vh;object-fit:contain;border-radius:8px;border:1px solid rgba(255,255,255,0.08);background:#0B0D10;margin-bottom:14px;">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <span class="mono" style="font-size:0.8rem;color:#9AA3AD;">${esc(cert.credential)}</span>
        <a class="btn btn--primary btn--sm" href="${esc(cert.pdf)}" download>Download PDF</a>
      </div>`;
    mediaModal.hidden = false;
    document.body.style.overflow = 'hidden';
    mediaClose.focus();
  }
  function closeMedia() {
    if (!mediaModal || mediaModal.hidden) return;
    mediaModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus?.focus) lastFocus.focus();
  }
  function openPdf() {
    lastFocus = document.activeElement;
    pdfModal.hidden = false;
    document.body.style.overflow = 'hidden';
    pdfClose.focus();
  }
  function closePdf() {
    if (!pdfModal || pdfModal.hidden) return;
    pdfModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus?.focus) lastFocus.focus();
  }

  document.addEventListener('click', (e) => {
    const certBtn = e.target.closest('[data-open-cert]');
    if (certBtn) {
      const cert = PROFILE.certificates.find((c) => c.id === certBtn.getAttribute('data-open-cert'));
      if (cert) openMedia(cert);
      return;
    }
    if (e.target.closest('[data-open-pdf]')) {
      openPdf();
      return;
    }
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      copyText(copyBtn.getAttribute('data-copy'), copyBtn.getAttribute('data-copy-msg'));
      return;
    }
    if (e.target === mediaModal) closeMedia();
    if (e.target === pdfModal) closePdf();
  });

  if (mediaClose) mediaClose.addEventListener('click', closeMedia);
  if (pdfClose) pdfClose.addEventListener('click', closePdf);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMedia();
      closePdf();
    }
  });

  /* Mobile Hamburger Menu */
  function initDrawer() {
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;
    const setOpen = (open) => {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', () => setOpen(drawer.hidden));
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a, [data-open-pdf]')) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900 && !drawer.hidden) setOpen(false);
    }, { passive: true });
  }

  /* Active Section Highlight */
  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll('.nav-link'));
    const sections = links.map((l) => document.getElementById(l.getAttribute('data-section'))).filter(Boolean);
    if (!('IntersectionObserver' in window) || !sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => {
            const active = l.getAttribute('data-section') === entry.target.id;
            l.classList.toggle('is-active', active);
            if (active) l.setAttribute('aria-current', 'page');
            else l.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-38% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
  }

  /* Contact Form */
  function initContact() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const email = getEmail();
    const nameEl = document.getElementById('contactName');
    const emailEl = document.getElementById('contactEmail');
    const subjectEl = document.getElementById('contactSubject');
    const msgEl = document.getElementById('contactMessage');
    const hp = document.getElementById('contactWebsite');
    const btn = document.getElementById('contactSubmitBtn');
    const status = document.getElementById('formStatus');
    const errName = document.getElementById('errName');
    const errEmail = document.getElementById('errEmail');
    const errMsg = document.getElementById('errMessage');

    function validate(el) {
      if (el === nameEl) {
        const ok = nameEl.value.trim().length >= 2;
        errName.textContent = ok ? '' : 'Please enter your name.';
        nameEl.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      if (el === emailEl) {
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
        errEmail.textContent = ok ? '' : 'Please enter a valid email address.';
        emailEl.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      if (el === msgEl) {
        const ok = msgEl.value.trim().length >= 10;
        errMsg.textContent = ok ? '' : 'Please write at least 10 characters.';
        msgEl.setAttribute('aria-invalid', ok ? 'false' : 'true');
        return ok;
      }
      return true;
    }

    [nameEl, emailEl, msgEl].forEach((el) => el?.addEventListener('blur', () => validate(el)));

    const formLoadedAt = Date.now();
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (hp && hp.value.trim()) return;
      if (Date.now() - formLoadedAt < 1200) return;
      const v1 = validate(nameEl);
      const v2 = validate(emailEl);
      const v3 = validate(msgEl);
      if (!v1 || !v2 || !v3) {
        status.textContent = 'Please fix the highlighted fields.';
        (!v1 ? nameEl : !v2 ? emailEl : msgEl).focus();
        return;
      }
      btn.disabled = true;
      btn.textContent = 'Sending...';
      const rawSubject = subjectEl && subjectEl.value.trim() ? subjectEl.value.trim() : `Portfolio Inquiry from ${nameEl.value.trim()}`;
      const formspreeUrl = window.PORTFOLIO_FORMSPREE_URL || '';

      if (formspreeUrl) {
        try {
          const res = await fetch(formspreeUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              name: nameEl.value.trim(),
              email: emailEl.value.trim(),
              subject: rawSubject,
              message: msgEl.value.trim()
            })
          });
          if (!res.ok) throw new Error('Submit failed');
          status.textContent = 'Message sent successfully. Thank you!';
          showToast('Message sent');
          window.dispatchEvent(new CustomEvent('portfolio:contact-sent'));
          form.reset();
          [nameEl, emailEl, msgEl].forEach((el) => el.removeAttribute('aria-invalid'));
        } catch (_) {
          status.textContent = `Could not send via server. You can email ${email} directly.`;
          showToast('Delivery error — check connection');
        } finally {
          btn.disabled = false;
          btn.textContent = 'Send Message';
        }
        return;
      }

      const subject = encodeURIComponent(rawSubject);
      const body = encodeURIComponent(`Name: ${nameEl.value.trim()}\nEmail: ${emailEl.value.trim()}\n\n${msgEl.value.trim()}`);
      setTimeout(() => {
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        status.textContent = `Email draft opened for ${email}.`;
        showToast('Email draft ready');
        window.dispatchEvent(new CustomEvent('portfolio:contact-sent'));
        form.reset();
        [nameEl, emailEl, msgEl].forEach((el) => el.removeAttribute('aria-invalid'));
        btn.disabled = false;
        btn.textContent = 'Send Message';
      }, 280);
    });
  }

  /* Service Worker */
  if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js?v=135').catch(() => {});
    });
  }

  renderProjects();
  renderCertificates();
  initDrawer();
  initScrollSpy();
  initContact();
})();
