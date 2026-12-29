/**
 * ============================================================
 * GOOGLE APPS SCRIPT — ĐỒNG BỘ RSVP & SỔ LƯU BÚT 2 CHIỀU
 * Thiệp Mời Cưới Hào & Tuyết (20 – 21.02.2027)
 * ============================================================
 *
 * HƯỚNG DẪN CÀI ĐẶT TRONG 60 GIÂY (MIỄN PHÍ 100%):
 * 1. Tạo một Google Sheet mới trên Google Drive (đặt tên: "RSVP Đám Cưới Hào & Tuyết").
 * 2. Vào menu: Tiện ích mở rộng (Extensions) → Apps Script.
 * 3. Xóa toàn bộ code mặc định, dán toàn bộ file này vào → bấm Lưu (Ctrl+S).
 * 4. Bấm "Triển khai" (Deploy) → "Tạo triển khai mới" (New deployment):
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi dưới tên: Tôi (Me)
 *    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
 * 5. Bấm Triển khai → Cấp quyền → Copy URL Web App (dạng https://script.google.com/macros/s/.../exec).
 * 6. Dán URL đó vào trường `rsvp:` trong `WEDDING_CONFIG` ở file `script.js` và push lên GitHub.
 */

const SHEET_NAME = 'RSVP';

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['Thời gian', 'Họ và tên', 'Trạng thái', 'Số người', 'Lời chúc', 'Nhà mời']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * Nhận xác nhận tham dự & lời chúc mới từ thiệp cưới (POST)
 */
function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet();

    const name = String(data.name || '').trim().slice(0, 120);
    if (!name) {
      return jsonResponse({ ok: false, error: 'Missing name' });
    }

    const status = data.status === 'declined' ? 'declined' : 'attending';
    const guests = status === 'attending' ? Math.max(1, Math.min(10, parseInt(data.guests, 10) || 1)) : 0;
    const wishes = String(data.wishes || '').trim().slice(0, 600);
    const side = data.side === 'bride' ? 'Nhà Gái' : 'Nhà Trai';
    const timeStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');

    sheet.appendRow([timeStr, name, status === 'attending' ? 'Có tham dự' : 'Xin phép vắng', guests, wishes, side]);
    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

/**
 * Trả danh sách lời chúc mới nhất để đồng bộ Sổ Lưu Bút giữa mọi khách mời (GET)
 */
function doGet() {
  try {
    const sheet = getOrCreateSheet();
    const values = sheet.getDataRange().getValues();
    const wishes = [];

    for (let i = values.length - 1; i >= 1; i--) {
      const row = values[i];
      const wishText = String(row[4] || '').trim();
      if (!wishText) continue;
      wishes.push({
        name: String(row[1] || 'Khách mời'),
        status: String(row[2] || '').indexOf('vắng') !== -1 ? 'declined' : 'attending',
        wishes: wishText,
      });
      if (wishes.length >= 40) break;
    }

    return jsonResponse({ ok: true, wishes: wishes });
  } catch (err) {
    return jsonResponse({ ok: false, wishes: [] });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
