(function () {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Top reading progress bar + auto-hide header on scroll down
  const header = document.querySelector('header');
  const progressBar = document.getElementById('scrollProgress');
  let lastY = window.scrollY;

  function updateScrollChrome() {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.width = Math.min(100, (y / maxScroll) * 100) + '%';
    }
    if (header) {
      const megaOpen = document.getElementById('megaPanel')?.classList.contains('open');
      const mobileOpen = document.getElementById('menu')?.classList.contains('open');
      if (y > 140 && y > lastY + 6 && !megaOpen && !mobileOpen) {
        header.classList.add('is-hidden');
      } else if (y < lastY - 4 || y <= 90) {
        header.classList.remove('is-hidden');
      }
    }
    lastY = y;
  }
  window.addEventListener('scroll', updateScrollChrome, { passive: true });
  updateScrollChrome();

  // 2. Custom pointer reticle (desktop fine pointer)
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (dot && ring && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    let rx = -100, ry = -100, tx = -100, ty = -100, started = false;
    window.addEventListener('pointermove', e => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.transform = `translate3d(${tx}px,${ty}px,0)`;
      if (!started) {
        started = true;
        rx = tx;
        ry = ty;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
    }, { passive: true });

    (function loopRing() {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      requestAnimationFrame(loopRing);
    })();

    document.addEventListener('mouseover', e => {
      if (e.target.closest('a,button,summary,.orbit-item,.work-tile')) {
        ring.classList.add('is-hover');
      }
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest('a,button,summary,.orbit-item,.work-tile')) {
        ring.classList.remove('is-hover');
      }
    });
  }

  // 3. Typewriter Hero Headline
  const typeEl = document.getElementById('typeHeadline');
  if (typeEl && !reducedMotion) {
    const phrases = [
      'Ready to grow your business?',
      'Websites built to convert.',
      'Marketing built as a system.'
    ];
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = false;

    function typeStep() {
      const phrase = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        typeEl.textContent = phrase.slice(0, cIdx);
        if (cIdx >= phrase.length) {
          deleting = true;
          setTimeout(typeStep, 2100);
          return;
        }
        setTimeout(typeStep, 52);
      } else {
        cIdx--;
        typeEl.textContent = phrase.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(typeStep, 320);
          return;
        }
        setTimeout(typeStep, 28);
      }
    }
    setTimeout(() => { deleting = true; typeStep(); }, 2200);
  }

  // 4. Scroll-triggered reveal-up elements
  const revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.14 });
    revealEls.forEach(el => revObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-in'));
  }

  // 6. Scroll-linked Word-by-Word Manifesto Reveal
  const manifesto = document.getElementById('manifesto');
  const manifestoCopy = document.getElementById('manifestoCopy');
  if (manifesto && manifestoCopy) {
    const words = Array.from(manifestoCopy.querySelectorAll('.word'));
    function updateManifesto() {
      if (reducedMotion) {
        words.forEach(w => w.classList.add('lit'));
        return;
      }
      const rect = manifesto.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.8 - rect.top) / (rect.height * 0.65);
      const progress = Math.min(1, Math.max(0, raw));
      const litCount = Math.round(words.length * progress);
      words.forEach((w, idx) => w.classList.toggle('lit', idx < litCount));
    }
    window.addEventListener('scroll', updateManifesto, { passive: true });
    updateManifesto();
  }

  // 6. Dot-Matrix FOLKMEDIA Logo Canvas & Orbiting Services Interaction
  (function () {
    const canvas = document.getElementById('logoMatrixCanvas');
    const orbitItems = document.querySelectorAll('.orbit-item');
    const titleEl = document.getElementById('orbitTitle');
    const descEl = document.getElementById('orbitDesc');
    const ctaEl = document.getElementById('orbitCta');

    const SERVICE_INFO = {
      seo: {
        title: '01 — SEO & Search Growth',
        desc: 'Technical site audits, on-page keyword structure, local Google Business optimization, and authority links so high-intent customers find folkmedia clients first.'
      },
      video: {
        title: '02 — Video & Reels Production',
        desc: 'High-retention short reels, product explainers, and motion-edited video ads handled end-to-end from scripting to final delivery.'
      },
      web: {
        title: '03 — Websites & Landing Pages',
        desc: 'Custom responsive business websites, conversion-focused landing pages, and fast online stores engineered for mobile speed and enquiries.'
      },
      ads: {
        title: '04 — Performance Ads',
        desc: 'ROI-driven Google Search and Meta ad campaigns with full conversion tracking, audience testing, and weekly optimization for qualified leads.'
      },
      social: {
        title: '05 — Social Media Systems',
        desc: 'Monthly content calendars, grid design, community management, and consistent brand storytelling across Instagram, Facebook, and LinkedIn.'
      },
      design: {
        title: '06 — Graphic Design',
        desc: 'Social creatives, pitch decks, brochures, and packaging crafted with one cohesive visual system across every touchpoint.'
      },
      branding: {
        title: '07 — Brand Identity',
        desc: 'Distinctive logos, typography systems, color guidelines, and brand voice that make your business instantly memorable.'
      },
      uiux: {
        title: '08 — UI / UX Architecture',
        desc: 'Clean user flows, wireframes, and interactive interface systems designed to reduce friction and turn visitors into leads.'
      },
      content: {
        title: '09 — Copy & Content',
        desc: 'Persuasive website copy, SEO articles, and ad hooks written clearly to communicate value and convert readers into buyers.'
      },
      analytics: {
        title: '10 — GA4 & Conversion Analytics',
        desc: 'Google Analytics 4, Tag Manager, and Meta Pixel setup with transparent reporting focused on calls, WhatsApp clicks, and real enquiries.'
      }
    };

    orbitItems.forEach(item => {
      function activate() {
        const info = SERVICE_INFO[item.dataset.svc];
        if (!info || !titleEl || !descEl) return;
        orbitItems.forEach(b => b.classList.toggle('is-active', b === item));
        titleEl.textContent = info.title;
        descEl.textContent = info.desc;
        if (ctaEl) ctaEl.textContent = 'Discuss ' + item.querySelector('span:last-child').textContent + ' →';
      }
      item.addEventListener('mouseenter', activate);
      item.addEventListener('focus', activate);
      item.addEventListener('click', activate);
    });

    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const MATRIX = [
      '...........######################.........',
      '........###############################...',
      '......#################################...',
      '.....#################################....',
      '....#################################.....',
      '...##################################.....',
      '..##################################......',
      '..#################################.......',
      '..###############################.........',
      '.#########................................',
      '.######...................................',
      '.####.....................................',
      '.###...####################...............',
      '.##..#####################................',
      '.#.#######################..+.............',
      '.########################..++++...........',
      '..######################...+++++..........',
      '.#######################...+++++++........',
      '.######################....+++++++++......',
      '.#####################.....++++++++++.....',
      '.##########................++++++++++++...',
      '.##########................+++++++++++++..',
      '.##########.########.......++++++++++++...',
      '.#########..#######........++++++++++.....',
      '.#########.#######.........+++++++++......',
      '.#########.######..........+++++++........',
      '.#########.####............+++++..........',
      '.#########.###.............+++............',
      '.#########.##...............+.............',
      '.########..#..............................',
      '.########.................................',
      '.######...................................',
      '.#####....................................',
      '.###......................................'
    ];

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 360;
    const H = 300;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const rows = MATRIX.length;
    const cols = MATRIX[0].length;
    const padX = 28;
    const padY = 26;
    const stepX = (W - padX * 2) / cols;
    const stepY = (H - padY * 2) / rows;
    const dots = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ch = MATRIX[r][c];
        if (ch === '.') continue;
        dots.push({
          ox: padX + c * stepX + stepX * 0.5,
          oy: padY + r * stepY + stepY * 0.5,
          x: padX + c * stepX + stepX * 0.5,
          y: padY + r * stepY + stepY * 0.5,
          isPlay: ch === '+',
          phase: (r * 0.35 + c * 0.25)
        });
      }
    }

    let mx = -9999;
    let my = -9999;
    canvas.addEventListener('pointermove', e => {
      const rect = canvas.getBoundingClientRect();
      mx = ((e.clientX - rect.left) / rect.width) * W;
      my = ((e.clientY - rect.top) / rect.height) * H;
    }, { passive: true });
    canvas.addEventListener('pointerleave', () => {
      mx = -9999;
      my = -9999;
    });

    function drawDots(t) {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.ox - mx;
        const dy = d.oy - my;
        const dist = Math.hypot(dx, dy);
        let targetX = d.ox;
        let targetY = d.oy;
        let boost = 0;

        if (!reducedMotion) {
          targetY += Math.sin(t * 0.002 + d.phase) * 1.1;
          if (dist < 65 && dist > 0.1) {
            const force = (1 - dist / 65) * 12;
            targetX += (dx / dist) * force;
            targetY += (dy / dist) * force;
            boost = 1 - dist / 65;
          }
        }

        d.x += (targetX - d.x) * 0.18;
        d.y += (targetY - d.y) * 0.18;

        ctx.beginPath();
        const radius = d.isPlay ? 2.1 + boost * 0.9 : 1.7 + boost * 0.8;
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        if (d.isPlay) {
          ctx.fillStyle = `rgba(52, 211, 153, ${0.78 + boost * 0.22})`;
        } else if (boost > 0.15) {
          ctx.fillStyle = `rgba(110, 231, 183, ${0.65 + boost * 0.35})`;
        } else {
          const shimmer = reducedMotion ? 0.68 : 0.55 + Math.sin(t * 0.0018 + d.phase) * 0.16;
          ctx.fillStyle = `rgba(232, 239, 234, ${shimmer})`;
        }
        ctx.fill();
      }
      if (!reducedMotion) requestAnimationFrame(drawDots);
    }

    drawDots(0);
  })();

  // 7. Client Reviews Slider
  const reviewQuote = document.getElementById('reviewQuote');
  const reviewAuthor = document.getElementById('reviewAuthor');
  const reviewDots = document.getElementById('reviewDots');
  const reviewPrev = document.getElementById('reviewPrev');
  const reviewNext = document.getElementById('reviewNext');

  if (reviewQuote && reviewAuthor && reviewDots) {
    const REVIEWS = [
      {
        quote: '“folkmedia rebuilt our website and paired it with Google Ads—our weekly enquiries doubled within the first month.”',
        author: 'AARAV PATEL — E-COMMERCE FOUNDER'
      },
      {
        quote: '“No fluff or confusing vanity metrics. Every reel, landing page, and SEO fix came with clear timelines and real tracking.”',
        author: 'DR. MEERA SHAH — HEALTHCARE CLINIC'
      },
      {
        quote: '“From brand graphics to Meta lead funnels, their team delivered everything fast and responsive on mobile.”',
        author: 'ROHAN DESAI — REAL ESTATE PARTNER'
      }
    ];

    let rIdx = 0;
    function renderReview(nextIdx) {
      rIdx = (nextIdx + REVIEWS.length) % REVIEWS.length;
      reviewQuote.textContent = REVIEWS[rIdx].quote;
      reviewAuthor.textContent = REVIEWS[rIdx].author;
      reviewDots.querySelectorAll('.review-dot').forEach((d, i) => d.classList.toggle('active', i === rIdx));
    }

    reviewDots.innerHTML = REVIEWS.map((_, i) =>
      `<button type="button" class="review-dot${i === 0 ? ' active' : ''}" aria-label="Review ${i + 1}"></button>`
    ).join('');
    reviewDots.querySelectorAll('.review-dot').forEach((dotBtn, i) => {
      dotBtn.addEventListener('click', () => renderReview(i));
    });

    if (reviewPrev) reviewPrev.addEventListener('click', () => renderReview(rIdx - 1));
    if (reviewNext) reviewNext.addEventListener('click', () => renderReview(rIdx + 1));
    renderReview(0);
  }
})();
