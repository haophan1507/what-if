// Hình thật (ảnh, clip quay thật) dùng trong cảnh: đọc chỗ bảng cảnh xin hình thật, đọc danh sách nguồn của tập,
// và kiểm mọi tệp mã cảnh dùng đều có trên đĩa và có nguồn. Mọi hàm đều thuần.
// Tệp nằm ở public/<mã>/hinh-that/<tên> (không vào git); mã cảnh viết '<mã>/hinh-that/<tên>'.
// Nguồn nằm ở episodes/<mã>-<slug>/hinh-that.md (vào git).

const DUOI_ANH = 'png|jpe?g|webp', DUOI_CLIP = 'mp4|webm|mov';

export const laClip = (tep) => new RegExp(`\\.(?:${DUOI_CLIP})$`, 'i').test(tep);

/** Các dòng của bảng cảnh (kết quả docBangCanh) có ô Diễn tả mở bằng "hình thật:". */
export const canHinhThat = (bang) => bang.flatMap((ch) => ch.dong.flatMap((d) => {
  const m = d.dienTa.match(/^\s*hình thật:\s*(.*)$/i);
  return m ? [{chuong: ch.chuong, soDong: d.soDong, cau: d.cau, moTa: m[1].trim()}] : [];
}));

/** Đường dẫn hình thật viết trong mã cảnh, theo thứ tự gặp, không lặp. */
export const tepTrongMa = (text) => [...new Set(
  [...text.matchAll(new RegExp(`['"\`]([\\w-]+/hinh-that/[\\w.-]+\\.(?:${DUOI_ANH}|${DUOI_CLIP}))['"\`]`, 'gi'))].map((m) => m[1]),
)];

const o = (s) => (s === undefined || /^[-–—]?$/.test(s.trim()) ? '' : s.trim());

/** hinh-that.md: bảng | Tệp | Trang gốc | Tác giả | Giấy phép | Ngày tải |. Trả Map tên tệp → {trang, tacGia, giayPhep, ngay}. */
export const docNguonHinh = (md) => {
  const kq = new Map();
  for (const dong of md.split('\n')) {
    if (!dong.startsWith('|')) continue;
    const [tep, trang, tacGia, giayPhep, ngay] = dong.replace(/^\|/, '').replace(/\|\s*$/, '').split(/(?<!\\)\|/).map((x) => x.trim());
    if (!tep || tep === 'Tệp' || /^:?-{3,}/.test(tep)) continue;
    kq.set(tep, {trang: o(trang), tacGia: o(tacGia), giayPhep: o(giayPhep), ngay: o(ngay)});
  }
  return kq;
};

/** tepDung: kết quả tepTrongMa; nguon: kết quả docNguonHinh; coTep(tep): tệp có trong public/ không. Trả danh sách lỗi. */
export const kiemHinhThat = ({tepDung, nguon, coTep}) => {
  const loi = [];
  for (const tep of tepDung) {
    const ten = tep.split('/').pop();
    if (!coTep(tep)) { loi.push(`hình thật "${tep}" không có trong public/; tải về đúng tên, hoặc sửa tên trong mã cảnh`); continue; }
    const n = nguon.get(ten);
    if (!n) { loi.push(`hình thật "${ten}" chưa có dòng nào trong hinh-that.md của tập; thêm trang gốc và giấy phép`); continue; }
    const thieu = [!n.trang && 'trang gốc', !n.giayPhep && 'giấy phép'].filter(Boolean);
    if (thieu.length) loi.push(`hình thật "${ten}": dòng trong hinh-that.md thiếu ${thieu.join(', ')}`);
  }
  return loi;
};

export const MAU_HINH_THAT = `# Hình thật của tập

Mỗi ảnh hoặc clip thật dùng trong cảnh một dòng. Tệp nằm ở \`public/<mã>/hinh-that/\` và không vào git; tệp này thì có.
Chỉ lấy từ nguồn cho dùng lại trong video kiếm tiền; lệnh \`npm run kiem\` báo lỗi khi một tệp thiếu trang gốc hoặc giấy phép.

| Tệp | Trang gốc | Tác giả | Giấy phép | Ngày tải |
|---|---|---|---|---|
`;
