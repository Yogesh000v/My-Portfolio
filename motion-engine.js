/* =========================================================================
   NEXT-GEN IMMERSIVE MOTION ENGINE (v116)
   • Lenis smooth inertia scrolling (auto-pauses when modals open)
   • GSAP + ScrollTrigger distinct animation language per section:
     - Scroll-drawn section hairline rules
     - Word-by-word scroll-scrubbed storytelling (.ed-lead & contact title)
     - Project clip-path wipe, image parallax scale & 3D mouse tilt
     - Alternating horizontal Skills ledger row sweeps
     - Scroll-scrubbed glowing Career timeline spine fill
     - Staggered Certificates 3D reveal
     - GitHub stat counter tick-up & language bar reveal
     - Subtle Hero copy scroll parallax (3D CHARACTER 100% UNTOUCHED)
   • Full-viewport ambient mouse-parallax dust canvas (auto-pauses off-tab)
   • Desktop custom magnetic cursor & magnetic CTA buttons
   • Respects prefers-reduced-motion; graceful fallback if CDN fails.
   ========================================================================= */

(function () {
  'use strict';

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* -----------------------------------------------------------------------
     1. SUBTLE FULL-VIEWPORT AMBIENT PARALLAX CANVAS
     ----------------------------------------------------------------------- */
  function initAmbientCanvas() {
    if (REDUCED) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'ambient-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 22 : 46;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const motes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.5,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00008 - Math.random() * 0.00022,
      depth: 0.4 + Math.random() * 0.8,
      alpha: 0.14 + Math.random() * 0.30,
      warm: Math.random() < 0.45
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (FINE_POINTER) {
      window.addEventListener('pointermove', (e) => {
        mouse.tx = (e.clientX / Math.max(1, w)) * 2 - 1;
        mouse.ty = (e.clientY / Math.max(1, h)) * 2 - 1;
      }, { passive: true });
    }

    let rafId = 0;
    function frame() {
      if (document.hidden) { rafId = requestAnimationFrame(frame); return; }
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const scrollRatio = (window.scrollY || 0) * 0.00015;

      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -0.04) m.y = 1.04;
        if (m.x < -0.04) m.x = 1.04;
        if (m.x > 1.04) m.x = -0.04;

        const px = m.x * w + mouse.x * -24 * m.depth;
        let py = ((m.y - scrollRatio * m.depth) % 1 + 1) % 1;
        py = py * h + mouse.y * -18 * m.depth;

        ctx.fillStyle = m.warm
          ? `rgba(217, 185, 140, ${m.alpha})`
          : `rgba(239, 234, 225, ${m.alpha * 0.72})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);
    void rafId;
  }

  /* -----------------------------------------------------------------------
     2. CUSTOM MAGNETIC CURSOR & MAGNETIC BUTTONS (DESKTOP ONLY)
     ----------------------------------------------------------------------- */
  function initCursorAndMagnets() {
    if (REDUCED || !FINE_POINTER) return;
    const dot = document.createElement('div');
    dot.className = 'yk-cursor-dot';
    dot.setAttribute('aria-hidden', 'true');
    const ring = document.createElement('div');
    ring.className = 'yk-cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    document.body.append(dot, ring);

    let cx = -100, cy = -100, rx = -100, ry = -100;
    let shown = false;

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      cx = e.clientX;
      cy = e.clientY;
      if (!shown) {
        shown = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
      dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      shown = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    const hoverSelector = 'a, button, .project-frame, .pendant-item, .cert-preview-btn, .ai-chip, input, textarea';
    document.addEventListener('pointerover', (e) => {
      if (e.target.closest(hoverSelector)) ring.classList.add('is-hover');
    });
    document.addEventListener('pointerout', (e) => {
      if (e.target.closest(hoverSelector)) ring.classList.remove('is-hover');
    });

    const loop = () => {
      rx += (cx - rx) * 0.16;
      ry += (cy - ry) * 0.16;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    // Subtle magnetic pull on primary buttons
    document.querySelectorAll('.btn--primary').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width * 0.5)) * 0.16;
        const dy = (e.clientY - (r.top + r.height * 0.5)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* -----------------------------------------------------------------------
     3. 3D MOUSE-TRACKING TILT ON PROJECT SHOWCASE FRAMES
     ----------------------------------------------------------------------- */
  function initProjectTilt() {
    if (REDUCED || !FINE_POINTER) return;
    const attach = () => {
      document.querySelectorAll('.project-frame').forEach((frame) => {
        if (frame.dataset.tiltBound) return;
        frame.dataset.tiltBound = '1';
        frame.addEventListener('pointermove', (e) => {
          const r = frame.getBoundingClientRect();
          const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
          const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
          frame.style.transform = `perspective(900px) rotateX(${(-ny * 5.5).toFixed(2)}deg) rotateY(${(nx * 6.5).toFixed(2)}deg) scale(1.015)`;
        });
        frame.addEventListener('pointerleave', () => {
          frame.style.transform = '';
        });
      });
    };
    attach();
    setTimeout(attach, 400);
  }

  /* -----------------------------------------------------------------------
     4. WORD-SPLITTER HELPER (SAFE, PRESERVES <em> & SPACING)
     ----------------------------------------------------------------------- */
  function splitWords(el) {
    if (!el || el.dataset.wordsSplit) return [];
    el.dataset.wordsSplit = '1';
    const words = [];

    const walk = (node) => {
      if (node.nodeType === 3) {
        const parts = node.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) {
            frag.appendChild(document.createTextNode(p));
          } else {
            const span = document.createElement('span');
            span.className = 'motion-word';
            span.textContent = p;
            frag.appendChild(span);
            words.push(span);
          }
        });
        node.replaceWith(frag);
      } else if (node.nodeType === 1) {
        Array.from(node.childNodes).forEach(walk);
      }
    };
    Array.from(el.childNodes).forEach(walk);
    return words;
  }

  /* -----------------------------------------------------------------------
     5. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER CHOREOGRAPHY
     ----------------------------------------------------------------------- */
  function initScrollChoreography() {
    if (REDUCED || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('gsap-ready');

    // Lenis smooth inertia scroll (auto-synced with ScrollTrigger)
    let lenis = null;
    if (typeof window.Lenis !== 'undefined') {
      lenis = new window.Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);

      // Keep Lenis paused whenever any modal dialog is open
      const modalObs = new MutationObserver(() => {
        const anyOpen = Array.from(document.querySelectorAll('.modal-backdrop')).some((m) => !m.hidden);
        if (anyOpen) lenis.stop();
        else lenis.start();
      });
      document.querySelectorAll('.modal-backdrop').forEach((m) => {
        modalObs.observe(m, { attributes: true, attributeFilter: ['hidden'] });
      });

      // Smooth anchor links through Lenis
      document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
          const id = a.getAttribute('href');
          if (!id || id === '#') return;
          const target = document.querySelector(id);
          if (!target) return;
          e.preventDefault();
          lenis.scrollTo(target, { offset: -64 });
        });
      });
    }

    // A. Subtle scroll parallax on Hero COPY ONLY (#hero3dStage 100% UNTOUCHED!)
    const heroCopy = document.querySelector('.hero-copy');
    if (heroCopy) {
      gsap.to(heroCopy, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    // B. Scroll-drawn horizontal hairline dividers on every major section
    document.querySelectorAll('main .section:not(.hero-section)').forEach((sec) => {
      sec.classList.add('section-rule-anim');
      sec.style.setProperty('--rule-p', '0');
      gsap.to(sec, {
        '--rule-p': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sec,
          start: 'top 90%',
          end: 'top 50%',
          scrub: 0.6
        }
      });

      // Distinct editorial heading reveal
      const head = sec.querySelector('.section-head');
      if (head) {
        gsap.from(head.children, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: head,
            start: 'top 86%',
            once: true
          }
        });
      }
    });

    // C. ABOUT ME — Word-by-word scroll-scrubbed opacity storytelling
    const leadEl = document.querySelector('#about-me .ed-lead');
    if (leadEl) {
      const words = splitWords(leadEl);
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.16, y: 8 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.06,
            ease: 'none',
            scrollTrigger: {
              trigger: leadEl,
              start: 'top 84%',
              end: 'bottom 52%',
              scrub: 0.5
            }
          }
        );
      }
    }
    const focusCards = document.querySelectorAll('#about-me .about-highlights .card');
    if (focusCards.length) {
      gsap.from(focusCards, {
        x: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#about-me .about-highlights',
          start: 'top 82%',
          once: true
        }
      });
    }

    // D. PROJECTS — Dynamic clip-path wipe + parallax depth scale
    document.querySelectorAll('.project-card').forEach((card, i) => {
      const frame = card.querySelector('.project-frame');
      const body = card.querySelector('.project-body');
      const img = card.querySelector('.project-img');
      if (frame) {
        gsap.fromTo(
          frame,
          { clipPath: i % 2 === 0 ? 'inset(8% 0% 8% 0% round 2px)' : 'inset(0% 8% 0% 0% round 2px)', opacity: 0.2 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 2px)',
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: { trigger: card, start: 'top 84%', once: true }
          }
        );
      }
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.09, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      }
      if (body) {
        gsap.from(body.children, {
          x: i % 2 === 0 ? 28 : -28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: card, start: 'top 82%', once: true }
        });
      }
    });

    // E. SKILLS LEDGER — Alternating horizontal row sweeps
    document.querySelectorAll('#skills .skills-grid .card').forEach((row, i) => {
      gsap.from(row, {
        x: i % 2 === 0 ? -36 : 36,
        opacity: 0,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: row,
          start: 'top 88%',
          once: true
        }
      });
    });

    // F. CAREER TIMELINE — Scroll-scrubbed glowing spine fill + milestone reveal
    const timeline = document.querySelector('#career .timeline');
    if (timeline) {
      const spine = document.createElement('div');
      spine.className = 'timeline-spine-fill';
      spine.setAttribute('aria-hidden', 'true');
      timeline.prepend(spine);
      gsap.to(spine, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 76%',
          end: 'bottom 60%',
          scrub: 0.5
        }
      });
      timeline.querySelectorAll('.timeline-item').forEach((item) => {
        gsap.from(item, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: item, start: 'top 86%', once: true }
        });
      });
    }

    // G. CERTIFICATES — Staggered 3D perspective reveal
    const certs = document.querySelectorAll('#certificates .cert-card');
    if (certs.length) {
      gsap.from(certs, {
        y: 34,
        rotateX: 10,
        transformPerspective: 800,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#certificates .certs-grid',
          start: 'top 84%',
          once: true
        }
      });
    }

    // H. AI LAB — Futuristic console scale-settle entrance
    const aiShell = document.querySelector('#ai-lab .ai-shell');
    if (aiShell) {
      gsap.from(aiShell, {
        y: 32,
        scale: 0.985,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: aiShell, start: 'top 86%', once: true }
      });
    }

    // I. GITHUB STATS — Staggered reveal
    gsap.from('#github .gh-stats-grid, #github .gh-dash-grid', {
      y: 26,
      opacity: 0,
      duration: 0.72,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '#github', start: 'top 82%', once: true }
    });

    // J. CONTACT — Word-by-word closing headline reveal
    const contactTitle = document.querySelector('#contactHeading');
    if (contactTitle) {
      const cWords = splitWords(contactTitle);
      if (cWords.length) {
        gsap.from(cWords, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: contactTitle, start: 'top 88%', once: true }
        });
      }
    }

    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    setTimeout(() => ScrollTrigger.refresh(), 500);
  }

  initAmbientCanvas();
  initCursorAndMagnets();
  initProjectTilt();

  // Wait for deferred DOM/CDN scripts before initializing GSAP + ScrollTrigger + Lenis
  if (document.readyState === 'complete') {
    initScrollChoreography();
  } else {
    window.addEventListener('load', initScrollChoreography, { once: true });
  }
})();
