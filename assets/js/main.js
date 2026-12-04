/* ==========================================================
   Portfolio — Nguyen Van Minh
   Edit CONFIG and the data arrays below to update the site.
   ========================================================== */

const CONFIG = {
  email: 'Minh2k3k4k@gmail.com',
  phone: '0328 716 036',
  phoneLink: '+84328716036',
  website: 'https://portfolio.minhnguyendev.io.vn',
  github: 'https://github.com/minhminh191000',
};

const ROLES = ['Odoo Developer', 'ERP & MES Architect', 'Technical Lead', 'Integration Engineer'];

const TICKER = ['Odoo 13–19', 'MRP', 'MES', 'Quality', 'Payroll', 'Shopee', 'Lazada', 'VNPay', 'Viettel Post', 'MISA', 'PostgreSQL', 'Docker'];

const STATS = [
  { value: 5, prefix: '', suffix: '+', label: 'years on Odoo ERP & MES' },
  { value: 16, prefix: '', suffix: '', label: 'projects shipped' },
  { value: 5000, prefix: '', suffix: '+', label: 'employees on an HRM I led' },
  { value: 10, prefix: '~', suffix: '', label: 'factories on an architecture I designed' },
];

const FEATURED = [
  { name: 'Odoo × Zalo AI agent', cat: 'Personal', year: '2026', metric: 'Odoo 20', scope: 'Personal project: a personal Zalo account connected to Odoo, with an AI agent.', tags: ['Odoo 20', 'Zalo', 'AI agent'] },
  { name: 'MES — Manufacturing Execution', cat: 'MES', year: '2025–now', metric: 'Odoo 19', scope: 'Equipment, quality and production management built on Stock, MRP and Quality.', tags: ['Odoo 19', 'MRP', 'Quality'] },
  { name: 'Production management — VDI', cat: 'MES', year: '2024', metric: '~10 factories', scope: 'Core architecture for ~10 factories, code review and Workflow PBM, leading 6 developers.', tags: ['Odoo 16', 'Architecture', 'Team lead'] },
  { name: 'HRM — Global AI (VinFast Thinh Cuong)', cat: 'ERP', year: '2025', metric: '5,000+', scope: 'HR, Payroll, Overtime and face-recognition Attendance, with a Flutter mobile API.', tags: ['Odoo 15', 'Payroll', 'Flutter API'] },
  { name: 'ERP — Nam Y Duong', cat: 'Integration', year: '2026–now', metric: '5 systems', scope: 'CRM plus integrations with Pancake, Viettel Post, Viettel fulfillment, J&T Express and MISA.', tags: ['Odoo 18', 'REST', 'MISA'] },
  { name: 'E-commerce marketplace sync', cat: 'Integration', year: '2023–2024', metric: '4 channels', scope: 'Two-way order and product sync with Shopee, Lazada, Magento and WooCommerce.', tags: ['Odoo 16', 'Webhooks', 'REST'] },
  { name: 'Odoo upgrade — Factory Z114', cat: 'Upgrade', year: '2024–2025', metric: '30 modules', scope: 'Sole developer: 30 custom modules and database migrated and tested, Odoo 14 → 16.', tags: ['Odoo 14→16', 'Migration'] },
  { name: 'Odoo upgrade — IMPIRIX', cat: 'Upgrade', year: '2023–2024', metric: '13 → 16', scope: 'Base modules, custom modules, database and unit tests in a team of 4 developers.', tags: ['Odoo 13→16', 'Unit tests'] },
  { name: 'ERP — Fuji Luxury & Winki Group', cat: 'ERP', year: '2024', metric: '6 apps', scope: 'Team lead across HR, CRM, Sales, Inventory, Maintenance and Warranty.', tags: ['Odoo 16', 'Team lead'] },
  { name: 'VNPay payment integration', cat: 'Integration', year: '2024', metric: 'VNPay', scope: 'Checkout that returns paid horoscope results on the client’s website.', tags: ['Odoo 16', 'VNPay'] },
];

const ALL_PROJECTS = [
  ['2026', 'Odoo 20', 'Odoo × Zalo AI agent (personal project)', 'Personal Zalo account connected to Odoo, with an AI agent'],
  ['2026–Now', 'Odoo 18', 'ERP — Nam Y Duong', 'CRM; integration with Pancake, Viettel Post, Viettel fulfillment, J&T Express and MISA'],
  ['2025–Now', 'Odoo 19', 'MES — Manufacturing Execution System', 'Equipment, quality and production management (Stock, MRP, Quality, MES)'],
  ['2025', 'Odoo 15, Flutter API', 'HRM — Global AI (VinFast Thinh Cuong)', 'Team lead; HR, Payroll, Overtime, face-recognition Attendance for 5,000+ employees'],
  ['2024–2025', 'Odoo 14 → 16', 'Odoo upgrade — Factory Z114', 'Sole developer; 30 custom modules and database migrated and tested'],
  ['2024', 'Odoo 16', 'Production management — VDI', 'Team lead of 6 developers; core architecture for ~10 factories, code review, Workflow PBM'],
  ['2024', 'Odoo 16', 'ERP — Fuji Luxury & Winki Group', 'Team lead; HR, CRM, Sales, Inventory, Maintenance, Warranty'],
  ['2024', 'Odoo 16', 'VNPay payment integration', 'VNPay checkout returning paid horoscope results on the client’s website'],
  ['2024', 'Odoo 17', 'Vipsen ERP', 'CRM, Sales, Inventory and custom reports'],
  ['2023–2024', 'Odoo 16', 'E-commerce marketplace integration', 'Two-way order and product sync with Shopee, Lazada, Magento, WooCommerce via webhooks and APIs'],
  ['2023–2024', 'Odoo 13 → 16', 'Odoo upgrade — IMPIRIX', 'Base modules, custom modules, database and unit tests; team of 4 developers'],
  ['2023', 'Odoo 13–16', 'Maintenance: Sopoka, Baihe, Y te Viet', 'New custom features, support for Inventory, Accounting and Sales issues'],
  ['2023', 'Python, Grafana', 'IoT elderly care (POC)', 'Processing hospital bed sensor data to alert doctors in time'],
  ['2022', 'Django REST, Pandas', 'Inter-store transfer platform', 'Full API design, role-based access control, data analysis'],
  ['2021–2022', 'Odoo 15', 'HR management on Odoo 15', 'Employees, Recruitment, Time Off, Attendance, Appraisal; Developer and BA'],
  ['2021–2022', 'Flask, PostgreSQL', 'Employee management app', 'Employee records, Excel bulk import, bulk email'],
];

const JOBS = [
  { year: '2026 — now', role: 'Odoo Developer', company: 'STP Software', points: ['Develop CRM and integrate Odoo 18 with Pancake, Viettel Post, Viettel fulfillment, J&T Express and MISA accounting for Nam Y Duong.'] },
  { year: '2024 — 2026', role: 'Odoo Technical Lead', company: 'Solutions for Smart Factory JSC', points: ['Lead an Odoo team across ERP and MES projects: technical design, effort estimation, task assignment and code review on GitLab.', 'Designed the core architecture of a production management system for ~10 factories (VDI), leading 6 developers.', 'Develop Odoo 19 MES modules for equipment, quality and production management (Stock, MRP, Quality).', 'Lead maintenance of an Odoo 15 HRM for 5,000+ employees: Payroll, Overtime, face-recognition Attendance, Flutter mobile API.', 'Upgraded custom modules of legacy systems from Odoo 13, 14 and 15 to Odoo 15, 16 and 17 with zero data loss.'] },
  { year: '2023 — 2024', role: 'Odoo / Python Developer', company: 'B&K Software', points: ['Integrated Odoo 16 with Shopee, Lazada, Magento and WooCommerce via webhooks and REST APIs to sync orders and products.', 'Upgraded Odoo 13 to 16 in a team of 4 developers (base modules, custom modules, database), validated by unit tests and UAT.', 'Supported and extended Sales, Inventory and Accounting for 3 clients on Odoo 13–16, including custom QWeb reports.'] },
  { year: '2021 — 2023', role: 'Odoo / Python Developer', company: 'Tinh Van Software', points: ['Customized Odoo 15 HR (Employees, Recruitment, Time Off, Attendance, Appraisal) as both Developer and BA.', 'Designed the full REST API for an inter-store transfer platform with Django REST Framework and role-based access control (team of 8).', 'Built a Flask / PostgreSQL employee management application with Excel bulk import and bulk email.'] },
];

const SKILLS = [
  { group: 'Odoo', items: ['ORM', 'XML views', 'QWeb', 'OWL / JavaScript', 'Access rights & record rules', 'Version upgrade'] },
  { group: 'Modules', items: ['MRP', 'MES', 'Quality', 'Maintenance', 'Inventory', 'Sales', 'CRM', 'Accounting', 'HR', 'Payroll', 'Attendance'] },
  { group: 'Integration', items: ['REST API', 'JSON-RPC', 'Webhooks', 'Shopee', 'Lazada', 'WooCommerce', 'VNPay', 'Viettel Post', 'J&T Express', 'MISA'] },
  { group: 'Stack', items: ['Python', 'PostgreSQL', 'Django', 'Flask', 'Docker', 'Git', 'GitLab CI/CD', 'Ubuntu Linux'] },
  { group: 'Languages', items: ['English — reading technical documentation'] },
];

const VERSIONS = [
  { v: 13, c: '#4A3B5C' }, { v: 14, c: '#5A4570' }, { v: 15, c: '#6E5285' }, { v: 16, c: '#8A6399' },
  { v: 17, c: '#A574AC' }, { v: 18, c: '#C58BB8' }, { v: 19, c: '#2EC4C9' },
];

/* ========================================================== */

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Render ---------- */
function render() {
  const t = TICKER.map((x) => `<span>${esc(x)}<i>✦</i></span>`).join('');
  $('#marquee').innerHTML = t + t;

  $('#stats').innerHTML = STATS.map((s) => `
    <div class="stat reveal">
      <div class="stat__value">${esc(s.prefix)}<span data-count="${s.value}">0</span><i>${esc(s.suffix)}</i></div>
      <div class="stat__label">${esc(s.label)}</div>
    </div>`).join('');

  const cats = ['All', ...new Set(FEATURED.map((p) => p.cat))];
  $('#tabs').innerHTML = cats.map((c, i) => `<button class="tab" type="button" data-filter="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join('');

  $('#cards').innerHTML = FEATURED.map((p) => `
    <article class="card reveal" data-cat="${esc(p.cat)}">
      <div class="card__meta"><span>${esc(p.cat)} · ${esc(p.year)}</span><span class="card__arrow" aria-hidden="true">↗</span></div>
      <div class="card__metric">${esc(p.metric)}</div>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.scope)}</p>
      <div class="tags">${p.tags.map((g) => `<span>${esc(g)}</span>`).join('')}</div>
    </article>`).join('');

  $('#projectTable').innerHTML = ALL_PROJECTS.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');

  $('#jobs').innerHTML = JOBS.map((j, i) => `
    <div class="job reveal${i === 1 ? ' is-open' : ''}">
      <button class="job__head" type="button" aria-expanded="${i === 1}" aria-controls="job-${i}">
        <span class="job__year">${esc(j.year)}</span>
        <span class="job__role">${esc(j.role)} <span>@ ${esc(j.company)}</span></span>
        <span class="job__plus" aria-hidden="true">+</span>
      </button>
      <div class="job__body" id="job-${i}"><div><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div></div>
    </div>`).join('');

  $('#bars').innerHTML = VERSIONS.map((x, i) => `
    <div class="bar"><div class="bar__fill" style="background:${x.c}" data-h="${40 + i * 13}%"></div><span>v${x.v}</span></div>`).join('');

  $('#skillGroups').innerHTML = SKILLS.map((g) => `
    <div class="group reveal"><h3>${esc(g.group)}</h3><div class="pills">${g.items.map((x) => `<span class="pill">${esc(x)}</span>`).join('')}</div></div>`).join('');

  const links = [
    `<a class="btn btn--amber magnetic" href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`,
    `<a class="btn btn--ghost magnetic" href="tel:${esc(CONFIG.phoneLink || CONFIG.phone.replace(/\s/g, ''))}">${esc(CONFIG.phone)}</a>`,
    `<a class="btn btn--ghost magnetic" href="${esc(CONFIG.github)}" target="_blank" rel="noopener">GitHub ↗</a>`,
  ];
  $('#contactLinks').innerHTML = links.join('');
  $('#year').textContent = new Date().getFullYear();
}

/* ---------- Typing effect ---------- */
function typing() {
  const el = $('#typed');
  if (reduceMotion) { el.textContent = ROLES[0]; return; }
  let r = 0, i = 0, deleting = false;
  const step = () => {
    const word = ROLES[r];
    i += deleting ? -1 : 1;
    el.textContent = word.slice(0, i);
    let delay = deleting ? 40 : 85;
    if (!deleting && i === word.length) { deleting = true; delay = 1600; }
    else if (deleting && i === 0) { deleting = false; r = (r + 1) % ROLES.length; delay = 300; }
    setTimeout(step, delay);
  };
  step();
}

/* ---------- Count-up ---------- */
function countUp(el) {
  const target = +el.dataset.count;
  if (reduceMotion) { el.textContent = target.toLocaleString('en-US'); return; }
  const start = performance.now(), dur = 1400;
  const tick = (now) => {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString('en-US');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- Reveal on scroll ---------- */
function observe() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add('is-visible');
      el.querySelectorAll('[data-count]').forEach(countUp);
      if (el.id === 'bars') el.querySelectorAll('.bar__fill').forEach((b, i) => setTimeout(() => { b.style.height = b.dataset.h; }, i * 90));
      io.unobserve(el);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal, #bars').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });
}

/* ---------- Filter ---------- */
function filters() {
  $('#tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (!btn) return;
    const f = btn.dataset.filter;
    document.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-pressed', String(t === btn)));
    document.querySelectorAll('.card').forEach((c) => {
      const show = f === 'All' || c.dataset.cat === f;
      c.classList.toggle('is-hidden', !show);
      c.classList.remove('is-entering');
      if (show) { void c.offsetWidth; c.classList.add('is-entering', 'is-visible'); }
    });
  });
}

/* ---------- Accordion ---------- */
function accordion() {
  $('#jobs').addEventListener('click', (e) => {
    const head = e.target.closest('.job__head');
    if (!head) return;
    const job = head.parentElement;
    const open = !job.classList.contains('is-open');
    document.querySelectorAll('.job').forEach((j) => { j.classList.remove('is-open'); $('.job__head', j).setAttribute('aria-expanded', 'false'); });
    if (open) { job.classList.add('is-open'); head.setAttribute('aria-expanded', 'true'); }
  });
}

/* ---------- Pointer effects: spotlight, card glow, photo tilt, magnetic buttons ---------- */
function pointer() {
  if (reduceMotion || !window.matchMedia('(hover: hover)').matches) return;
  const root = document.documentElement;
  window.addEventListener('pointermove', (e) => {
    root.style.setProperty('--mx', `${e.clientX}px`);
    root.style.setProperty('--my', `${e.clientY}px`);
  }, { passive: true });

  $('#cards').addEventListener('pointermove', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--cx', `${e.clientX - r.left}px`);
    card.style.setProperty('--cy', `${e.clientY - r.top}px`);
  });

  const frame = $('#tilt');
  const area = frame.parentElement;
  area.addEventListener('pointermove', (e) => {
    const r = area.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    frame.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  area.addEventListener('pointerleave', () => { frame.style.transform = ''; });

  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });
}

/* ---------- Nav: scrolled state, progress bar, active link, mobile menu ---------- */
function nav() {
  const navEl = $('#nav'), bar = $('#progress');
  const links = [...document.querySelectorAll('.nav__links a[href^="#"]')];
  const sections = links.map((a) => $(a.getAttribute('href')));
  const onScroll = () => {
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    navEl.classList.toggle('is-scrolled', y > 10);
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
    links.forEach((a, i) => a.classList.toggle('is-active', i === current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = $('#navToggle'), menu = $('#navLinks');
  const setOpen = (open) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
}

render();
typing();
observe();
filters();
accordion();
pointer();
nav();
