/* ============================================================
   THIỆP MỜI CƯỚI ONLINE 3D — ROYAL BURGUNDY VELVET & SILK CREAM
   Hào & Tuyết | 20 – 21.02.2027

   Cấu trúc:
   1. WEDDING_CONFIG       — Dữ liệu tập trung 100% động
   2. Utilities & SVG      — Escape, sanitize, cành lá vàng, trái tim lồng, icons
   3. DOM Renderers        — Hero lụa-hoa hồng, Thư mời 2 họ, Tiệc cưới 2 tư gia,
                             Timeline 4 mốc, Album 7 ảnh, RSVP + Hộp mừng cưới trực tiếp,
                             Footer dải lụa đỏ nhung, Mobile Bottom Dock
   4. Three.js 3D Engine   — Cánh hoa hồng nhung 3D uốn cong (InstancedMesh) +
                             bụi ánh tuyết vàng champagne lấp lánh, deltaTime, parallax
   5. Audio Manager        — MP3 + Web Audio romantic piano ambient fallback
   6. Interactions         — Mở thiệp, Countdown, Chuyển bản đồ 2 nhà, Lightbox,
                             RSVP + Sổ lưu bút, RFC-5545 .ics, QR zoom + Copy, Mobile Dock
   7. Bootstrap            — Entry point & Theme sync
   ============================================================ */

/* ============================================================
   1. WEDDING_CONFIG — CẤU HÌNH DỮ LIỆU TẬP TRUNG
   ============================================================ */
const WEDDING_CONFIG = {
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
    heroBanner: 'images/hero-velvet-envelope.jpg',
    heroPhoto: 'images/wedding-02.jpg',
    spotlightPhoto: 'images/wedding-01.jpg',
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

  event: {
    date: '2027-02-20',
    endDate: '2027-02-21',
    dateDisplay: '20 – 21.02.2027',
    weekdayDisplay: 'Thứ Bảy – Chủ Nhật',
    dateLunar: 'Ngày 15 – 16 tháng Giêng năm Đinh Mùi',
    welcomeTime: '14:00',
    ceremonyTime: '11:00',
    endTime: '19:30',
    venues: {
      groom: {
        sideLabel: 'Nhà Trai',
        ceremonyTitle: 'Lễ Thành Hôn — Tư Gia Nhà Trai',
        name: 'Tư Gia Nhà Trai',
        address: 'Khách Nhi Xuôi, Vĩnh Phú, Phú Thọ',
        partyLabel: 'Tiệc mừng (20/02)',
        partyTime: '14:00',
        ceremonyLabel: 'Lễ Thành Hôn (21/02)',
        ceremonyTime: '11:00',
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
        ceremonyTime: '09:30',
        coords: '21.181389, 105.503333',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=21.181389,105.503333',
        mapEmbedUrl: 'https://maps.google.com/maps?q=21.181389,105.503333&z=15&output=embed',
      },
    },
  },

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

  gallery: [
    {
      src: 'images/wedding-01.jpg',
      alt: 'Ánh tuyết chiều đông',
      placeholderGradient: 'linear-gradient(135deg, #efe0d1 0%, #d4b483 100%)',
    },
    {
      src: 'images/wedding-02.jpg',
      alt: 'Khoảnh khắc bình yên',
      placeholderGradient: 'linear-gradient(135deg, #f5e8da 0%, #c9a26d 100%)',
    },
    {
      src: 'images/wedding-03.jpg',
      alt: 'Tín vật trăm năm',
      placeholderGradient: 'linear-gradient(135deg, #ead7c5 0%, #f8efe6 100%)',
    },
    {
      src: 'images/wedding-04.jpg',
      alt: 'Nét dịu dàng ngày cưới',
      placeholderGradient: 'linear-gradient(135deg, #dfc6ad 0%, #f8efe6 100%)',
    },
    {
      src: 'images/wedding-05.jpg',
      alt: 'Nụ cười giữa sương mai',
      placeholderGradient: 'linear-gradient(45deg, #ebd8c6 0%, #c8a16b 100%)',
    },
    {
      src: 'images/wedding-06.jpg',
      alt: 'Điệu nhảy dưới ánh đèn',
      placeholderGradient: 'linear-gradient(135deg, #e7d1bc 0%, #a87b43 100%)',
    },
    {
      src: 'images/wedding-07.jpg',
      alt: 'Dưới ánh nến và tuyết rơi',
      placeholderGradient: 'linear-gradient(135deg, #d7b799 0%, #7a1822 100%)',
    },
  ],

  music: {
    src: 'music/a-thousand-years.m4a',
    title: 'A Thousand Years (Piano & Cello)',
    enableAmbientFallback: true,
  },

  // --- Thông tin mừng cưới ---
  // Khi thay số tài khoản thật, đổi `useLiveVietQR: true` để tự tạo mã VietQR quét thật 100%!
  bank: {
    groom: {
      bankId: 'VCB',                  // Mã ngân hàng chuẩn VietQR (VCB, TCB, MB, BIDV, ACB, TPB, VPB...)
      bankName: 'Vietcombank',
      accountNumber: '1234567890',
      accountHolder: 'TRAN VAN HAO',
      qrImage: 'images/qr-groom.svg', // Ảnh dự phòng khi offline / chưa bật VietQR thật
      useLiveVietQR: false,
    },
    bride: {
      bankId: 'TCB',
      bankName: 'Techcombank',
      accountNumber: '0987654321',
      accountHolder: 'DAM THI ANH TUYET',
      qrImage: 'images/qr-bride.svg',
      useLiveVietQR: false,
    },
  },

  // Dán URL Google Apps Script Web App (từ file google-apps-script.js) để đồng bộ RSVP & Sổ Lưu Bút 2 chiều
  rsvp: null,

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

  // Phong cách mặc định: 'songhy' (Đỏ Truyền Thống Hoàng Gia) hoặc 'modern' (Bản Giới Trẻ Hiện Đại)
  // Có thể đổi tức thì bằng nút trên thiệp hoặc qua URL ?theme=songhy / ?theme=modern
  defaultStyle: 'songhy',

  theme: {
    silk: '#F8EFE6',
    burgundy: '#7A1822',
    burgundyDark: '#520D15',
    gold: '#B38B4D',
    goldLight: '#DCBF8E',
    ink: '#381F21',
  },
};


/* ============================================================
   2. UTILITIES, SVG ORNAMENTS & iOS-SAFE SCROLL LOCK
   ============================================================ */

const ICONS = {
  heart: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M12 20.4s-7.5-4.9-9.4-9.2C1.2 8 3.2 4.5 6.8 4.5c2.1 0 3.7 1.1 5.2 2.8 1.5-1.7 3.1-2.8 5.2-2.8 3.6 0 5.6 3.5 4.2 6.7-1.9 4.3-9.4 9.2-9.4 9.2z"/></svg>`,
  heartFill: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  songHy: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><circle cx="32" cy="32" r="29" stroke-width="1.4" opacity="0.85"/><circle cx="32" cy="32" r="25.5" stroke-width="0.9" opacity="0.5"/><path d="M15 20h14M22 15v10M17 25h10M17 29h10v6H17zM14 39h16M19 35v4M25 35v4M17 43h10v6H17z"/><path d="M35 20h14M42 15v10M37 25h10M37 29h10v6H37zM34 39h16M39 35v4M45 35v4M37 43h10v6H37z"/><path d="M29 25h6M27 39h10" stroke-width="2"/></svg>`,
  doubleHeart: `<svg viewBox="0 0 42 52" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M16 25s-8-5.2-9.5-9.5C5.2 12 7.4 9 10.6 9c2.1 0 3.7 1.1 4.9 2.7 1.2-1.6 2.8-2.7 4.9-2.7 3.2 0 5.4 3 4.1 6.5C23 19.8 16 25 16 25z"/><path d="M26 28s-8-5.2-9.5-9.5c-1.3-3.5.9-6.5 4.1-6.5 2.1 0 3.7 1.1 4.9 2.7 1.2-1.6 2.8-2.7 4.9-2.7 3.2 0 5.4 3 4.1 6.5C33 22.8 26 28 26 28z"/><path d="M21 31v18"/></svg>`,
  botanical: `<svg viewBox="0 0 110 90" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"><path d="M8 74C28 54 54 34 94 18"/><path d="M24 60c-3-10 2-19 10-22-1 10-4 17-10 22z"/><path d="M40 48c9 3 18 1 23-6-9-2-17 0-23 6z"/><path d="M52 38c-2-10 3-18 11-21-1 9-4 16-11 21z"/><path d="M68 29c8 4 17 2 22-4-8-2-16-1-22 4z"/><path d="M78 23c0-8 5-14 12-16-2 7-5 12-12 16z"/></svg>`,
  mapPin: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 1 1 18.5 10c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/></svg>`,
  calendar: `<svg class="icon-svg" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>`,
  clock: `<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
  home: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>`,
  gallery: `<svg class="icon-svg" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-4.5-4.5L7 20"/></svg>`,
  checkCircle: `<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.8-5.2"/></svg>`,
  gift: `<svg class="icon-svg" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M12 8H8.5a2.2 2.2 0 1 1 0-4.4C11 3.6 12 8 12 8zM12 8h3.5a2.2 2.2 0 1 0 0-4.4C13 3.6 12 8 12 8z"/></svg>`,
  user: `<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.4-3.8 4.4-5.5 7.5-5.5s6.1 1.7 7.5 5.5"/></svg>`,
  users: `<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c1.1-3.2 3.4-4.5 6-4.5s4.9 1.3 6 4.5"/><circle cx="16.5" cy="9.5" r="2.5"/><path d="M16.5 15c2 0 3.7 1 4.5 3.5"/></svg>`,
  message: `<svg class="icon-svg" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h10M7 14h6"/></svg>`,
  send: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4 18-7z"/></svg>`,
  download: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
  lantern: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M9 4h6M8 7c-2.2 2-2.2 8 0 10h8c2.2-2 2.2-8 0-10H8z"/><path d="M12 17v3M10 20h4"/></svg>`,
  copy: `<svg class="icon-svg" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  check: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>`,
  close: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
  chevronDown: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>`,
  spark: `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M12 3l1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9L12 3z"/></svg>`,
  ring: `<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="12" cy="14" r="6"/><path d="M9 5l3 3 3-3-1.5-2h-3L9 5z"/></svg>`,
  share: `<svg class="icon-svg" viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.7"/><circle cx="6" cy="12" r="2.7"/><circle cx="18" cy="19" r="2.7"/><path d="M8.4 10.7l7.2-4.4M8.4 13.3l7.2 4.4"/></svg>`,
  roseCluster: `<svg viewBox="0 0 180 150" fill="none" aria-hidden="true">
    <g opacity="0.72">
      <path d="M18 128 C44 104 68 88 94 74" stroke="#B7A384" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M36 112 C28 96 36 80 52 76 C48 92 44 104 36 112 Z" fill="#E3DFCF" stroke="#C0B196" stroke-width="0.9"/>
      <path d="M58 98 C72 106 88 102 98 90 C82 86 68 90 58 98 Z" fill="#DFE0D0" stroke="#C0B196" stroke-width="0.9"/>
      <path d="M84 82 C88 64 102 52 120 50 C110 66 98 76 84 82 Z" fill="#E7E2D2" stroke="#C4B395" stroke-width="0.9"/>
      <path d="M98 118 C114 110 132 112 146 122 C128 128 112 126 98 118 Z" fill="#E5E1D2" stroke="#C4B395" stroke-width="0.85"/>
    </g>
    <!-- Bông hồng kem ánh hồng chính -->
    <g transform="translate(64 82)">
      <ellipse cx="0" cy="0" rx="28" ry="24" fill="#FBE8E4" opacity="0.92"/>
      <path d="M-22 -4 C-20 -20 -4 -26 10 -20 C24 -14 26 4 14 16 C2 24 -18 20 -22 -4 Z" fill="#FFF7F4" stroke="#E5B9BA" stroke-width="1"/>
      <path d="M-15 -2 C-12 -14 2 -18 11 -11 C19 -5 18 8 8 14 C-3 18 -16 11 -15 -2 Z" fill="#F7D2D6" stroke="#D99DA6" stroke-width="0.95"/>
      <path d="M-9 0 C-7 -9 3 -11 8 -6 C12 -1 11 7 4 10 C-3 12 -10 7 -9 0 Z" fill="#EAB4BC" stroke="#CC8490" stroke-width="0.9"/>
      <path d="M-4 1 C-3 -4 3 -5 5 -2 C7 1 5 5 1 6 C-2 6 -5 4 -4 1 Z" fill="#D48491"/>
    </g>
    <!-- Bông hồng trắng sữa phụ -->
    <g transform="translate(114 98) scale(0.76)">
      <ellipse cx="0" cy="0" rx="26" ry="22" fill="#FFF4EC" opacity="0.95"/>
      <path d="M-20 -3 C-18 -18 -2 -23 11 -17 C22 -11 23 5 12 15 C0 22 -17 17 -20 -3 Z" fill="#FFFDFB" stroke="#DFC39B" stroke-width="1"/>
      <path d="M-13 -1 C-10 -12 2 -15 10 -9 C16 -3 15 7 6 12 C-3 15 -14 9 -13 -1 Z" fill="#FAE8DF" stroke="#D7B28E" stroke-width="0.9"/>
      <path d="M-6 0 C-4 -6 3 -7 6 -3 C8 0 6 5 1 6 C-3 7 -7 4 -6 0 Z" fill="#EBC5B9"/>
    </g>
    <!-- Nụ hoa hồng phấn & hoa baby trắng -->
    <g transform="translate(96 52) scale(0.55)">
      <circle cx="0" cy="0" r="18" fill="#FCE5E7" stroke="#DFABB2" stroke-width="1.1"/>
      <circle cx="0" cy="0" r="10" fill="#F2BDC5"/>
      <circle cx="0" cy="0" r="4" fill="#D78996"/>
    </g>
    <g fill="#FFFDFB" stroke="#D9B67C" stroke-width="0.8" opacity="0.9">
      <circle cx="136" cy="70" r="3.4"/>
      <circle cx="146" cy="80" r="2.6"/>
      <circle cx="128" cy="60" r="2.3"/>
      <circle cx="42" cy="54" r="3"/>
      <circle cx="54" cy="46" r="2.2"/>
    </g>
  </svg>`,
};

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(url) {
  if (!url || typeof url !== 'string') return '#';
  const trimmed = url.trim();
  if (/^(https?:\/\/|images\/|music\/|\.?\/)/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return '#';
}

function sanitizeGradient(grad) {
  if (!grad || typeof grad !== 'string') {
    return 'linear-gradient(135deg, #efe0d1, #c9a26d)';
  }
  const cleaned = grad.replace(/[;{}<>"]/g, '').trim();
  return /^(linear|radial)-gradient\([^)]+\)$/i.test(cleaned)
    ? cleaned
    : 'linear-gradient(135deg, #efe0d1, #c9a26d)';
}

function hexToRgbTriplet(hex) {
  if (!hex || typeof hex !== 'string') return null;
  let c = hex.replace('#', '').trim();
  if (c.length === 3) c = c.split('').map((ch) => ch + ch).join('');
  if (!/^[0-9a-f]{6}$/i.test(c)) return null;
  const num = parseInt(c, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Đọc tên khách mời cá nhân hóa từ URL (?guest=Anh+Quân hoặc ?to=Gia+đình+chú+Hùng)
 */
function getInvitedGuestName() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('guest') || params.get('to') || params.get('name') || '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, 64);
}

/**
 * Tự tạo URL ảnh mã VietQR quét thật khi `useLiveVietQR: true`, fallback sang ảnh SVG cục bộ
 */
function getBankQrUrl(info) {
  if (info && info.useLiveVietQR && info.bankId && info.accountNumber) {
    const bank = encodeURIComponent(info.bankId.trim());
    const acc = encodeURIComponent(info.accountNumber.replace(/\s+/g, ''));
    const name = encodeURIComponent(info.accountHolder || '');
    const addInfo = encodeURIComponent(`Mung cuoi ${WEDDING_CONFIG.couple.groom.shortName} ${WEDDING_CONFIG.couple.bride.shortName}`);
    return `https://img.vietqr.io/image/${bank}-${acc}-compact2.png?accountName=${name}&addInfo=${addInfo}`;
  }
  return info?.qrImage || 'images/qr-groom.svg';
}

/* --- iOS-Safe Scroll Lock --- */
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
   3. DOM RENDERERS — SINH TOÀN BỘ GIAO DIỆN TỪ WEDDING_CONFIG
   ============================================================ */

function renderSectionHeading(title) {
  return `
    <div class="section-heading">
      <h2 class="section-heading__text">${escapeHtml(title)}</h2>
    </div>
  `;
}

function renderAllSections(config) {
  const app = document.getElementById('app');
  if (!app) return;

  const guestName = getInvitedGuestName();
  const params = new URLSearchParams(window.location.search);
  const skipCurtain = params.get('skip') === '1';
  const lockTheme = params.get('lock') === '1';

  app.innerHTML = [
    skipCurtain ? '' : renderVelvetCurtain(config, guestName),
    lockTheme ? '' : renderThemeSwitcher(),
    renderDesktopNav(),
    renderTopRightControls(config),
    '<main class="main-content" id="main-content">',
    renderTopBar(config),
    renderHeroSection(config),
    renderFamilySection(config, guestName),
    renderEventSection(config),
    renderStoryTimeline(config),
    renderGallerySection(config),
    renderRSVPAndGiftSection(config, guestName),
    renderFooter(config),
    '</main>',
    renderMobileDock(),
    renderGiftModal(config),
    renderLightbox(),
    '<div class="lantern-layer" id="lantern-layer" aria-hidden="true"></div>',
    '<div class="toast-container" id="toast-container" role="status" aria-live="polite"></div>',
  ].join('\n');
}

/**
 * Màn mở rèm nhung đỏ 2 cánh + dấu sáp H & T + tên khách mời cá nhân hóa
 */
function renderVelvetCurtain(config, guestName) {
  const { groom, bride } = config.couple;
  const coupleNames = `${escapeHtml(groom.shortName)} &amp; ${escapeHtml(bride.shortName)}`;
  const monogram = `${escapeHtml(groom.initial)} &amp; ${escapeHtml(bride.initial)}`;
  const displayGuest = guestName ? escapeHtml(guestName) : 'Quý khách';

  return `
    <div class="velvet-curtain" id="velvet-curtain" role="dialog" aria-modal="true" aria-label="Mở thiệp mời cưới ${coupleNames}">
      <div class="velvet-curtain__door velvet-curtain__door--left" aria-hidden="true"></div>
      <div class="velvet-curtain__door velvet-curtain__door--right" aria-hidden="true"></div>

      <div class="velvet-curtain__center">
        <div class="velvet-curtain__songhy" aria-hidden="true">${ICONS.songHy}</div>
        <p class="velvet-curtain__eyebrow">Thiệp Mời Cưới</p>
        <p class="velvet-curtain__names">${coupleNames}</p>
        <p class="velvet-curtain__date">${escapeHtml(config.event.dateDisplay)}</p>

        <div class="velvet-curtain__guest">
          <p class="velvet-curtain__guest-label">Trân trọng kính mời</p>
          <p class="velvet-curtain__guest-name">${displayGuest}</p>
        </div>

        <button type="button" class="curtain-seal" id="btn-curtain-open" aria-label="Chạm dấu sáp để mở thiệp cưới">
          <span class="curtain-seal__monogram">${monogram}</span>
          <span class="curtain-seal__text">Mở Thiệp</span>
        </button>

        <p class="velvet-curtain__hint">Chạm dấu sáp để mở thiệp</p>
      </div>

      <div class="velvet-curtain__calligraphy" aria-hidden="true">
        <svg class="calligraphy-svg" viewBox="0 0 420 130">
          <defs>
            <linearGradient id="goldInkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#FFF5D8"/>
              <stop offset="50%" stop-color="#E7C682"/>
              <stop offset="100%" stop-color="#C89D52"/>
            </linearGradient>
          </defs>
          <text x="210" y="76" text-anchor="middle" class="calligraphy-text">${coupleNames}</text>
          <path class="calligraphy-flourish" d="M88 102 C145 88, 275 88, 332 102"/>
        </svg>
      </div>
    </div>
  `;
}

function renderThemeSwitcher() {
  return `
    <div class="theme-switcher" id="theme-switcher" role="group" aria-label="Chọn phong cách thiệp cưới">
      <button type="button" class="theme-switcher__btn active" data-style-mode="songhy">Truyền Thống</button>
      <button type="button" class="theme-switcher__btn" data-style-mode="modern">Hiện Đại</button>
    </div>
  `;
}

function renderTopBar(config) {
  const coupleNames = `${escapeHtml(config.couple.groom.shortName)} &amp; ${escapeHtml(config.couple.bride.shortName)}`;
  return `
    <header class="top-bar">
      <a href="#hero" class="top-bar__brand" aria-label="Về đầu trang">
        <span class="top-bar__names">${coupleNames}</span>
        <span class="top-bar__heart" aria-hidden="true">${ICONS.heart}</span>
      </a>
    </header>
  `;
}

function renderDesktopNav() {
  return `
    <nav class="desktop-nav" id="desktop-nav" aria-label="Điều hướng trang">
      <a href="#hero" class="desktop-nav__link active" data-nav-target="hero">Trang chủ</a>
      <a href="#family" class="desktop-nav__link" data-nav-target="family">Thiệp cưới</a>
      <a href="#event" class="desktop-nav__link" data-nav-target="event">Địa điểm</a>
      <a href="#gallery" class="desktop-nav__link" data-nav-target="gallery">Album ảnh</a>
      <a href="#rsvp" class="desktop-nav__link" data-nav-target="rsvp">Lời chúc</a>
    </nav>
  `;
}

function renderTopRightControls(config) {
  return `
    <div class="top-controls-right">
      <button type="button" class="share-toggle" id="btn-share-invite" aria-label="Chia sẻ thiệp cưới" title="Chia sẻ link thiệp cưới">
        ${ICONS.share}
        <span class="share-toggle__label">Chia sẻ</span>
      </button>
      <button type="button" class="music-toggle" id="music-toggle" aria-label="Bật hoặc tắt nhạc nền" aria-pressed="false" title="${escapeHtml(config.music.title)}">
        <span class="bars" aria-hidden="true">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </span>
        <span id="music-toggle-label">Bật nhạc</span>
      </button>
    </div>
  `;
}

/**
 * Hero Banner Lụa Kem + Hoa Hồng Nhung + Phong Bì Dấu Sáp + Tên + 4 Ô Đếm Ngược
 */
function renderHeroSection(config) {
  const { groom, bride, heroPhoto, heroPhotoAlt } = config.couple;
  const coupleNames = `${escapeHtml(groom.shortName)} &amp; ${escapeHtml(bride.shortName)}`;
  const monogramCompact = `${escapeHtml(groom.initial)}${escapeHtml(bride.initial)}`;

  return `
    <section class="hero" id="hero">
      <div class="hero__gala">
        <img
          class="hero__gala-photo"
          src="${sanitizeUrl(heroPhoto)}"
          alt="${escapeHtml(heroPhotoAlt)}"
          fetchpriority="high"
        >
        <div class="hero__gala-content">
          <div class="hero__gala-songhy" aria-hidden="true">${ICONS.songHy}</div>
          <div class="hero__modern-badge" aria-hidden="true">
            <span class="hero__modern-monogram">${monogramCompact}</span>
            <span>${escapeHtml(groom.shortName.toUpperCase())} &amp; ${escapeHtml(bride.shortName.toUpperCase())}</span>
          </div>

          <p class="hero__gala-eyebrow" id="hero-eyebrow">Thiệp Mời Cưới</p>
          <h1 class="hero__gala-names">${coupleNames}<span class="hero__modern-heart" aria-hidden="true">♡</span></h1>
          <p class="hero__gala-date">${ICONS.calendar}<span>${escapeHtml(config.event.dateDisplay)}</span></p>
          <p class="hero__gala-lead" id="hero-lead">Trân trọng kính mời Quý khách tham dự lễ thành hôn của chúng tôi!</p>

          <div class="countdown" id="countdown" aria-label="Đếm ngược tới ngày cưới">
            <div class="countdown__item">
              <span class="countdown__number" id="cd-days">--</span>
              <span class="countdown__label">Ngày</span>
            </div>
            <div class="countdown__item">
              <span class="countdown__number" id="cd-hours">--</span>
              <span class="countdown__label">Giờ</span>
            </div>
            <div class="countdown__item">
              <span class="countdown__number" id="cd-minutes">--</span>
              <span class="countdown__label">Phút</span>
            </div>
            <div class="countdown__item">
              <span class="countdown__number" id="cd-seconds">--</span>
              <span class="countdown__label">Giây</span>
            </div>
          </div>

          <div class="hero__gala-actions">
            <a href="#rsvp" class="hero__gala-cta" id="btn-hero-rsvp">
              ${ICONS.message}
              <span>Xác nhận tham dự →</span>
            </a>
            <a href="#gallery" class="hero__gala-cta--secondary">
              ${ICONS.gallery}
              <span>Xem Album ảnh</span>
            </a>
          </div>
        </div>

        <!-- Dải sóng lụa viền chỉ vàng uốn lượn mềm mại cho bản Hiện Đại -->
        <svg class="hero__silk-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,44 C320,118 680,8 1060,72 C1240,102 1360,82 1440,56 L1440,120 L0,120 Z" fill="#FFFDFB"/>
          <path d="M0,44 C320,118 680,8 1060,72 C1240,102 1360,82 1440,56" fill="none" stroke="#D9B67C" stroke-width="2.5" opacity="0.72"/>
        </svg>
      </div>
    </section>
  `;
}

/**
 * Thư Mời — 2 Gia đình cân xứng với cành lá vàng & đôi tim lồng
 */
function renderFamilySection(config, guestName) {
  const { groomFamily, brideFamily, groom, bride, spotlightPhoto, heroPhoto, heroPhotoAlt } = config.couple;
  const featuredPhoto = spotlightPhoto || heroPhoto;
  const leadHtml = guestName
    ? `Trân trọng kính mời <span class="guest-highlight">${escapeHtml(guestName)}</span> đến tham dự lễ thành hôn và chung vui cùng gia đình chúng tôi!`
    : 'Trân trọng kính mời Quý khách đến tham dự lễ thành hôn và chung vui cùng gia đình chúng tôi!';

  return `
    <section class="family section reveal" id="family">
      <span class="family__botanical family__botanical--left" aria-hidden="true">${ICONS.botanical}</span>
      <span class="family__botanical family__botanical--right" aria-hidden="true">${ICONS.botanical}</span>
      <span class="modern-floral modern-floral--family-left" aria-hidden="true">${ICONS.roseCluster}</span>
      <span class="modern-floral modern-floral--family-right" aria-hidden="true">${ICONS.roseCluster}</span>

      ${renderSectionHeading('Thư Mời')}
      <p class="section-lead">${leadHtml}</p>

      <div class="family__grid">
        <article class="family__side tilt-card">
          <p class="family__side-title">Nhà Trai</p>
          <p class="family__parent">${escapeHtml(groomFamily.fatherName)}</p>
          <p class="family__parent">${escapeHtml(groomFamily.motherName)}</p>
          <p class="family__role">${escapeHtml(groom.role || 'Chú rể')}</p>
          <p class="family__child-name">${escapeHtml(groom.fullName)}</p>
          <p class="family__address">${escapeHtml(groomFamily.address)}</p>
          <p class="family__kinhmoi">Kính mời!</p>
          <button type="button" class="family__map-btn" data-jump-side="groom">
            ${ICONS.mapPin}
            <span>Bản đồ</span>
          </button>
        </article>

        <div class="family__emblem" id="family-emblem" aria-label="Biểu tượng hôn lễ">${ICONS.songHy}</div>

        <article class="family__side tilt-card">
          <p class="family__side-title">Nhà Gái</p>
          <p class="family__parent">${escapeHtml(brideFamily.fatherName)}</p>
          <p class="family__parent">${escapeHtml(brideFamily.motherName)}</p>
          <p class="family__role">${escapeHtml(bride.role || 'Cô dâu')}</p>
          <p class="family__child-name">${escapeHtml(bride.fullName)}</p>
          <p class="family__address">${escapeHtml(brideFamily.address)}</p>
          <p class="family__kinhmoi">Kính mời!</p>
          <button type="button" class="family__map-btn" data-jump-side="bride">
            ${ICONS.mapPin}
            <span>Bản đồ</span>
          </button>
        </article>
      </div>

      ${featuredPhoto ? `
        <button type="button" class="family__spotlight tilt-card" id="btn-spotlight-photo" aria-label="Phóng to ảnh cưới ${escapeHtml(heroPhotoAlt)}">
          <img
            class="family__spotlight-img"
            src="${sanitizeUrl(featuredPhoto)}"
            alt="${escapeHtml(heroPhotoAlt)}"
            loading="eager"
          >
        </button>
      ` : ''}

      <div class="vip-card-action">
        <button type="button" class="btn btn--vip" id="btn-download-vip">
          ${ICONS.download}
          <span>${guestName ? `Lưu Thiệp Mời Của ${escapeHtml(guestName)}` : 'Lưu Tấm Thiệp Mời Về Máy'}</span>
        </button>
      </div>
    </section>
  `;
}

/**
 * Tờ lịch tháng cưới mini khoanh trái tim ngày Tiệc mừng (20) & Lễ Thành Hôn (21)
 */
function renderWeddingCalendar(config) {
  const { event } = config;
  const parts = String(event.date || '2027-02-20').split('-').map(Number);
  const year = parts[0] || 2027;
  const month = parts[1] || 2;
  const startDay = parts[2] || 20;

  const endParts = String(event.endDate || event.date).split('-').map(Number);
  const endDay = (endParts[0] === year && endParts[1] === month) ? endParts[2] : startDay;

  const firstWeekday = new Date(year, month - 1, 1).getDay(); // 0 = CN, 1 = T2 ...
  const offset = firstWeekday === 0 ? 6 : firstWeekday - 1;
  const daysInMonth = new Date(year, month, 0).getDate();

  const cells = [];
  for (let i = 0; i < offset; i++) {
    cells.push('<span class="wedding-calendar__day wedding-calendar__day--empty"></span>');
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const isParty = d === startDay && startDay !== endDay;
    const isCeremony = d === endDay;
    if (isParty || isCeremony) {
      const mod = isParty ? ' wedding-calendar__day--party' : '';
      const label = isParty ? `Ngày ${d} — Tiệc mừng` : `Ngày ${d} — Lễ Thành Hôn`;
      cells.push(`
        <span class="wedding-calendar__day wedding-calendar__day--heart${mod}" aria-label="${label}" title="${label}">
          <span class="wedding-calendar__heart-bg">${ICONS.heartFill}</span>
          ${d}
        </span>
      `);
    } else {
      cells.push(`<span class="wedding-calendar__day">${d}</span>`);
    }
  }

  return `
    <div class="wedding-calendar reveal" aria-label="Lịch Tháng ${month} năm ${year}">
      <div class="wedding-calendar__head">
        <span class="wedding-calendar__songhy">${ICONS.songHy}</span>
        <p class="wedding-calendar__month">Tháng ${String(month).padStart(2, '0')} • ${year}</p>
      </div>
      <p class="wedding-calendar__lunar">Tức ${escapeHtml(event.dateLunar)}</p>

      <div class="wedding-calendar__weekdays" aria-hidden="true">
        <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
      </div>
      <div class="wedding-calendar__days">
        ${cells.join('')}
      </div>

      <div class="wedding-calendar__legend">
        <span class="wedding-calendar__legend-dot"><i>♥</i> ${String(startDay).padStart(2, '0')}/${String(month).padStart(2, '0')} Tiệc mừng</span>
        ${endDay !== startDay ? `<span class="wedding-calendar__legend-dot"><i>♥</i> ${String(endDay).padStart(2, '0')}/${String(month).padStart(2, '0')} Lễ Thành Hôn</span>` : ''}
      </div>
    </div>
  `;
}

/**
 * Thông Tin Tiệc Cưới — Lịch Tháng khoanh tim + Tư Gia 2 Nhà (chuyển tab) + Bản đồ ghim riêng
 */
function renderEventSection(config) {
  const { event } = config;
  const v = event.venues.groom;

  return `
    <section class="event section reveal" id="event">
      ${renderSectionHeading('Thông Tin Tiệc Cưới')}
      ${renderWeddingCalendar(config)}

      <div class="event__card">
        <div class="event__tabs" role="tablist" aria-label="Chọn địa điểm tổ chức theo nhà">
          <button type="button" class="event__tab active" role="tab" aria-selected="true" data-event-side="groom">
            Nhà Trai
          </button>
          <button type="button" class="event__tab" role="tab" aria-selected="false" data-event-side="bride">
            Nhà Gái
          </button>
        </div>

        <div class="event__split">
          <div class="event__info">
            <p class="event__ceremony-tag" id="event-ceremony-tag">${escapeHtml(v.ceremonyTitle)}</p>

            <div class="event__plaque-row">
              <div class="event__date-plaque">
                <p class="event__plaque-day">Thứ 7 – CN</p>
                <p class="event__plaque-num">20–21.02</p>
                <p class="event__plaque-year">2027</p>
              </div>

              <div class="event__meta-list" style="margin-bottom:0;">
                <div class="event__meta-row">
                  <span class="event__meta-icon" aria-hidden="true">${ICONS.clock}</span>
                  <div>
                    <p class="event__meta-main" id="event-schedule-line">${escapeHtml(v.partyTime)} (${escapeHtml(v.partyLabel)})</p>
                    <p class="event__meta-sub" id="event-ceremony-line">${escapeHtml(v.ceremonyTime)} — ${escapeHtml(v.ceremonyLabel)}</p>
                  </div>
                </div>

                <div class="event__meta-row">
                  <span class="event__meta-icon" aria-hidden="true">${ICONS.mapPin}</span>
                  <div>
                    <p class="event__meta-main" id="event-venue-name">${escapeHtml(v.name)}</p>
                    <p class="event__meta-sub" id="event-venue-address">${escapeHtml(v.address)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="event__buttons">
              <a href="${sanitizeUrl(v.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--burgundy" id="event-maps-link">
                ${ICONS.mapPin}
                <span id="event-maps-btn-text">Chỉ đường Nhà Trai</span>
              </a>
              <button type="button" class="btn btn--cream" id="btn-add-calendar">
                ${ICONS.calendar}
                <span>Thêm vào Lịch</span>
              </button>
            </div>
          </div>

          <div class="event__map-wrap">
            <iframe
              id="event-map-frame"
              class="event__map-frame"
              src="${sanitizeUrl(v.mapEmbedUrl)}"
              title="Bản đồ chỉ đường ${escapeHtml(v.name)}"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
            <div class="event__map-pin-label" id="event-map-pin-label">
              ${ICONS.mapPin}
              <span>Ghim tọa độ ${escapeHtml(v.sideLabel)}: ${escapeHtml(v.address)}</span>
            </div>
          </div>
        </div>
      </div>

      <p class="modern-script-note" aria-hidden="true">Love forever ♡</p>
    </section>
  `;
}

/**
 * Chuyện Tình Yêu — Sân khấu 3D Đôi Nhẫn Cưới xoay theo cuộn & tay + 4 mốc kỷ niệm
 */
function renderStoryTimeline(config) {
  const ribbonNodes = config.story.map((item, idx) => {
    const iconSvg = ICONS[item.icon] || ICONS.heart;
    const yearMatch = String(item.date).match(/\d{4}/);
    const year = yearMatch ? yearMatch[0] : '';
    return `
      <button type="button" class="story-ribbon__node${idx === 0 ? ' active' : ''}" data-ribbon-chapter="${idx}" aria-label="${escapeHtml(item.date)} - ${escapeHtml(item.title)}">
        <span class="story-ribbon__dot">${iconSvg}</span>
        <span class="story-ribbon__year">${escapeHtml(year)}</span>
        <span class="story-ribbon__label">${escapeHtml(item.title)}</span>
      </button>
    `;
  }).join('');

  const items = config.story.map((item, idx) => {
    const iconSvg = ICONS[item.icon] || ICONS.heart;
    return `
      <article class="timeline__item reveal" data-chapter="${idx}">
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
    <section class="story section reveal" id="story">
      ${renderSectionHeading('Hành Trình Tình Yêu')}

      <div class="story-ribbon" role="tablist" aria-label="4 mốc hành trình tình yêu">
        ${ribbonNodes}
      </div>

      <div class="story-mood-wrap">
        <span class="story-mood-pill" id="story-mood-pill">02/12/2022 • Tuyết đầu đông — Gặp Ánh Tuyết</span>
      </div>

      <div class="rings-stage" id="rings-stage">
        <div class="rings-stage__canvas-wrap" id="rings-canvas-wrap" aria-label="Đôi nhẫn cưới 3D tương tác xoay 360 độ"></div>
        <div class="rings-stage__footer">
          <span class="rings-stage__label">Tín vật trăm năm — ${escapeHtml(config.couple.groom.shortName)} &amp; ${escapeHtml(config.couple.bride.shortName)}</span>
          <span class="rings-stage__hint">Vuốt xoay 360°</span>
        </div>
      </div>

      <div class="timeline">
        ${items}
      </div>
    </section>
  `;
}

/**
 * Album Ảnh Cưới — Băng chuyền lật ảnh 3D Coverflow (mặc định gọn đẹp) + chuyển xem Dạng lưới
 */
function renderGallerySection(config) {
  const total = config.gallery.length;
  const firstAlt = config.gallery[0]?.alt || '';

  const coverflowCards = config.gallery.map((item, index) => {
    const safeGrad = sanitizeGradient(item.placeholderGradient);
    const mediaHtml = item.src
      ? `<img class="gallery__img" src="${sanitizeUrl(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async" data-fallback-grad="${escapeHtml(safeGrad)}">`
      : `<div class="gallery__placeholder" style="background: ${safeGrad}">${escapeHtml(item.alt)}</div>`;

    return `
      <button type="button" class="coverflow__card" data-cf-index="${index}" data-offset="hidden" aria-label="Ảnh ${index + 1}: ${escapeHtml(item.alt)}">
        ${mediaHtml}
        <span class="gallery__caption">${escapeHtml(item.alt)}</span>
      </button>
    `;
  }).join('');

  const thumbs = config.gallery.map((item, index) => `
    <button type="button" class="coverflow__thumb${index === 0 ? ' active' : ''}" data-cf-thumb="${index}" aria-label="Chọn ảnh ${index + 1}">
      <img src="${sanitizeUrl(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy">
    </button>
  `).join('');

  const gridItems = config.gallery.map((item, index) => {
    const classes = ['gallery__item', 'tilt-card'];
    if (index === 0) classes.push('gallery__item--lead');
    if (total === 7 && (index === 1 || index === 5)) classes.push('gallery__item--tall-match');
    if (total === 7 && index === 6) classes.push('gallery__item--tail');

    const safeGrad = sanitizeGradient(item.placeholderGradient);
    const mediaHtml = item.src
      ? `<img class="gallery__img" src="${sanitizeUrl(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async" data-fallback-grad="${escapeHtml(safeGrad)}">`
      : `<div class="gallery__placeholder" style="background: ${safeGrad}">${escapeHtml(item.alt)}</div>`;

    return `
      <button type="button" class="${classes.join(' ')}" data-index="${index}" aria-label="Phóng to ảnh: ${escapeHtml(item.alt)}">
        ${mediaHtml}
        <span class="gallery__caption">${escapeHtml(item.alt)}</span>
      </button>
    `;
  }).join('');

  return `
    <section class="gallery section reveal" id="gallery">
      ${renderSectionHeading('Album Ảnh Cưới')}

      <div class="gallery__toolbar" role="tablist" aria-label="Chế độ xem album ảnh">
        <button type="button" class="gallery__mode-btn active" role="tab" aria-selected="true" data-gallery-mode="coverflow">Lật ảnh 3D</button>
        <button type="button" class="gallery__mode-btn" role="tab" aria-selected="false" data-gallery-mode="grid">Xem dạng lưới</button>
      </div>

      <div class="coverflow" id="gallery-coverflow">
        <div class="coverflow__stage" id="coverflow-stage">
          ${coverflowCards}
          <button type="button" class="coverflow__nav coverflow__nav--prev" id="cf-prev" aria-label="Ảnh trước">‹</button>
          <button type="button" class="coverflow__nav coverflow__nav--next" id="cf-next" aria-label="Ảnh tiếp theo">›</button>
        </div>

        <div class="coverflow__meta">
          <span id="cf-caption">${escapeHtml(firstAlt)}</span>
          <span class="coverflow__count" id="cf-count">1 / ${total}</span>
        </div>

        <div class="coverflow__thumbs" id="cf-thumbs">
          ${thumbs}
        </div>
      </div>

      <div class="gallery__grid" id="gallery-grid" hidden>
        ${gridItems}
      </div>
    </section>
  `;
}

/**
 * Xác Nhận Tham Dự (RSVP + Sổ Lưu Bút) & Hộp Mừng Cưới trực tiếp (2 cột trên Desktop)
 */
function renderRSVPAndGiftSection(config, guestName) {
  const { groom, bride } = config.bank;
  const { couple } = config;

  const renderBankPanel = (info, side) => {
    const qrSrc = getBankQrUrl(info);
    const fallbackSrc = sanitizeUrl(info.qrImage);
    return `
      <div id="inline-gift-${side}" ${side === 'bride' ? 'hidden' : ''}>
        <button type="button" class="gift-qr-btn" data-zoom-qr="${side}" aria-label="Phóng to mã QR ${escapeHtml(info.bankName)}">
          <img src="${sanitizeUrl(qrSrc)}" data-fallback-qr="${fallbackSrc}" alt="Mã QR chuyển khoản ${escapeHtml(info.bankName)}">
        </button>
        <p class="gift-bank-name">${escapeHtml(info.bankName)}</p>
        <p class="gift-account-number">${escapeHtml(info.accountNumber)}</p>
        <p class="gift-account-holder">${escapeHtml(info.accountHolder)}</p>
        <button type="button" class="btn btn--burgundy gift-copy-btn" data-account="${escapeHtml(info.accountNumber)}">
          ${ICONS.copy}
          <span>Sao chép STK</span>
        </button>
      </div>
    `;
  };

  return `
    <section class="section reveal" id="rsvp">
      <div class="rsvp-gift-grid">
        <!-- Cột trái: Form RSVP & Sổ lưu bút -->
        <div class="panel-card">
          <h2 class="panel-card__title">Xác Nhận Tham Dự</h2>

          <form id="rsvp-form" novalidate>
            <div class="form-group" id="fg-name">
              <div class="input-wrap">
                <span class="input-wrap__icon" aria-hidden="true">${ICONS.user}</span>
                <input type="text" id="rsvp-name" autocomplete="name" value="${escapeHtml(guestName || '')}" placeholder="Họ và tên của bạn" required aria-label="Họ và tên">
              </div>
              <p class="error-msg">Vui lòng nhập họ và tên của bạn.</p>
            </div>

            <div class="form-group">
              <div class="radio-group" role="radiogroup" aria-label="Trạng thái tham dự">
                <div class="radio-option">
                  <input type="radio" id="rsvp-attend" name="rsvp-status" value="attending" checked>
                  <label for="rsvp-attend">Có tham dự</label>
                </div>
                <div class="radio-option">
                  <input type="radio" id="rsvp-decline" name="rsvp-status" value="declined">
                  <label for="rsvp-decline">Xin phép vắng</label>
                </div>
              </div>
            </div>

            <div class="form-group" id="fg-guests">
              <div class="input-wrap">
                <span class="input-wrap__icon" aria-hidden="true">${ICONS.users}</span>
                <input type="number" id="rsvp-guests" min="1" max="10" value="1" inputmode="numeric" placeholder="Số người đi cùng (1–10)" aria-label="Số người đi cùng">
              </div>
              <p class="error-msg">Số người tham dự phải từ 1 đến 10.</p>
            </div>

            <div class="form-group">
              <div class="input-wrap input-wrap--textarea">
                <span class="input-wrap__icon" aria-hidden="true">${ICONS.message}</span>
                <textarea id="rsvp-wishes" placeholder="Gửi lời chúc tới ${escapeHtml(couple.groom.shortName)} &amp; ${escapeHtml(couple.bride.shortName)}..." aria-label="Lời chúc"></textarea>
              </div>
            </div>

            <!-- Ký tên hoặc vẽ trái tim bằng mực vàng ngay trên màn hình -->
            <div class="sig-pad">
              <div class="sig-pad__head">
                <span class="sig-pad__label">Ký tên lưu niệm / vẽ trái tim (tùy chọn)</span>
                <div class="sig-pad__tools">
                  <button type="button" class="sig-ink-btn sig-ink-btn--gold active" data-ink="#B38B4D" aria-label="Mực vàng đồng"></button>
                  <button type="button" class="sig-ink-btn sig-ink-btn--burgundy" data-ink="#7A1822" aria-label="Mực đỏ nhung"></button>
                  <button type="button" class="sig-clear-btn" id="sig-clear">Xóa</button>
                </div>
              </div>
              <canvas class="sig-pad__canvas" id="signature-pad" aria-label="Khung ký tên bằng tay"></canvas>
            </div>

            <button type="submit" class="btn btn--burgundy rsvp__submit" id="rsvp-submit">
              ${ICONS.send}
              <span>Gửi xác nhận &amp; Thả đèn chúc phúc</span>
            </button>
          </form>
        </div>

        <!-- Cột phải: Hộp Mừng Cưới trực tiếp -->
        <div class="panel-card gift-inline" id="gift">
          <h2 class="panel-card__title">Hộp Mừng Cưới</h2>

          <div class="gift-tabs" role="tablist" aria-label="Chọn tài khoản mừng cưới">
            <button type="button" class="gift-tab active" role="tab" aria-selected="true" data-gift-side="groom">Nhà Trai</button>
            <button type="button" class="gift-tab" role="tab" aria-selected="false" data-gift-side="bride">Nhà Gái</button>
          </div>

          ${renderBankPanel(groom, 'groom')}
          ${renderBankPanel(bride, 'bride')}

          <p class="gift-note">Chạm vào mã QR để phóng to • Cảm ơn tình cảm của bạn!</p>
        </div>
      </div>

      <!-- Dải Sổ Lưu Bút tách riêng ngay dưới để 2 thẻ RSVP & Hộp Mừng Cưới cao bằng nhau -->
      <p class="modern-script-note" aria-hidden="true">See you at our wedding ♡</p>
      <div class="wishes-panel" id="wishes-wall">
        <div class="wishes-wall__head">
          <p class="wishes-wall__title">Sổ Lưu Bút &amp; Chữ Ký Khách Mời</p>
          <button type="button" class="lantern-trigger-btn" id="btn-launch-lantern">
            ${ICONS.lantern}
            <span>Thả đèn hoa đăng</span>
          </button>
        </div>
        <div class="wishes-list" id="wishes-list"></div>
      </div>
    </section>
  `;
}

/**
 * Footer dải lụa đỏ nhung uốn lượn & hoa hồng
 */
function renderFooter(config) {
  const names = `${escapeHtml(config.couple.groom.shortName)} &amp; ${escapeHtml(config.couple.bride.shortName)}`;
  return `
    <footer class="footer" id="footer">
      <svg class="footer__silk-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,0 L1440,0 L1440,36 C1120,88 760,8 380,62 C190,88 70,64 0,44 Z" fill="#F5E5DC"/>
        <path d="M0,44 C70,64 190,88 380,62 C760,8 1120,88 1440,36" fill="none" stroke="#D9B67C" stroke-width="2.2" opacity="0.65"/>
      </svg>
      <span class="modern-floral modern-floral--footer-left" aria-hidden="true">${ICONS.roseCluster}</span>
      <span class="modern-floral modern-floral--footer-right" aria-hidden="true">${ICONS.roseCluster}</span>
      <p class="footer__thankyou">Cảm ơn bạn đã đến chung vui cùng chúng tôi!</p>
      <div class="footer__couple-row">
        <span class="footer__monogram">${names}</span>
      </div>
    </footer>
  `;
}

/**
 * Thanh điều hướng dưới cùng trên điện thoại (giống mockup)
 */
function renderMobileDock() {
  return `
    <nav class="mobile-dock" id="mobile-dock" aria-label="Điều hướng nhanh">
      <a href="#hero" class="mobile-dock__item active" data-dock-target="hero">
        ${ICONS.home}
        <span>Trang chủ</span>
      </a>
      <a href="#event" class="mobile-dock__item" data-dock-target="event">
        ${ICONS.mapPin}
        <span>Địa điểm</span>
      </a>
      <a href="#gallery" class="mobile-dock__item" data-dock-target="gallery">
        ${ICONS.gallery}
        <span>Album</span>
      </a>
      <a href="#rsvp" class="mobile-dock__item" data-dock-target="rsvp">
        ${ICONS.checkCircle}
        <span>Xác nhận</span>
      </a>
      <a href="#gift" class="mobile-dock__item" data-dock-target="gift">
        ${ICONS.gift}
        <span>Mừng cưới</span>
      </a>
    </nav>
  `;
}

/**
 * Modal phóng to mã QR khi bấm vào QR
 */
function renderGiftModal(config) {
  const g = config.bank.groom;
  return `
    <div class="gift-modal" id="gift-modal" role="dialog" aria-modal="true" aria-label="Mã QR mừng cưới phóng to">
      <div class="gift-modal__card">
        <button type="button" class="gift-modal__close" id="gift-modal-close" aria-label="Đóng">${ICONS.close}</button>
        <div class="gift-modal__qr">
          <img id="gift-modal-img" src="${sanitizeUrl(getBankQrUrl(g))}" alt="Mã QR phóng to">
        </div>
        <p class="gift-bank-name" id="gift-modal-bank">${escapeHtml(g.bankName)}</p>
        <p class="gift-account-number" id="gift-modal-acc">${escapeHtml(g.accountNumber)}</p>
        <p class="gift-account-holder" id="gift-modal-holder">${escapeHtml(g.accountHolder)}</p>
        <button type="button" class="btn btn--burgundy gift-copy-btn" id="gift-modal-copy" data-account="${escapeHtml(g.accountNumber)}">
          ${ICONS.copy}
          <span>Sao chép STK</span>
        </button>
      </div>
    </div>
  `;
}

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


/* ============================================================
   4. THREE.JS 3D ENGINE — CÁNH HOA HỒNG NHUNG & ÁNH TUYẾT VÀNG
   - 3D curved rose petals bằng InstancedMesh (1 draw call, mượt 60 FPS)
   - Bụi ánh tuyết vàng champagne tinh tế giữ dấu ấn tên cô dâu "Ánh Tuyết"
   - Bung cánh hoa & ánh vàng khi bấm "Mở Thiệp"
   ============================================================ */

let threeScene = null;
let threeCamera = null;
let threeRenderer = null;
let threeClock = null;
let shimmerPoints = null;
let snowLayerPoints = null;
let petalMesh = null;
let petalData = [];
let petalDummy = null;
let burstPoints = null;
let burstVelocities = null;
let burstLife = 0;

// Trạng thái 4 mùa Scrollytelling 3D (chuyển mượt theo cuộn qua 4 mốc chuyện tình yêu)
let activeWeatherChapter = 3; // 0: tuyết đông, 1: đom đóm, 2: cầu hôn kim cương, 3: hoa hồng thành hôn
let targetSnowOpacity = 0;
let targetPetalOpacity = 0.78;
let targetShimmerDirY = -1;
let audioReactiveLevel = 0;

let pointerX = 0;
let pointerY = 0;
let targetPointerX = 0;
let targetPointerY = 0;
let currentScrollY = 0;
let targetScrollY = 0;
let isRendering = true;
let animationFrameId = null;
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

function createBokehTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 250, 238, 1)');
  grad.addColorStop(0.35, 'rgba(220, 191, 142, 0.8)');
  grad.addColorStop(0.75, 'rgba(179, 139, 77, 0.22)');
  grad.addColorStop(1, 'rgba(179, 139, 77, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Texture bông tuyết 6 cánh tinh thể dùng cho Chương 1 (02/12/2022 — Tuyết đầu đông Ánh Tuyết)
 */
function createSnowflakeCrystalTexture() {
  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  const r = size * 0.4;

  const halo = ctx.createRadialGradient(c, c, 0, c, c, r * 1.15);
  halo.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
  halo.addColorStop(0.5, 'rgba(232, 242, 252, 0.22)');
  halo.addColorStop(1, 'rgba(232, 242, 252, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  ctx.save();
  ctx.translate(c, c);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.stroke();

    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(-r * 0.2, -r * 0.75);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(r * 0.2, -r * 0.75);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createPetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.13, 0.07, 0.16, 0.24, 0.05, 0.34);
  shape.bezierCurveTo(0.01, 0.37, -0.01, 0.37, -0.05, 0.34);
  shape.bezierCurveTo(-0.16, 0.24, -0.13, 0.07, 0, 0);

  const geometry = new THREE.ShapeGeometry(shape, 6);
  geometry.center();
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, (x * x * 1.9) + (y * y * 0.75));
  }
  geometry.computeVertexNormals();
  return geometry;
}

function initThreeJS() {
  if (!isWebGLAvailable() || typeof THREE === 'undefined') return;

  threeScene = new THREE.Scene();
  threeClock = new THREE.Clock();

  threeCamera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
  threeCamera.position.set(0, 0, 10);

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

  const ambient = new THREE.AmbientLight(0xfff4e6, 0.92);
  const dir = new THREE.DirectionalLight(0xffe1c2, 0.85);
  dir.position.set(4, 8, 6);
  threeScene.add(ambient, dir);

  createShimmerParticles();
  createWinterSnowLayer();
  createRosePetals();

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

function createShimmerParticles() {
  const count = isMobileDevice() ? 55 : 120;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 18;
    positions[i3 + 1] = (Math.random() - 0.5) * 18;
    positions[i3 + 2] = (Math.random() - 0.5) * 5 - 1;

    velocities[i3] = (Math.random() - 0.5) * 0.14;
    velocities[i3 + 1] = -(0.12 + Math.random() * 0.18);
    velocities[i3 + 2] = (Math.random() - 0.5) * 0.04;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: new THREE.Color('#C59B56'),
    map: createBokehTexture(),
    size: isMobileDevice() ? 0.18 : 0.22,
    transparent: true,
    opacity: 0.42,
    blending: THREE.NormalBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });

  shimmerPoints = new THREE.Points(geometry, material);
  shimmerPoints.userData.velocities = velocities;
  threeScene.add(shimmerPoints);
}

/**
 * Lớp tinh thể tuyết 6 cánh (hiện lên mượt khi cuộn qua mốc đầu đông 02/12/2022)
 */
function createWinterSnowLayer() {
  const count = isMobileDevice() ? 42 : 90;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 18;
    positions[i3 + 1] = (Math.random() - 0.5) * 18;
    positions[i3 + 2] = (Math.random() - 0.5) * 5 - 0.6;

    velocities[i3] = (Math.random() - 0.5) * 0.2;
    velocities[i3 + 1] = -(0.28 + Math.random() * 0.34);
    velocities[i3 + 2] = 0;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: new THREE.Color('#95AEC8'),
    map: createSnowflakeCrystalTexture(),
    size: isMobileDevice() ? 0.34 : 0.42,
    transparent: true,
    opacity: 0,
    blending: THREE.NormalBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });

  snowLayerPoints = new THREE.Points(geometry, material);
  snowLayerPoints.userData.velocities = velocities;
  threeScene.add(snowLayerPoints);
}

function setStoryWeatherMood(chapterIdx) {
  activeWeatherChapter = chapterIdx;
  const pill = document.getElementById('story-mood-pill');
  const isSongHy = activeStyleMode === 'songhy';

  if (chapterIdx === 0) {
    // 02/12/2022: Tuyết đầu đông — gắn tên Ánh Tuyết
    targetSnowOpacity = isSongHy ? 0.9 : 0.78;
    targetPetalOpacity = 0.14;
    targetShimmerDirY = -1;
    if (snowLayerPoints) snowLayerPoints.material.color.set(isSongHy ? '#F2F7FC' : '#7F9AB8');
    if (pill) pill.textContent = '02/12/2022 • Tuyết đầu đông — Gặp Ánh Tuyết';
  } else if (chapterIdx === 1) {
    // 14/08/2024: Đom đóm ánh vàng bay lên ấm áp
    targetSnowOpacity = 0;
    targetPetalOpacity = 0.22;
    targetShimmerDirY = 1.45;
    if (shimmerPoints) shimmerPoints.material.color.set('#F5C85B');
    if (pill) pill.textContent = '14/08/2024 • Đom đóm ánh vàng — Đồng ý yêu';
  } else if (chapterIdx === 2) {
    // 02/12/2026: Cầu hôn — ánh sáng kim cương & tuyết nhẹ
    targetSnowOpacity = 0.32;
    targetPetalOpacity = 0.32;
    targetShimmerDirY = 0.6;
    if (shimmerPoints) shimmerPoints.material.color.set('#FCE2A6');
    if (pill) pill.textContent = '02/12/2026 • Kim cương tỏa sáng — Lời cầu hôn';
  } else {
    // 20–21/02/2027: Thành hôn — hoa hồng nhung đỏ rực rỡ
    targetSnowOpacity = 0;
    targetPetalOpacity = 0.78;
    targetShimmerDirY = -1;
    if (shimmerPoints) shimmerPoints.material.color.set(isSongHy ? '#F6DFA4' : '#C59B56');
    if (pill) pill.textContent = '20–21/02/2027 • Hoa hồng nhung — Lễ Thành Hôn';
  }
}

function createRosePetals() {
  const count = isMobileDevice() ? 16 : 32;
  const geometry = createPetalGeometry();
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.52,
    metalness: 0.08,
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
  });

  petalMesh = new THREE.InstancedMesh(geometry, material, count);
  petalMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  petalDummy = new THREE.Object3D();

  // Sắc cánh hoa hồng nhung đỏ rượu vang + hoa hồng phấn kem
  const palette = [
    new THREE.Color('#8E1C28'),
    new THREE.Color('#A92836'),
    new THREE.Color('#6F131D'),
    new THREE.Color('#C9646B'),
  ];

  petalData = [];
  for (let i = 0; i < count; i++) {
    // Ưu tiên rơi nhẹ dọc 2 biên trái/phải để không che chữ giữa màn hình
    const sideBias = (i % 2 === 0 ? -1 : 1) * (3.2 + Math.random() * 5.8);
    const p = {
      x: isMobileDevice() ? (Math.random() - 0.5) * 14 : sideBias,
      y: (Math.random() - 0.5) * 18,
      z: (Math.random() - 0.5) * 5 - 1,
      rx: Math.random() * Math.PI * 2,
      ry: Math.random() * Math.PI * 2,
      rz: Math.random() * Math.PI * 2,
      vrx: (Math.random() - 0.5) * 0.9,
      vry: (Math.random() - 0.5) * 1.1,
      vrz: (Math.random() - 0.5) * 0.7,
      fallSpeed: 0.34 + Math.random() * 0.36,
      swayAmp: 0.32 + Math.random() * 0.42,
      swayFreq: 0.45 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      scale: 0.62 + Math.random() * 0.58,
    };
    petalData.push(p);

    petalDummy.position.set(p.x, p.y, p.z);
    petalDummy.rotation.set(p.rx, p.ry, p.rz);
    petalDummy.scale.setScalar(p.scale);
    petalDummy.updateMatrix();
    petalMesh.setMatrixAt(i, petalDummy.matrix);
    petalMesh.setColorAt(i, palette[i % palette.length]);
  }

  petalMesh.instanceMatrix.needsUpdate = true;
  if (petalMesh.instanceColor) petalMesh.instanceColor.needsUpdate = true;
  threeScene.add(petalMesh);
}

function triggerOpenBurst(intensity = 1) {
  if (!threeScene || prefersReducedMotion()) return;
  if (burstPoints) {
    threeScene.remove(burstPoints);
    burstPoints.geometry.dispose();
    burstPoints.material.dispose();
  }

  const baseCount = isMobileDevice() ? 38 : 74;
  const count = Math.round(baseCount * intensity);
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  burstVelocities = new Float32Array(count * 3);
  const startY = threeCamera ? threeCamera.position.y + 0.6 : 0.6;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 0.6;
    positions[i3 + 1] = startY;
    positions[i3 + 2] = 0.8;

    const angle = Math.random() * Math.PI * 2;
    const speed = (2.0 + Math.random() * 4.2) * (0.85 + intensity * 0.25);
    burstVelocities[i3] = Math.cos(angle) * speed;
    burstVelocities[i3 + 1] = Math.sin(angle) * speed + (intensity > 1 ? 1.4 : 0);
    burstVelocities[i3 + 2] = (Math.random() - 0.3) * 2.4;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: new THREE.Color('#E3C388'),
    map: createBokehTexture(),
    size: intensity > 1 ? 0.42 : 0.36,
    transparent: true,
    opacity: 0.98,
    blending: THREE.NormalBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });

  burstPoints = new THREE.Points(geometry, material);
  burstLife = 1.15;
  threeScene.add(burstPoints);
}

function animateThree() {
  if (!isRendering || !threeRenderer || !threeScene || !threeCamera) return;
  animationFrameId = requestAnimationFrame(animateThree);

  const dt = Math.min(threeClock.getDelta(), 0.05);
  elapsedAccum += dt;
  sampleAudioReactive(dt);

  const smoothFactor = 1 - Math.exp(-5 * dt);
  pointerX = lerp(pointerX, targetPointerX, smoothFactor);
  pointerY = lerp(pointerY, targetPointerY, smoothFactor);
  currentScrollY = lerp(currentScrollY, targetScrollY, 1 - Math.exp(-7 * dt));

  const cameraY = -(currentScrollY * 0.002);
  threeCamera.position.y = cameraY;
  threeCamera.position.x = pointerX * 0.28;
  threeCamera.lookAt(0, cameraY + pointerY * 0.12, 0);

  // Chuyển đổi mượt cường độ 4 mùa 3D (Tuyết <-> Đom đóm <-> Hoa hồng)
  if (snowLayerPoints) {
    snowLayerPoints.material.opacity = lerp(snowLayerPoints.material.opacity, targetSnowOpacity, dt * 2.6);
    if (snowLayerPoints.material.opacity > 0.01) {
      const sArr = snowLayerPoints.geometry.attributes.position.array;
      const sVel = snowLayerPoints.userData.velocities;
      const sCount = sArr.length / 3;
      const halfSpanY = 10;
      for (let i = 0; i < sCount; i++) {
        const i3 = i * 3;
        sArr[i3] += (sVel[i3] + Math.sin(elapsedAccum * 0.8 + i) * 0.16) * dt;
        sArr[i3 + 1] += sVel[i3 + 1] * dt;
        if (sArr[i3] > 9.5) sArr[i3] = -9.5;
        if (sArr[i3] < -9.5) sArr[i3] = 9.5;
        if (sArr[i3 + 1] < cameraY - halfSpanY) sArr[i3 + 1] += halfSpanY * 2;
        if (sArr[i3 + 1] > cameraY + halfSpanY) sArr[i3 + 1] -= halfSpanY * 2;
      }
      snowLayerPoints.geometry.attributes.position.needsUpdate = true;
    }
  }

  if (shimmerPoints) {
    const posArr = shimmerPoints.geometry.attributes.position.array;
    const velArr = shimmerPoints.userData.velocities;
    const count = posArr.length / 3;
    const halfSpanY = 10;

    // Nhịp thở ánh sáng thật theo tiếng đàn Piano & Cello
    const baseSize = isMobileDevice() ? 0.18 : 0.22;
    shimmerPoints.material.size = baseSize + audioReactiveLevel * 0.12;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      posArr[i3] += (velArr[i3] + Math.sin(elapsedAccum * 0.65 + i) * 0.08 + pointerX * 0.07) * dt;
      posArr[i3 + 1] += Math.abs(velArr[i3 + 1]) * targetShimmerDirY * dt;
      posArr[i3 + 2] += velArr[i3 + 2] * dt;

      if (posArr[i3] > 9.5) posArr[i3] = -9.5;
      if (posArr[i3] < -9.5) posArr[i3] = 9.5;
      if (posArr[i3 + 1] > cameraY + halfSpanY) posArr[i3 + 1] -= halfSpanY * 2;
      if (posArr[i3 + 1] < cameraY - halfSpanY) posArr[i3 + 1] += halfSpanY * 2;
    }
    shimmerPoints.geometry.attributes.position.needsUpdate = true;
  }

  if (petalMesh && petalMesh.material) {
    petalMesh.material.opacity = lerp(petalMesh.material.opacity, targetPetalOpacity, dt * 2.4);
  }

  if (burstPoints && burstLife > 0) {
    burstLife -= dt * 0.95;
    const posArr = burstPoints.geometry.attributes.position.array;
    const count = posArr.length / 3;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      posArr[i3] += burstVelocities[i3] * dt;
      posArr[i3 + 1] += burstVelocities[i3 + 1] * dt;
      posArr[i3 + 2] += burstVelocities[i3 + 2] * dt;
      burstVelocities[i3] *= 0.95;
      burstVelocities[i3 + 1] *= 0.95;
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

  if (petalMesh && petalData.length) {
    const halfSpanY = 10;
    for (let i = 0; i < petalData.length; i++) {
      const p = petalData[i];
      p.y -= p.fallSpeed * dt;
      p.x += (Math.sin(elapsedAccum * p.swayFreq + p.phase) * p.swayAmp + pointerX * 0.1) * dt;
      p.rx += p.vrx * dt;
      p.ry += p.vry * dt;
      p.rz += p.vrz * dt;

      if (p.y < cameraY - halfSpanY) {
        p.y = cameraY + halfSpanY + Math.random() * 2;
      } else if (p.y > cameraY + halfSpanY + 3) {
        p.y = cameraY - halfSpanY + Math.random() * 2;
      }

      if (p.x > 10) p.x = -10;
      if (p.x < -10) p.x = 10;

      petalDummy.position.set(p.x, p.y, p.z);
      petalDummy.rotation.set(p.rx, p.ry, p.rz);
      petalDummy.scale.setScalar(p.scale);
      petalDummy.updateMatrix();
      petalMesh.setMatrixAt(i, petalDummy.matrix);
    }
    petalMesh.instanceMatrix.needsUpdate = true;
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
    pauseRingsRender();
  } else if (!prefersReducedMotion()) {
    isRendering = true;
    threeClock.getDelta();
    animateThree();
    resumeRingsRenderIfVisible();
  }
}

/* ============================================================
   4B. THREE.JS 3D WEDDING RINGS SHOWCASE
   - Đôi nhẫn vàng champagne 18k + kim cương cắt giác lấp lánh
   - Environment map studio vẽ procedural (phản chiếu ánh kim cực thật, 0KB tải ngoài)
   - Xoay & lồng vào nhau mượt theo tiến độ cuộn trang + vuốt tay 360°
   - Tự tạm dừng GPU khi cuộn ra khỏi màn hình (60 FPS, tiết kiệm pin mobile)
   ============================================================ */

let ringsRenderer = null;
let ringsScene = null;
let ringsCamera = null;
let ringsClock = null;
let ringsGroup = null;
let groomRingMesh = null;
let brideRingGroup = null;
let diamondGlint = null;
let ringsVisible = false;
let ringsFrameId = null;

let ringsScrollProgress = 0.5;
let ringsSmoothProgress = 0.5;
let ringsDragRotY = 0;
let ringsDragRotX = 0;
let ringsTargetDragY = 0;
let ringsTargetDragX = 0;
let ringsAutoAngle = 0;

/**
 * Tạo Studio Reflection Equirectangular Map bằng Canvas 2D cho ánh vàng kim loại thật
 */
function createStudioEnvTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  // Nền phản chiếu ấm: kem champagne trên cao, đỏ vang trầm phía dưới
  const bg = ctx.createLinearGradient(0, 0, 0, 128);
  bg.addColorStop(0, '#FFFDF8');
  bg.addColorStop(0.28, '#F6E5CB');
  bg.addColorStop(0.55, '#C49A5A');
  bg.addColorStop(0.78, '#6B242B');
  bg.addColorStop(1, '#3B1117');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 128);

  // Các dải đèn softbox studio tạo vệt bóng sắc nét trên thân nhẫn vàng
  const lights = [
    { x: 42, y: 24, rx: 32, ry: 12, color: 'rgba(255,255,255,0.98)' },
    { x: 146, y: 30, rx: 40, ry: 14, color: 'rgba(255,248,232,0.95)' },
    { x: 224, y: 42, rx: 22, ry: 10, color: 'rgba(255,238,204,0.88)' },
    { x: 94, y: 68, rx: 28, ry: 8, color: 'rgba(255,228,184,0.62)' },
  ];
  lights.forEach((l) => {
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.scale(1, l.ry / l.rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, l.rx);
    g.addColorStop(0, l.color);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, l.rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Tạo ngôi sao lấp lánh nhỏ cho mặt kim cương
 */
function createSparkleStarTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const c = size / 2;

  const glow = ctx.createRadialGradient(c, c, 0, c, c, c);
  glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
  glow.addColorStop(0.22, 'rgba(255, 248, 232, 0.8)');
  glow.addColorStop(0.55, 'rgba(240, 212, 160, 0.15)');
  glow.addColorStop(1, 'rgba(240, 212, 160, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(c, 6);
  ctx.lineTo(c, size - 6);
  ctx.moveTo(6, c);
  ctx.lineTo(size - 6, c);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Tạo BumpMap & RoughnessMap vẽ đường viền hạt bi (milgrain) và rãnh phay dọc
 * khớp chuẩn thiết kế cặp nhẫn cưới vàng thật của anh Hào & chị Tuyết
 */
function createMilgrainRingTextures() {
  const w = 512;
  const h = 128;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d');

  // Nền thân nhẫn hơi nổi giữa
  bCtx.fillStyle = '#909090';
  bCtx.fillRect(0, 0, w, h);

  // Rãnh phay sọc dọc & hoa văn cắt kim cương dọc thân giữa
  for (let x = 0; x < w; x += 16) {
    bCtx.fillStyle = (x % 32 === 0) ? '#BDBDBD' : '#727272';
    bCtx.fillRect(x, 26, 6, h - 52);
    bCtx.fillStyle = '#D8D8D8';
    bCtx.fillRect(x + 7, 32, 3, h - 64);
  }

  // Hai rãnh chìm mảnh phân tách viền bi trên/dưới
  bCtx.fillStyle = '#404040';
  bCtx.fillRect(0, 22, w, 4);
  bCtx.fillRect(0, h - 26, w, 4);

  // Hàng hạt bi milgrain tròn nổi sắc nét dọc mép trên & mép dưới
  const beadSpacing = 10;
  for (let x = beadSpacing / 2; x < w; x += beadSpacing) {
    [13, h - 13].forEach((cy) => {
      const grad = bCtx.createRadialGradient(x, cy, 0.5, x, cy, 5.2);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.65, '#C8C8C8');
      grad.addColorStop(1, '#585858');
      bCtx.fillStyle = grad;
      bCtx.beginPath();
      bCtx.arc(x, cy, 5.2, 0, Math.PI * 2);
      bCtx.fill();
    });
  }

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.ClampToEdgeWrapping;
  bumpTex.repeat.set(3, 1);
  bumpTex.needsUpdate = true;

  return bumpTex;
}

/**
 * Dựng hình học 1 chiếc nhẫn bản dẹt vát mép (flat comfort-fit band) có đính kim cương chìm quanh thân
 * giống hệt cặp nhẫn vàng thật của anh Hào & chị Tuyết
 */
function buildRealStyleWeddingRing(radius, bandWidth, bandThickness, goldMat, rimMat, diamondMat, diamondCount, addGlint) {
  const group = new THREE.Group();

  // Hình mặt cắt dẹt vát cạnh nhẹ (LatheGeometry quay tròn 360° cho profile chuẩn trang sức)
  const hw = bandWidth / 2;
  const rIn = radius - bandThickness / 2;
  const rOut = radius + bandThickness / 2;
  const bevel = Math.min(bandThickness * 0.28, 0.032);

  const profile = [
    new THREE.Vector2(rIn + bevel * 0.6, -hw),
    new THREE.Vector2(rOut - bevel, -hw),
    new THREE.Vector2(rOut, -hw + bevel),
    new THREE.Vector2(rOut, hw - bevel),
    new THREE.Vector2(rOut - bevel, hw),
    new THREE.Vector2(rIn + bevel * 0.6, hw),
    new THREE.Vector2(rIn, hw - bevel * 0.9),
    new THREE.Vector2(rIn, -hw + bevel * 0.9),
    new THREE.Vector2(rIn + bevel * 0.6, -hw),
  ];

  const bandGeo = new THREE.LatheGeometry(profile, 88);
  const bandMesh = new THREE.Mesh(bandGeo, goldMat);
  group.add(bandMesh);

  // Hai vòng chỉ vàng sáng ôm 2 mép tạo ánh phản chiếu milgrain rõ nét
  const edgeGeo = new THREE.TorusGeometry(rOut - bevel * 0.25, 0.015, 14, 72);
  const topRim = new THREE.Mesh(edgeGeo, rimMat);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = hw - bevel * 0.55;
  const botRim = new THREE.Mesh(edgeGeo, rimMat);
  botRim.rotation.x = Math.PI / 2;
  botRim.position.y = -(hw - bevel * 0.55);
  group.add(topRim, botRim);

  // Đính các viên kim cương tròn chìm (flush-set) đều quanh thân nhẫn + ổ vuông mảnh
  const stoneGeo = new THREE.OctahedronGeometry(bandWidth * 0.22, 1);
  const bezelGeo = new THREE.TorusGeometry(bandWidth * 0.22, 0.012, 10, 20);
  let mainGlint = null;

  for (let i = 0; i < diamondCount; i++) {
    const theta = (Math.PI * 2 * i) / diamondCount;
    const x = Math.cos(theta) * (rOut + 0.008);
    const z = Math.sin(theta) * (rOut + 0.008);

    const stone = new THREE.Mesh(stoneGeo, diamondMat);
    stone.position.set(x, 0, z);
    stone.scale.set(1, 1, 0.55);
    stone.lookAt(x * 2, 0, z * 2);
    group.add(stone);

    const bezel = new THREE.Mesh(bezelGeo, rimMat);
    bezel.position.set(Math.cos(theta) * (rOut + 0.003), 0, Math.sin(theta) * (rOut + 0.003));
    bezel.lookAt(x * 2, 0, z * 2);
    group.add(bezel);

    if (addGlint && i === 0) {
      const glintMat = new THREE.SpriteMaterial({
        map: createSparkleStarTexture(),
        color: 0xfffdf2,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      mainGlint = new THREE.Sprite(glintMat);
      mainGlint.position.set(Math.cos(theta) * (rOut + 0.07), 0.02, Math.sin(theta) * (rOut + 0.07));
      mainGlint.scale.set(0.36, 0.36, 1);
      group.add(mainGlint);
    }
  }

  return { group, glint: mainGlint };
}

function initWeddingRings3D() {
  const wrap = document.getElementById('rings-canvas-wrap');
  const stage = document.getElementById('rings-stage');
  if (!wrap || !stage) return;

  if (!isWebGLAvailable() || typeof THREE === 'undefined') {
    stage.style.display = 'none';
    return;
  }

  const width = wrap.clientWidth || 340;
  const height = wrap.clientHeight || 220;

  ringsScene = new THREE.Scene();
  ringsClock = new THREE.Clock();

  const envTex = createStudioEnvTexture();
  ringsScene.environment = envTex;

  ringsCamera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
  ringsCamera.position.set(0, 0.35, 5.05);
  ringsCamera.lookAt(0, 0, 0);

  ringsRenderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  ringsRenderer.setSize(width, height);
  ringsRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  ringsRenderer.setClearColor(0x000000, 0);
  ringsRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  ringsRenderer.toneMappingExposure = 1.22;
  wrap.appendChild(ringsRenderer.domElement);

  // Hệ đèn trang sức 3 điểm tôn sắc vàng 18k/10k ấm rực rỡ
  const ambient = new THREE.AmbientLight(0xfff6e5, 0.78);
  const keyLight = new THREE.DirectionalLight(0xfff5db, 1.65);
  keyLight.position.set(3.5, 5, 4.5);
  const rimLight = new THREE.DirectionalLight(0xffd27a, 1.15);
  rimLight.position.set(-4, 2.5, -3);
  const warmBounce = new THREE.PointLight(0xb82430, 0.52, 10);
  warmBounce.position.set(0, -2.5, 2);
  ringsScene.add(ambient, keyLight, rimLight, warmBounce);

  const milgrainBump = createMilgrainRingTextures();

  // Vật liệu vàng vàng rực rỡ (Yellow Gold) khớp đúng màu nhẫn thật của anh Hào & chị Tuyết
  const goldBandMat = new THREE.MeshStandardMaterial({
    color: 0xf4c84b,
    metalness: 0.94,
    roughness: 0.18,
    bumpMap: milgrainBump,
    bumpScale: 0.022,
    envMap: envTex,
    envMapIntensity: 1.55,
  });

  const goldRimMat = new THREE.MeshStandardMaterial({
    color: 0xffda6b,
    metalness: 0.96,
    roughness: 0.12,
    envMap: envTex,
    envMapIntensity: 1.7,
  });

  // Kim cương cắt giác đính chìm sáng rực
  const diamondMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.15,
    roughness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    reflectivity: 1.0,
    envMap: envTex,
    envMapIntensity: 2.6,
    flatShading: true,
    emissive: 0xfff8eb,
    emissiveIntensity: 0.24,
  });

  ringsGroup = new THREE.Group();

  // 1. Nhẫn Nam (bản dẹt rộng 0.28, viền bi milgrain, 6 viên kim cương chìm quanh thân)
  const groomBuilt = buildRealStyleWeddingRing(0.88, 0.28, 0.13, goldBandMat, goldRimMat, diamondMat, 6, false);
  groomRingMesh = groomBuilt.group;
  groomRingMesh.rotation.set(0.75, 0.35, 0.25);
  ringsGroup.add(groomRingMesh);

  // 2. Nhẫn Nữ (đồng bộ cùng cặp, bản thanh mảnh hơn 0.23, viền bi milgrain, 8 viên kim cương chìm + tia sáng)
  const brideBuilt = buildRealStyleWeddingRing(0.81, 0.23, 0.115, goldBandMat, goldRimMat, diamondMat, 8, true);
  brideRingGroup = brideBuilt.group;
  diamondGlint = brideBuilt.glint;
  brideRingGroup.rotation.set(1.18, -0.45, -0.4);
  ringsGroup.add(brideRingGroup);
  ringsScene.add(ringsGroup);

  // Tương tác kéo/vuốt xoay 360° (chỉ bắt kéo ngang trên mobile để không cản cuộn dọc)
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  wrap.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    ringsTargetDragY += dx * 0.012;
    ringsTargetDragX = Math.max(-0.55, Math.min(0.55, ringsTargetDragX + dy * 0.008));
  }, { passive: true });

  const stopDrag = () => { isDragging = false; };
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);

  // Cập nhật tiến độ cuộn riêng của khối sân khấu nhẫn
  const updateRingsScroll = () => {
    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const raw = (vh - rect.top) / (vh + rect.height);
    ringsScrollProgress = Math.max(0, Math.min(1, raw));
  };
  window.addEventListener('scroll', updateRingsScroll, { passive: true });
  updateRingsScroll();

  // Tự resize theo khung thẻ
  window.addEventListener('resize', () => {
    if (!ringsRenderer || !ringsCamera) return;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (!w || !h) return;
    ringsCamera.aspect = w / h;
    ringsCamera.updateProjectionMatrix();
    ringsRenderer.setSize(w, h);
    ringsRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  });

  // Render 1 khung tĩnh sang trọng nếu người dùng bật Giảm chuyển động
  if (prefersReducedMotion()) {
    applyRingsTransform(0.65, 0);
    ringsRenderer.render(ringsScene, ringsCamera);
    return;
  }

  // IntersectionObserver: chỉ chạy render loop khi khối nhẫn nằm trong màn hình
  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        ringsVisible = entry.isIntersecting;
        if (ringsVisible && !document.hidden) {
          resumeRingsRenderIfVisible();
        } else {
          pauseRingsRender();
        }
      });
    }, { threshold: 0.05 });
    observer.observe(stage);
  } else {
    ringsVisible = true;
    resumeRingsRenderIfVisible();
  }
}

function applyRingsTransform(progress, time) {
  if (!ringsGroup || !groomRingMesh || !brideRingGroup) return;

  // Khi cuộn từ đầu vào giữa màn hình: 2 nhẫn tiến sát & lồng vào nhau tự nhiên
  const interlock = Math.min(1, Math.max(0, (progress - 0.12) / 0.55));
  const eased = 1 - Math.pow(1 - interlock, 3);

  const sepX = lerp(0.95, 0.44, eased);
  const sepY = lerp(0.18, 0.0, eased);
  groomRingMesh.position.set(-sepX, -sepY * 0.5, 0.04);
  brideRingGroup.position.set(sepX, sepY, -0.04);

  // Góc nghiêng đẹp cho 2 chiếc nhẫn bản dẹt đan chéo lồng vào nhau (LatheGeometry nằm ngang theo trục Y)
  groomRingMesh.rotation.x = lerp(0.55, 0.92, eased);
  groomRingMesh.rotation.z = lerp(0.15, 0.42, eased);
  brideRingGroup.rotation.x = lerp(1.05, 1.38, eased);
  brideRingGroup.rotation.z = lerp(-0.22, -0.54, eased);

  // Toàn bộ cụm nhẫn xoay mượt theo cuộn trang + tự xoay rất chậm + góc vuốt tay 360°
  ringsGroup.rotation.y = (progress * Math.PI * 1.45) + ringsAutoAngle + ringsDragRotY;
  ringsGroup.rotation.x = Math.sin(time * 0.7) * 0.08 + ringsDragRotX;
  ringsGroup.position.y = Math.sin(time * 1.15) * 0.05;

  // Nhịp lấp lánh trên cạnh kim cương — đồng bộ THẬT với biên độ âm thanh Cello & Piano
  if (diamondGlint) {
    const musicBoost = audioReactiveLevel * 0.34;
    const pulse = 0.26 + Math.abs(Math.sin(time * 2.2 + progress * 6)) * 0.16 + musicBoost;
    diamondGlint.scale.set(pulse, pulse, 1);
    diamondGlint.material.opacity = Math.min(1, 0.52 + Math.abs(Math.sin(time * 2.2)) * 0.28 + audioReactiveLevel * 0.45);
  }
}

function animateRings() {
  if (!ringsVisible || !ringsRenderer || !ringsScene || !ringsCamera) {
    ringsFrameId = null;
    return;
  }
  ringsFrameId = requestAnimationFrame(animateRings);

  const dt = Math.min(ringsClock.getDelta(), 0.05);
  ringsAutoAngle += dt * 0.28;

  const smooth = 1 - Math.exp(-6 * dt);
  ringsSmoothProgress = lerp(ringsSmoothProgress, ringsScrollProgress, smooth);
  ringsDragRotY = lerp(ringsDragRotY, ringsTargetDragY, smooth);
  ringsDragRotX = lerp(ringsDragRotX, ringsTargetDragX, smooth);

  applyRingsTransform(ringsSmoothProgress, elapsedAccum);
  ringsRenderer.render(ringsScene, ringsCamera);
}

function pauseRingsRender() {
  if (ringsFrameId) {
    cancelAnimationFrame(ringsFrameId);
    ringsFrameId = null;
  }
}

function resumeRingsRenderIfVisible() {
  if (ringsVisible && !ringsFrameId && ringsRenderer && !prefersReducedMotion()) {
    ringsClock?.getDelta();
    animateRings();
  }
}


/* ============================================================
   5. AUDIO MANAGER — MP3 + WEB AUDIO ROMANTIC PIANO FALLBACK
   ============================================================ */

let audioElement = null;
let mp3Available = true;
let isMusicPlaying = false;
let userMuted = false;
let unlockListenersAttached = false;
let audioCtx = null;
let audioAnalyser = null;
let audioFreqData = null;
let mediaSourceConnected = false;
let ambientMasterGain = null;
let ambientInterval = null;
let ambientStep = 0;

/**
 * Kết nối AnalyserNode thật với bản nhạc A Thousand Years để 3D & sóng nhạc thở theo tiếng đàn
 */
function setupAudioAnalyser() {
  if (mediaSourceConnected || !audioElement) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    audioAnalyser = audioCtx.createAnalyser();
    audioAnalyser.fftSize = 64;
    audioAnalyser.smoothingTimeConstant = 0.82;
    const srcNode = audioCtx.createMediaElementSource(audioElement);
    srcNode.connect(audioAnalyser);
    audioAnalyser.connect(audioCtx.destination);
    audioFreqData = new Uint8Array(audioAnalyser.frequencyBinCount);
    mediaSourceConnected = true;
  } catch (err) {
    // Nếu trình duyệt hạn chế MediaElementSource, vẫn phát nhạc bình thường
  }
}

function sampleAudioReactive(dt) {
  if (!isMusicPlaying) {
    audioReactiveLevel = lerp(audioReactiveLevel, 0, Math.min(1, dt * 6));
    return;
  }
  if (audioAnalyser && audioFreqData) {
    audioAnalyser.getByteFrequencyData(audioFreqData);
    let sum = 0;
    const bins = Math.min(14, audioFreqData.length);
    for (let i = 0; i < bins; i++) sum += audioFreqData[i];
    const normalized = Math.min(1, (sum / (bins * 255)) * 1.45);
    audioReactiveLevel = lerp(audioReactiveLevel, normalized, Math.min(1, dt * 10));

    // Đồng bộ 4 cột sóng trên nút nhạc theo 4 dải tần số thật của bài hát
    const bars = document.querySelectorAll('#music-toggle .bar');
    if (bars.length === 4) {
      const idxs = [1, 3, 6, 10];
      bars.forEach((bar, idx) => {
        const val = audioFreqData[idxs[idx]] || 0;
        const h = Math.max(4, Math.min(14, Math.round(4 + (val / 255) * 11)));
        bar.style.animation = 'none';
        bar.style.height = `${h}px`;
      });
    }
  } else {
    // Dự phòng nhịp thở mềm nếu chạy fallback hoặc chưa nối Analyser
    const pulse = 0.25 + 0.2 * Math.abs(Math.sin(elapsedAccum * 2.1));
    audioReactiveLevel = lerp(audioReactiveLevel, pulse, Math.min(1, dt * 5));
  }
}

const ROMANTIC_ARPEGGIO = [
  261.63, 329.63, 392.00, 493.88, 392.00, 329.63,
  220.00, 261.63, 329.63, 392.00, 329.63, 261.63,
  174.61, 220.00, 261.63, 329.63, 261.63, 220.00,
  196.00, 246.94, 293.66, 329.63, 293.66, 246.94,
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
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const now = audioCtx.currentTime;
  ambientMasterGain.gain.cancelScheduledValues(now);
  ambientMasterGain.gain.setTargetAtTime(0.1, now, 0.4);

  const playNote = () => {
    if (!audioCtx || !ambientMasterGain) return;
    const freq = ROMANTIC_ARPEGGIO[ambientStep % ROMANTIC_ARPEGGIO.length];
    ambientStep += 1;

    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const overtoneGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, t);
    overtoneGain.gain.value = 0.14;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1050, t);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.62, t + 0.08);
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
  btn.setAttribute('aria-label', playing ? 'Tắt nhạc nền' : 'Bật nhạc nền');
  if (label) label.textContent = playing ? 'Tắt nhạc' : 'Bật nhạc';
}

function detachAutoUnlock() {
  if (!unlockListenersAttached) return;
  unlockListenersAttached = false;
  document.removeEventListener('pointerdown', handleFirstInteractionUnlock, true);
  document.removeEventListener('touchstart', handleFirstInteractionUnlock, true);
  document.removeEventListener('keydown', handleFirstInteractionUnlock, true);
}

function handleFirstInteractionUnlock(e) {
  if (userMuted || isMusicPlaying) {
    detachAutoUnlock();
    return;
  }
  // Không kích hoạt trùng nếu người dùng đang bấm chính nút bật/tắt nhạc
  if (e.target && e.target.closest && e.target.closest('#music-toggle')) {
    return;
  }
  detachAutoUnlock();
  playMusic(false);
}

function attachAutoUnlock() {
  if (unlockListenersAttached || userMuted) return;
  unlockListenersAttached = true;
  document.addEventListener('pointerdown', handleFirstInteractionUnlock, { capture: true, passive: true });
  document.addEventListener('touchstart', handleFirstInteractionUnlock, { capture: true, passive: true });
  document.addEventListener('keydown', handleFirstInteractionUnlock, { capture: true, passive: true });
}

function initMusic() {
  if (WEDDING_CONFIG.music?.src) {
    audioElement = new Audio();
    audioElement.loop = true;
    audioElement.volume = 0.5;
    audioElement.preload = 'auto';
    audioElement.src = WEDDING_CONFIG.music.src;
    audioElement.addEventListener('error', () => {
      mp3Available = false;
    });
  } else {
    mp3Available = false;
  }

  document.getElementById('music-toggle')?.addEventListener('click', () => {
    detachAutoUnlock();
    if (isMusicPlaying) {
      userMuted = true;
      pauseMusic();
    } else {
      userMuted = false;
      playMusic(true);
    }
  });

  // Mặc định tự động bật nhạc ngay khi mở trang;
  // nếu trình duyệt điện thoại chặn autoplay, tự bật ở lần chạm đầu tiên bất kỳ
  playMusic(false, true);
}

function playMusic(fromToggle = false, isAutoStart = false) {
  if (userMuted && !fromToggle) return;

  if (audioElement && mp3Available) {
    if (!isAutoStart) setupAudioAnalyser();
    const playPromise = audioElement.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setupAudioAnalyser();
          detachAutoUnlock();
          updateMusicToggleUI(true);
        })
        .catch((err) => {
          // Trình duyệt chặn autoplay trước khi người dùng chạm màn hình
          // -> giữ nguyên file nhạc thật (.m4a) và tự bật ngay ở lần chạm đầu tiên
          if (err && err.name === 'NotAllowedError') {
            updateMusicToggleUI(false);
            attachAutoUnlock();
            return;
          }
          // Chỉ fallback sang Web Audio khi file nhạc thực sự lỗi / không hỗ trợ
          mp3Available = false;
          if (!isAutoStart && WEDDING_CONFIG.music?.enableAmbientFallback) {
            const started = startAmbientPiano();
            updateMusicToggleUI(started);
          } else {
            attachAutoUnlock();
          }
        });
    }
    return;
  }

  if (!isAutoStart && WEDDING_CONFIG.music?.enableAmbientFallback) {
    const started = startAmbientPiano();
    updateMusicToggleUI(started);
  } else {
    attachAutoUnlock();
  }
}

function pauseMusic() {
  if (audioElement && !audioElement.paused) audioElement.pause();
  stopAmbientPiano();
  document.querySelectorAll('#music-toggle .bar').forEach((bar) => {
    bar.style.animation = '';
    bar.style.height = '4px';
  });
  updateMusicToggleUI(false);
}


/* ============================================================
   6. INTERACTIONS
   ============================================================ */

function initVelvetCurtain() {
  const curtain = document.getElementById('velvet-curtain');
  const sealBtn = document.getElementById('btn-curtain-open');
  if (!curtain) {
    initScrollReveal();
    return;
  }

  lockScroll();

  let opened = false;
  const openCurtain = () => {
    if (opened) return;
    opened = true;

    // Bật nhạc + kết nối Audio-Reactive ngay trong user gesture mở dấu sáp
    if (!userMuted && !isMusicPlaying) {
      detachAutoUnlock();
      playMusic(false);
    }

    const reduced = prefersReducedMotion();
    if (reduced) {
      curtain.classList.add('is-opening', 'is-done');
      unlockScroll();
      initScrollReveal();
      setTimeout(() => { if (curtain.parentNode) curtain.remove(); }, 100);
      return;
    }

    // Bước 1: Viết chữ ký mực vàng "Hào & Tuyết" sống động trên rèm nhung
    curtain.classList.add('is-writing');

    // Bước 2: Sau khi nét chữ ký hoàn tất → tách đôi rèm nhung + bung pháo sáng ánh vàng 3D
    setTimeout(() => {
      curtain.classList.add('is-opening');
      triggerOpenBurst(1.55);
    }, 1150);

    setTimeout(() => {
      curtain.classList.add('is-done');
      unlockScroll();
      initScrollReveal();
    }, 2050);

    setTimeout(() => {
      if (curtain.parentNode) curtain.remove();
    }, 2600);
  };

  sealBtn?.addEventListener('click', openCurtain);
}

function initOpenButton() {
  document.getElementById('btn-open-invitation')?.addEventListener('click', () => {
    triggerOpenBurst(1);
    if (!isMusicPlaying && !userMuted) {
      detachAutoUnlock();
      playMusic(false);
    }
    document.getElementById('family')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function startCountdown(dateStr, timeStr) {
  const safeTime = /^\d{2}:\d{2}$/.test(timeStr || '') ? `${timeStr}:00` : '14:00:00';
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
      if (timerId) clearInterval(timerId);
      return;
    }

    daysEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    hoursEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
    minutesEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
    secondsEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
  }

  update();
  timerId = setInterval(update, 1000);
}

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
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

  reveals.forEach((el) => observer.observe(el));
}

function initTiltEffect() {
  if (prefersReducedMotion()) return;
  document.querySelectorAll('.tilt-card').forEach((card) => {
    const apply = (cx, cy) => {
      const r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = (cx - r.left) / r.width - 0.5;
      const y = (cy - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`;
    };
    const reset = () => { card.style.transform = ''; };

    card.addEventListener('mousemove', (e) => apply(e.clientX, e.clientY));
    card.addEventListener('mouseleave', reset);
    card.addEventListener('touchstart', (e) => {
      if (e.touches.length) apply(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    card.addEventListener('touchend', reset, { passive: true });
    card.addEventListener('touchcancel', reset, { passive: true });
  });
}

function initScrollParallax() {
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY || window.pageYOffset || 0;
    if (progressBar) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = `scaleX(${(h > 0 ? Math.min(Math.max(targetScrollY / h, 0), 1) : 0).toFixed(4)})`;
    }
  }, { passive: true });
}

function initImageFallbacks() {
  document.querySelectorAll('.gallery__img').forEach((img) => {
    img.addEventListener('error', () => {
      const div = document.createElement('div');
      div.className = 'gallery__placeholder';
      div.style.background = img.dataset.fallbackGrad || 'linear-gradient(135deg, #efe0d1, #c9a26d)';
      div.textContent = img.alt || 'Khoảnh khắc cưới';
      img.replaceWith(div);
    });
  });

  // Fallback tự động nếu mạng yếu không tải được ảnh VietQR trực tuyến
  document.querySelectorAll('img[data-fallback-qr]').forEach((img) => {
    img.addEventListener('error', () => {
      const fb = img.dataset.fallbackQr;
      if (fb && img.src !== fb) img.src = fb;
    });
  });
}

/* --- CHUYỂN TAB TƯ GIA NHÀ TRAI / NHÀ GÁI + BẢN ĐỒ GHIM --- */
let activeEventSide = 'groom';

function selectEventSide(side, scrollToEvent = false) {
  const v = WEDDING_CONFIG.event.venues?.[side];
  if (!v) return;
  activeEventSide = side;

  document.querySelectorAll('.event__tab').forEach((tab) => {
    const active = tab.dataset.eventSide === side;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText('event-ceremony-tag', v.ceremonyTitle);
  setText('event-schedule-line', `${v.partyTime} (${v.partyLabel})`);
  setText('event-ceremony-line', `${v.ceremonyTime} — ${v.ceremonyLabel}`);
  setText('event-venue-name', v.name);
  setText('event-venue-address', v.address);
  setText('event-maps-btn-text', `Chỉ đường ${v.sideLabel}`);

  const pinLabel = document.getElementById('event-map-pin-label');
  if (pinLabel) {
    pinLabel.innerHTML = `${ICONS.mapPin}<span>Ghim tọa độ ${escapeHtml(v.sideLabel)}: ${escapeHtml(v.address)}</span>`;
  }

  const mapFrame = document.getElementById('event-map-frame');
  if (mapFrame && v.mapEmbedUrl) {
    mapFrame.src = v.mapEmbedUrl;
    mapFrame.title = `Bản đồ chỉ đường ${v.name}`;
  }

  const mapsLink = document.getElementById('event-maps-link');
  if (mapsLink && v.mapsUrl) mapsLink.href = v.mapsUrl;

  if (scrollToEvent) {
    document.getElementById('event')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function initEventVenueSwitcher() {
  const sideParam = new URLSearchParams(window.location.search).get('side');
  if (sideParam === 'bride' || sideParam === 'groom') {
    selectEventSide(sideParam, false);
  }

  document.querySelectorAll('.event__tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.dataset.eventSide) selectEventSide(tab.dataset.eventSide, false);
    });
  });

  document.querySelectorAll('[data-jump-side]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.jumpSide) selectEventSide(btn.dataset.jumpSide, true);
    });
  });
}

/* --- ALBUM 3D COVERFLOW CAROUSEL + CHUYỂN CHẾ ĐỘ LƯỚI --- */
let coverflowIndex = 0;

function initGalleryCoverflow() {
  const cards = Array.from(document.querySelectorAll('.coverflow__card'));
  const thumbs = Array.from(document.querySelectorAll('.coverflow__thumb'));
  const stage = document.getElementById('coverflow-stage');
  const captionEl = document.getElementById('cf-caption');
  const countEl = document.getElementById('cf-count');
  const total = cards.length;
  if (!total) return;

  const updateCoverflow = () => {
    cards.forEach((card, idx) => {
      let diff = idx - coverflowIndex;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      if (Math.abs(diff) <= 2) {
        card.setAttribute('data-offset', String(diff));
      } else {
        card.setAttribute('data-offset', 'hidden');
      }
    });

    thumbs.forEach((t, idx) => t.classList.toggle('active', idx === coverflowIndex));
    if (captionEl) captionEl.textContent = WEDDING_CONFIG.gallery[coverflowIndex]?.alt || '';
    if (countEl) countEl.textContent = `${coverflowIndex + 1} / ${total}`;
  };

  const step = (dir) => {
    coverflowIndex = (coverflowIndex + dir + total) % total;
    updateCoverflow();
  };

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      if (idx === coverflowIndex) {
        openLightbox(idx);
      } else {
        coverflowIndex = idx;
        updateCoverflow();
      }
    });
  });

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', () => {
      coverflowIndex = idx;
      updateCoverflow();
    });
  });

  document.getElementById('cf-prev')?.addEventListener('click', (e) => { e.stopPropagation(); step(-1); });
  document.getElementById('cf-next')?.addEventListener('click', (e) => { e.stopPropagation(); step(1); });

  // Vuốt ngang mượt trên điện thoại để lật từng ảnh 3D
  if (stage) {
    let startX = 0;
    let startY = 0;
    stage.addEventListener('touchstart', (e) => {
      if (e.touches.length) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
    }, { passive: true });

    stage.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
        step(dx > 0 ? -1 : 1);
      }
    }, { passive: true });
  }

  // Chuyển đổi giữa Lật ảnh 3D & Xem dạng lưới
  const cfWrap = document.getElementById('gallery-coverflow');
  const gridWrap = document.getElementById('gallery-grid');
  document.querySelectorAll('[data-gallery-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.galleryMode;
      document.querySelectorAll('[data-gallery-mode]').forEach((b) => {
        const active = b.dataset.galleryMode === mode;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (cfWrap) cfWrap.hidden = mode !== 'coverflow';
      if (gridWrap) gridWrap.hidden = mode !== 'grid';
    });
  });

  updateCoverflow();
}

/* --- LIGHTBOX --- */
let lightboxIndex = 0;
let lightboxTouchStartX = 0;
let isLightboxOpen = false;

function initLightbox() {
  document.getElementById('btn-spotlight-photo')?.addEventListener('click', () => openLightbox(0));

  document.querySelectorAll('.gallery__item').forEach((item) => {
    item.addEventListener('click', () => {
      const idx = parseInt(item.dataset.index, 10);
      if (!Number.isNaN(idx)) openLightbox(idx);
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => navigateLightbox(-1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => navigateLightbox(1));

  const lb = document.getElementById('lightbox');
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });

  document.addEventListener('keydown', (e) => {
    if (!isLightboxOpen) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  const lbContent = document.getElementById('lightbox-content');
  if (lbContent) {
    lbContent.addEventListener('touchstart', (e) => { lightboxTouchStartX = e.touches[0].clientX; }, { passive: true });
    lbContent.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - lightboxTouchStartX;
      if (Math.abs(dx) > 45) navigateLightbox(dx > 0 ? -1 : 1);
    });
  }
}

function openLightbox(index) {
  lightboxIndex = index;
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  updateLightboxImage();
  if (!isLightboxOpen) {
    isLightboxOpen = true;
    lb.classList.add('active');
    lockScroll();
  }
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb || !isLightboxOpen) return;
  isLightboxOpen = false;
  lb.classList.remove('active');
  unlockScroll();
}

function navigateLightbox(dir) {
  const total = WEDDING_CONFIG.gallery.length;
  if (!total) return;
  lightboxIndex = (lightboxIndex + dir + total) % total;
  updateLightboxImage();
}

function updateLightboxImage() {
  const container = document.getElementById('lightbox-img-container');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');
  const item = WEDDING_CONFIG.gallery[lightboxIndex];
  if (!container || !item) return;

  container.innerHTML = item.src
    ? `<img class="lightbox__img" src="${sanitizeUrl(item.src)}" alt="${escapeHtml(item.alt)}">`
    : `<div class="gallery__placeholder" style="width:80vw;height:55vh;border-radius:10px;background:${sanitizeGradient(item.placeholderGradient)}">${escapeHtml(item.alt)}</div>`;

  if (caption) caption.textContent = item.alt || '';
  if (counter) counter.textContent = `${lightboxIndex + 1} / ${WEDDING_CONFIG.gallery.length}`;
}

/* --- RSVP & SỔ LƯU BÚT (HỖ TRỢ ĐỒNG BỘ 2 CHIỀU GOOGLE SHEETS) --- */
const WISHES_STORAGE_KEY = 'wedding_guestbook_wishes_v1';
let isSubmittingRSVP = false;
let remoteWishesCache = [];

function loadWishes() {
  const defaults = Array.isArray(WEDDING_CONFIG.initialWishes) ? WEDDING_CONFIG.initialWishes : [];
  let localSaved = [];
  try {
    const saved = JSON.parse(localStorage.getItem(WISHES_STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) localSaved = saved;
  } catch (err) { /* ignore */ }

  // Gộp lời chúc cục bộ + lời chúc đồng bộ từ Google Sheets + lời chúc mẫu (chống trùng)
  const merged = [...localSaved, ...remoteWishesCache, ...defaults];
  const seen = new Set();
  return merged.filter((item) => {
    if (!item || !item.wishes || !item.wishes.trim()) return false;
    const key = `${(item.name || '').trim().toLowerCase()}|${item.wishes.trim().toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function fetchRemoteWishes() {
  if (!WEDDING_CONFIG.rsvp) return;
  fetch(WEDDING_CONFIG.rsvp, { method: 'GET' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && Array.isArray(data.wishes)) {
        remoteWishesCache = data.wishes;
        renderWishesWall(false);
      }
    })
    .catch(() => { /* giữ lời chúc cục bộ nếu offline */ });
}

function saveNewWish(entry) {
  if (!entry.wishes && !entry.signature) return;
  try {
    const saved = JSON.parse(localStorage.getItem(WISHES_STORAGE_KEY) || '[]');
    const list = Array.isArray(saved) ? saved : [];
    list.unshift({
      name: entry.name,
      status: entry.status,
      wishes: entry.wishes || 'Đã ký tên chúc phúc cô dâu chú rể!',
      signature: entry.signature || null,
    });
    localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(list.slice(0, 30)));
  } catch (err) { /* ignore */ }
}

function renderWishesWall(highlightFirst = false) {
  const listEl = document.getElementById('wishes-list');
  const wallEl = document.getElementById('wishes-wall');
  if (!listEl || !wallEl) return;

  const wishes = loadWishes();
  if (!wishes.length) {
    wallEl.style.display = 'none';
    return;
  }

  wallEl.style.display = '';
  listEl.innerHTML = wishes.map((item, idx) => `
    <article class="wish-card${highlightFirst && idx === 0 ? ' wish-card--new' : ''}">
      <div class="wish-card__head">
        <span class="wish-card__author">${escapeHtml(item.name)}</span>
        <span class="wish-card__badge">${item.status === 'declined' ? 'Gửi lời chúc từ xa' : 'Sẽ tham dự'}</span>
      </div>
      <p class="wish-card__text">${escapeHtml(item.wishes)}</p>
      ${(item.signature && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(item.signature)) ? `<div class="wish-card__sig"><img src="${item.signature}" alt="Chữ ký của ${escapeHtml(item.name)}"></div>` : ''}
    </article>
  `).join('');

  if (highlightFirst) {
    listEl.scrollTop = 0;
  }
}

function initRSVP() {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const guestsGroup = document.getElementById('fg-guests');
  const guestsInput = document.getElementById('rsvp-guests');

  const syncVisibility = () => {
    const checked = form.querySelector('input[name="rsvp-status"]:checked');
    const declined = checked && checked.value === 'declined';
    guestsGroup?.classList.toggle('form-group--hidden', declined);
    if (guestsInput) guestsInput.disabled = declined;
    if (declined) guestsGroup?.classList.remove('has-error');
  };

  form.querySelectorAll('input[name="rsvp-status"]').forEach((r) => r.addEventListener('change', syncVisibility));
  syncVisibility();
  form.addEventListener('submit', handleRSVPSubmit);
  renderWishesWall(false);
  fetchRemoteWishes();
}

function setRSVPSubmitting(submitting) {
  isSubmittingRSVP = submitting;
  const btn = document.getElementById('rsvp-submit');
  if (!btn) return;
  btn.disabled = submitting;
  btn.innerHTML = submitting
    ? '<span class="spinner" aria-hidden="true"></span><span>Đang gửi...</span>'
    : `${ICONS.send}<span>Gửi xác nhận</span>`;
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

  const sigData = getSignatureDataUrl();
  const payload = {
    name,
    guests: status === 'attending' ? guestsNum : 0,
    status,
    wishes: wishesInput ? wishesInput.value.trim() : '',
    signature: sigData,
    side: activeEventSide,
    timestamp: new Date().toISOString(),
  };

  const successMsg = status === 'attending'
    ? 'Cảm ơn bạn đã xác nhận tham dự! Đèn hoa đăng chúc phúc đã bay lên.'
    : 'Cảm ơn bạn đã gửi lời chúc! Rất tiếc khi chưa thể đón tiếp bạn.';

  const finalize = () => {
    setRSVPSubmitting(false);
    saveNewWish(payload);
    renderWishesWall(Boolean(payload.wishes || payload.signature));
    triggerOpenBurst(1.65);
    launchWishLantern(payload.name, 2);
    clearSignaturePad();
    showToast(successMsg, 'success');
    form.reset();
    const guestParam = getInvitedGuestName();
    if (guestParam && nameInput) nameInput.value = guestParam;
    fgGuests?.classList.remove('form-group--hidden');
    if (guestsInput) guestsInput.disabled = false;
  };

  setRSVPSubmitting(true);

  if (WEDDING_CONFIG.rsvp) {
    const isGas = /script\.google\.com/i.test(WEDDING_CONFIG.rsvp);
    fetch(WEDDING_CONFIG.rsvp, {
      method: 'POST',
      headers: { 'Content-Type': isGas ? 'text/plain;charset=utf-8' : 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (res.ok) finalize();
        else {
          setRSVPSubmitting(false);
          showToast('Có lỗi xảy ra, vui lòng thử lại sau ít phút.', 'error');
        }
      })
      .catch(() => {
        setRSVPSubmitting(false);
        showToast('Không thể kết nối máy chủ, vui lòng kiểm tra mạng.', 'error');
      });
  } else {
    setTimeout(finalize, 450);
  }
}

/* --- HỘP MỪNG CƯỚI TRỰC TIẾP + QR ZOOM MODAL + CLIPBOARD --- */
let isGiftModalOpen = false;

function initGiftSection() {
  const tabs = document.querySelectorAll('.gift-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const side = tab.dataset.giftSide;
      tabs.forEach((t) => {
        const active = t.dataset.giftSide === side;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      const groomEl = document.getElementById('inline-gift-groom');
      const brideEl = document.getElementById('inline-gift-bride');
      if (groomEl) groomEl.hidden = side !== 'groom';
      if (brideEl) brideEl.hidden = side !== 'bride';
    });
  });

  // Tự động chọn tab Nhà Gái nếu vào bằng link ?side=bride
  if (new URLSearchParams(window.location.search).get('side') === 'bride') {
    document.querySelector('.gift-tab[data-gift-side="bride"]')?.click();
  }

  // Nút copy STK (cả inline lẫn modal)
  document.querySelectorAll('.gift-copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const acc = btn.dataset.account;
      if (acc) copyToClipboard(acc, btn);
    });
  });

  // Zoom QR modal
  const modal = document.getElementById('gift-modal');
  const closeModal = () => {
    if (!modal || !isGiftModalOpen) return;
    isGiftModalOpen = false;
    modal.classList.remove('active');
    unlockScroll();
  };

  document.querySelectorAll('[data-zoom-qr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const side = btn.dataset.zoomQr;
      const info = WEDDING_CONFIG.bank[side];
      if (!info || !modal) return;
      const img = document.getElementById('gift-modal-img');
      if (img) {
        img.src = getBankQrUrl(info);
        img.onerror = () => { img.src = info.qrImage; };
      }
      document.getElementById('gift-modal-bank').textContent = info.bankName;
      document.getElementById('gift-modal-acc').textContent = info.accountNumber;
      document.getElementById('gift-modal-holder').textContent = info.accountHolder;
      const copyBtn = document.getElementById('gift-modal-copy');
      if (copyBtn) copyBtn.dataset.account = info.accountNumber;

      isGiftModalOpen = true;
      modal.classList.add('active');
      lockScroll();
    });
  });

  document.getElementById('gift-modal-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isGiftModalOpen) closeModal(); });
}

function copyToClipboard(text, btn) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => onCopySuccess(btn)).catch(() => fallbackCopy(text, btn));
  } else {
    fallbackCopy(text, btn);
  }
}

function fallbackCopy(text, btn) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    onCopySuccess(btn);
  } catch (err) {
    showToast('Không thể copy tự động, vui lòng sao chép thủ công.', 'error');
  }
  document.body.removeChild(ta);
}

function onCopySuccess(btn) {
  showToast('Đã sao chép số tài khoản!', 'success');
  if (btn) {
    const oldHtml = btn.innerHTML;
    btn.classList.add('copied');
    btn.innerHTML = `${ICONS.check}<span>Đã sao chép</span>`;
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = oldHtml;
    }, 2000);
  }
}

/* --- RFC-5545 .ICS FILE --- */
function escapeICS(text) {
  return String(text || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

function formatICSTime(hhmm, fallback) {
  const m = /^(\d{2}):(\d{2})$/.exec(hhmm || '');
  return m ? `${m[1]}${m[2]}00` : fallback;
}

function generateICSFile() {
  const { event, couple } = WEDDING_CONFIG;
  const v = event.venues?.[activeEventSide] || event.venues.groom;
  const startDate = event.date.replace(/-/g, '');
  const endDate = (event.endDate || event.date).replace(/-/g, '');
  const startTime = formatICSTime(v.partyTime || event.welcomeTime, '140000');
  const endTime = formatICSTime(event.endTime, '193000');
  const dtStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  const ics = [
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
    `UID:wedding-${activeEventSide}-${startDate}-${Date.now()}@thiepmoicuoi`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=Asia/Ho_Chi_Minh:${startDate}T${startTime}`,
    `DTEND;TZID=Asia/Ho_Chi_Minh:${endDate}T${endTime}`,
    `SUMMARY:${escapeICS(`${v.ceremonyTitle} — ${couple.groom.shortName} & ${couple.bride.shortName}`)}`,
    `DESCRIPTION:${escapeICS(`${v.partyLabel}: ${v.partyTime} | ${v.ceremonyLabel}: ${v.ceremonyTime}\n${v.name}, ${v.address}\n${v.mapsUrl}`)}`,
    `LOCATION:${escapeICS(`${v.name}, ${v.address}`)}`,
    `URL:${v.mapsUrl}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tiec-cuoi-${activeEventSide}-${startDate}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Đã tải lịch ${v.sideLabel} về máy của bạn!`, 'success');
}

function showToast(message, type) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast--${type || 'info'}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => { if (toast.parentNode) toast.remove(); }, 3200);
}

/* --- CHUYỂN ĐỔI 2 PHONG CÁCH: ĐỎ TRUYỀN THỐNG (songhy) <-> BẢN GIỚI TRẺ HIỆN ĐẠI (modern) --- */
let activeStyleMode = 'songhy';

function applyVisualStyle(mode, announce = false) {
  const safeMode = (mode === 'modern' || mode === 'minimal') ? 'modern' : 'songhy';
  activeStyleMode = safeMode;
  document.body.dataset.theme = safeMode;

  document.querySelectorAll('[data-style-mode]').forEach((btn) => {
    const active = btn.dataset.styleMode === safeMode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  // Cập nhật câu chữ & biểu tượng đúng tinh thần Truyền Thống vs Giới Trẻ
  const eyebrow = document.getElementById('hero-eyebrow');
  if (eyebrow) eyebrow.textContent = safeMode === 'modern' ? 'THE WEDDING OF' : 'Thiệp Mời Cưới';

  const lead = document.getElementById('hero-lead');
  if (lead) {
    lead.textContent = safeMode === 'modern'
      ? '“Cùng nhau, đi hết quãng đường còn lại...”'
      : 'Trân trọng kính mời Quý khách tham dự lễ thành hôn của chúng tôi!';
  }

  const emblem = document.getElementById('family-emblem');
  if (emblem) {
    emblem.innerHTML = safeMode === 'modern' ? ICONS.ring : ICONS.songHy;
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', safeMode === 'songhy' ? '#760F17' : '#FFFBF7');
  }

  if (shimmerPoints && shimmerPoints.material) {
    shimmerPoints.material.color.set(safeMode === 'songhy' ? '#F6DFA4' : '#D4AF72');
    shimmerPoints.material.opacity = safeMode === 'songhy' ? 0.62 : 0.42;
    shimmerPoints.material.needsUpdate = true;
  }

  // Đổi bảng màu cánh hoa 3D theo đúng tinh thần từng phong cách:
  // Truyền Thống = đỏ nhung hoàng gia | Hiện Đại = trắng ngọc, hồng phớt & đỏ rượu nhẹ
  if (petalMesh && typeof THREE !== 'undefined') {
    const pal = safeMode === 'modern'
      ? [new THREE.Color('#F3C9CE'), new THREE.Color('#FFF3ED'), new THREE.Color('#DF9CA6'), new THREE.Color('#B53445')]
      : [new THREE.Color('#8E1C28'), new THREE.Color('#A92836'), new THREE.Color('#6F131D'), new THREE.Color('#C9646B')];
    const count = petalData.length;
    for (let i = 0; i < count; i++) {
      petalMesh.setColorAt(i, pal[i % pal.length]);
    }
    if (petalMesh.instanceColor) petalMesh.instanceColor.needsUpdate = true;
  }

  if (announce) {
    triggerOpenBurst(0.85);
    showToast(
      safeMode === 'songhy'
        ? 'Phong cách Đỏ Truyền Thống Hoàng Gia'
        : 'Phong cách Hiện Đại — Bản Giới Trẻ',
      'info'
    );
  }
}

function initThemeSwitcher() {
  const params = new URLSearchParams(window.location.search);
  const urlTheme = params.get('theme');
  const initialMode = (urlTheme === 'songhy' || urlTheme === 'modern' || urlTheme === 'minimal')
    ? urlTheme
    : (WEDDING_CONFIG.defaultStyle || 'songhy');

  applyVisualStyle(initialMode, false);

  document.querySelectorAll('[data-style-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.styleMode;
      if (mode && mode !== activeStyleMode) {
        applyVisualStyle(mode, true);
      }
    });
  });
}

/* --- 4-SEASON SCROLLYTELLING OBSERVER --- */
function initStoryScrollytelling() {
  const storyItems = document.querySelectorAll('.timeline__item[data-chapter]');
  const ribbonNodes = document.querySelectorAll('[data-ribbon-chapter]');

  const activateChapter = (ch) => {
    storyItems.forEach((el) => el.classList.toggle('timeline__item--active', Number(el.dataset.chapter) === ch));
    ribbonNodes.forEach((el) => el.classList.toggle('active', Number(el.dataset.ribbonChapter) === ch));
    setStoryWeatherMood(ch);
  };

  ribbonNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const ch = parseInt(node.dataset.ribbonChapter, 10);
      if (!Number.isNaN(ch)) {
        activateChapter(ch);
        triggerOpenBurst(0.75);
      }
    });
  });

  if (!storyItems.length || typeof IntersectionObserver === 'undefined') return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const ch = parseInt(entry.target.dataset.chapter, 10);
        if (!Number.isNaN(ch)) activateChapter(ch);
      }
    });
  }, { threshold: 0.45, rootMargin: '-18% 0px -28% 0px' });

  storyItems.forEach((item) => observer.observe(item));
}

/* --- BẢNG KÝ TÊN MỰC VÀNG BẰNG NGÓN TAY --- */
let sigCanvas = null;
let sigCtx = null;
let sigHasStrokes = false;
let sigInkColor = '#B38B4D';

function initSignaturePad() {
  sigCanvas = document.getElementById('signature-pad');
  if (!sigCanvas) return;

  const resizeCanvas = () => {
    const rect = sigCanvas.getBoundingClientRect();
    if (!rect.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    sigCanvas.width = Math.round(rect.width * dpr);
    sigCanvas.height = Math.round(rect.height * dpr);
    sigCtx = sigCanvas.getContext('2d');
    sigCtx.scale(dpr, dpr);
    sigCtx.lineCap = 'round';
    sigCtx.lineJoin = 'round';
    sigCtx.lineWidth = 2.4;
    sigCtx.strokeStyle = sigInkColor;
  };

  resizeCanvas();

  let drawing = false;
  let lastPt = null;

  const getPt = (e) => {
    const r = sigCanvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  sigCanvas.addEventListener('pointerdown', (e) => {
    if (!sigCtx) resizeCanvas();
    drawing = true;
    lastPt = getPt(e);
    sigCanvas.setPointerCapture?.(e.pointerId);
    sigCtx.strokeStyle = sigInkColor;
    sigCtx.beginPath();
    sigCtx.moveTo(lastPt.x, lastPt.y);
  });

  sigCanvas.addEventListener('pointermove', (e) => {
    if (!drawing || !sigCtx || !lastPt) return;
    const pt = getPt(e);
    const midX = (lastPt.x + pt.x) / 2;
    const midY = (lastPt.y + pt.y) / 2;
    sigCtx.quadraticCurveTo(lastPt.x, lastPt.y, midX, midY);
    sigCtx.stroke();
    lastPt = pt;
    sigHasStrokes = true;
  });

  const endDraw = () => { drawing = false; lastPt = null; };
  sigCanvas.addEventListener('pointerup', endDraw);
  sigCanvas.addEventListener('pointercancel', endDraw);

  document.querySelectorAll('.sig-ink-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sigInkColor = btn.dataset.ink || '#B38B4D';
      document.querySelectorAll('.sig-ink-btn').forEach((b) => b.classList.toggle('active', b === btn));
      if (sigCtx) sigCtx.strokeStyle = sigInkColor;
    });
  });

  document.getElementById('sig-clear')?.addEventListener('click', clearSignaturePad);
}

function clearSignaturePad() {
  if (!sigCanvas || !sigCtx) return;
  sigCtx.save();
  sigCtx.setTransform(1, 0, 0, 1, 0, 0);
  sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
  sigCtx.restore();
  sigHasStrokes = false;
}

function getSignatureDataUrl() {
  if (!sigCanvas || !sigHasStrokes) return null;
  try {
    return sigCanvas.toDataURL('image/png');
  } catch (err) {
    return null;
  }
}

/* --- THẢ ĐÈN HOA ĐĂNG CHÚC PHÚC --- */
function launchWishLantern(guestName, count = 1) {
  const layer = document.getElementById('lantern-layer');
  if (!layer || prefersReducedMotion()) return;

  const label = guestName ? `${guestName} chúc phúc` : 'Chúc phúc Hào & Tuyết';

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'sky-lantern';
      const leftPct = 14 + Math.random() * 68;
      const swayPx = (Math.random() - 0.5) * 70;
      const durSec = 7.2 + Math.random() * 2.8;
      el.style.left = `${leftPct.toFixed(1)}%`;
      el.style.setProperty('--sway', `${swayPx.toFixed(0)}px`);
      el.style.setProperty('--dur', `${durSec.toFixed(1)}s`);
      el.innerHTML = `
        <div class="sky-lantern__body"><span class="sky-lantern__glyph">囍</span></div>
        <span class="sky-lantern__tag">${escapeHtml(label)}</span>
      `;
      layer.appendChild(el);
      setTimeout(() => { if (el.parentNode) el.remove(); }, durSec * 1000 + 300);
    }, i * 550);
  }
}

/* --- XUẤT ẢNH THIỆP MỜI VIP CÁ NHÂN HÓA (PNG 1080×1520) --- */
function downloadVIPCard() {
  const guestName = getInvitedGuestName() || 'Quý Khách Thân Mến';
  const venue = WEDDING_CONFIG.event.venues?.[activeEventSide] || WEDDING_CONFIG.event.venues.groom;
  const isSongHy = activeStyleMode === 'songhy';

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1520;
  const ctx = canvas.getContext('2d');

  // 1. Nền theo đúng phong cách đang chọn
  const bg = ctx.createLinearGradient(0, 0, 0, 1520);
  if (isSongHy) {
    bg.addColorStop(0, '#8A131C');
    bg.addColorStop(0.5, '#6B0C13');
    bg.addColorStop(1, '#4D070D');
  } else {
    bg.addColorStop(0, '#FBF5EE');
    bg.addColorStop(0.5, '#F6EAE0');
    bg.addColorStop(1, '#EEDBC8');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1520);

  // 2. Thẻ lụa kem trung tâm cho bản Song Hỷ / khung đôi vàng cho bản Minimal
  if (isSongHy) {
    ctx.fillStyle = '#FBF4E8';
    ctx.fillRect(76, 96, 928, 1328);
  }

  ctx.strokeStyle = '#C89D52';
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 76, 968, 1368);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(179, 139, 77, 0.55)';
  ctx.strokeRect(86, 106, 908, 1308);

  // 3. Con dấu Song Hỷ đỏ-vàng trên đỉnh
  ctx.save();
  ctx.beginPath();
  ctx.arc(540, 215, 52, 0, Math.PI * 2);
  ctx.fillStyle = '#7A1822';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#E4C488';
  ctx.stroke();
  ctx.fillStyle = '#FFF5E0';
  ctx.font = '600 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('囍', 540, 219);
  ctx.restore();

  // 4. Tiêu đề & Tên khách mời đích danh
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8A662F';
  ctx.font = '500 26px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText('THIỆP MỜI CƯỚI TRÂN TRỌNG KÍNH MỜI', 540, 326);

  // Hộp nổi tên khách
  ctx.fillStyle = 'rgba(122, 24, 34, 0.08)';
  ctx.fillRect(190, 360, 700, 92);
  ctx.strokeStyle = 'rgba(179, 139, 77, 0.65)';
  ctx.lineWidth = 1.8;
  ctx.strokeRect(190, 360, 700, 92);

  ctx.fillStyle = '#7A1822';
  ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(guestName, 540, 420);

  // 5. Tên cô dâu chú rể
  ctx.fillStyle = '#7A1822';
  ctx.font = '400 108px "Great Vibes", Georgia, serif';
  ctx.fillText(`${WEDDING_CONFIG.couple.groom.shortName} & ${WEDDING_CONFIG.couple.bride.shortName}`, 540, 590);

  ctx.fillStyle = '#381F21';
  ctx.font = '500 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`${WEDDING_CONFIG.couple.groom.fullName}  •  ${WEDDING_CONFIG.couple.bride.fullName}`, 540, 665);

  // Đường kẻ vàng
  ctx.strokeStyle = '#B38B4D';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(310, 718);
  ctx.lineTo(770, 718);
  ctx.stroke();

  // 6. Thời gian & Âm lịch
  ctx.fillStyle = '#8A662F';
  ctx.font = '600 28px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(WEDDING_CONFIG.event.weekdayDisplay.toUpperCase(), 540, 786);

  ctx.fillStyle = '#7A1822';
  ctx.font = '600 66px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(WEDDING_CONFIG.event.dateDisplay, 540, 868);

  ctx.fillStyle = '#5C3A3D';
  ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`Tức ${WEDDING_CONFIG.event.dateLunar}`, 540, 922);

  // 7. Lịch giờ & Địa điểm tư gia đang chọn
  ctx.fillStyle = '#381F21';
  ctx.font = '600 30px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(venue.ceremonyTitle.toUpperCase(), 540, 1020);

  ctx.fillStyle = '#5C3A3D';
  ctx.font = '400 28px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(`${venue.partyLabel}: ${venue.partyTime}  |  ${venue.ceremonyLabel}: ${venue.ceremonyTime}`, 540, 1076);

  ctx.fillStyle = '#7A1822';
  ctx.font = '600 34px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(venue.address, 540, 1142);

  // 8. Lời cảm ơn cuối thiệp
  ctx.strokeStyle = 'rgba(179, 139, 77, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(350, 1225);
  ctx.lineTo(730, 1225);
  ctx.stroke();

  ctx.fillStyle = '#5C3A3D';
  ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Sự hiện diện của bạn là niềm hạnh phúc lớn nhất của chúng mình!', 540, 1295);

  ctx.fillStyle = '#8A662F';
  ctx.font = '500 22px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText('tranhao22.github.io/thiepcuoionline', 540, 1366);

  // Tải ảnh PNG
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `Thiep-Moi-Hao-Tuyet-${activeEventSide}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  triggerOpenBurst(1.1);
  showToast('Đã lưu tấm thiệp VIP của riêng bạn về máy!', 'success');
}

/* --- CHIA SẺ NHANH THIỆP MỜI (WEB SHARE API + FALLBACK COPY LINK) --- */
async function shareInvitation() {
  const { groom, bride } = WEDDING_CONFIG.couple;
  const shareUrl = window.location.href;
  const title = `Thiệp Mời Cưới — ${groom.shortName} & ${bride.shortName}`;
  const text = `Trân trọng kính mời bạn đến chung vui lễ thành hôn của ${groom.fullName} & ${bride.fullName} ngày ${WEDDING_CONFIG.event.dateDisplay}!`;

  if (navigator.share) {
    try {
      await navigator.share({ title, text, url: shareUrl });
      triggerOpenBurst(0.8);
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(shareUrl);
    } else {
      const ta = document.createElement('textarea');
      ta.value = shareUrl;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    triggerOpenBurst(0.8);
    showToast('Đã sao chép link thiệp mời — bạn có thể gửi qua Zalo/Messenger ngay!', 'success');
  } catch (e) {
    showToast('Không thể sao chép tự động, bạn hãy copy đường dẫn trên trình duyệt nhé!', 'error');
  }
}

/* --- MOBILE BOTTOM BAR & DESKTOP NAV ACTIVE TRACKING --- */
function initMobileDock() {
  const dockLinks = document.querySelectorAll('.mobile-dock__item[data-dock-target]');
  const navLinks = document.querySelectorAll('.desktop-nav__link[data-nav-target]');
  if ((!dockLinks.length && !navLinks.length) || typeof IntersectionObserver === 'undefined') return;

  const ids = new Set();
  dockLinks.forEach((el) => ids.add(el.dataset.dockTarget));
  navLinks.forEach((el) => ids.add(el.dataset.navTarget));
  const sections = Array.from(ids).map((id) => document.getElementById(id)).filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        dockLinks.forEach((l) => l.classList.toggle('active', l.dataset.dockTarget === id));
        navLinks.forEach((l) => l.classList.toggle('active', l.dataset.navTarget === id));
      }
    });
  }, { threshold: 0.25, rootMargin: '-12% 0px -40% 0px' });

  sections.forEach((s) => observer.observe(s));
}


/* ============================================================
   7. BOOTSTRAP
   ============================================================ */

function applyThemeColors(theme) {
  if (!theme) return;
  const root = document.documentElement;
  const setVar = (name, rgbName, hex) => {
    if (!hex) return;
    root.style.setProperty(name, hex);
    if (rgbName) {
      const rgb = hexToRgbTriplet(hex);
      if (rgb) root.style.setProperty(rgbName, rgb);
    }
  };
  setVar('--silk', '--silk-rgb', theme.silk);
  setVar('--burgundy', '--burgundy-rgb', theme.burgundy);
  if (theme.burgundyDark) root.style.setProperty('--burgundy-dark', theme.burgundyDark);
  setVar('--gold', '--gold-rgb', theme.gold);
  if (theme.goldLight) root.style.setProperty('--gold-light', theme.goldLight);
  setVar('--ink', '--ink-rgb', theme.ink);
}

function init() {
  const guestName = getInvitedGuestName();
  document.title = guestName
    ? `Kính mời ${guestName} — Thiệp Cưới ${WEDDING_CONFIG.couple.groom.shortName} & ${WEDDING_CONFIG.couple.bride.shortName}`
    : `Thiệp Mời Cưới — ${WEDDING_CONFIG.couple.groom.shortName} & ${WEDDING_CONFIG.couple.bride.shortName} | ${WEDDING_CONFIG.event.dateDisplay}`;

  applyThemeColors(WEDDING_CONFIG.theme);
  renderAllSections(WEDDING_CONFIG);

  initThreeJS();
  initWeddingRings3D();
  initThemeSwitcher();
  initMusic();
  initVelvetCurtain();
  initOpenButton();

  document.getElementById('btn-add-calendar')?.addEventListener('click', generateICSFile);
  document.getElementById('btn-download-vip')?.addEventListener('click', downloadVIPCard);
  document.getElementById('btn-share-invite')?.addEventListener('click', shareInvitation);
  document.getElementById('btn-launch-lantern')?.addEventListener('click', () => {
    const guest = getInvitedGuestName() || document.getElementById('rsvp-name')?.value?.trim() || '';
    launchWishLantern(guest, 2);
    triggerOpenBurst(1.1);
    showToast('Đèn hoa đăng chúc phúc đã bay lên bầu trời!', 'info');
  });

  startCountdown(WEDDING_CONFIG.event.date, WEDDING_CONFIG.event.welcomeTime);
  initEventVenueSwitcher();
  initImageFallbacks();
  initGalleryCoverflow();
  initStoryScrollytelling();
  initSignaturePad();
  initLightbox();
  initRSVP();
  initGiftSection();
  initMobileDock();
  initTiltEffect();
  initScrollParallax();
}

document.addEventListener('DOMContentLoaded', init);
