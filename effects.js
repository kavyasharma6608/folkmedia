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
      pr: {
        title: '08 — PR & Media Authority',
        desc: 'Press releases to high-tier placement — the narrative that turns your business into an industry authority.',
        href: 'pr.html',
        cta: 'Explore this service →'
      },
      uiux: {
        title: '09 — UI / UX Architecture',
        desc: 'Clean user flows, wireframes, and interactive interface systems designed to reduce friction and turn visitors into leads.'
      },
      content: {
        title: '10 — Copy & Content',
        desc: 'Persuasive website copy, SEO articles, and ad hooks written clearly to communicate value and convert readers into buyers.'
      },
      analytics: {
        title: '11 — GA4 & Conversion Analytics',
        desc: 'Google Analytics 4, Tag Manager, and Meta Pixel setup with transparent reporting focused on calls, WhatsApp clicks, and real enquiries.'
      }
    };

    let orbitPaused = false;
    orbitItems.forEach(item => {
      function activate() {
        const info = SERVICE_INFO[item.dataset.svc];
        if (!info || !titleEl || !descEl) return;
        orbitItems.forEach(b => b.classList.toggle('is-active', b === item));
        titleEl.textContent = info.title;
        descEl.textContent = info.desc;
        if (ctaEl) {
          ctaEl.href = info.href || '#contact';
          ctaEl.textContent = info.cta || ('Discuss ' + item.querySelector('span:last-child').textContent + ' →');
        }
      }
      item.addEventListener('mouseenter', () => { orbitPaused = true; activate(); });
      item.addEventListener('mouseleave', () => { orbitPaused = false; });
      item.addEventListener('focus', () => { orbitPaused = true; activate(); });
      item.addEventListener('blur', () => { orbitPaused = false; });
      item.addEventListener('click', activate);
    });

    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const FALLBACK_MATRIX = [
      '.......+++++..............................',
      '.....++#######+...........................',
      '....++###########.........................',
      '....###############+......................',
      '...+##################+++.................',
      '...#####################++++..............',
      '...#######################+++.............',
      '...#########################+++...........',
      '...######...........##########++..........',
      '...####................###++++++++........',
      '...##.....................++++++++++......',
      '...#........................++++++++++....',
      '...#.........................++++++++++...',
      '......++.....+................++++++++++..',
      '.....++++...##..................++++++++..',
      '....++++++.##...................+++++++++.',
      '...+++++++###...................+++++++++.',
      '...++++++####...................++++++++..',
      '...+++++#####.............++....++++++++..',
      '...++++######...........+++++..++++++++...',
      '..++++########.......+++++++...+++++++....',
      '..+++#########.....++++++++...++.+++......',
      '.++++#########.....++++++#.......+........',
      '++++###########....++++++.................',
      '+++##################++...........+++#....',
      '+++##############+#++++.........+++++#+...',
      '+++##############+#+#+..........++++++++..',
      '+++#############++#+...........++++++++++.',
      '+++##############+.............++++++++++.',
      '.++#############+..............+++++..++..',
      '.+++########+#+.................++++......',
      '....##########....................++......',
      '.....+######..............................',
      '..........................................'
    ];

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 440;
    const H = 360;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let dots = [];

    function buildFromFallback() {
      const list = [];
      const rows = FALLBACK_MATRIX.length;
      const cols = FALLBACK_MATRIX[0].length;
      const padX = 46;
      const padY = 34;
      const stepX = (W - padX * 2) / cols;
      const stepY = (H - padY * 2) / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ch = FALLBACK_MATRIX[r][c];
          if (ch === '.') continue;
          for (let sub = 0; sub < 2; sub++) {
            const ox = padX + c * stepX + ((sub * 0.48 + ((r % 2) * 0.25)) * stepX);
            const oy = padY + r * stepY + (sub * 0.45 * stepY);
            list.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0, isPlay: ch === '+', phase: r * 0.31 + c * 0.23 + sub });
          }
        }
      }
      dots = list;
    }

    function buildFromLogoImage(img) {
      try {
        const off = document.createElement('canvas');
        off.width = img.naturalWidth;
        off.height = img.naturalHeight;
        const octx = off.getContext('2d');
        octx.drawImage(img, 0, 0);
        const data = octx.getImageData(0, 0, off.width, off.height).data;

        const srcX0 = 0;
        const srcX1 = Math.min(184, off.width - 1);
        const srcY0 = 0;
        const srcY1 = Math.min(180, off.height - 1);
        const sampleStep = 3;
        const padX = 54;
        const padY = 30;
        const drawW = W - padX * 2;
        const drawH = H - padY * 2;
        const list = [];

        for (let sy = srcY0; sy <= srcY1; sy += sampleStep) {
          for (let sx = srcX0; sx <= srcX1; sx += sampleStep) {
            const idx = (sy * off.width + sx) * 4;
            if (data[idx + 3] < 95) continue;
            // Deterministic subtle stipple jitter so dots look organic like Mirror Holding's mark
            const hash = Math.sin(sx * 12.9898 + sy * 78.233) * 43758.5453;
            const jx = ((hash - Math.floor(hash)) - 0.5) * 1.4;
            const jy = (((hash * 1.7) - Math.floor(hash * 1.7)) - 0.5) * 1.4;
            const ox = padX + ((sx - srcX0) / (srcX1 - srcX0)) * drawW + jx;
            const oy = padY + ((sy - srcY0) / (srcY1 - srcY0)) * drawH + jy;
            const isPlay = (data[idx + 1] - data[idx]) > 24;
            list.push({
              ox,
              oy,
              x: ox,
              y: oy,
              vx: 0,
              vy: 0,
              isPlay,
              phase: sy * 0.06 + sx * 0.04
            });
          }
        }
        if (list.length > 200) dots = list;
      } catch (_) {
        // Keep fallback dots if canvas pixel read is blocked
      }
    }

    buildFromFallback();
    const logoImg = new Image();
    logoImg.onload = () => buildFromLogoImage(logoImg);
    logoImg.src = 'logo.png';

    let mx = -9999;
    let my = -9999;
    window.addEventListener('pointermove', e => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const cx = ((e.clientX - rect.left) / rect.width) * W;
      const cy = ((e.clientY - rect.top) / rect.height) * H;
      if (cx >= -80 && cx <= W + 80 && cy >= -80 && cy <= H + 80) {
        mx = cx;
        my = cy;
      } else {
        mx = -9999;
        my = -9999;
      }
    }, { passive: true });

    // Slow continuous elliptical orbit around the center dot-matrix logo on desktop
    const desktopMq = window.matchMedia('(min-width: 961px)');
    const baseAngles = Array.from(orbitItems).map((_, i) => (i / orbitItems.length) * Math.PI * 2 - Math.PI * 0.72);
    let orbitAngle = 0;
    let lastTime = performance.now();

    function drawDots(t) {
      const dt = Math.min(40, t - lastTime);
      lastTime = t;

      if (!reducedMotion && desktopMq.matches && !orbitPaused && orbitItems.length) {
        orbitAngle += dt * 0.00014;
        for (let i = 0; i < orbitItems.length; i++) {
          const a = baseAngles[i] + orbitAngle;
          const x = 50 + Math.cos(a) * 39;
          const y = 50 + Math.sin(a) * 43;
          orbitItems[i].style.setProperty('--x', x.toFixed(2) + '%');
          orbitItems[i].style.setProperty('--y', y.toFixed(2) + '%');
        }
      }

      ctx.clearRect(0, 0, W, H);
      const holeRadius = 46;
      const influenceRadius = 74;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.ox - mx;
        const dy = d.oy - my;
        const dist = Math.hypot(dx, dy);
        let targetX = d.ox;
        let targetY = d.oy;
        let ringBoost = 0;

        if (!reducedMotion) {
          targetY += Math.sin(t * 0.0018 + d.phase) * 0.85;
          if (dist < influenceRadius) {
            const angle = dist > 0.001 ? Math.atan2(dy, dx) : d.phase;
            // Push interior dots cleanly onto a crisp circular halo ring around the reticle
            const norm = dist / influenceRadius;
            const ringR = holeRadius + norm * (influenceRadius - holeRadius) * 0.85;
            targetX = mx + Math.cos(angle) * ringR;
            targetY = my + Math.sin(angle) * ringR;
            ringBoost = 1 - Math.min(1, Math.abs(ringR - holeRadius) / 22);
          }
        }

        d.vx = (d.vx + (targetX - d.x) * 0.16) * 0.72;
        d.vy = (d.vy + (targetY - d.y) * 0.16) * 0.72;
        d.x += d.vx;
        d.y += d.vy;

        ctx.beginPath();
        const radius = d.isPlay ? 1.25 + ringBoost * 0.45 : 1.05 + ringBoost * 0.45;
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        if (d.isPlay) {
          ctx.fillStyle = `rgba(52, 211, 153, ${0.76 + ringBoost * 0.24})`;
        } else if (ringBoost > 0.1) {
          ctx.fillStyle = `rgba(248, 250, 249, ${0.65 + ringBoost * 0.35})`;
        } else {
          const shimmer = reducedMotion ? 0.62 : 0.48 + Math.sin(t * 0.0016 + d.phase) * 0.16;
          ctx.fillStyle = `rgba(232, 239, 234, ${shimmer})`;
        }
        ctx.fill();
      }
      if (!reducedMotion) requestAnimationFrame(drawDots);
    }

    requestAnimationFrame(drawDots);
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
