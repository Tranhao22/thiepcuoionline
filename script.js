/* ============================================================
   THIỆP MỜI CƯỚI ONLINE 3D — "ÁNH TUYẾT" LUXURY EDITORIAL ENGINE
   Chủ đề: Frosted Snow Ivory • Crystal Mist • Champagne Gold

   Cấu trúc:
   1. WEDDING_CONFIG       — Cấu hình dữ liệu tập trung (100% động)
   2. Utilities & Icons    — Escape, sanitize, Snowflake SVG icons, iOS scroll-lock
   3. DOM Renderers        — Sinh toàn bộ HTML từ WEDDING_CONFIG + Mobile Dock
   4. Three.js Snow 3D     — Snow bokeh, 3D 6-pointed crystalline snowflakes (InstancedMesh),
                             wax-seal snow sparkle burst, deltaTime, infinite parallax
   5. Audio Manager        — MP3 + Web Audio romantic piano ambient fallback
   6. Interactions         — 3D Envelope, Countdown, Dual-Home Maps, Tilt, Lightbox,
                             RSVP + Guestbook, RFC-5545 .ics, Gift Modal, Mobile Dock
   7. Bootstrap            — Entry point & Theme synchronization
   ============================================================ */

/* ============================================================
   1. WEDDING_CONFIG — CẤU HÌNH DỮ LIỆU TẬP TRUNG
   Chỉnh sửa thông tin tại đây, toàn bộ trang sẽ tự động cập nhật.
   ============================================================ */
const WEDDING_CONFIG = {
  // --- Thông tin cô dâu & chú rể ---
  couple: {
    groom: {
      fullName: 'Trần Văn Hào',
      shortName: 'Hào',
      initial: 'H',
      role: 'Út nam',
    },
    bride: {
      fullName: 'Đàm Thị Ánh Tuyết',
      shortName: 'Tuyết',
      initial: 'T',
      role: 'Út nữ',
    },
    heroPhoto: 'images/wedding-02.jpg',
    heroPhotoAlt: 'Chân dung cưới Trần Văn Hào & Đàm Thị Ánh Tuyết',
    heroQuote: 'Giữa những ngày đầu đông 02/12, anh gặp được Ánh Tuyết của đời mình.',
    groomFamily: {
      fatherName: 'Ông Trần Quang Khải',
      motherName: 'Bà Trần Thị Nhung',
      address: 'Khách Nhi Xuôi, Vĩnh Phú, Phú Thọ',
    },
    brideFamily: {
      fatherName: 'Ông Đàm Văn Sơn',
      motherName: 'Bà Đặng Thị Đạt',
      address: 'An Hạ, Vĩnh Phú, Phú Thọ',
    },
  },

  // --- Thông tin sự kiện (tổ chức tại Tư gia 2 nhà, hỗ trợ chuyển tab & bản đồ riêng) ---
  event: {
    date: '2027-02-20',                 // ISO format (YYYY-MM-DD) — ngày mở tiệc
    endDate: '2027-02-21',              // Ngày chính lễ thành hôn
    dateDisplay: '20 – 21 . 02 . 2027', // Định dạng hiển thị
    weekdayDisplay: 'Thứ Bảy – Chủ Nhật',
    dateLunar: 'Ngày 15 – 16 tháng Giêng năm Đinh Mùi',
    welcomeTime: '14:00',
    ceremonyTime: '15:00',
    endTime: '19:30',
    heroVenueShort: 'Tư gia Nhà Trai & Tư gia Nhà Gái • Vĩnh Phú, Phú Thọ',
    venues: {
      groom: {
        sideLabel: 'Nhà Trai',
        ceremonyTitle: 'Lễ Thành Hôn — Tư Gia Nhà Trai',
        name: 'Tư Gia Nhà Trai',
        address: 'Khách Nhi Xuôi, Vĩnh Phú, Phú Thọ',
        partyLabel: 'Tiệc mừng (20/02)',
        partyTime: '14:00',
        ceremonyLabel: 'Lễ Thành Hôn (21/02)',
        ceremonyTime: '15:00',
        coords: '21.165278, 105.502778',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=21.165278,105.502778',
        mapEmbedUrl: 'https://maps.google.com/maps?q=21.165278,105.502778&z=15&output=embed',
      },
      bride: {
        sideLabel: 'Nhà Gái',
        ceremonyTitle: 'Lễ Vu Quy — Tư Gia Nhà Gái',
        name: 'Tư Gia Nhà Gái',
        address: 'An Hạ, Vĩnh Phú, Phú Thọ',
        partyLabel: 'Tiệc mừng (20/02)',
        partyTime: '14:00',
        ceremonyLabel: 'Lễ Vu Quy (21/02)',
        ceremonyTime: '15:00',
        coords: '21.181389, 105.503333',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=21.181389,105.503333',
        mapEmbedUrl: 'https://maps.google.com/maps?q=21.181389,105.503333&z=15&output=embed',
      },
    },
  },

  // --- Câu chuyện tình yêu (timeline) ---
  story: [
    {
      date: '02 / 12 / 2022',
      title: 'Gặp nhau làm quen',
      description: 'Cuộc gặp gỡ đầu tiên vào những ngày đầu đông năm 2022. Một lời chào giản dị đã mở ra câu chuyện dịu dàng của hai đứa.',
      icon: 'spark',
    },
    {
      date: '14 / 08 / 2024',
      title: 'Đồng ý yêu',
      description: 'Sau hành trình đồng hành và thấu hiểu, hai trái tim chính thức chung nhịp — nắm tay nhau đi qua những ngày thật bình yên.',
      icon: 'heart',
    },
    {
      date: '02 / 12 / 2026',
      title: 'Lời cầu hôn',
      description: 'Đúng tròn bốn năm kể từ ngày đầu tiên gặp gỡ, lời cầu hôn chân thành được trao đi và cái gật đầu hạnh phúc mở ra chương mới.',
      icon: 'ring',
    },
    {
      date: '20 – 21 / 02 / 2027',
      title: 'Lễ Thành Hôn',
      description: 'Trước sự chứng kiến và chúc phúc của hai bên gia đình cùng bạn bè thân thương, chúng mình chính thức về chung một nhà.',
      icon: 'home',
    },
  ],

  // --- Album ảnh cưới (7 ảnh khớp lưới Bento 0 ô trống trên cả Mobile & Desktop) ---
  gallery: [
    {
      src: 'images/wedding-01.jpg',
      alt: 'Ánh tuyết chiều đông',
      placeholderGradient: 'linear-gradient(135deg, #e9eff6 0%, #d6e1ec 50%, #c9b180 100%)',
    },
    {
      src: 'images/wedding-02.jpg',
      alt: 'Khoảnh khắc bình yên',
      placeholderGradient: 'linear-gradient(135deg, #edf2f7 0%, #d4bc8b 100%)',
    },
    {
      src: 'images/wedding-03.jpg',
      alt: 'Tín vật trăm năm',
      placeholderGradient: 'linear-gradient(135deg, #e5ebf2 0%, #f5f7fa 100%)',
    },
    {
      src: 'images/wedding-04.jpg',
      alt: 'Nét dịu dàng ngày cưới',
      placeholderGradient: 'linear-gradient(135deg, #d8e2ec 0%, #f4f7fa 100%)',
    },
    {
      src: 'images/wedding-05.jpg',
      alt: 'Nụ cười giữa sương mai',
      placeholderGradient: 'linear-gradient(45deg, #e4ecf4 0%, #cfdbe7 50%, #d4bc8b 100%)',
    },
    {
      src: 'images/wedding-06.jpg',
      alt: 'Điệu nhảy dưới ánh đèn',
      placeholderGradient: 'linear-gradient(135deg, #e6edf5 0%, #c9b180 100%)',
    },
    {
      src: 'images/wedding-07.jpg',
      alt: 'Dưới ánh nến và tuyết rơi',
      placeholderGradient: 'linear-gradient(135deg, #cfdbe7 0%, #a6854c 50%, #f4f7fa 100%)',
    },
  ],

  // --- Nhạc nền (tự động fallback sang giai điệu Piano Web Audio nếu chưa có file mp3) ---
  music: {
    src: 'music/wedding-song.mp3',
    title: "Can't Help Falling In Love",
    enableAmbientFallback: true,
  },

  // --- Thông tin mừng cưới ---
  bank: {
    groom: {
      bankName: 'Vietcombank',
      accountNumber: '1234567890',
      accountHolder: 'TRAN VAN HAO',
      qrImage: 'images/qr-groom.svg',
    },
    bride: {
      bankName: 'Techcombank',
      accountNumber: '0987654321',
      accountHolder: 'DAM THI ANH TUYET',
      qrImage: 'images/qr-bride.svg',
    },
  },

  // --- URL webhook / Google Apps Script RSVP (null = chế độ lưu cục bộ + giả lập gửi) ---
  rsvp: null,

  // --- Lời chúc mẫu ban đầu cho Sổ Lưu Bút ---
  initialWishes: [
    {
      name: 'Minh Quân & Thu Hà',
      status: 'attending',
      wishes: 'Chúc Hào và Tuyết trăm năm hạnh phúc, luôn nắm chặt tay nhau đi qua mọi mùa hoa đẹp nhất của cuộc đời!',
    },
    {
      name: 'Chị Ngọc Anh',
      status: 'attending',
      wishes: 'Chúc hai em mãi ngọt ngào và bình yên! Hẹn gặp cô dâu chú rể thật rạng rỡ ngày 20–21/02 tại Vĩnh Phú nhé.',
    },
  ],

  // --- Bảng màu chủ đạo "Ánh Tuyết" (Frosted Snow & Champagne Gold) ---
  theme: {
    ivory: '#F4F7FA',
    frost: '#7E93A8',
    gold: '#A6854C',
    dark: '#1A222D',
    goldLight: '#D4BC8B',
    goldDark: '#7F6230',
  },
};


/* ============================================================
   2. UTILITIES, SVG ICONS & iOS-SAFE SCROLL LOCK
   ============================================================ */

const ICONS = {
  ornament: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5"/></svg>`,
  mapPin: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 1 1 18.5 10c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
  calendar: `<svg class="icon-svg" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>`,
  gallery: `<svg class="icon-svg" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>`,
  mail: `<svg class="icon-svg" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
  gift: `<svg class="icon-svg" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M12 8H8.5a2.2 2.2 0 1 1 0-4.4C11 3.6 12 8 12 8zM12 8h3.5a2.2 2.2 0 1 0 0-4.4C13 3.6 12 8 12 8z"/></svg>`,
  copy: `<svg class="icon-svg" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  check: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>`,
  close: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  chevronDown: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>`,
  spark: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M12 3l1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9L12 3z"/></svg>`,
  heart: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M12 20.4s-7.5-4.9-9.4-9.2C1.2 8 3.2 4.5 6.8 4.5c2.1 0 3.7 1.1 5.2 2.8 1.5-1.7 3.1-2.8 5.2-2.8 3.6 0 5.6 3.5 4.2 6.7-1.9 4.3-9.4 9.2-9.4 9.2z"/></svg>`,
  compass: `<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.8 13.8 8.5 15.5 10.2 10.2 15.5 8.5"/></svg>`,
  home: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>`,
  ring: `<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="12" cy="14" r="6"/><path d="M9 5l3 3 3-3-1.5-2h-3L9 5z"/></svg>`,
};

/**
 * Escape HTML để chống XSS
 */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Kiểm tra & làm sạch URL (chặn javascript: / vbscript:)
 */
function sanitizeUrl(url) {
  if (!url || typeof url !== 'string') return '#';
  const trimmed = url.trim();
  if (/^(https?:\/\/|images\/|music\/|\.?\/)/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return '#';
}

/**
 * Làm sạch chuỗi gradient an toàn cho thuộc tính CSS background
 */
function sanitizeGradient(grad) {
  if (!grad || typeof grad !== 'string') {
    return 'linear-gradient(135deg, #f5e6d3, #c9a96e)';
  }
  const cleaned = grad.replace(/[;{}<>"]/g, '').trim();
  return /^(linear|radial)-gradient\([^)]+\)$/i.test(cleaned)
    ? cleaned
    : 'linear-gradient(135deg, #f5e6d3, #c9a96e)';
}

/**
 * Chuyển đổi mã màu HEX (#A67C37) sang bộ 3 RGB ('166, 124, 55')
 */
function hexToRgbTriplet(hex) {
  if (!hex || typeof hex !== 'string') return null;
  let c = hex.replace('#', '').trim();
  if (c.length === 3) {
    c = c.split('').map((ch) => ch + ch).join('');
  }
  if (!/^[0-9a-f]{6}$/i.test(c)) return null;
  const num = parseInt(c, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

/**
 * Tính thứ trong tuần bằng tiếng Việt từ chuỗi YYYY-MM-DD
 */
function getVietnameseWeekday(dateStr) {
  const parts = String(dateStr).split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return '';
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  const names = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  return names[date.getDay()] || '';
}

/**
 * Kiểm tra người dùng có bật giảm chuyển động hay không
 */
function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* --- iOS Safari / Zalo WebView Safe Scroll Lock --- */
let scrollLockCount = 0;
let lockedScrollY = 0;

function lockScroll() {
  if (scrollLockCount === 0) {
    lockedScrollY = window.scrollY || window.pageYOffset || 0;
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.classList.add('scroll-locked');
  }
  scrollLockCount += 1;
}

function unlockScroll() {
  if (scrollLockCount <= 0) return;
  scrollLockCount -= 1;
  if (scrollLockCount === 0) {
    document.body.classList.remove('scroll-locked');
    document.body.style.top = '';
    window.scrollTo({ top: lockedScrollY, behavior: 'instant' });
  }
}


/* ============================================================
   3. DOM RENDERERS — SINH 100% HTML TỪ WEDDING_CONFIG
   ============================================================ */

function renderSectionHeader(eyebrow, subtitle) {
  return `
    <header class="section-header">
      <p class="section-title">${escapeHtml(eyebrow)}</p>
      <h2 class="section-subtitle">${escapeHtml(subtitle)}</h2>
      <div class="ornament-divider" aria-hidden="true">${ICONS.ornament}</div>
    </header>
  `;
}

function renderAllSections(config) {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = [
    renderEnvelopeOverlay(config),
    renderMusicToggle(config),
    renderMobileDock(),
    '<main class="main-content" id="main-content">',
    renderHeroSection(config),
    renderFamilySection(config),
    renderEventSection(config),
    renderStoryTimeline(config),
    renderGallerySection(config),
    renderRSVPSection(config),
    renderGiftSection(config),
    renderFooter(config),
    '</main>',
    renderGiftModal(config),
    renderLightbox(),
    '<div class="toast-container" id="toast-container" role="status" aria-live="polite"></div>',
  ].join('\n');
}

/**
 * Thanh điều hướng nhanh pha lê nổi phía dưới — tối ưu ngón cái trên điện thoại
 */
function renderMobileDock() {
  return `
    <nav class="mobile-dock" id="mobile-dock" aria-label="Điều hướng nhanh">
      <a href="#event" class="mobile-dock__item" data-dock-target="event">
        ${ICONS.mapPin}
        <span>Địa điểm</span>
      </a>
      <a href="#gallery" class="mobile-dock__item" data-dock-target="gallery">
        ${ICONS.gallery}
        <span>Album</span>
      </a>
      <a href="#rsvp" class="mobile-dock__item" data-dock-target="rsvp">
        ${ICONS.mail}
        <span>Xác nhận</span>
      </a>
      <button type="button" class="mobile-dock__item mobile-dock__item--accent" id="dock-open-gift">
        ${ICONS.gift}
        <span>Mừng cưới</span>
      </button>
    </nav>
  `;
}

/**
 * Màn hình mở đầu với phong bì 3D mở nắp + con dấu sáp ánh kim
 */
function renderEnvelopeOverlay(config) {
  const { groom, bride } = config.couple;
  const monogram = `${escapeHtml(groom.initial)} &amp; ${escapeHtml(bride.initial)}`;
  const coupleNames = `${escapeHtml(groom.shortName)} &amp; ${escapeHtml(bride.shortName)}`;
  const dateDisplay = escapeHtml(config.event.dateDisplay);

  return `
    <div class="envelope-overlay" id="envelope-overlay" role="dialog" aria-modal="true" aria-label="Mở thiệp mời cưới">
      <p class="envelope-overlay__eyebrow">Thiệp Mời Cưới</p>
      <p class="envelope-overlay__couple-names">${coupleNames}</p>
      <p class="envelope-overlay__date">${dateDisplay}</p>

      <div class="envelope-stage">
        <div class="envelope" aria-hidden="false">
          <div class="envelope__back"></div>

          <div class="envelope__card" aria-hidden="true">
            <span class="envelope__card-label">Trân trọng kính mời</span>
            <span class="envelope__card-monogram">${coupleNames}</span>
            <span class="envelope__card-date">${dateDisplay}</span>
          </div>

          <div class="envelope__front" aria-hidden="true"></div>

          <div class="envelope__flap" aria-hidden="true">
            <div class="envelope__flap-face"></div>
            <div class="envelope__flap-back"></div>
          </div>

          <button type="button" class="wax-seal" id="open-envelope" aria-label="Mở thiệp cưới của ${coupleNames}">
            <span class="wax-seal__monogram">${monogram}</span>
            <span class="wax-seal__text">Mở Thiệp</span>
          </button>
        </div>
      </div>

      <p class="envelope-overlay__hint">Chạm vào dấu sáp để mở thiệp</p>
    </div>
  `;
}

/**
 * Nút bật/tắt nhạc nền
 */
function renderMusicToggle(config) {
  return `
    <button type="button" class="music-toggle" id="music-toggle" aria-label="Bật hoặc tắt nhạc nền" aria-pressed="false" title="${escapeHtml(config.music.title)}">
      <span class="bars" aria-hidden="true">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </span>
      <span class="music-toggle__label" id="music-toggle-label">Nhạc nền</span>
    </button>
  `;
}

/**
 * Hero Section — Khung ảnh vòm Luxury Editorial, 1 thẻ <h1> duy nhất, Countdown
 */
function renderHeroSection(config) {
  const { groom, bride, heroPhoto, heroPhotoAlt, heroQuote } = config.couple;

  const portraitHtml = heroPhoto
    ? `
      <div class="hero__portrait-frame reveal reveal--delay-1">
        <img
          class="hero__portrait-img"
          src="${sanitizeUrl(heroPhoto)}"
          alt="${escapeHtml(heroPhotoAlt || `${groom.shortName} & ${bride.shortName}`)}"
          fetchpriority="high"
        >
      </div>
    `
    : '';

  const quoteHtml = heroQuote
    ? `<p class="hero__quote reveal reveal--delay-2">“${escapeHtml(heroQuote)}”</p>`
    : '';

  return `
    <section class="hero section" id="hero">
      <div class="hero__inner">
        <p class="hero__label reveal">Trân trọng kính mời</p>
        ${portraitHtml}
        <h1 class="hero__names reveal reveal--delay-2">
          <span class="hero__groom">${escapeHtml(groom.shortName)}</span>
          <span class="hero__ampersand">&amp;</span>
          <span class="hero__bride">${escapeHtml(bride.shortName)}</span>
        </h1>
        <div class="ornament-divider reveal reveal--delay-2" aria-hidden="true">${ICONS.ornament}</div>
        ${quoteHtml}
        <p class="hero__date reveal reveal--delay-3">${escapeHtml(config.event.dateDisplay)}</p>
        <p class="hero__venue-short reveal reveal--delay-3">${escapeHtml(config.event.heroVenueShort || config.event.venues.groom.address)}</p>

        <div class="countdown reveal reveal--delay-3" id="countdown" aria-label="Đếm ngược đến ngày cưới">
          <div class="countdown__item">
            <span class="countdown__number" id="cd-days">--</span>
            <span class="countdown__label">Ngày</span>
          </div>
          <span class="countdown__separator" aria-hidden="true">:</span>
          <div class="countdown__item">
            <span class="countdown__number" id="cd-hours">--</span>
            <span class="countdown__label">Giờ</span>
          </div>
          <span class="countdown__separator" aria-hidden="true">:</span>
          <div class="countdown__item">
            <span class="countdown__number" id="cd-minutes">--</span>
            <span class="countdown__label">Phút</span>
          </div>
          <span class="countdown__separator" aria-hidden="true">:</span>
          <div class="countdown__item">
            <span class="countdown__number" id="cd-seconds">--</span>
            <span class="countdown__label">Giây</span>
          </div>
        </div>
      </div>

      <a href="#family" class="hero__scroll-hint" aria-label="Cuộn xuống xem thông tin gia đình">
        <span>Khám phá thiệp</span>
        ${ICONS.chevronDown}
      </a>
    </section>
  `;
}

/**
 * Thông tin 2 họ (2 cột cân xứng chuẩn văn hóa Việt)
 */
function renderFamilySection(config) {
  const { groomFamily, brideFamily, groom, bride } = config.couple;

  return `
    <section class="family section section--surface reveal" id="family">
      <div class="content-wrapper">
        ${renderSectionHeader('Thư Mời', 'Gia Đình Hai Bên')}
        <p class="family__intro">
          Trân trọng báo tin lễ thành hôn của hai con chúng tôi và kính mời quý khách đến chung vui cùng gia đình.
        </p>

        <div class="family__grid">
          <article class="family__side tilt-card">
            <p class="family__side-title">Nhà Trai</p>
            <p class="family__parent">${escapeHtml(groomFamily.fatherName)}</p>
            <p class="family__parent">${escapeHtml(groomFamily.motherName)}</p>
            <p class="family__role">${escapeHtml(groom.role || 'Chú rể')}</p>
            <p class="family__child-name">${escapeHtml(groom.fullName)}</p>
            <p class="family__address">${escapeHtml(groomFamily.address)}</p>
            <button type="button" class="family__map-btn" data-jump-side="groom">
              ${ICONS.mapPin}
              <span>Bản đồ Nhà Trai</span>
            </button>
          </article>

          <article class="family__side tilt-card">
            <p class="family__side-title">Nhà Gái</p>
            <p class="family__parent">${escapeHtml(brideFamily.fatherName)}</p>
            <p class="family__parent">${escapeHtml(brideFamily.motherName)}</p>
            <p class="family__role">${escapeHtml(bride.role || 'Cô dâu')}</p>
            <p class="family__child-name">${escapeHtml(bride.fullName)}</p>
            <p class="family__address">${escapeHtml(brideFamily.address)}</p>
            <button type="button" class="family__map-btn" data-jump-side="bride">
              ${ICONS.mapPin}
              <span>Bản đồ Nhà Gái</span>
            </button>
          </article>
        </div>
      </div>
    </section>
  `;
}

/**
 * Thông tin tiệc cưới tại Tư gia 2 nhà (chuyển tab Nhà Trai / Nhà Gái + ghim bản đồ riêng)
 */
function renderEventSection(config) {
  const { event } = config;
  const weekday = event.weekdayDisplay || getVietnameseWeekday(event.date);
  const initialVenue = event.venues.groom;

  return `
    <section class="event section reveal" id="event">
      <div class="content-wrapper">
        ${renderSectionHeader('Tiệc Cưới', 'Thời Gian & Địa Điểm')}

        <div class="event__card">
          <div class="event__tabs" role="tablist" aria-label="Chọn địa điểm tổ chức theo nhà">
            <button type="button" class="event__tab active" role="tab" aria-selected="true" data-event-side="groom">
              Nhà Trai
            </button>
            <button type="button" class="event__tab" role="tab" aria-selected="false" data-event-side="bride">
              Nhà Gái
            </button>
          </div>

          <p class="event__ceremony-tag" id="event-ceremony-tag">${escapeHtml(initialVenue.ceremonyTitle)}</p>
          ${weekday ? `<p class="event__weekday">${escapeHtml(weekday)}</p>` : ''}
          <p class="event__date-big">${escapeHtml(event.dateDisplay)}</p>
          <p class="event__lunar">Tức ${escapeHtml(event.dateLunar)}</p>

          <div class="event__times">
            <div class="event__time-item">
              <p class="event__time-value" id="event-party-time">${escapeHtml(initialVenue.partyTime)}</p>
              <p class="event__time-label" id="event-party-label">${escapeHtml(initialVenue.partyLabel)}</p>
            </div>
            <div class="event__time-item">
              <p class="event__time-value" id="event-ceremony-time">${escapeHtml(initialVenue.ceremonyTime)}</p>
              <p class="event__time-label" id="event-ceremony-label">${escapeHtml(initialVenue.ceremonyLabel)}</p>
            </div>
          </div>

          <div class="event__venue">
            <div class="event__venue-badge" aria-hidden="true">${ICONS.mapPin}</div>
            <h3 class="event__venue-name" id="event-venue-name">${escapeHtml(initialVenue.name)}</h3>
            <p class="event__venue-address" id="event-venue-address">${escapeHtml(initialVenue.address)}</p>

            <div class="event__map-wrap">
              <iframe
                id="event-map-frame"
                class="event__map-frame"
                src="${sanitizeUrl(initialVenue.mapEmbedUrl)}"
                title="Bản đồ chỉ đường ${escapeHtml(initialVenue.name)}"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
              <div class="event__map-pin-label" id="event-map-pin-label">
                ${ICONS.mapPin}
                <span>Ghim tọa độ: ${escapeHtml(initialVenue.address)}</span>
              </div>
            </div>

            <div class="event__buttons">
              <a href="${sanitizeUrl(initialVenue.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--gold" id="event-maps-link">
                ${ICONS.mapPin}
                <span id="event-maps-btn-text">Chỉ đường Nhà Trai</span>
              </a>
              <button type="button" class="btn btn--outline" id="btn-add-calendar">
                ${ICONS.calendar}
                <span>Thêm vào Lịch</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/**
 * Timeline câu chuyện tình yêu
 */
function renderStoryTimeline(config) {
  const timelineItems = config.story.map((item) => {
    const iconSvg = ICONS[item.icon] || ICONS.heart;
    return `
      <article class="timeline__item reveal">
        <span class="timeline__dot" aria-hidden="true"></span>
        <div class="timeline__head">
          <p class="timeline__date">${escapeHtml(item.date)}</p>
          <span class="timeline__badge" aria-hidden="true">${iconSvg}</span>
        </div>
        <h3 class="timeline__title">${escapeHtml(item.title)}</h3>
        <p class="timeline__description">${escapeHtml(item.description)}</p>
      </article>
    `;
  }).join('');

  return `
    <section class="story section section--surface reveal" id="story">
      <div class="content-wrapper">
        ${renderSectionHeader('Chuyện Tình Yêu', 'Hành Trình Bên Nhau')}
        <div class="timeline">
          ${timelineItems}
        </div>
      </div>
    </section>
  `;
}

/**
 * Album ảnh cưới (Editorial Bento Grid: 7 ảnh khít 100% cả Mobile 2 cột lẫn Desktop 3 cột)
 */
function renderGallerySection(config) {
  const total = config.gallery.length;

  const items = config.gallery.map((item, index) => {
    const classes = ['gallery__item', 'tilt-card'];
    if (index === 0) classes.push('gallery__item--lead');
    if (total === 7 && index === 1) classes.push('gallery__item--tall-match');
    if (total === 7 && index === 5) classes.push('gallery__item--tall-match');
    if (total === 7 && index === 6) classes.push('gallery__item--tail');

    const safeGrad = sanitizeGradient(item.placeholderGradient);
    const mediaHtml = item.src
      ? `
        <img
          class="gallery__img"
          src="${sanitizeUrl(item.src)}"
          alt="${escapeHtml(item.alt)}"
          loading="lazy"
          decoding="async"
          data-fallback-grad="${escapeHtml(safeGrad)}"
        >
      `
      : `<div class="gallery__placeholder" style="background: ${safeGrad}">${escapeHtml(item.alt)}</div>`;

    return `
      <button
        type="button"
        class="${classes.join(' ')}"
        data-index="${index}"
        aria-label="Phóng to ảnh: ${escapeHtml(item.alt)}"
      >
        ${mediaHtml}
        <span class="gallery__caption">${escapeHtml(item.alt)}</span>
      </button>
    `;
  }).join('');

  return `
    <section class="gallery section reveal" id="gallery">
      <div class="content-wrapper content-wrapper--wide">
        ${renderSectionHeader('Album Ảnh Cưới', 'Khoảnh Khắc Hạnh Phúc')}
        <div class="gallery__grid">
          ${items}
        </div>
      </div>
    </section>
  `;
}

/**
 * Form RSVP thông minh + Sổ lưu bút lời chúc trực tiếp
 */
function renderRSVPSection() {
  return `
    <section class="rsvp section section--surface reveal" id="rsvp">
      <div class="content-wrapper">
        ${renderSectionHeader('Xác Nhận', 'Tham Dự & Lời Chúc')}

        <div class="rsvp__card">
          <form class="rsvp__form" id="rsvp-form" novalidate>
            <div class="form-group" id="fg-name">
              <label for="rsvp-name">Họ và tên khách mời</label>
              <input type="text" id="rsvp-name" autocomplete="name" placeholder="Ví dụ: Nguyễn Minh Tuấn" required>
              <p class="error-msg">Vui lòng nhập họ và tên của bạn.</p>
            </div>

            <div class="form-group">
              <label>Trạng thái tham dự</label>
              <div class="radio-group">
                <div class="radio-option">
                  <input type="radio" id="rsvp-attend" name="rsvp-status" value="attending" checked>
                  <label for="rsvp-attend">Sẽ đến chung vui</label>
                </div>
                <div class="radio-option">
                  <input type="radio" id="rsvp-decline" name="rsvp-status" value="declined">
                  <label for="rsvp-decline">Xin phép vắng mặt</label>
                </div>
              </div>
            </div>

            <div class="form-group" id="fg-guests">
              <label for="rsvp-guests">Số người tham dự (1 – 10)</label>
              <input type="number" id="rsvp-guests" min="1" max="10" value="1" inputmode="numeric">
              <p class="error-msg">Vui lòng nhập số người từ 1 đến 10.</p>
            </div>

            <div class="form-group">
              <label for="rsvp-wishes">Lời chúc gửi cô dâu chú rể</label>
              <textarea id="rsvp-wishes" placeholder="Viết vài dòng chúc phúc cho ${escapeHtml(WEDDING_CONFIG.couple.groom.shortName)} &amp; ${escapeHtml(WEDDING_CONFIG.couple.bride.shortName)}..."></textarea>
            </div>

            <button type="submit" class="btn btn--gold rsvp__submit" id="rsvp-submit">
              <span>Gửi xác nhận</span>
            </button>
          </form>

          <div class="wishes-wall" id="wishes-wall">
            <p class="wishes-wall__title">Sổ Lưu Bút Lời Chúc</p>
            <div class="wishes-list" id="wishes-list"></div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/**
 * Hộp mừng cưới
 */
function renderGiftSection() {
  return `
    <section class="gift section reveal" id="gift">
      <div class="content-wrapper">
        ${renderSectionHeader('Hộp Mừng Cưới', 'Gửi Trao Yêu Thương')}
        <p class="gift__desc">
          Sự hiện diện của bạn là món quà quý giá nhất đối với chúng mình.
          Nếu bạn ở xa và muốn gửi quà mừng, xin nhấn nút bên dưới.
        </p>
        <button type="button" class="btn btn--gold" id="btn-open-gift">
          ${ICONS.gift}
          <span>Mở Hộp Mừng Cưới</span>
        </button>
      </div>
    </section>
  `;
}

/**
 * Modal QR mừng cưới (hỗ trợ tab Nhà Trai / Nhà Gái + Copy 1 chạm)
 */
function renderGiftModal(config) {
  const { groom, bride } = config.bank;

  const renderBankPanel = (info, side) => {
    const qrHtml = info.qrImage
      ? `<img src="${sanitizeUrl(info.qrImage)}" alt="Mã QR chuyển khoản ${escapeHtml(info.bankName)}">`
      : `<div class="gift-modal__qr-fallback">${ICONS.gift}</div>`;

    return `
      <div class="gift-modal__content" id="gift-content-${side}" ${side === 'bride' ? 'hidden' : ''}>
        <div class="gift-modal__qr">${qrHtml}</div>
        <p class="gift-modal__bank-name">${escapeHtml(info.bankName)}</p>
        <p class="gift-modal__account-number">${escapeHtml(info.accountNumber)}</p>
        <p class="gift-modal__account-holder">${escapeHtml(info.accountHolder)}</p>
        <button type="button" class="gift-modal__copy" data-account="${escapeHtml(info.accountNumber)}">
          ${ICONS.copy}
          <span>Copy số tài khoản</span>
        </button>
      </div>
    `;
  };

  return `
    <div class="gift-modal" id="gift-modal" role="dialog" aria-modal="true" aria-labelledby="gift-modal-title">
      <div class="gift-modal__card">
        <button type="button" class="gift-modal__close" id="gift-modal-close" aria-label="Đóng hộp mừng cưới">
          ${ICONS.close}
        </button>
        <h3 class="gift-modal__title" id="gift-modal-title">Mừng Cưới</h3>
        <div class="gift-modal__tabs" role="tablist">
          <button type="button" class="gift-modal__tab active" role="tab" aria-selected="true" data-tab="groom">Nhà Trai</button>
          <button type="button" class="gift-modal__tab" role="tab" aria-selected="false" data-tab="bride">Nhà Gái</button>
        </div>
        ${renderBankPanel(groom, 'groom')}
        ${renderBankPanel(bride, 'bride')}
      </div>
    </div>
  `;
}

/**
 * Lightbox xem ảnh toàn màn hình
 */
function renderLightbox() {
  return `
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Xem ảnh cưới phóng to">
      <button type="button" class="lightbox__close" id="lightbox-close" aria-label="Đóng ảnh">${ICONS.close}</button>
      <button type="button" class="lightbox__nav lightbox__nav--prev" id="lightbox-prev" aria-label="Ảnh trước">‹</button>
      <button type="button" class="lightbox__nav lightbox__nav--next" id="lightbox-next" aria-label="Ảnh tiếp theo">›</button>
      <div class="lightbox__content" id="lightbox-content">
        <div id="lightbox-img-container"></div>
        <div class="lightbox__meta">
          <p class="lightbox__caption" id="lightbox-caption"></p>
          <span class="lightbox__counter" id="lightbox-counter"></span>
        </div>
      </div>
    </div>
  `;
}

/**
 * Footer — Lời cảm ơn + Monogram
 */
function renderFooter(config) {
  const { groom, bride } = config.couple;
  const monogram = `${escapeHtml(groom.initial)} &amp; ${escapeHtml(bride.initial)}`;

  return `
    <footer class="footer section" id="footer">
      <div class="content-wrapper">
        <p class="footer__thankyou reveal">Cảm ơn bạn!</p>
        <p class="footer__message reveal">
          Sự hiện diện và lời chúc phúc của bạn là điều tuyệt vời nhất<br>
          trong ngày chung đôi của chúng mình.
        </p>
        <div class="footer__monogram-wrap reveal">
          <span class="footer__monogram">${monogram}</span>
        </div>
      </div>
    </footer>
  `;
}


/* ============================================================
   4. THREE.JS 3D SNOW ENGINE — "ÁNH TUYẾT"
   - Bụi tuyết bokeh lấp lánh trên nền đêm mở phong bì → chuyển ánh sương pha lê trên nền trắng tuyết
   - Bông tuyết 6 cánh tinh thể vẽ procedural Canvas 2D bằng InstancedMesh (1 draw call, mượt 60 FPS)
   - Luồng tuyết pha lê & ánh champagne bung tỏa khi mở dấu sáp
   - DeltaTime độc lập 60Hz/120Hz + wrap quanh cameraY để cuộn sâu vẫn đầy tuyết rơi
   ============================================================ */

let threeScene = null;
let threeCamera = null;
let threeRenderer = null;
let threeClock = null;
let snowDustPoints = null;
let snowflakeMesh = null;
let snowflakeData = [];
let burstPoints = null;
let burstVelocities = null;
let burstLife = 0;
let flakeDummy = null;

let pointerX = 0;
let pointerY = 0;
let targetPointerX = 0;
let targetPointerY = 0;
let currentScrollY = 0;
let targetScrollY = 0;
let isRendering = true;
let animationFrameId = null;
let isEnvelopeOpen = false;
let elapsedAccum = 0;

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (err) {
    return false;
  }
}

function isMobileDevice() {
  return /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent)
    || window.innerWidth < 768;
}

function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

/**
 * Tạo texture hạt bụi tuyết bokeh tròn mềm
 */
function createSnowBokehTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.34, 'rgba(244, 249, 255, 0.85)');
  grad.addColorStop(0.7, 'rgba(218, 232, 246, 0.25)');
  grad.addColorStop(1, 'rgba(218, 232, 246, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Vẽ tinh thể bông tuyết 6 cánh sắc nét trên Canvas 2D (tải 0KB, cực nhẹ GPU)
 */
function createSnowflakeTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.41;

  // Quầng sáng mềm quanh tâm tinh thể
  const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.12);
  halo.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  halo.addColorStop(0.45, 'rgba(255, 255, 255, 0.18)');
  halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  // Vẽ 6 nhánh tinh thể đối xứng lục giác
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);

    // Nhánh chính
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.stroke();

    // Nhánh chữ V cấp 1 & cấp 2
    ctx.lineWidth = 2.2;
    const branches = [
      { y: -radius * 0.42, len: radius * 0.24 },
      { y: -radius * 0.7, len: radius * 0.2 },
    ];
    branches.forEach((b) => {
      ctx.beginPath();
      ctx.moveTo(0, b.y);
      ctx.lineTo(-b.len * 0.72, b.y - b.len * 0.72);
      ctx.moveTo(0, b.y);
      ctx.lineTo(b.len * 0.72, b.y - b.len * 0.72);
      ctx.stroke();
    });

    ctx.restore();
  }

  // Tâm lục giác sáng
  ctx.fillStyle = 'rgba(255, 255, 255, 1)';
  ctx.beginPath();
  ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function initThreeJS() {
  if (!isWebGLAvailable() || typeof THREE === 'undefined') {
    return;
  }

  threeScene = new THREE.Scene();
  threeClock = new THREE.Clock();

  threeCamera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  threeCamera.position.set(0, 0, 5.5);

  threeRenderer = new THREE.WebGLRenderer({
    antialias: !isMobileDevice(),
    alpha: true,
    powerPreference: 'high-performance',
  });
  threeRenderer.setSize(window.innerWidth, window.innerHeight);
  threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  threeRenderer.setClearColor(0x000000, 0);

  const canvas = threeRenderer.domElement;
  canvas.id = 'webgl-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  createSnowDustParticles();

  window.addEventListener('resize', onWindowResize);
  document.addEventListener('mousemove', onPointerMove, { passive: true });
  document.addEventListener('touchmove', onTouchMove, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);

  if (prefersReducedMotion()) {
    threeRenderer.render(threeScene, threeCamera);
    return;
  }

  animateThree();
}

/**
 * Hệ bụi tuyết bokeh lơ lửng chậm (tối ưu số hạt cho 60 FPS trên điện thoại)
 */
function createSnowDustParticles() {
  const count = isMobileDevice() ? 78 : 190;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 20;
    positions[i3 + 1] = (Math.random() - 0.5) * 20;
    positions[i3 + 2] = (Math.random() - 0.5) * 8 - 1;

    velocities[i3] = (Math.random() - 0.5) * 0.16;
    velocities[i3 + 1] = -(0.14 + Math.random() * 0.22); // rơi nhẹ như tuyết bay
    velocities[i3 + 2] = (Math.random() - 0.5) * 0.04;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: new THREE.Color('#EAF3FC'),
    map: createSnowBokehTexture(),
    size: isMobileDevice() ? 0.22 : 0.26,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });

  snowDustPoints = new THREE.Points(geometry, material);
  snowDustPoints.userData.velocities = velocities;
  threeScene.add(snowDustPoints);
}

/**
 * Chuyển hạt bụi tuyết sang sắc sương pha lê & vàng champagne sau khi mở thiệp
 * để nổi rõ tinh tế trên nền trắng tuyết (#F4F7FA) thay vì bị trắng hóa.
 */
function switchSnowToEditorialLightMode() {
  if (!snowDustPoints) return;
  const mat = snowDustPoints.material;
  mat.color.set(WEDDING_CONFIG.theme?.frost || '#7E93A8');
  mat.blending = THREE.NormalBlending;
  mat.opacity = 0.42;
  mat.size = isMobileDevice() ? 0.18 : 0.21;
  mat.needsUpdate = true;
}

/**
 * Bung luồng tinh thể tuyết ánh champagne khi bấm mở con dấu sáp
 */
function triggerSnowBurst() {
  if (!threeScene || prefersReducedMotion()) return;

  const count = isMobileDevice() ? 38 : 74;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  burstVelocities = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = 0;
    positions[i3 + 1] = 0;
    positions[i3 + 2] = 0.5;

    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 3.4;
    burstVelocities[i3] = Math.cos(angle) * speed;
    burstVelocities[i3 + 1] = Math.sin(angle) * speed;
    burstVelocities[i3 + 2] = (Math.random() - 0.3) * 2.2;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: new THREE.Color('#F2E5C6'),
    map: createSnowflakeTexture(),
    size: 0.34,
    transparent: true,
    opacity: 0.96,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });

  burstPoints = new THREE.Points(geometry, material);
  burstLife = 1.0;
  threeScene.add(burstPoints);
}

/**
 * Hệ bông tuyết tinh thể 6 cánh xoay 3D bằng InstancedMesh (1 draw call duy nhất)
 */
function createFallingSnowflakes() {
  if (!threeScene || snowflakeMesh) return;

  const count = isMobileDevice() ? 28 : 54;
  const geometry = new THREE.PlaneGeometry(0.42, 0.42);
  const material = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    map: createSnowflakeTexture(),
    transparent: true,
    opacity: 0.72,
    alphaTest: 0.02,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  snowflakeMesh = new THREE.InstancedMesh(geometry, material, count);
  snowflakeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  if (!flakeDummy) flakeDummy = new THREE.Object3D();

  // Phối sắc tinh thể Ánh Tuyết: xanh sương mai, bạc băng & vàng champagne ấm
  const palette = [
    new THREE.Color('#8BA2BA'), // Xanh sương tuyết rõ nét trên nền trắng
    new THREE.Color('#A2B8CE'), // Bạc pha lê
    new THREE.Color('#C4A870'), // Ánh vàng champagne (Ánh Tuyết)
    new THREE.Color('#95ABC2'), // Sương mai nhạt
  ];

  snowflakeData = [];

  for (let i = 0; i < count; i++) {
    const f = {
      x: (Math.random() - 0.5) * 18,
      y: (Math.random() - 0.5) * 18,
      z: (Math.random() - 0.5) * 6 - 1.5,
      rx: Math.random() * Math.PI * 2,
      ry: Math.random() * Math.PI * 2,
      rz: Math.random() * Math.PI * 2,
      vrx: (Math.random() - 0.5) * 0.45,
      vry: (Math.random() - 0.5) * 0.55,
      vrz: (Math.random() - 0.5) * 0.65,
      fallSpeed: 0.34 + Math.random() * 0.38,
      swayAmp: 0.32 + Math.random() * 0.45,
      swayFreq: 0.42 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      scale: 0.55 + Math.random() * 0.75,
    };
    snowflakeData.push(f);

    flakeDummy.position.set(f.x, f.y, f.z);
    flakeDummy.rotation.set(f.rx, f.ry, f.rz);
    flakeDummy.scale.setScalar(f.scale);
    flakeDummy.updateMatrix();
    snowflakeMesh.setMatrixAt(i, flakeDummy.matrix);
    snowflakeMesh.setColorAt(i, palette[i % palette.length]);
  }

  snowflakeMesh.instanceMatrix.needsUpdate = true;
  if (snowflakeMesh.instanceColor) snowflakeMesh.instanceColor.needsUpdate = true;
  threeScene.add(snowflakeMesh);
}

function animateThree() {
  if (!isRendering || !threeRenderer || !threeScene || !threeCamera) return;
  animationFrameId = requestAnimationFrame(animateThree);

  const dt = Math.min(threeClock.getDelta(), 0.05);
  elapsedAccum += dt;

  const smoothFactor = 1 - Math.exp(-5 * dt);
  pointerX = lerp(pointerX, targetPointerX, smoothFactor);
  pointerY = lerp(pointerY, targetPointerY, smoothFactor);
  currentScrollY = lerp(currentScrollY, targetScrollY, 1 - Math.exp(-7 * dt));

  const cameraY = isEnvelopeOpen ? -(currentScrollY * 0.002) : 0;

  if (isEnvelopeOpen) {
    threeCamera.position.y = cameraY;
    threeCamera.position.x = pointerX * 0.32;
    threeCamera.lookAt(0, cameraY + pointerY * 0.14, 0);
  } else {
    threeCamera.position.x = pointerX * 0.24;
    threeCamera.position.y = pointerY * 0.16;
    threeCamera.lookAt(0, 0, 0);
  }

  // 1. Bụi tuyết bokeh bay nhẹ
  if (snowDustPoints) {
    const posArr = snowDustPoints.geometry.attributes.position.array;
    const velArr = snowDustPoints.userData.velocities;
    const count = posArr.length / 3;
    const halfSpanY = 10;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      posArr[i3] += (velArr[i3] + Math.sin(elapsedAccum * 0.65 + i) * 0.09 + pointerX * 0.08) * dt;
      posArr[i3 + 1] += velArr[i3 + 1] * dt;
      posArr[i3 + 2] += velArr[i3 + 2] * dt;

      if (posArr[i3] > 10) posArr[i3] = -10;
      if (posArr[i3] < -10) posArr[i3] = 10;

      if (posArr[i3 + 1] > cameraY + halfSpanY) posArr[i3 + 1] -= halfSpanY * 2;
      if (posArr[i3 + 1] < cameraY - halfSpanY) posArr[i3 + 1] += halfSpanY * 2;
    }
    snowDustPoints.geometry.attributes.position.needsUpdate = true;
  }

  // 2. Sparkle burst khi mở con dấu sáp
  if (burstPoints && burstLife > 0) {
    burstLife -= dt * 0.88;
    const posArr = burstPoints.geometry.attributes.position.array;
    const count = posArr.length / 3;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      posArr[i3] += burstVelocities[i3] * dt;
      posArr[i3 + 1] += burstVelocities[i3 + 1] * dt;
      posArr[i3 + 2] += burstVelocities[i3 + 2] * dt;
      burstVelocities[i3] *= 0.96;
      burstVelocities[i3 + 1] *= 0.96;
    }
    burstPoints.geometry.attributes.position.needsUpdate = true;
    burstPoints.material.opacity = Math.max(0, burstLife);

    if (burstLife <= 0) {
      threeScene.remove(burstPoints);
      burstPoints.geometry.dispose();
      burstPoints.material.dispose();
      burstPoints = null;
      burstVelocities = null;
    }
  }

  // 3. Bông tuyết 6 cánh xoay 3D rơi nhẹ — luôn wrap theo cameraY
  if (snowflakeMesh && snowflakeData.length) {
    const dummy = flakeDummy || new THREE.Object3D();
    const halfSpanY = 10;

    for (let i = 0; i < snowflakeData.length; i++) {
      const f = snowflakeData[i];
      f.y -= f.fallSpeed * dt;
      f.x += (Math.sin(elapsedAccum * f.swayFreq + f.phase) * f.swayAmp + pointerX * 0.12) * dt;
      f.rx += f.vrx * dt;
      f.ry += f.vry * dt;
      f.rz += f.vrz * dt;

      if (f.y < cameraY - halfSpanY) {
        f.y = cameraY + halfSpanY + Math.random() * 2;
        f.x = (Math.random() - 0.5) * 18;
      } else if (f.y > cameraY + halfSpanY + 3) {
        f.y = cameraY - halfSpanY + Math.random() * 2;
      }

      if (f.x > 10) f.x = -10;
      if (f.x < -10) f.x = 10;

      dummy.position.set(f.x, f.y, f.z);
      dummy.rotation.set(f.rx, f.ry, f.rz);
      dummy.scale.setScalar(f.scale);
      dummy.updateMatrix();
      snowflakeMesh.setMatrixAt(i, dummy.matrix);
    }
    snowflakeMesh.instanceMatrix.needsUpdate = true;
  }

  threeRenderer.render(threeScene, threeCamera);
}

function onWindowResize() {
  if (!threeCamera || !threeRenderer) return;
  threeCamera.aspect = window.innerWidth / window.innerHeight;
  threeCamera.updateProjectionMatrix();
  threeRenderer.setSize(window.innerWidth, window.innerHeight);
  threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
}

function onPointerMove(e) {
  targetPointerX = (e.clientX / window.innerWidth - 0.5) * 2;
  targetPointerY = -(e.clientY / window.innerHeight - 0.5) * 2;
}

function onTouchMove(e) {
  if (e.touches && e.touches.length > 0) {
    targetPointerX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
    targetPointerY = -(e.touches[0].clientY / window.innerHeight - 0.5) * 2;
  }
}

function onVisibilityChange() {
  if (!threeRenderer) return;
  if (document.hidden) {
    isRendering = false;
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  } else if (!prefersReducedMotion()) {
    isRendering = true;
    threeClock.getDelta(); // tránh delta nhảy vọt sau khi quay lại tab
    animateThree();
  }
}


/* ============================================================
   5. AUDIO MANAGER — MP3 + WEB AUDIO ROMANTIC PIANO FALLBACK
   ============================================================ */

let audioElement = null;
let mp3Available = true;
let isMusicPlaying = false;

// Web Audio fallback state (nhạc piano ambient lãng mạn khi không có file .mp3)
let audioCtx = null;
let ambientMasterGain = null;
let ambientInterval = null;
let ambientStep = 0;

// Chuỗi hợp âm lãng mạn Cmaj7 -> Am7 -> Fmaj7 -> G6 (tần số Hz nhẹ nhàng)
const ROMANTIC_ARPEGGIO = [
  261.63, 329.63, 392.00, 493.88, 392.00, 329.63, // Cmaj7
  220.00, 261.63, 329.63, 392.00, 329.63, 261.63, // Am7
  174.61, 220.00, 261.63, 329.63, 261.63, 220.00, // Fmaj7
  196.00, 246.94, 293.66, 329.63, 293.66, 246.94, // G6
];

function startAmbientPiano() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return false;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
    ambientMasterGain = audioCtx.createGain();
    ambientMasterGain.gain.value = 0.0001;
    ambientMasterGain.connect(audioCtx.destination);
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const now = audioCtx.currentTime;
  ambientMasterGain.gain.cancelScheduledValues(now);
  ambientMasterGain.gain.setTargetAtTime(0.11, now, 0.4);

  const playNote = () => {
    if (!audioCtx || !ambientMasterGain) return;
    const freq = ROMANTIC_ARPEGGIO[ambientStep % ROMANTIC_ARPEGGIO.length];
    ambientStep += 1;

    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, t);

    const overtoneGain = audioCtx.createGain();
    overtoneGain.gain.value = 0.14;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, t);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.65, t + 0.08);
    env.gain.exponentialRampToValueAtTime(0.001, t + 2.4);

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(ambientMasterGain);

    osc.start(t);
    overtone.start(t);
    osc.stop(t + 2.5);
    overtone.stop(t + 2.5);
  };

  playNote();
  if (ambientInterval) clearInterval(ambientInterval);
  ambientInterval = setInterval(playNote, 760);
  return true;
}

function stopAmbientPiano() {
  if (ambientInterval) {
    clearInterval(ambientInterval);
    ambientInterval = null;
  }
  if (audioCtx && ambientMasterGain) {
    const now = audioCtx.currentTime;
    ambientMasterGain.gain.cancelScheduledValues(now);
    ambientMasterGain.gain.setTargetAtTime(0.0001, now, 0.15);
  }
}

function updateMusicToggleUI(playing) {
  isMusicPlaying = playing;
  const btn = document.getElementById('music-toggle');
  const label = document.getElementById('music-toggle-label');
  if (!btn) return;
  btn.classList.toggle('playing', playing);
  btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
  if (label) {
    label.textContent = playing ? 'Đang phát' : 'Bật nhạc';
  }
}

function initMusic() {
  if (WEDDING_CONFIG.music && WEDDING_CONFIG.music.src) {
    audioElement = new Audio();
    audioElement.loop = true;
    audioElement.volume = 0.48;
    audioElement.preload = 'metadata';
    audioElement.src = WEDDING_CONFIG.music.src;
    audioElement.addEventListener('error', () => {
      mp3Available = false;
    });
  } else {
    mp3Available = false;
  }

  const toggleBtn = document.getElementById('music-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (isMusicPlaying) {
        pauseMusic();
      } else {
        playMusic(true);
      }
    });
  }
}

function playMusic(fromToggle = false) {
  if (audioElement && mp3Available) {
    audioElement.play()
      .then(() => {
        updateMusicToggleUI(true);
      })
      .catch(() => {
        // Nếu file MP3 lỗi hoặc không tồn tại, tự chuyển sang nhạc Piano Web Audio
        mp3Available = false;
        if (WEDDING_CONFIG.music?.enableAmbientFallback) {
          const started = startAmbientPiano();
          updateMusicToggleUI(started);
          if (started && fromToggle) {
            showToast('Đang phát giai điệu piano cưới dịu nhẹ', 'info');
          }
        }
      });
    return;
  }

  if (WEDDING_CONFIG.music?.enableAmbientFallback) {
    const started = startAmbientPiano();
    updateMusicToggleUI(started);
  } else if (fromToggle) {
    showToast('Chưa cấu hình file nhạc nền.', 'info');
  }
}

function pauseMusic() {
  if (audioElement && !audioElement.paused) {
    audioElement.pause();
  }
  stopAmbientPiano();
  updateMusicToggleUI(false);
}


/* ============================================================
   6. INTERACTIONS — ENVELOPE, COUNTDOWN, TILT, LIGHTBOX,
                     RSVP + GUESTBOOK, .ICS, GIFT MODAL
   ============================================================ */

/**
 * Chuỗi hiệu ứng mở phong bì 3D → rút thiệp → lùi camera → bung ánh kim → phát nhạc
 */
let envelopeOpened = false;

function handleOpenEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  const overlay = document.getElementById('envelope-overlay');
  const mainContent = document.getElementById('main-content');
  const musicToggle = document.getElementById('music-toggle');
  const mobileDock = document.getElementById('mobile-dock');
  if (!overlay || !mainContent) return;

  // Bước 1: Mở nắp phong bì 3D & rút thiệp lên + bung tuyết pha lê WebGL
  overlay.classList.add('is-opening');
  triggerSnowBurst();

  // Phát nhạc ngay trong user gesture
  playMusic(false);

  const reduced = prefersReducedMotion();
  const stageDelay = reduced ? 50 : 620;
  const revealDelay = reduced ? 100 : 1080;

  // Bước 2: Camera 3D lùi mượt + chuyển tuyết sang chế độ nền sáng + thả bông tuyết 6 cánh 3D
  setTimeout(() => {
    if (threeCamera) {
      isEnvelopeOpen = true;
      animateCameraPullback();
      switchSnowToEditorialLightMode();
      createFallingSnowflakes();
    }
  }, stageDelay);

  // Bước 3: Chuyển cảnh vào nội dung thiệp chính + hiện thanh điều hướng mobile
  setTimeout(() => {
    overlay.classList.add('is-fading');
    mainContent.classList.add('visible');
    if (musicToggle) musicToggle.classList.add('visible');
    if (mobileDock) mobileDock.classList.add('visible');

    unlockScroll();
    initScrollReveal();
  }, revealDelay);

  // Dọn DOM overlay sau khi fade hoàn tất
  setTimeout(() => {
    if (overlay.parentNode) overlay.remove();
  }, revealDelay + 1000);
}

function animateCameraPullback() {
  if (!threeCamera || prefersReducedMotion()) {
    if (threeCamera) threeCamera.position.z = 10.2;
    return;
  }
  const startZ = threeCamera.position.z;
  const endZ = 10.2;
  const duration = 1400;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    threeCamera.position.z = lerp(startZ, endZ, eased);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/**
 * Đồng hồ đếm ngược realtime tới đúng giờ đón khách (tự dừng interval khi kết thúc)
 */
function startCountdown(dateStr, timeStr) {
  const safeTime = /^\d{2}:\d{2}$/.test(timeStr || '') ? `${timeStr}:00` : '17:00:00';
  const targetDate = new Date(`${dateStr}T${safeTime}`);
  let timerId = null;

  function update() {
    const countdownEl = document.getElementById('countdown');
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');
    if (!countdownEl || !daysEl) return;

    const diff = targetDate.getTime() - Date.now();

    if (Number.isNaN(diff) || diff <= 0) {
      countdownEl.classList.add('countdown--finished');
      countdownEl.innerHTML = '<span>Hôm nay là ngày trọng đại của chúng mình!</span>';
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  update();
  timerId = setInterval(update, 1000);
}

/**
 * Scroll reveal bằng IntersectionObserver
 */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    reveals.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -24px 0px',
  });

  reveals.forEach((el) => observer.observe(el));
}

/**
 * Hiệu ứng nghiêng 3D (Subtle Tilt) hỗ trợ cả chuột desktop lẫn chạm mobile
 */
function initTiltEffect() {
  if (prefersReducedMotion()) return;

  const cards = document.querySelectorAll('.tilt-card');
  cards.forEach((card) => {
    const applyTilt = (clientX, clientY) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg) translateY(-2px)`;
    };

    const resetTilt = () => {
      card.style.transform = '';
    };

    card.addEventListener('mousemove', (e) => applyTilt(e.clientX, e.clientY));
    card.addEventListener('mouseleave', resetTilt);

    card.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) applyTilt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    card.addEventListener('touchend', resetTilt, { passive: true });
    card.addEventListener('touchcancel', resetTilt, { passive: true });
  });
}

/**
 * Scroll Parallax + Thanh tiến độ cuộn ánh kim
 */
function initScrollParallax() {
  const progressBar = document.getElementById('scroll-progress');

  const onScroll = () => {
    targetScrollY = window.scrollY || window.pageYOffset || 0;
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(targetScrollY / docHeight, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

/**
 * Fallback mượt nếu ảnh gallery bị lỗi đường dẫn
 */
function initImageFallbacks() {
  document.querySelectorAll('.gallery__img').forEach((img) => {
    img.addEventListener('error', () => {
      const grad = img.dataset.fallbackGrad || 'linear-gradient(135deg, #f5e6d3, #c9a96e)';
      const placeholder = document.createElement('div');
      placeholder.className = 'gallery__placeholder';
      placeholder.style.background = grad;
      placeholder.textContent = img.alt || 'Khoảnh khắc cưới';
      img.replaceWith(placeholder);
    });
  });
}

/* --- LIGHTBOX --- */
let lightboxIndex = 0;
let lightboxTouchStartX = 0;
let isLightboxOpen = false;

function initLightbox() {
  document.querySelectorAll('.gallery__item').forEach((item) => {
    item.addEventListener('click', () => {
      const index = parseInt(item.dataset.index, 10);
      if (!Number.isNaN(index)) openLightbox(index);
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => navigateLightbox(-1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => navigateLightbox(1));

  const lightbox = document.getElementById('lightbox');
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!isLightboxOpen) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  const lbContent = document.getElementById('lightbox-content');
  if (lbContent) {
    lbContent.addEventListener('touchstart', (e) => {
      lightboxTouchStartX = e.touches[0].clientX;
    }, { passive: true });

    lbContent.addEventListener('touchend', (e) => {
      const deltaX = e.changedTouches[0].clientX - lightboxTouchStartX;
      if (Math.abs(deltaX) > 45) {
        navigateLightbox(deltaX > 0 ? -1 : 1);
      }
    });
  }
}

function openLightbox(index) {
  lightboxIndex = index;
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  updateLightboxImage();
  if (!isLightboxOpen) {
    isLightboxOpen = true;
    lightbox.classList.add('active');
    lockScroll();
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox || !isLightboxOpen) return;
  isLightboxOpen = false;
  lightbox.classList.remove('active');
  unlockScroll();
}

function navigateLightbox(direction) {
  const total = WEDDING_CONFIG.gallery.length;
  if (!total) return;
  lightboxIndex = (lightboxIndex + direction + total) % total;
  updateLightboxImage();
}

function updateLightboxImage() {
  const container = document.getElementById('lightbox-img-container');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');
  if (!container) return;

  const item = WEDDING_CONFIG.gallery[lightboxIndex];
  if (!item) return;

  if (item.src) {
    container.innerHTML = `<img class="lightbox__img" src="${sanitizeUrl(item.src)}" alt="${escapeHtml(item.alt)}">`;
  } else {
    container.innerHTML = `<div class="lightbox__placeholder" style="background: ${sanitizeGradient(item.placeholderGradient)}">${escapeHtml(item.alt)}</div>`;
  }

  if (caption) caption.textContent = item.alt || '';
  if (counter) counter.textContent = `${lightboxIndex + 1} / ${WEDDING_CONFIG.gallery.length}`;
}

/* --- RSVP & LIVE GUESTBOOK --- */
const WISHES_STORAGE_KEY = 'wedding_guestbook_wishes_v1';
let isSubmittingRSVP = false;

function loadWishes() {
  const defaults = Array.isArray(WEDDING_CONFIG.initialWishes) ? WEDDING_CONFIG.initialWishes : [];
  try {
    const saved = JSON.parse(localStorage.getItem(WISHES_STORAGE_KEY) || '[]');
    if (Array.isArray(saved) && saved.length) {
      return [...saved, ...defaults];
    }
  } catch (err) {
    // Bỏ qua nếu trình duyệt chặn localStorage (private mode)
  }
  return defaults;
}

function saveNewWish(entry) {
  if (!entry.wishes) return;
  try {
    const saved = JSON.parse(localStorage.getItem(WISHES_STORAGE_KEY) || '[]');
    const list = Array.isArray(saved) ? saved : [];
    list.unshift({
      name: entry.name,
      status: entry.status,
      wishes: entry.wishes,
    });
    localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
  } catch (err) {
    // Bỏ qua lỗi quota / private mode
  }
}

function renderWishesWall() {
  const listEl = document.getElementById('wishes-list');
  const wallEl = document.getElementById('wishes-wall');
  if (!listEl || !wallEl) return;

  const wishes = loadWishes().filter((item) => item.wishes && item.wishes.trim());
  if (!wishes.length) {
    wallEl.style.display = 'none';
    return;
  }

  wallEl.style.display = '';
  listEl.innerHTML = wishes.map((item) => `
    <article class="wish-card">
      <div class="wish-card__head">
        <span class="wish-card__author">${escapeHtml(item.name)}</span>
        <span class="wish-card__badge">${item.status === 'declined' ? 'Gửi lời chúc từ xa' : 'Sẽ tham dự'}</span>
      </div>
      <p class="wish-card__text">${escapeHtml(item.wishes)}</p>
    </article>
  `).join('');
}

function initRSVP() {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const guestsGroup = document.getElementById('fg-guests');
  const guestsInput = document.getElementById('rsvp-guests');
  const statusRadios = form.querySelectorAll('input[name="rsvp-status"]');

  const syncGuestVisibility = () => {
    const checked = form.querySelector('input[name="rsvp-status"]:checked');
    const isDeclined = checked && checked.value === 'declined';
    if (guestsGroup) guestsGroup.classList.toggle('form-group--hidden', isDeclined);
    if (guestsInput) guestsInput.disabled = isDeclined;
    if (isDeclined && guestsGroup) guestsGroup.classList.remove('has-error');
  };

  statusRadios.forEach((radio) => radio.addEventListener('change', syncGuestVisibility));
  syncGuestVisibility();

  form.addEventListener('submit', handleRSVPSubmit);
  renderWishesWall();
}

function setRSVPSubmitting(submitting) {
  isSubmittingRSVP = submitting;
  const btn = document.getElementById('rsvp-submit');
  if (!btn) return;
  btn.disabled = submitting;
  btn.innerHTML = submitting
    ? '<span class="spinner" aria-hidden="true"></span><span>Đang gửi...</span>'
    : '<span>Gửi xác nhận</span>';
}

function handleRSVPSubmit(e) {
  e.preventDefault();
  if (isSubmittingRSVP) return;

  const form = e.target;
  const nameInput = document.getElementById('rsvp-name');
  const guestsInput = document.getElementById('rsvp-guests');
  const wishesInput = document.getElementById('rsvp-wishes');
  const statusInput = form.querySelector('input[name="rsvp-status"]:checked');

  const fgName = document.getElementById('fg-name');
  const fgGuests = document.getElementById('fg-guests');
  fgName?.classList.remove('has-error');
  fgGuests?.classList.remove('has-error');

  const status = statusInput ? statusInput.value : 'attending';
  const name = nameInput ? nameInput.value.trim() : '';
  const guestsNum = parseInt(guestsInput ? guestsInput.value : '1', 10);

  let hasError = false;
  if (!name) {
    fgName?.classList.add('has-error');
    hasError = true;
  }
  if (status === 'attending' && (Number.isNaN(guestsNum) || guestsNum < 1 || guestsNum > 10)) {
    fgGuests?.classList.add('has-error');
    hasError = true;
  }

  if (hasError) return;

  const payload = {
    name,
    guests: status === 'attending' ? guestsNum : 0,
    status,
    wishes: wishesInput ? wishesInput.value.trim() : '',
    timestamp: new Date().toISOString(),
  };

  const successMessage = status === 'attending'
    ? 'Cảm ơn bạn đã xác nhận tham dự! Hẹn gặp bạn trong ngày vui.'
    : 'Cảm ơn bạn đã gửi lời chúc! Rất tiếc khi không thể đón tiếp bạn.';

  const finalizeSuccess = () => {
    setRSVPSubmitting(false);
    saveNewWish(payload);
    renderWishesWall();
    showToast(successMessage, 'success');
    form.reset();
    // Khôi phục lại hiển thị trường số người sau khi reset
    document.getElementById('fg-guests')?.classList.remove('form-group--hidden');
    if (guestsInput) guestsInput.disabled = false;
  };

  setRSVPSubmitting(true);

  if (WEDDING_CONFIG.rsvp) {
    const isGoogleScript = /script\.google\.com/i.test(WEDDING_CONFIG.rsvp);
    fetch(WEDDING_CONFIG.rsvp, {
      method: 'POST',
      // Dùng text/plain với Google Apps Script để tránh lỗi CORS preflight (OPTIONS)
      headers: { 'Content-Type': isGoogleScript ? 'text/plain;charset=utf-8' : 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (res.ok) {
          finalizeSuccess();
        } else {
          setRSVPSubmitting(false);
          showToast('Có lỗi xảy ra, vui lòng thử lại sau ít phút.', 'error');
        }
      })
      .catch(() => {
        setRSVPSubmitting(false);
        showToast('Không thể kết nối máy chủ, vui lòng kiểm tra mạng.', 'error');
      });
  } else {
    setTimeout(finalizeSuccess, 480);
  }
}

function showToast(message, type) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast--${type || 'info'}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 3200);
}

/* --- CHUYỂN ĐỔI ĐỊA ĐIỂM TƯ GIA NHÀ TRAI / NHÀ GÁI --- */
let activeEventSide = 'groom';

function selectEventSide(side, scrollToEvent = false) {
  const venue = WEDDING_CONFIG.event.venues?.[side];
  if (!venue) return;
  activeEventSide = side;

  document.querySelectorAll('.event__tab').forEach((tab) => {
    const isActive = tab.dataset.eventSide === side;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText('event-ceremony-tag', venue.ceremonyTitle);
  setText('event-party-time', venue.partyTime);
  setText('event-party-label', venue.partyLabel);
  setText('event-ceremony-time', venue.ceremonyTime);
  setText('event-ceremony-label', venue.ceremonyLabel);
  setText('event-venue-name', venue.name);
  setText('event-venue-address', venue.address);
  setText('event-maps-btn-text', `Chỉ đường ${venue.sideLabel}`);

  const pinLabel = document.getElementById('event-map-pin-label');
  if (pinLabel) {
    pinLabel.innerHTML = `${ICONS.mapPin}<span>Ghim tọa độ: ${escapeHtml(venue.address)}</span>`;
  }

  const mapFrame = document.getElementById('event-map-frame');
  if (mapFrame && venue.mapEmbedUrl) {
    mapFrame.src = venue.mapEmbedUrl;
    mapFrame.title = `Bản đồ chỉ đường ${venue.name}`;
  }

  const mapsLink = document.getElementById('event-maps-link');
  if (mapsLink && venue.mapsUrl) {
    mapsLink.href = venue.mapsUrl;
  }

  if (scrollToEvent) {
    document.getElementById('event')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function initEventVenueSwitcher() {
  // Hỗ trợ tham số URL ?side=bride hoặc ?side=groom để gửi link riêng cho khách 2 nhà
  const params = new URLSearchParams(window.location.search);
  const sideParam = params.get('side');
  if (sideParam === 'bride' || sideParam === 'groom') {
    selectEventSide(sideParam, false);
  }

  document.querySelectorAll('.event__tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const side = tab.dataset.eventSide;
      if (side) selectEventSide(side, false);
    });
  });

  document.querySelectorAll('[data-jump-side]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const side = btn.dataset.jumpSide;
      if (side) selectEventSide(side, true);
    });
  });
}

/* --- RFC-5545 COMPLIANT .ICS GENERATOR (MÚI GIỜ VIỆT NAM) --- */
function escapeICS(text) {
  return String(text || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function formatICSTime(hhmm, fallback) {
  const match = /^(\d{2}):(\d{2})$/.exec(hhmm || '');
  return match ? `${match[1]}${match[2]}00` : fallback;
}

function generateICSFile() {
  const { event, couple } = WEDDING_CONFIG;
  const venue = event.venues?.[activeEventSide] || event.venues.groom;
  const startDate = event.date.replace(/-/g, '');
  const endDate = (event.endDate || event.date).replace(/-/g, '');
  const startTime = formatICSTime(venue.partyTime || event.welcomeTime, '140000');
  const endTime = formatICSTime(event.endTime, '193000');

  const now = new Date();
  const dtStamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const uid = `wedding-${activeEventSide}-${startDate}-${Date.now()}@thiepmoicuoi`;

  const title = `${venue.ceremonyTitle} — ${couple.groom.shortName} & ${couple.bride.shortName}`;
  const description = `${venue.partyLabel}: ${venue.partyTime} | ${venue.ceremonyLabel}: ${venue.ceremonyTime}\nĐịa điểm: ${venue.name}\n${venue.address}\nBản đồ: ${venue.mapsUrl}`;

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation 3D//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Ho_Chi_Minh',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0700',
    'TZOFFSETTO:+0700',
    'TZNAME:ICT',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=Asia/Ho_Chi_Minh:${startDate}T${startTime}`,
    `DTEND;TZID=Asia/Ho_Chi_Minh:${endDate}T${endTime}`,
    `SUMMARY:${escapeICS(title)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    `LOCATION:${escapeICS(`${venue.name}, ${venue.address}`)}`,
    `URL:${venue.mapsUrl}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `tiec-cuoi-${activeEventSide}-${startDate}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  showToast(`Đã tải lịch ${venue.sideLabel} về máy của bạn!`, 'success');
}

/* --- CLIPBOARD --- */
function copyToClipboard(text, buttonEl) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => onCopySuccess(buttonEl))
      .catch(() => fallbackCopy(text, buttonEl));
  } else {
    fallbackCopy(text, buttonEl);
  }
}

function fallbackCopy(text, buttonEl) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    onCopySuccess(buttonEl);
  } catch (err) {
    showToast('Không thể copy tự động, vui lòng sao chép thủ công.', 'error');
  }
  document.body.removeChild(textarea);
}

function onCopySuccess(buttonEl) {
  showToast('Đã sao chép số tài khoản!', 'success');
  if (buttonEl) {
    const originalHtml = buttonEl.innerHTML;
    buttonEl.classList.add('copied');
    buttonEl.innerHTML = `${ICONS.check}<span>Đã sao chép</span>`;
    setTimeout(() => {
      buttonEl.classList.remove('copied');
      buttonEl.innerHTML = originalHtml;
    }, 2000);
  }
}

/* --- GIFT MODAL --- */
let isGiftModalOpen = false;

function initGiftModal() {
  const openBtn = document.getElementById('btn-open-gift');
  const modal = document.getElementById('gift-modal');
  const closeBtn = document.getElementById('gift-modal-close');
  if (!openBtn || !modal) return;

  const openModal = () => {
    if (isGiftModalOpen) return;
    isGiftModalOpen = true;
    modal.classList.add('active');
    lockScroll();
  };

  const closeModal = () => {
    if (!isGiftModalOpen) return;
    isGiftModalOpen = false;
    modal.classList.remove('active');
    unlockScroll();
  };

  openBtn.addEventListener('click', openModal);
  document.getElementById('dock-open-gift')?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isGiftModalOpen) closeModal();
  });

  const tabs = modal.querySelectorAll('.gift-modal__tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const side = tab.dataset.tab;
      const groomContent = document.getElementById('gift-content-groom');
      const brideContent = document.getElementById('gift-content-bride');
      if (groomContent) groomContent.hidden = side !== 'groom';
      if (brideContent) brideContent.hidden = side !== 'bride';
    });
  });

  modal.querySelectorAll('.gift-modal__copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const account = btn.dataset.account;
      if (account) copyToClipboard(account, btn);
    });
  });
}


/* --- MOBILE FLOATING DOCK ACTIVE TRACKING --- */
function initMobileDock() {
  const dockLinks = document.querySelectorAll('.mobile-dock__item[data-dock-target]');
  if (!dockLinks.length || typeof IntersectionObserver === 'undefined') return;

  const sectionIds = Array.from(dockLinks).map((el) => el.dataset.dockTarget);
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const activeId = entry.target.id;
        dockLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.dockTarget === activeId);
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-15% 0px -35% 0px',
  });

  sections.forEach((sec) => observer.observe(sec));
}


/* ============================================================
   7. BOOTSTRAP & THEME SYNCHRONIZATION
   ============================================================ */

function applyThemeColors(theme) {
  if (!theme) return;
  const root = document.documentElement;
  if (theme.ivory) {
    root.style.setProperty('--ivory', theme.ivory);
    const rgb = hexToRgbTriplet(theme.ivory);
    if (rgb) root.style.setProperty('--ivory-rgb', rgb);
  }
  if (theme.frost) {
    root.style.setProperty('--frost', theme.frost);
    const rgb = hexToRgbTriplet(theme.frost);
    if (rgb) root.style.setProperty('--frost-rgb', rgb);
  }
  if (theme.gold) {
    root.style.setProperty('--gold', theme.gold);
    const rgb = hexToRgbTriplet(theme.gold);
    if (rgb) root.style.setProperty('--gold-rgb', rgb);
  }
  if (theme.dark) {
    root.style.setProperty('--dark', theme.dark);
    const rgb = hexToRgbTriplet(theme.dark);
    if (rgb) root.style.setProperty('--dark-rgb', rgb);
  }
  if (theme.goldLight) root.style.setProperty('--gold-light', theme.goldLight);
  if (theme.goldDark) root.style.setProperty('--gold-dark', theme.goldDark);
}

function init() {
  document.title = `Thiệp Mời Cưới — ${WEDDING_CONFIG.couple.groom.shortName} & ${WEDDING_CONFIG.couple.bride.shortName} | ${WEDDING_CONFIG.event.dateDisplay}`;

  applyThemeColors(WEDDING_CONFIG.theme);
  renderAllSections(WEDDING_CONFIG);

  // Khóa cuộn an toàn cho đến khi mở phong bì 3D
  lockScroll();

  initThreeJS();
  initMusic();

  document.getElementById('open-envelope')?.addEventListener('click', handleOpenEnvelope);
  document.getElementById('btn-add-calendar')?.addEventListener('click', generateICSFile);

  startCountdown(WEDDING_CONFIG.event.date, WEDDING_CONFIG.event.welcomeTime);
  initEventVenueSwitcher();
  initImageFallbacks();
  initLightbox();
  initRSVP();
  initGiftModal();
  initMobileDock();
  initTiltEffect();
  initScrollParallax();
}

document.addEventListener('DOMContentLoaded', init);
