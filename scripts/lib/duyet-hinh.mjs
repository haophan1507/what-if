// Phần thuần của lệnh duyet-hinh.

/** Các bảng duyệt (id bắt đầu bằng "Bang"); có tiền tố thì chỉ giữ id bắt đầu bằng một trong số đó. Giữ thứ tự, không trùng. */
export const chonComp = (ids, tienTo) =>
  [...new Set(ids)].filter((id) => id.startsWith('Bang') && (!tienTo.length || tienTo.some((t) => id.startsWith(t))));

/** Trong các tệp của out/duyet-hinh/, ảnh bảng duyệt cũ cần xóa trước khi xuất lại toàn bộ. */
export const chonTepXoa = (tenTep) => tenTep.filter((t) => /^Bang.*\.png$/.test(t));

