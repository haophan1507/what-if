// Đọc các bảng màu theo giờ từ mã bối cảnh, đếm ghi đè, đo khoảng cách màu (ΔE-OK2).
import fs from 'node:fs';
import path from 'node:path';
import {bangTheoGio} from '../../src/hinh/canh/gio.ts';
import {MAU} from '../../src/hinh/mau.ts';
import {ROOT} from './paths.mjs';

export const HAI_GIO = ['hoang-hon', 'dem'];

/** Thứ phát sáng: được chọn tay vì công thức chỉ biết làm tối. */
export const PHAT_SANG = {
  'PhongNgu.tsx:NGAY': ['chup'], 'VanPhong.tsx:NGAY': ['sang'], 'LopHoc.tsx:NGAY': ['oSang'],
  'Pho.tsx:NGAY': ['kinh', 'kinhToi'], 'manh/den.tsx:BANG': ['chup'], 'phong-kham-do.tsx:NGAY': ['bien'],
};

const rgb = (m) => [1, 3, 5].map((i) => parseInt(m.slice(i, i + 2), 16));
const tuyenTinh = (c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4);
const oklab = (mau) => {
  const [r, g, b] = rgb(mau).map(tuyenTinh);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};
/**
 * ΔE-OK2 nhân 100: khoảng cách trong OKLab, hai trục sắc a, b nhân đôi. Bỏ qua độ trong.
 */
export const deltaE = (a, b) => {
  const [x, y] = [oklab(a), oklab(b)];
  return 100 * Math.hypot(x[0] - y[0], 2 * (x[1] - y[1]), 2 * (x[2] - y[2]));
};

const THU_MUC = 'src/hinh/canh';
const layHang = (ma, ten, tep) => {
  const m = ma.match(new RegExp(`^const ${ten}\\b[^\\n]*?= (\\{[\\s\\S]*?\\})(?: as const)?;$`, 'm'));
  if (!m) throw new Error(`${tep}: không đọc được bảng ${ten}`);
  return new Function('MAU', `return (${m[1]})`)(MAU);
};

/** Mọi bảng đi qua bangTheoGio trong mã bối cảnh: [{ten: 'Pho.tsx:NGAY', ngay, de, anh}]. */
export const docBang = (root = ROOT) => {
  const goc = path.join(root, THU_MUC);
  return fs.readdirSync(goc, {recursive: true}).filter((t) => t.endsWith('.tsx')).sort().flatMap((tep) => {
    const ma = fs.readFileSync(path.join(goc, tep), 'utf8');
    const cho = [...ma.matchAll(/\bbangTheoGio\((\w+), gio((?:, \w+)*)\)/g)];
    const goi = new Set(cho.map((m) => `${m[1]}${m[2]}`));
    if ((ma.match(/\bbangTheoGio\(/g) ?? []).length !== cho.length) throw new Error(`${tep}: gọi bangTheoGio theo lối script không đọc được`);
    return [...goi].map((g) => {
      const [ngay, de, anh] = g.split(', ');
      const lay = (t) => (t && t !== 'undefined' ? layHang(ma, t, tep) : {});
      return {ten: `${tep}:${ngay}`, ngay: layHang(ma, ngay, tep), de: lay(de), anh: lay(anh)};
    });
  });
};

/** Ghi đè của một bảng ở một giờ: [{ten, so, phatSang}]; so là số màu, bảng con tính từng màu. */
export const ghiDeCua = ({ten, ngay, de}, gio) => Object.keys(de[gio] ?? {})
  .map((t) => ({ten: t, so: [ngay[t]].flat().length, phatSang: PHAT_SANG[ten]?.includes(t) ?? false}));
/** Bảng màu một nơi đang vẽ ở một giờ. */
export const mauLuc = ({ngay, de, anh}, gio) => bangTheoGio(ngay, gio, de, anh);
export const tongMau = (ds) => ds.reduce((s, m) => s + m.so, 0);
