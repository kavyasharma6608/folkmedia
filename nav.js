(function () {
  const header = document.querySelector('header');
  const menu = document.getElementById('menu');
  if (!header || !menu) return;

  const ICONS = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M6.3 6.3l2.1 2.1m7.2 7.2 2.1 2.1m0-11.4-2.1 2.1m-7.2 7.2-2.1 2.1"/><circle cx="12" cy="12" r="3"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg>',
    share: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4m0-11-6.8 4"/></svg>',
    target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    award: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="M8.5 14.5 7 22l5-2.5L17 22l-1.5-7.5"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    palette: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0 0 20c1.3 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.6 1.8-1.6H17a5 5 0 0 0 5-5c0-5-4.5-9-10-9z"/></svg>',
    video: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="15" height="14" rx="2"/><path d="m18 10 4-2.5v9L18 14"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    layout: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-5 2 2-12"/></svg>',
    cart: '<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.4 11h11.2l2-7H6.2"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polygon points="15 9 13 13 9 15 11 11 15 9"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
  };

  const MENUS = {
    services: {
      columns: [
        {
          title: 'Search and visibility',
          items: [
            { ico: 'search', label: 'SEO & Search Optimization', href: 'index.html#services' },
            { ico: 'map', label: 'Local SEO & Google Maps', href: 'index.html#services' },
            { ico: 'award', label: 'Digital PR & Media', href: 'pr.html' },
            { ico: 'spark', label: 'AI Search Optimization', href: 'index.html#services' }
          ]
        },
        {
          title: 'Social and advertising',
          items: [
            { ico: 'share', label: 'Social Media Marketing', href: 'index.html#services' },
            { ico: 'target', label: 'Performance Marketing', href: 'index.html#services' },
            { ico: 'award', label: 'Branding & Reputation', href: 'index.html#services' },
            { ico: 'chat', label: 'WhatsApp & Lead Automation', href: 'index.html#services' }
          ]
        },
        {
          title: 'Design, video and creative',
          items: [
            { ico: 'palette', label: 'Graphic Design', href: 'index.html#services' },
            { ico: 'video', label: 'Video & Reels Production', href: 'index.html#services' },
            { ico: 'pen', label: 'Content Creation', href: 'index.html#services' },
            { ico: 'layout', label: 'UI/UX Design', href: 'index.html#services' }
          ]
        },
        {
          title: 'Websites and online sales',
          items: [
            { ico: 'code', label: 'Website Development', href: 'index.html#services' },
            { ico: 'cart', label: 'E-Commerce Stores', href: 'index.html#services' },
            { ico: 'chart', label: 'Analytics & GA4 Conversion', href: 'index.html#services' },
            { ico: 'shield', label: 'Website Care & Maintenance', href: 'index.html#services' }
          ]
        },
        {
          title: 'Strategy and planning',
          items: [
            { ico: 'compass', label: 'Marketing Strategy & Consulting', href: 'process.html?step=plan' },
            { ico: 'briefcase', label: 'Lead Generation Systems', href: 'projects.html' },
            { ico: 'target', label: 'Conversion Rate Optimization', href: 'process.html?step=optimise' }
          ]
        }
      ],
      allLabel: 'See all services →',
      allhref: 'index.html#services'
    },
    industries: {
      colsClass: 'is-4',
      columns: [
        {
          title: 'Retail & Consumer',
          items: [
            { ico: 'cart', label: 'E-commerce Stores', href: 'index.html#industries' },
            { ico: 'palette', label: 'Fashion & Apparel', href: 'index.html#industries' }
          ]
        },
        {
          title: 'Care & Learning',
          items: [
            { ico: 'shield', label: 'Healthcare & Clinics', href: 'index.html#industries' },
            { ico: 'pen', label: 'Education & Coaching', href: 'index.html#industries' }
          ]
        },
        {
          title: 'Property & Hospitality',
          items: [
            { ico: 'map', label: 'Real Estate', href: 'index.html#industries' },
            { ico: 'award', label: 'Restaurants & Hospitality', href: 'index.html#industries' }
          ]
        },
        {
          title: 'Growth & Innovation',
          items: [
            { ico: 'compass', label: 'Travel & Tourism', href: 'index.html#industries' },
            { ico: 'spark', label: 'Startups & D2C Brands', href: 'index.html#industries' }
          ]
        }
      ],
      allLabel: 'Explore all industries →',
      allhref: 'index.html#industries'
    }
  };

  const panel = document.createElement('div');
  panel.className = 'mega-panel';
  panel.id = 'megaPanel';
  panel.setAttribute('aria-hidden', 'true');
  header.appendChild(panel);

  const triggers = {};
  let activeKey = null;

  function renderPanel(key) {
    const cfg = MENUS[key];
    if (!cfg) return;
    panel.innerHTML = `
      <div class="mega-box">
        <div class="mega-grid ${cfg.colsClass || ''}">
          ${cfg.columns.map(col => `
            <div>
              <div class="mega-col-title">${col.title}</div>
              <ul class="mega-list">
                ${col.items.map(it => `
                  <li>
                    <a class="mega-item" href="${it.href}">
                      ${ICONS[it.ico] || ''}
                      <span>${it.label}</span>
                    </a>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
        <div class="mega-foot">
          <a class="mega-all" href="${cfg.allHref}">${cfg.allLabel}</a>
          <a class="btn" href="index.html#contact">Get a free quote →</a>
        </div>
      </div>
    `;

    panel.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        closeMenu();
        menu.classList.remove('open');
      });
    });
  }

  function updateTriggers() {
    Object.keys(triggers).forEach(k => {
      const btn = triggers[k];
      const isOpen = k === activeKey;
      btn.classList.toggle('is-open', isOpen);
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      const ico = btn.querySelector('.nav-trigger-ico');
      if (ico) ico.textContent = isOpen ? '×' : '+';
    });
  }

  function openMenu(key) {
    if (activeKey === key) {
      closeMenu();
      return;
    }
    activeKey = key;
    renderPanel(key);
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    updateTriggers();
  }

  function closeMenu() {
    if (!activeKey) return;
    activeKey = null;
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    updateTriggers();
  }

  menu.querySelectorAll('a').forEach(link => {
    const text = link.textContent.trim().toLowerCase();
    const key = text === 'services' ? 'services' : text === 'industries' ? 'industries' : null;
    if (!key) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-trigger';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'megaPanel');
    btn.innerHTML = `<span>${link.textContent.trim()}</span><span class="nav-trigger-ico" aria-hidden="true">+</span>`;

    btn.addEventListener('click', e => {
      e.stopPropagation();
      openMenu(key);
    });

    link.replaceWith(btn);
    triggers[key] = btn;
  });

  document.addEventListener('click', e => {
    if (activeKey && !header.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });

  const quoteForm = document.getElementById('quoteForm');
  const quoteStatus = document.getElementById('quoteStatus');
  if (quoteForm && quoteStatus) {
    quoteForm.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = quoteForm.querySelector('button[type="submit"]');
      const origText = btn ? btn.textContent : '';
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Sending...';
      }
      quoteStatus.className = 'app-status';
      quoteStatus.textContent = '';

      try {
        const res = await fetch(quoteForm.action, {
          method: 'POST',
          body: new FormData(quoteForm),
          headers: { Accept: 'application/json' }
        });
        if (!res.ok) throw new Error('Submission failed');
        quoteStatus.className = 'app-status ok';
        quoteStatus.textContent = 'Thank you! Your quote request has been sent — we will reply shortly.';
        quoteForm.reset();
      } catch (_) {
        quoteStatus.className = 'app-status err';
        quoteStatus.textContent = 'Could not send right now. Please try again or WhatsApp us at +91 63546 53007.';
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = origText;
        }
      }
    });
  }
})();
