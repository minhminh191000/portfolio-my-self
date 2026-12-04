/* ==========================================================
   Portfolio — Nguyen Van Minh  (English / Tiếng Việt)

   Edit CONFIG and the data below to update the site.
   Any text can be a plain string (same in both languages)
   or { en: '…', vi: '…' }.
   ========================================================== */

const CONFIG = {
  email: 'Minh2k3k4k@gmail.com',
  phone: '0328 716 036',
  phoneLink: '+84328716036',
  website: 'https://portfolio.minhnguyendev.io.vn',
  github: 'https://github.com/minhminh191000',
};

/* ---------- Interface text ---------- */
const UI = {
  'meta.title':      { en: 'Nguyen Van Minh — Odoo Developer · ERP & MES', vi: 'Nguyễn Văn Minh — Lập trình viên Odoo · ERP & MES' },
  'meta.desc':       { en: 'Nguyen Van Minh — Odoo Developer and Team Lead with 5+ years building Odoo ERP and MES systems (Odoo 13–19) for manufacturing, HR, retail and e-commerce.',
                       vi: 'Nguyễn Văn Minh — Lập trình viên và Trưởng nhóm Odoo với hơn 5 năm xây dựng hệ thống Odoo ERP và MES (Odoo 13–19) cho sản xuất, nhân sự, bán lẻ và thương mại điện tử.' },
  'nav.work':        { en: 'Work', vi: 'Dự án' },
  'nav.experience':  { en: 'Experience', vi: 'Kinh nghiệm' },
  'nav.skills':      { en: 'Skills', vi: 'Kỹ năng' },
  'nav.contact':     { en: 'Contact', vi: 'Liên hệ' },
  'nav.cv':          { en: 'Download CV', vi: 'Tải CV' },
  'nav.open':        { en: 'Open menu', vi: 'Mở menu' },
  'nav.close':       { en: 'Close menu', vi: 'Đóng menu' },
  'hero.status':     { en: 'Available for Odoo ERP / MES projects', vi: 'Sẵn sàng nhận dự án Odoo ERP / MES' },
  'hero.name':       { en: 'Nguyen Van Minh', vi: 'Nguyễn Văn Minh' },
  'hero.lead':       { en: '5+ years building and maintaining Odoo ERP and MES systems (Odoo 13–19) for manufacturing, HR, retail and e-commerce — from custom modules and version upgrades to the core architecture of a ~10-factory production system.',
                       vi: 'Hơn 5 năm xây dựng và vận hành hệ thống Odoo ERP và MES (Odoo 13–19) cho sản xuất, nhân sự, bán lẻ và thương mại điện tử — từ module tuỳ biến, nâng cấp phiên bản đến kiến trúc lõi của hệ thống quản lý sản xuất cho ~10 nhà máy.' },
  'hero.cta1':       { en: 'See my work ↘', vi: 'Xem dự án ↘' },
  'hero.cta2':       { en: 'Let’s talk', vi: 'Trao đổi ngay' },
  'hero.alt':        { en: 'Portrait of Nguyen Van Minh', vi: 'Ảnh chân dung Nguyễn Văn Minh' },
  'work.title':      { en: 'Selected work', vi: 'Dự án tiêu biểu' },
  'work.filter':     { en: 'Filter projects', vi: 'Lọc dự án' },
  'work.all':        { en: 'See all {n} projects', vi: 'Xem tất cả {n} dự án' },
  'table.year':      { en: 'Year', vi: 'Năm' },
  'table.tech':      { en: 'Technology', vi: 'Công nghệ' },
  'table.project':   { en: 'Project', vi: 'Dự án' },
  'table.scope':     { en: 'Scope', vi: 'Phạm vi' },
  'exp.title':       { en: 'Experience', vi: 'Kinh nghiệm' },
  'skills.title':    { en: 'Toolbox', vi: 'Bộ công cụ' },
  'skills.lead':     { en: 'Hands-on with every Odoo release from 13 to 19 — including migrations 13→16 and 14→16 with zero data loss.',
                       vi: 'Làm thực tế với mọi phiên bản Odoo từ 13 đến 19 — kể cả nâng cấp 13→16 và 14→16 không mất dữ liệu.' },
  'edu.title':       { en: 'Education & training', vi: 'Học vấn & đào tạo' },
  'contact.kicker':  { en: '04. What’s next?', vi: '04. Tiếp theo là gì?' },
  'contact.title':   { en: 'Need an Odoo system that factories actually run on?', vi: 'Cần một hệ thống Odoo mà nhà máy thực sự vận hành được?' },
  'contact.lead':    { en: 'ERP, MES, upgrades or integrations — tell me what you are building.', vi: 'ERP, MES, nâng cấp hay tích hợp — hãy kể tôi nghe bạn đang xây dựng gì.' },
  'footer.left':     { en: 'Nguyen Van Minh · Hanoi', vi: 'Nguyễn Văn Minh · Hà Nội' },
  'footer.right':    { en: 'built on Python & the Odoo ORM', vi: 'xây trên Python & Odoo ORM' },
};

const ROLES = {
  en: ['Odoo Developer', 'ERP & MES Architect', 'Team Lead', 'Integration Engineer'],
  vi: ['Lập trình viên Odoo', 'Kiến trúc sư ERP & MES', 'Trưởng nhóm Odoo', 'Kỹ sư tích hợp'],
};

const CATEGORIES = {
  All: { en: 'All', vi: 'Tất cả' },
  ERP: 'ERP',
  MES: 'MES',
  Integration: { en: 'Integration', vi: 'Tích hợp' },
  Upgrade: { en: 'Upgrade', vi: 'Nâng cấp' },
  Personal: { en: 'Personal', vi: 'Cá nhân' },
};

const TICKER = ['Odoo 13–19', 'MRP', 'MES', 'Quality', 'Payroll', 'Shopee', 'Lazada', 'VNPay', 'Viettel Post', 'MISA', 'PostgreSQL', 'Docker'];

const STATS = [
  { value: 5, prefix: '', suffix: '+', label: { en: 'years on Odoo ERP & MES', vi: 'năm làm Odoo ERP & MES' } },
  { value: 16, prefix: '', suffix: '', label: { en: 'projects shipped', vi: 'dự án đã thực hiện' } },
  { value: 5000, prefix: '', suffix: '+', label: { en: 'employees on an HRM I led', vi: 'nhân sự trên hệ thống HRM tôi dẫn dắt' } },
  { value: 10, prefix: '~', suffix: '', label: { en: 'factories on an architecture I designed', vi: 'nhà máy chạy trên kiến trúc tôi thiết kế' } },
];

/* cat must be a key of CATEGORIES */
const FEATURED = [
  { cat: 'Personal', year: '2026', metric: 'Odoo 20', tags: ['Odoo 20', 'Zalo', 'AI agent'],
    name: 'Odoo × Zalo AI agent',
    scope: { en: 'Personal project: a personal Zalo account connected to Odoo, with an AI agent.', vi: 'Dự án cá nhân: kết nối tài khoản Zalo cá nhân với Odoo, kèm AI agent.' } },
  { cat: 'MES', year: { en: '2025–now', vi: '2025–nay' }, metric: 'Odoo 19', tags: ['Odoo 19', 'MRP', 'Quality'],
    name: { en: 'MES — Manufacturing Execution', vi: 'MES — Hệ thống điều hành sản xuất' },
    scope: { en: 'Equipment, quality and production management built on Stock, MRP and Quality.', vi: 'Quản lý thiết bị, chất lượng và sản xuất, xây trên Stock, MRP và Quality.' } },
  { cat: 'MES', year: '2024', metric: { en: '~10 factories', vi: '~10 nhà máy' }, tags: ['Odoo 16', 'Architecture', 'Team lead'],
    name: { en: 'Production management — VDI', vi: 'Quản lý sản xuất — VDI' },
    scope: { en: 'Core architecture for ~10 factories, code review and Workflow PBM, leading 6 developers.', vi: 'Kiến trúc lõi cho ~10 nhà máy, review code và Workflow PBM, dẫn dắt 6 lập trình viên.' } },
  { cat: 'ERP', year: '2025', metric: { en: '5,000+', vi: '5.000+' }, tags: ['Odoo 15', 'Payroll', 'Flutter API'],
    name: { en: 'HRM — Global AI (VinFast Thinh Cuong)', vi: 'HRM — Global AI (VinFast Thịnh Cường)' },
    scope: { en: 'HR, Payroll, Overtime and face-recognition Attendance, with a Flutter mobile API.', vi: 'Nhân sự, tính lương, tăng ca và chấm công nhận diện khuôn mặt, kèm API cho app Flutter.' } },
  { cat: 'Integration', year: { en: '2026–now', vi: '2026–nay' }, metric: { en: '5 systems', vi: '5 hệ thống' }, tags: ['Odoo 18', 'REST', 'MISA'],
    name: { en: 'ERP — Nam Y Duong (freelance)', vi: 'ERP — Nam Y Dương (dự án ngoài)' },
    scope: { en: 'Freelance project: CRM plus integrations with Pancake, Viettel Post, Viettel fulfillment, J&T Express and MISA.', vi: 'Dự án ngoài: CRM cùng tích hợp Pancake, Viettel Post, Viettel fulfillment, J&T Express và MISA.' } },
  { cat: 'Integration', year: '2023–2024', metric: { en: '4 channels', vi: '4 kênh' }, tags: ['Odoo 16', 'Webhooks', 'REST'],
    name: { en: 'E-commerce marketplace sync', vi: 'Đồng bộ sàn thương mại điện tử' },
    scope: { en: 'Two-way order and product sync with Shopee, Lazada, Magento and WooCommerce.', vi: 'Đồng bộ hai chiều đơn hàng và sản phẩm với Shopee, Lazada, Magento và WooCommerce.' } },
  { cat: 'Upgrade', year: '2024–2025', metric: { en: '30 modules', vi: '30 module' }, tags: ['Odoo 14→16', 'Migration'],
    name: { en: 'Odoo upgrade — Factory Z114', vi: 'Nâng cấp Odoo — Nhà máy Z114' },
    scope: { en: 'Sole developer: 30 custom modules and database migrated and tested, Odoo 14 → 16.', vi: 'Một mình đảm nhận: chuyển đổi và kiểm thử 30 module tuỳ biến cùng database, Odoo 14 → 16.' } },
  { cat: 'Upgrade', year: '2023–2024', metric: '13 → 16', tags: ['Odoo 13→16', 'Unit tests'],
    name: { en: 'Odoo upgrade — IMPIRIX', vi: 'Nâng cấp Odoo — IMPIRIX' },
    scope: { en: 'Base modules, custom modules, database and unit tests in a team of 4 developers.', vi: 'Module chuẩn, module tuỳ biến, database và unit test, cùng đội 4 lập trình viên.' } },
  { cat: 'ERP', year: '2024', metric: { en: '6 apps', vi: '6 phân hệ' }, tags: ['Odoo 16', 'Team lead'],
    name: 'ERP — Fuji Luxury & Winki Group',
    scope: { en: 'Team lead across HR, CRM, Sales, Inventory, Maintenance and Warranty.', vi: 'Trưởng nhóm cho các phân hệ HR, CRM, Sales, Inventory, Maintenance và Warranty.' } },
  { cat: 'Integration', year: '2024', metric: 'VNPay', tags: ['Odoo 16', 'VNPay'],
    name: { en: 'VNPay payment integration', vi: 'Tích hợp thanh toán VNPay' },
    scope: { en: 'Checkout that returns paid horoscope results on the client’s website.', vi: 'Thanh toán VNPay trả về kết quả tử vi có phí trên website của khách hàng.' } },
];

/* [year, technology, project, scope] */
const ALL_PROJECTS = [
  ['2026', 'Odoo 20', { en: 'Odoo × Zalo AI agent (personal project)', vi: 'Odoo × Zalo AI agent (dự án cá nhân)' }, { en: 'Personal Zalo account connected to Odoo, with an AI agent', vi: 'Kết nối tài khoản Zalo cá nhân với Odoo, kèm AI agent' }],
  [{ en: '2026–Now', vi: '2026–nay' }, 'Odoo 18', { en: 'ERP — Nam Y Duong (freelance)', vi: 'ERP — Nam Y Dương (dự án ngoài)' }, { en: 'CRM; integration with Pancake, Viettel Post, Viettel fulfillment, J&T Express and MISA', vi: 'CRM; tích hợp Pancake, Viettel Post, Viettel fulfillment, J&T Express và MISA' }],
  [{ en: '2025–Now', vi: '2025–nay' }, 'Odoo 19', { en: 'MES — Manufacturing Execution System', vi: 'MES — Hệ thống điều hành sản xuất' }, { en: 'Equipment, quality and production management (Stock, MRP, Quality, MES)', vi: 'Quản lý thiết bị, chất lượng và sản xuất (Stock, MRP, Quality, MES)' }],
  ['2025', 'Odoo 15, Flutter API', { en: 'HRM — Global AI (VinFast Thinh Cuong)', vi: 'HRM — Global AI (VinFast Thịnh Cường)' }, { en: 'Team lead; HR, Payroll, Overtime, face-recognition Attendance for 5,000+ employees', vi: 'Trưởng nhóm; nhân sự, tính lương, tăng ca, chấm công nhận diện khuôn mặt cho hơn 5.000 nhân sự' }],
  ['2024–2025', 'Odoo 14 → 16', { en: 'Odoo upgrade — Factory Z114', vi: 'Nâng cấp Odoo — Nhà máy Z114' }, { en: 'Sole developer; 30 custom modules and database migrated and tested', vi: 'Một mình đảm nhận; chuyển đổi và kiểm thử 30 module tuỳ biến cùng database' }],
  ['2024', 'Odoo 16', { en: 'Production management — VDI', vi: 'Quản lý sản xuất — VDI' }, { en: 'Team lead of 6 developers; core architecture for ~10 factories, code review, Workflow PBM', vi: 'Trưởng nhóm 6 lập trình viên; kiến trúc lõi cho ~10 nhà máy, review code, Workflow PBM' }],
  ['2024', 'Odoo 16', 'ERP — Fuji Luxury & Winki Group', { en: 'Team lead; HR, CRM, Sales, Inventory, Maintenance, Warranty', vi: 'Trưởng nhóm; HR, CRM, Sales, Inventory, Maintenance, Warranty' }],
  ['2024', 'Odoo 16', { en: 'VNPay payment integration', vi: 'Tích hợp thanh toán VNPay' }, { en: 'VNPay checkout returning paid horoscope results on the client’s website', vi: 'Thanh toán VNPay trả về kết quả tử vi có phí trên website khách hàng' }],
  ['2024', 'Odoo 17', 'Vipsen ERP', { en: 'CRM, Sales, Inventory and custom reports', vi: 'CRM, Sales, Inventory và báo cáo tuỳ biến' }],
  ['2023–2024', 'Odoo 16', { en: 'E-commerce marketplace integration', vi: 'Tích hợp sàn thương mại điện tử' }, { en: 'Two-way order and product sync with Shopee, Lazada, Magento, WooCommerce via webhooks and APIs', vi: 'Đồng bộ hai chiều đơn hàng và sản phẩm với Shopee, Lazada, Magento, WooCommerce qua webhook và API' }],
  ['2023–2024', 'Odoo 13 → 16', { en: 'Odoo upgrade — IMPIRIX', vi: 'Nâng cấp Odoo — IMPIRIX' }, { en: 'Base modules, custom modules, database and unit tests; team of 4 developers', vi: 'Module chuẩn, module tuỳ biến, database và unit test; đội 4 lập trình viên' }],
  ['2023', 'Odoo 13–16', { en: 'Maintenance: Sopoka, Baihe, Y te Viet', vi: 'Bảo trì: Sopoka, Baihe, Y tế Việt' }, { en: 'New custom features, support for Inventory, Accounting and Sales issues', vi: 'Phát triển tính năng mới, hỗ trợ sự cố Inventory, Accounting và Sales' }],
  ['2023', 'Python, Grafana', { en: 'IoT elderly care (POC)', vi: 'IoT chăm sóc người cao tuổi (POC)' }, { en: 'Processing hospital bed sensor data to alert doctors in time', vi: 'Xử lý dữ liệu cảm biến giường bệnh để cảnh báo bác sĩ kịp thời' }],
  ['2022', 'Django REST, Pandas', { en: 'Inter-store transfer platform', vi: 'Nền tảng điều chuyển hàng giữa cửa hàng' }, { en: 'Full API design, role-based access control, data analysis', vi: 'Thiết kế toàn bộ API, phân quyền theo vai trò, phân tích dữ liệu' }],
  ['2021–2022', 'Odoo 15', { en: 'HR management on Odoo 15', vi: 'Quản lý nhân sự trên Odoo 15' }, { en: 'Employees, Recruitment, Time Off, Attendance, Appraisal; Developer and BA', vi: 'Employees, Recruitment, Time Off, Attendance, Appraisal; Developer kiêm BA' }],
  ['2021–2022', 'Flask, PostgreSQL', { en: 'Employee management app', vi: 'Ứng dụng quản lý nhân sự' }, { en: 'Employee records, Excel bulk import, bulk email', vi: 'Hồ sơ nhân sự, nhập Excel hàng loạt, gửi email hàng loạt' }],
];

const JOBS = [
  { year: '2024 — 2026', company: 'Solutions for Smart Factory JSC',
    role: { en: 'Odoo Team Lead', vi: 'Trưởng nhóm Odoo' },
    points: {
      en: ['Lead an Odoo team across ERP and MES projects: technical design, effort estimation, task assignment and code review on GitLab.',
           'Designed the core architecture of a production management system for ~10 factories (VDI), leading 6 developers.',
           'Develop Odoo 19 MES modules for equipment, quality and production management (Stock, MRP, Quality).',
           'Lead maintenance of an Odoo 15 HRM for 5,000+ employees: Payroll, Overtime, face-recognition Attendance, Flutter mobile API.',
           'Upgraded custom modules of legacy systems from Odoo 13, 14 and 15 to Odoo 15, 16 and 17 with zero data loss.'],
      vi: ['Dẫn dắt đội Odoo trong các dự án ERP và MES: thiết kế kỹ thuật, ước lượng công việc, phân công và review code trên GitLab.',
           'Thiết kế kiến trúc lõi hệ thống quản lý sản xuất cho ~10 nhà máy (VDI), dẫn dắt 6 lập trình viên.',
           'Phát triển các module MES trên Odoo 19 cho quản lý thiết bị, chất lượng và sản xuất (Stock, MRP, Quality).',
           'Dẫn dắt bảo trì hệ thống HRM Odoo 15 cho hơn 5.000 nhân sự: tính lương, tăng ca, chấm công nhận diện khuôn mặt, API cho app Flutter.',
           'Nâng cấp module tuỳ biến của các hệ thống cũ từ Odoo 13, 14, 15 lên Odoo 15, 16, 17, không mất dữ liệu.'] } },
  { year: '2023 — 2024', company: 'B&K Software',
    role: { en: 'Odoo / Python Developer', vi: 'Lập trình viên Odoo / Python' },
    points: {
      en: ['Integrated Odoo 16 with Shopee, Lazada, Magento and WooCommerce via webhooks and REST APIs to sync orders and products.',
           'Upgraded Odoo 13 to 16 in a team of 4 developers (base modules, custom modules, database), validated by unit tests and UAT.',
           'Supported and extended Sales, Inventory and Accounting for 3 clients on Odoo 13–16, including custom QWeb reports.'],
      vi: ['Tích hợp Odoo 16 với Shopee, Lazada, Magento và WooCommerce qua webhook và REST API để đồng bộ đơn hàng, sản phẩm.',
           'Nâng cấp Odoo 13 lên 16 cùng đội 4 lập trình viên (module chuẩn, module tuỳ biến, database), kiểm chứng bằng unit test và UAT.',
           'Hỗ trợ và mở rộng Sales, Inventory, Accounting cho 3 khách hàng trên Odoo 13–16, gồm báo cáo QWeb tuỳ biến.'] } },
  { year: '2021 — 2023', company: 'Tinh Van Software',
    role: { en: 'Odoo / Python Developer', vi: 'Lập trình viên Odoo / Python' },
    points: {
      en: ['Customized Odoo 15 HR (Employees, Recruitment, Time Off, Attendance, Appraisal) as both Developer and BA.',
           'Designed the full REST API for an inter-store transfer platform with Django REST Framework and role-based access control (team of 8).',
           'Built a Flask / PostgreSQL employee management application with Excel bulk import and bulk email.'],
      vi: ['Tuỳ biến phân hệ HR trên Odoo 15 (Employees, Recruitment, Time Off, Attendance, Appraisal) với vai trò Developer kiêm BA.',
           'Thiết kế toàn bộ REST API cho nền tảng điều chuyển hàng giữa cửa hàng bằng Django REST Framework, phân quyền theo vai trò (đội 8 người).',
           'Xây dựng ứng dụng quản lý nhân sự Flask / PostgreSQL với nhập Excel hàng loạt và gửi email hàng loạt.'] } },
];

const EDUCATION = [
  { title: { en: 'B.Eng. Information Technology', vi: 'Kỹ sư Công nghệ Thông tin' },
    detail: { en: 'Academy of Cryptography Techniques (KMA), Hanoi · 2018–2023', vi: 'Học viện Kỹ thuật Mật mã (KMA), Hà Nội · 2018–2023' } },
  { title: { en: 'Odoo 15 Training · 8 weeks', vi: 'Đào tạo Odoo 15 · 8 tuần' },
    detail: { en: 'Odoo China branch · 2022–2023', vi: 'Odoo chi nhánh Trung Quốc · 2022–2023' } },
  { title: { en: 'Instructor', vi: 'Giảng viên' },
    detail: { en: 'Hanoi Youth Informatics Competition XXVIII · 2023–2024', vi: 'Hội thi Tin học trẻ Hà Nội lần thứ XXVIII · 2023–2024' } },
];

const SKILLS = [
  { group: 'Odoo', items: ['ORM', 'XML views', 'QWeb', 'OWL / JavaScript', { en: 'Access rights & record rules', vi: 'Phân quyền & record rules' }, { en: 'Version upgrade', vi: 'Nâng cấp phiên bản' }] },
  { group: { en: 'Modules', vi: 'Phân hệ' }, items: ['MRP', 'MES', 'Quality', 'Maintenance', 'Inventory', 'Sales', 'CRM', 'Accounting', 'HR', 'Payroll', 'Attendance'] },
  { group: { en: 'Integration', vi: 'Tích hợp' }, items: ['REST API', 'JSON-RPC', 'Webhooks', 'Shopee', 'Lazada', 'WooCommerce', 'VNPay', 'Viettel Post', 'J&T Express', 'MISA'] },
  { group: 'Stack', items: ['Python', 'PostgreSQL', 'Django', 'Flask', 'Docker', 'Git', 'GitLab CI/CD', 'Ubuntu Linux'] },
  { group: { en: 'Languages', vi: 'Ngoại ngữ' }, items: [{ en: 'English — reading technical documentation', vi: 'Tiếng Anh — đọc tài liệu kỹ thuật' }] },
];

const VERSIONS = [
  { v: 13, c: '#4A3B5C' }, { v: 14, c: '#5A4570' }, { v: 15, c: '#6E5285' }, { v: 16, c: '#8A6399' },
  { v: 17, c: '#A574AC' }, { v: 18, c: '#C58BB8' }, { v: 19, c: '#2EC4C9' },
];

/* ========================================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lang = document.documentElement.lang === 'vi' ? 'vi' : 'en';
let firstRender = true;
const L = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? (x[lang] ?? x.en) : x);
const t = (key) => L(UI[key]) ?? key;
const fmt = (n) => n.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US');

/* ---------- Render ---------- */
function render() {
  document.documentElement.lang = lang;
  document.title = t('meta.title');
  $('meta[name="description"]').setAttribute('content', t('meta.desc'));
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-alt]').forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('#typedWrap').setAttribute('aria-label', ROLES[lang].join(', '));
  $('#tabs').setAttribute('aria-label', t('work.filter'));
  $('#allSummary').textContent = t('work.all').replace('{n}', ALL_PROJECTS.length);

  const tk = TICKER.map((x) => `<span>${esc(x)}<i>✦</i></span>`).join('');
  $('#marquee').innerHTML = tk + tk;

  $('#stats').innerHTML = STATS.map((s) => `
    <div class="stat reveal">
      <div class="stat__value">${esc(s.prefix)}<span data-count="${s.value}">${firstRender ? 0 : fmt(s.value)}</span><i>${esc(s.suffix)}</i></div>
      <div class="stat__label">${esc(L(s.label))}</div>
    </div>`).join('');

  const cats = ['All', ...new Set(FEATURED.map((p) => p.cat))];
  $('#tabs').innerHTML = cats.map((c, i) => `<button class="tab" type="button" data-filter="${esc(c)}" aria-pressed="${i === 0}">${esc(L(CATEGORIES[c]) || c)}</button>`).join('');

  $('#cards').innerHTML = FEATURED.map((p) => `
    <article class="card reveal" data-cat="${esc(p.cat)}">
      <div class="card__meta"><span>${esc(L(CATEGORIES[p.cat]) || p.cat)} · ${esc(L(p.year))}</span><span class="card__arrow" aria-hidden="true">↗</span></div>
      <div class="card__metric">${esc(L(p.metric))}</div>
      <h3>${esc(L(p.name))}</h3>
      <p>${esc(L(p.scope))}</p>
      <div class="tags">${p.tags.map((g) => `<span>${esc(g)}</span>`).join('')}</div>
    </article>`).join('');

  $('#projectTable').innerHTML = ALL_PROJECTS.map((r) => `<tr>${r.map((c) => `<td>${esc(L(c))}</td>`).join('')}</tr>`).join('');

  const openIdx = Math.max(0, $$('.job').findIndex((j) => j.classList.contains('is-open')));
  $('#jobs').innerHTML = JOBS.map((j, i) => `
    <div class="job reveal${i === openIdx ? ' is-open' : ''}">
      <button class="job__head" type="button" aria-expanded="${i === openIdx}" aria-controls="job-${i}">
        <span class="job__year">${esc(L(j.year))}</span>
        <span class="job__role">${esc(L(j.role))} <span>@ ${esc(j.company)}</span></span>
        <span class="job__plus" aria-hidden="true">+</span>
      </button>
      <div class="job__body" id="job-${i}"><div><ul>${L(j.points).map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div></div>
    </div>`).join('');

  $('#bars').innerHTML = VERSIONS.map((x, i) => `
    <div class="bar"><div class="bar__fill" style="background:${x.c}${firstRender ? '' : `;height:${40 + i * 13}%`}" data-h="${40 + i * 13}%"></div><span>v${x.v}</span></div>`).join('');

  $('#edu').innerHTML = `<h3>${esc(t('edu.title'))}</h3>` +
    EDUCATION.map((e) => `<p><b>${esc(L(e.title))}</b><br>${esc(L(e.detail))}</p>`).join('');

  $('#skillGroups').innerHTML = SKILLS.map((g) => `
    <div class="group reveal"><h3>${esc(L(g.group))}</h3><div class="pills">${g.items.map((x) => `<span class="pill">${esc(L(x))}</span>`).join('')}</div></div>`).join('');

  $('#contactLinks').innerHTML = [
    `<a class="btn btn--amber magnetic" href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`,
    `<a class="btn btn--ghost magnetic" href="tel:${esc(CONFIG.phoneLink || CONFIG.phone.replace(/\s/g, ''))}">${esc(CONFIG.phone)}</a>`,
    `<a class="btn btn--ghost magnetic" href="${esc(CONFIG.github)}" target="_blank" rel="noopener">GitHub ↗</a>`,
  ].join('');
  $('#year').textContent = new Date().getFullYear();

  const toggle = $('#navToggle');
  toggle.setAttribute('aria-label', t(toggle.getAttribute('aria-expanded') === 'true' ? 'nav.close' : 'nav.open'));

  // After a language switch, show everything at once (no replayed entrance animations)
  if (!firstRender) $$('.reveal').forEach((el) => el.classList.add('is-visible'));
  firstRender = false;
}

/* ---------- Language switch ---------- */
function setLang(next) {
  if (next === lang) return;
  lang = next;
  try { localStorage.setItem('lang', lang); } catch (e) { /* storage blocked */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
  render();
  typing.restart();
}

/* ---------- Typing effect ---------- */
const typing = (() => {
  const el = () => $('#typed');
  let r = 0, i = 0, deleting = false, timer = null;
  const step = () => {
    const words = ROLES[lang];
    const word = words[r % words.length];
    i += deleting ? -1 : 1;
    el().textContent = word.slice(0, i);
    let delay = deleting ? 40 : 85;
    if (!deleting && i >= word.length) { deleting = true; delay = 1600; }
    else if (deleting && i <= 0) { deleting = false; r = (r + 1) % words.length; delay = 300; }
    timer = setTimeout(step, delay);
  };
  return {
    start() { if (reduceMotion) { el().textContent = ROLES[lang][0]; return; } step(); },
    restart() { clearTimeout(timer); r = 0; i = 0; deleting = false; this.start(); },
  };
})();

/* ---------- Count-up ---------- */
function countUp(el) {
  const target = +el.dataset.count;
  if (reduceMotion) { el.textContent = fmt(target); return; }
  const start = performance.now(), dur = 1400;
  const tick = (now) => {
    const p = Math.min(1, (now - start) / dur);
    el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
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
  $$('.reveal, #bars').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });
}

/* ---------- Events (delegated, so they survive re-rendering) ---------- */
function events() {
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  $('#tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (!btn) return;
    const f = btn.dataset.filter;
    $$('.tab').forEach((x) => x.setAttribute('aria-pressed', String(x === btn)));
    $$('.card').forEach((c) => {
      const show = f === 'All' || c.dataset.cat === f;
      c.classList.toggle('is-hidden', !show);
      c.classList.remove('is-entering');
      if (show) { void c.offsetWidth; c.classList.add('is-entering', 'is-visible'); }
    });
  });

  $('#jobs').addEventListener('click', (e) => {
    const head = e.target.closest('.job__head');
    if (!head) return;
    const job = head.parentElement;
    const open = !job.classList.contains('is-open');
    $$('.job').forEach((j) => { j.classList.remove('is-open'); $('.job__head', j).setAttribute('aria-expanded', 'false'); });
    if (open) { job.classList.add('is-open'); head.setAttribute('aria-expanded', 'true'); }
  });
}

/* ---------- Pointer effects: spotlight, card glow, photo tilt, magnetic buttons ---------- */
function pointer() {
  if (reduceMotion || !window.matchMedia('(hover: hover)').matches) return;
  const root = document.documentElement;
  let magnet = null;
  window.addEventListener('pointermove', (e) => {
    root.style.setProperty('--mx', `${e.clientX}px`);
    root.style.setProperty('--my', `${e.clientY}px`);
    const m = e.target.closest && e.target.closest('.magnetic');
    if (magnet && magnet !== m) { magnet.style.transform = ''; }
    magnet = m;
    if (m) {
      const r = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    }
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
}

/* ---------- Nav: scrolled state, progress bar, active link, mobile menu ---------- */
function nav() {
  const navEl = $('#nav'), bar = $('#progress');
  const links = $$('.nav__links a[href^="#"]');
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
    toggle.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
  };
  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
}

render();
typing.start();
observe();
events();
pointer();
nav();
