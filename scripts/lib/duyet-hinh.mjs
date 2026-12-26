// Phần thuần của lệnh duyet-hinh.

/** Các bảng duyệt (id bắt đầu bằng "Bang"); có tiền tố thì chỉ giữ id bắt đầu bằng một trong số đó. Giữ thứ tự, không trùng. */
export const chonComp = (ids, tienTo) =>
  [...new Set(ids)].filter((id) => id.startsWith('Bang') && (!tienTo.length || tienTo.some((t) => id.startsWith(t))));

/** Trong các tệp của out/duyet-hinh/, ảnh bảng duyệt cũ cần xóa trước khi xuất lại toàn bộ. */
export const chonTepXoa = (tenTep) => tenTep.filter((t) => /^Bang.*\.png$/.test(t));

/**
 * Bốn ô của ảnh so sánh một nơi (1920×1080, mỗi ô 960×540): hàng trên ngày, hàng dưới đêm; cũ bên trái, mới bên phải.
 * `tep` là "goc/<tên>-<giờ>" (ảnh mốc trước kho rộng) hoặc "moi/<tên>-<giờ>" (ảnh vừa chụp).
 */
export const oSoSanh = (ten) => ['ngay', 'dem'].flatMap((gio, hang) =>
  ['goc', 'moi'].map((ban, cot) => ({tep: `${ban}/${ten}-${gio}`, trai: cot * 960, tren: hang * 540})));

/** Tám nơi có trước kho rộng. Khai cố định: thiếu ảnh mốc thì phải báo lỗi, không được lặng lẽ bỏ qua nơi ấy. */
export const NOI_CU = ['phong-ngu', 'phong-khach', 'van-phong', 'lop-hoc', 'phong-kham', 'quan-nuoc', 'pho', 'cong-vien'];

/** Các ảnh mốc <nơi>-<ngay|dem>.png của tám nơi cũ không có trong danh sách tệp. */
export const tepMocThieu = (tenTep) => {
  const co = new Set(tenTep);
  return NOI_CU.flatMap((ten) => ['ngay', 'dem'].map((gio) => `${ten}-${gio}.png`)).filter((t) => !co.has(t));
};
