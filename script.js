/* ==========================================================================
   MUSS.LAB — INTERACTIVE SCRIPT (VANILLA JAVASCRIPT)
   --------------------------------------------------------------------------
   TIP BELAJAR:
   1. Untuk menambah atau mengubah kartu proyek/prestasi, cukup edit array
      PROJECTS_DATA di paling atas file ini!
   2. Setiap fitur di bawah dipisah ke fungsi masing-masing agar mudah dibaca.
   ========================================================================== */

const PROJECTS_DATA = [
  {
    id: 'nbmc-2025',
    category: 'competition',
    badge: '3rd Place Winner',
    badgeTeal: true,
    year: '2025',
    title: 'Nusantara Business Management Challenge 2025',
    shortDesc:
      'Formulated an actionable management strategy to bring sustainability business and secured 3rd place on the podium.',
    fullSummary:
      'Competed in the Nusantara Business Management Challenge 2025 Direct by Departement Management Malang State University—analyzing operational bottlenecks, competitive positioning, and financial feasibility to earn 3rd place.',
    tags: ['Business Strategy', 'BPC', 'Sustainable Business Plan'],
    linkUrl: 'https://canva.link/y8u9c4pl2xndyxp',
    linkLabel: 'View Business Model Canvas',
  },
  {
    id: 'marketing-competition-2026',
    category: 'competition',
    badge: '2nd Place Winner',
    badgeTeal: true,
    year: '2026',
    title: 'Marketing Competition (Bank bjb) 2026',
    shortDesc:
      'Designed a data-backed marketing campaign and growth roadmap, winning 2nd place in the 2026 Marketing Competition Direct by Universitas Padjajaran.',
    fullSummary:
      'Developed an integrated marketing and customer acquisition strategy grounded in audience segmentation, creative brand positioning, and measurable campaign KPIs. Direct by Univeritas Padjajaran and Bank bjb as a case collaborator—securing 2nd place.',
    tags: ['Marketing Strategy', 'Go-to-Market', 'Pitching'],
    linkUrl: 'https://canva.link/zgkb49ca6b7oy12',
    linkLabel: 'View Deck Info',
  },
  {
    id: 'bcat-2026',
    category: 'leadership',
    badge: 'Project Coordinator',
    badgeTeal: false,
    year: '2026',
    title: 'Business Catalyst (B-CAT) 2026',
    shortDesc:
      'Led end-to-end execution, cross-division coordination, and competition milestones as Project Coordinator.',
    fullSummary:
      'Directed the Business Catalyst (B-CAT) 2026 competition operations as Project Coordinator—aligning cross-functional teams, competition timelines, stakeholder communication, and event delivery.',
    tags: ['Project Coordination', 'Event Ops', 'Leadership'],
    linkUrl: '',
    linkLabel: '',
  },
  {
    id: 'lkbb-ken-arok-2023',
    category: 'leadership',
    badge: 'Chief Executive',
    badgeTeal: false,
    year: '2023',
    title: 'LKBB Ken Arok #3 2023',
    shortDesc:
      'Served as Chief Executive (Ketua Pelaksana), managing full committee operations, logistics, and on-site delivery.',
    fullSummary:
      'Led the entire organizing committee of LKBB Ken Arok #3 2023 from early planning to execution—overseeing budgeting, cross-team alignment, participant logistics, and on-site operations.',
    tags: ['Event Chairman', 'Team Management', 'Operations'],
    linkUrl: '',
    linkLabel: '',
  },
  {
    id: 'maktabah-id',
    category: 'prototype',
    badge: 'Live Prototype',
    badgeTeal: true,
    year: '2026',
    title: 'Maktabah ID — Pesantren Virtual & Ustadz Bersanad',
    shortDesc:
      'An interactive digital platform prototype for virtual pesantren learning and verified (bersanad) ustadz invitations.',
    fullSummary:
      'Built as an interactive web prototype for Maktabah ID—connecting learners with virtual pesantren programs and streamlining invitations for verified (bersanad) ustadz. Deployed live on Netlify.',
    tags: ['Web Prototype', 'AI-Assisted', 'Netlify'],
    linkUrl: 'https://maktabah-id.netlify.app',
    linkLabel: 'Open Live Prototype',
  },
  {
    id: 'muss-lab-2026',
    category: 'prototype',
    badge: 'Web Prototype',
    badgeTeal: true,
    year: '2026',
    title: "Muss.lab — Personal Portfolio v1",
    shortDesc:
      'A light frosted liquid-glass portfolio website featuring cursor-following glow, 3D tilt buttons, and modular pure JS.',
    fullSummary:
      'Built using an AI-assisted workflow with clean HTML, CSS, and Vanilla JavaScript—combining light frosted glassmorphism, dynamic cursor highlights, 3D perspective buttons, and easily editable project data.',
    tags: ['HTML5', 'CSS Liquid Glass', 'Vanilla JS'],
    linkUrl: '#home',
    linkLabel: 'Back to Top',
  },
];

/* ==========================================================================
   1. CURSOR HIGHLIGHT (CAHAYA DI BELAKANG KACA YANG MENGIKUTI KURSOR)
   ========================================================================== */
function initCursorHighlight() {
  const glow = document.getElementById('cursor-highlight');
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!glow || isTouchDevice || prefersReducedMotion) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 3;
  let currentX = targetX;
  let currentY = targetY;
  let rafId = null;

  // Kecepatan kejar cahaya (0.14 = halus seperti cairan)
  const ease = 0.14;

  function animateGlow() {
    currentX += (targetX - currentX) * ease;
    currentY += (targetY - currentY) * ease;

    glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

    if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
      rafId = requestAnimationFrame(animateGlow);
    } else {
      rafId = null;
    }
  }

  window.addEventListener('pointermove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    glow.classList.add('is-visible');
    if (!rafId) {
      rafId = requestAnimationFrame(animateGlow);
    }
  });

  document.addEventListener('mouseleave', () => {
    glow.classList.remove('is-visible');
  });
}

/* ==========================================================================
   2. 3D TILT EFFECT (TOMBOL & KARTU MIRING 3D + KILAU SPECULAR)
   ========================================================================== */
function initTilt3D(container = document) {
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouchDevice || prefersReducedMotion) return;

  const tiltElements = container.querySelectorAll('.tilt-3d');

  tiltElements.forEach((el) => {
    // Hindari memasang listener dua kali pada elemen yang sama
    if (el.dataset.tiltBound === 'true') return;
    el.dataset.tiltBound = 'true';

    const maxTilt = Number(el.dataset.tiltStrength) || 10;

    el.addEventListener('mousemove', (event) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      // Hitung persentase posisi kursor di dalam elemen (-0.5 sampai 0.5)
      const percentX = x / rect.width - 0.5;
      const percentY = y / rect.height - 0.5;

      const rotateY = percentX * maxTilt * 2;
      const rotateX = -percentY * maxTilt * 2;

      el.classList.add('is-tilting');
      el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

      // Kirim koordinat mouse ke CSS agar .btn-glare mengikuti kursor
      el.style.setProperty('--mx', `${((x / rect.width) * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${((y / rect.height) * 100).toFixed(1)}%`);
    });

    el.addEventListener('mouseleave', () => {
      el.classList.remove('is-tilting');
      el.style.transform = '';
    });
  });
}

/* ==========================================================================
   3. RENDER KARTU SHOWCASE & FILTER KATEGORI
   ========================================================================== */
function createProjectCard(item) {
  const card = document.createElement('article');
  card.className = 'project-card liquid-glass tilt-3d';
  card.dataset.tiltStrength = '7';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Open details for ${item.title}`);

  const tagsMarkup = item.tags
    .map((tag) => `<span class="tag-item">${tag}</span>`)
    .join('');

  card.innerHTML = `
    <div class="card-specular" aria-hidden="true"></div>
    <div>
      <div class="project-top">
        <span class="project-badge ${item.badgeTeal ? 'is-teal' : ''}">${item.badge}</span>
        <span class="project-year">${item.year}</span>
      </div>
      <h3 class="project-title" style="margin-top: 14px;">${item.title}</h3>
      <p class="project-desc">${item.shortDesc}</p>
    </div>
    <div>
      <div class="tag-list" style="margin-bottom: 14px;">${tagsMarkup}</div>
      <div class="project-footer">
        <span>View details</span>
        <span>&rarr;</span>
      </div>
    </div>
    <div class="btn-glare" aria-hidden="true"></div>
  `;

  const handleOpen = () => openProjectModal(item);
  card.addEventListener('click', handleOpen);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleOpen();
    }
  });

  return card;
}

function renderProjects(filter = 'all') {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const items =
    filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((item) => item.category === filter);

  grid.innerHTML = '';
  items.forEach((item) => {
    grid.appendChild(createProjectCard(item));
  });

  // Aktifkan efek 3D tilt pada kartu yang baru dibuat
  initTilt3D(grid);
}

function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter || 'all');
    });
  });
}

/* ==========================================================================
   4. MODAL DETAIL PROYEK
   ========================================================================== */
const modalEl = document.getElementById('project-modal');
let lastFocusedElement = null;

function openProjectModal(item) {
  if (!modalEl) return;
  lastFocusedElement = document.activeElement;

  const badgeEl = document.getElementById('modal-badge');
  const metaEl = document.getElementById('modal-meta');
  const titleEl = document.getElementById('modal-title');
  const summaryEl = document.getElementById('modal-summary');
  const tagsEl = document.getElementById('modal-tags');
  const actionsEl = document.getElementById('modal-actions');

  badgeEl.textContent = item.badge;
  badgeEl.className = `project-badge ${item.badgeTeal ? 'is-teal' : ''}`;
  metaEl.textContent = `${item.category.toUpperCase()} // ${item.year}`;
  titleEl.textContent = item.title;
  summaryEl.textContent = item.fullSummary;
  tagsEl.innerHTML = item.tags.map((t) => `<span class="tag-item">${t}</span>`).join('');

  if (item.linkUrl) {
    const isInternal = item.linkUrl.startsWith('#');
    actionsEl.innerHTML = `
      <a href="${item.linkUrl}" ${isInternal ? '' : 'target="_blank" rel="noopener noreferrer"'}
         class="btn btn-sm btn-primary tilt-3d" data-tilt-strength="12" id="modal-primary-link">
        <span class="btn-content">${item.linkLabel || 'Open Link'}</span>
        <span class="btn-glare" aria-hidden="true"></span>
      </a>
    `;
    initTilt3D(actionsEl);
    if (isInternal) {
      document.getElementById('modal-primary-link')?.addEventListener('click', closeProjectModal);
    }
  } else {
    actionsEl.innerHTML = `
      <a href="#contact" class="btn btn-sm btn-glass tilt-3d" data-tilt-strength="12" id="modal-ask-link">
        <span class="btn-content">Request Portfolio Deck</span>
        <span class="btn-glare" aria-hidden="true"></span>
      </a>
      <span class="modal-note">Case deck or prototype preview available upon request.</span>
    `;
    initTilt3D(actionsEl);
    document.getElementById('modal-ask-link')?.addEventListener('click', closeProjectModal);
  }

  modalEl.classList.add('is-open');
  modalEl.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close')?.focus();
}

function closeProjectModal() {
  if (!modalEl) return;
  modalEl.classList.remove('is-open');
  modalEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function initModal() {
  if (!modalEl) return;
  document.getElementById('modal-close')?.addEventListener('click', closeProjectModal);

  modalEl.addEventListener('click', (event) => {
    if (event.target === modalEl) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalEl.classList.contains('is-open')) {
      closeProjectModal();
    }
  });
}

/* ==========================================================================
   5. TOMBOL SALIN EMAIL (1-CLICK COPY)
   ========================================================================== */
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  const labelEl = document.getElementById('copy-btn-label');
  const emailEl = document.getElementById('email-text');
  if (!copyBtn || !labelEl || !emailEl) return;

  copyBtn.addEventListener('click', async () => {
    const email = emailEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback jika file dibuka langsung lewat file://
      const tempInput = document.createElement('textarea');
      tempInput.value = email;
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }

    const originalText = labelEl.textContent;
    labelEl.textContent = 'Copied!';
    setTimeout(() => {
      labelEl.textContent = originalText;
    }, 1800);
  });
}

/* ==========================================================================
   6. SCROLL REVEAL & ACTIVE NAVBAR LINK
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  elements.forEach((el) => observer.observe(el));
}

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -45% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   7. DARK / LIGHT MODE TOGGLE & MOBILE NAVIGATION MENU
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const syncState = (theme) => {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  };

  const initialTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  syncState(initialTheme);

  toggleBtn.addEventListener('click', () => {
    const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    syncState(nextTheme);
    try {
      localStorage.setItem('muss-theme', nextTheme);
    } catch {
      // Abaikan jika browser memblokir localStorage
    }
  });
}

function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-nav-drawer');
  const navbarWrap = document.querySelector('.navbar-wrap');
  if (!menuBtn || !drawer) return;

  const closeMenu = () => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open navigation menu');
  };

  menuBtn.addEventListener('click', () => {
    const willOpen = !drawer.classList.contains('is-open');
    drawer.classList.toggle('is-open', willOpen);
    drawer.setAttribute('aria-hidden', String(!willOpen));
    menuBtn.setAttribute('aria-expanded', String(willOpen));
    menuBtn.setAttribute('aria-label', willOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (drawer.classList.contains('is-open') && navbarWrap && !navbarWrap.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && drawer.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* ==========================================================================
   INISIALISASI SAAT HALAMAN SELESAI DIMUAT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initCursorHighlight();
  initTilt3D();
  renderProjects('all');
  initFilters();
  initModal();
  initCopyEmail();
  initScrollReveal();
  initActiveNav();
});
