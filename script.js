/* =========================================================
   1. DATA PROJECTS
   - image        : banner/thumbnail untuk kartu portofolio (16:9)
   - imageDesktop : screenshot asli untuk layar PC di Hero
   - imageTablet  : screenshot asli untuk layar Tablet di Hero
   - imageMobile  : screenshot asli untuk layar Mobile di Hero
   - screenImage  : opsional fallback satu screenshot untuk 3 layar Hero
   ========================================================= */
const PROJECTS = [
  {
    title: "POS & Inventory System — Seblak Mamih Atu",
    desc: "Production multi-line Point of Sale (POS) and daily inventory system built for an F&B business. Includes split-screen cashier checkout, automated recipe and packaging stock deduction, stock rollback on voided orders, owner profit and cashflow reports, and direct 58mm thermal receipt printing via Web Bluetooth API (ESC/POS).",
    tags: ["Laravel", "Livewire", "Alpine.js", "Tailwind CSS", "MySQL", "Web Bluetooth"],
    liveUrl: "https://systemmamiatu.shop",
    repoUrl: "https://github.com/Djodyyy/System-Mami-Atu",
    image: "img/systempos/System-Mami-Atu.jpeg",
    imageDesktop: "img/systempos/sym-dashboard.jpeg",
    imageTablet: "img/systempos/sym-tablet.jpeg",
    imageMobile: "img/systempos/sym-mobile.jpeg"
  },
  {
    title: "Shipment, Invoice & Approval System",
    desc: "Production system for a logistics company: shipment records, split taxable/non-taxable invoicing, per-invoice and consolidated payments, and PDF/Excel/Word exports. Protected with CSRF validation, server-side role checks, row locking, and database transactions.",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    liveUrl: "https://www.yudhakaryabarokah.com/index.php",
    repoUrl: "",
    image: "img/yudhakaryabarokah/yudha-karya-barokah.jpeg",
    imageDesktop: "img/yudhakaryabarokah/ykb-dashboard.jpeg", 
    imageTablet: "img/yudhakaryabarokah/ykb-invoice.jpeg",  
    imageMobile: "img/yudhakaryabarokah/ykb-login.jpeg" 
  },
  {
    title: "Desa Cibening Information System",
    desc: "Village administration and public information system: population data and statistics, officials, development programs, budget transparency, and public content, with Admin, Village Head, and Resident roles.",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    liveUrl: "https://desa-cibening.com/index.php",
    repoUrl: "",
    image: "img/desacibening/desa-cibening.jpeg",
    imageDesktop: "img/desacibening/db-dashboard.jpeg",
    imageTablet: "img/desacibening/db-tablet.jpeg",
    imageMobile: "img/desacibening/db-login.jpeg"
  },
  {
    title: "IT-System",
    desc: "Internal IT asset management app: asset, printer and cartridge inventory, IP address management, maintenance history, role-based access, and reports.",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    liveUrl: "",
    repoUrl: "https://github.com/Djodyyy/IT-System",
    image: "img/itsystem/it-system.jpeg",
    imageDesktop: "img/itsystem/it-dashboard.jpeg",
    imageTablet: "img/itsystem/it-tablet.jpeg",
    imageMobile: "img/itsystem/it-login.jpeg"
  },
  {
    title: "Dure Family Coffee",
    desc: "Cafe cashier and inventory system with cost calculation for daily operations.",
    tags: ["Node.js", "Express", "React", "MySQL"],
    liveUrl: "",
    repoUrl: "https://github.com/Djodyyy/dure-family-coffee",
    image: "img/durefamilycoffee/durefamilycoffee.jpeg",
    imageDesktop: "img/durefamilycoffee/durefamilycoffee-dashboard.jpeg",
    imageTablet: "img/durefamilycoffee/durefamilycoffee-tablet.jpeg",
    imageMobile: "img/durefamilycoffee/durefamilycoffee-login.jpeg"
  },
  {
    title: "Jawara Group",
    desc: "MLM management system: member and non-member pricing, member registration, and a sponsor/upline/downline network tree with levels and ranks.",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    liveUrl: "",
    repoUrl: "https://github.com/Djodyyy/Jawara-Group",
    image: "img/jawaragroup/jawaragroup.jpeg",
    imageDesktop: "img/jawaragroup/jawaragroup-dashboard.jpeg",
    imageTablet: "img/jawaragroup/jawaragroup-tablet.jpeg",
    imageMobile: "img/jawaragroup/jawaragroup-login.jpeg"
  }
];

document.getElementById('year').textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================================================
   2. THEME TOGGLE (LIGHT / DARK) + LOCALSTORAGE
   ========================================================= */
(function themeSwitcher() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const iconEl = document.getElementById('theme-icon');
  const labelEl = document.getElementById('theme-label');

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (theme === 'light') {
      iconEl.textContent = '☾';
      labelEl.textContent = 'Dark';
    } else {
      iconEl.textContent = '☀';
      labelEl.textContent = 'Light';
    }
    try {
      localStorage.setItem('portfolioTheme', theme);
    } catch (e) {}
  }

  let savedTheme = 'dark';
  try {
    const stored = localStorage.getItem('portfolioTheme');
    if (stored === 'light' || stored === 'dark') savedTheme = stored;
  } catch (e) {}

  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }
})();

/* =========================================================
   3. SCROLL REVEAL OBSERVER
   ========================================================= */
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

function observeReveals(scope = document) {
  const targets = scope.querySelectorAll('.reveal:not(.is-visible)');
  if (reduceMotion) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  targets.forEach(el => revealObserver.observe(el));
}

document.querySelectorAll(
  '.hero-left, .hero-showcase, .sec-header, .about-left, .about-right, .timeline-item, .contact-box'
).forEach(el => {
  el.classList.add('reveal');
  if (el.classList.contains('hero-showcase')) el.classList.add('reveal-delay-1');
});

/* =========================================================
   4. RENDER PROJECTS + FILTER
   ========================================================= */
(function renderProjects() {
  const container = document.getElementById('project-cards');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function makePlaceholder(text) {
    const ph = document.createElement('div');
    ph.className = 'p-placeholder';
    ph.textContent = text;
    return ph;
  }

  function buildCards(filter = 'all') {
    container.textContent = '';

    const filtered = PROJECTS.filter(p =>
      filter === 'all' ? true : p.tags.includes(filter)
    );

    filtered.forEach((p, idx) => {
      const originalIndex = PROJECTS.indexOf(p);
      const labelText = `PROJECT ${String(idx + 1).padStart(2, '0')}`;

      const card = document.createElement('article');
      card.className = 'project-card reveal';
      if (idx % 2 === 1) card.classList.add('reveal-delay-1');
      card.id = 'card-' + originalIndex;

      const thumb = document.createElement('div');
      thumb.className = 'p-thumb';
      if (p.image) {
        const img = document.createElement('img');
        img.src = p.image;
        img.alt = p.title;
        img.loading = 'lazy';
        img.addEventListener('error', () => {
          thumb.textContent = '';
          thumb.appendChild(makePlaceholder(labelText));
        }, { once: true });
        thumb.appendChild(img);
      } else {
        thumb.appendChild(makePlaceholder(labelText));
      }

      const meta = document.createElement('div');
      meta.className = 'p-meta';
      const metaLeft = document.createElement('span');
      metaLeft.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(filtered.length).padStart(2, '0')}`;
      const metaRight = document.createElement('span');
      metaRight.textContent = p.tags[0];
      meta.append(metaLeft, metaRight);

      const h3 = document.createElement('h3');
      h3.textContent = p.title;

      const desc = document.createElement('p');
      desc.className = 'desc';
      desc.textContent = p.desc;

      const tagRow = document.createElement('div');
      tagRow.className = 'tag-row';
      p.tags.forEach(t => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = t;
        tagRow.appendChild(span);
      });

      const links = document.createElement('div');
      links.className = 'p-links';
      if (p.liveUrl) {
        const a = document.createElement('a');
        a.href = p.liveUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'Live Site ↗';
        links.appendChild(a);
      }
      if (p.repoUrl) {
        const a = document.createElement('a');
        a.href = p.repoUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'Source Code →';
        links.appendChild(a);
      }

      card.append(thumb, meta, h3, desc, tagRow, links);
      container.appendChild(card);
    });

    observeReveals(container);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      buildCards(btn.dataset.filter);
    });
  });

  buildCards('all');
})();

/* =========================================================
   5. HERO DEVICE SHOWCASE SLIDER (PC, TABLET & MOBILE)
   - Memakai imageDesktop / imageTablet / imageMobile / screenImage
   - Tidak memakai p.image supaya banner mockup tidak jadi "device di dalam device"
   - Jika gambar kosong atau gagal dimuat, fallback ke mockup UI bersih
   ========================================================= */
(function heroShowcase() {
  const stage = document.querySelector('.showcase-stage');
  const urlEl = document.getElementById('sc-url');
  const titleEl = document.getElementById('sc-title');
  const counterEl = document.getElementById('sc-counter');
  const desktopScreen = document.getElementById('sc-desktop-screen');
  const tabletScreen = document.getElementById('sc-tablet-screen');
  const mobileScreen = document.getElementById('sc-mobile-screen');
  const prevBtn = document.getElementById('sc-prev');
  const nextBtn = document.getElementById('sc-next');

  if (!stage || !PROJECTS.length) return;

  let current = 0;
  let timer = null;

  function renderFallback(el, p, mode) {
    el.textContent = '';

    const wrap = document.createElement('div');
    wrap.className = 'sc-mock-ui';

    const badge = document.createElement('span');
    badge.className = 'sc-mock-badge';
    badge.textContent = p.tags[0];

    const title = document.createElement('div');
    title.className = 'sc-mock-title';
    title.textContent = mode === 'mobile' ? p.tags[0] : p.title;

    const bars = document.createElement('div');
    bars.className = 'sc-mock-bars';
    bars.append(
      document.createElement('span'),
      document.createElement('span'),
      document.createElement('span')
    );

    wrap.append(badge, title, bars);
    el.appendChild(wrap);
  }

  function renderScreen(el, p, mode) {
    const src =
      (mode === 'desktop' && p.imageDesktop) ||
      (mode === 'tablet' && p.imageTablet) ||
      (mode === 'mobile' && p.imageMobile) ||
      p.screenImage ||
      '';

    if (!src) {
      renderFallback(el, p, mode);
      return;
    }

    el.textContent = '';
    const img = document.createElement('img');
    img.src = src;
    img.alt = `${p.title} ${mode} view`;
    img.addEventListener('error', () => {
      renderFallback(el, p, mode);
    }, { once: true });
    el.appendChild(img);
  }

  function showSlide(index) {
    current = (index + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[current];

    stage.classList.add('is-switching');
    setTimeout(() => {
      const displayUrl = p.liveUrl
        ? p.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')
        : 'github.com/Djodyyy';

      urlEl.textContent = displayUrl;
      titleEl.textContent = `${p.title} ↗`;
      titleEl.href = p.liveUrl || '#work';
      if (p.liveUrl) {
        titleEl.target = '_blank';
        titleEl.rel = 'noopener noreferrer';
      } else {
        titleEl.removeAttribute('target');
        titleEl.removeAttribute('rel');
      }
      counterEl.textContent = `${current + 1} / ${PROJECTS.length}`;

      renderScreen(desktopScreen, p, 'desktop');
      renderScreen(tabletScreen, p, 'tablet');
      renderScreen(mobileScreen, p, 'mobile');

      stage.classList.remove('is-switching');
    }, 180);
  }

  function startAuto() {
    if (reduceMotion) return;
    stopAuto();
    timer = setInterval(() => showSlide(current + 1), 4500);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  prevBtn.addEventListener('click', () => {
    showSlide(current - 1);
    startAuto();
  });

  nextBtn.addEventListener('click', () => {
    showSlide(current + 1);
    startAuto();
  });

  stage.addEventListener('mouseenter', stopAuto);
  stage.addEventListener('mouseleave', startAuto);

  showSlide(0);
  startAuto();
})();

observeReveals(document);