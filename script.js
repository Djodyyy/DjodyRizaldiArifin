/* =========================================================
   1. DATA PROJECTS
   ========================================================= */
const PROJECTS = [
  {
    title: "POS & Inventory System — Seblak Mamih Atu",
    desc: "Production multi-line Point of Sale (POS) and daily inventory system built for an F&B business. Includes split-screen cashier checkout, automated recipe and packaging stock deduction, stock rollback on voided orders, owner profit and cashflow reports, and direct 58mm thermal receipt printing via Web Bluetooth API (ESC/POS).",
    tags: ["Laravel", "Livewire", "Alpine.js", "Tailwind CSS", "MySQL", "Web Bluetooth"],
    liveUrl: "https://systemmamiatu.shop",
    repoUrl: "https://github.com/Djodyyy/System-Mami-Atu",
    image: "" // contoh: "img/seblak-pos.webp"
  },
  {
    title: "Shipment, Invoice & Approval System",
    desc: "Production system for a logistics company: shipment records, split taxable/non-taxable invoicing, per-invoice and consolidated payments, and PDF/Excel/Word exports. Protected with CSRF validation, server-side role checks, row locking, and database transactions.",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    liveUrl: "https://www.yudhakaryabarokah.com/index.php",
    repoUrl: "",
    image: ""
  },
  {
    title: "Desa Cibening Information System",
    desc: "Village administration and public information system: population data and statistics, officials, development programs, budget transparency, and public content, with Admin, Village Head, and Resident roles.",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    liveUrl: "https://desa-cibening.com/index.php",
    repoUrl: "",
    image: ""
  },
  {
    title: "IT-System",
    desc: "Internal IT asset management app: asset, printer and cartridge inventory, IP address management, maintenance history, role-based access, and reports.",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    liveUrl: "",
    repoUrl: "https://github.com/Djodyyy/IT-System",
    image: ""
  },
  {
    title: "Dure Family Coffee",
    desc: "Cafe cashier and inventory system with cost calculation for daily operations.",
    tags: ["Node.js", "Express", "React", "MySQL"],
    liveUrl: "",
    repoUrl: "https://github.com/Djodyyy/dure-family-coffee",
    image: ""
  },
  {
    title: "Jawara Group",
    desc: "MLM management system: member and non-member pricing, member registration, and a sponsor/upline/downline network tree with levels and ranks.",
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    liveUrl: "",
    repoUrl: "https://github.com/Djodyyy/Jawara-Group",
    image: ""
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
  '.hero-meta, .hero-title, .hero-bottom, .sec-header, .about-left, .about-right, .timeline-item, .contact-box'
).forEach(el => {
  el.classList.add('reveal');
  if (el.classList.contains('hero-title')) el.classList.add('reveal-delay-1');
  if (el.classList.contains('hero-bottom')) el.classList.add('reveal-delay-2');
});

/* =========================================================
   4. RENDER PROJECTS + FILTER
   ========================================================= */
(function renderProjects() {
  const container = document.getElementById('project-cards');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function buildCards(filter = 'all') {
    container.innerHTML = '';

    const filtered = PROJECTS.filter(p =>
      filter === 'all' ? true : p.tags.includes(filter)
    );

    filtered.forEach((p, idx) => {
      const card = document.createElement('article');
      card.className = 'project-card reveal';
      if (idx % 2 === 1) card.classList.add('reveal-delay-1');
      card.id = 'card-' + idx;

      const thumb = document.createElement('div');
      thumb.className = 'p-thumb';
      if (p.image) {
        const img = document.createElement('img');
        img.src = p.image;
        img.alt = p.title;
        img.loading = 'lazy';
        thumb.appendChild(img);
      } else {
        const ph = document.createElement('div');
        ph.className = 'p-placeholder';
        ph.textContent = `PROJECT ${String(idx + 1).padStart(2, '0')}`;
        thumb.appendChild(ph);
      }

      const meta = document.createElement('div');
      meta.className = 'p-meta';
      meta.innerHTML = `<span>${String(idx + 1).padStart(2, '0')} / ${String(filtered.length).padStart(2, '0')}</span><span>${p.tags[0]}</span>`;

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

observeReveals(document);