// Đo công thức màu theo giờ (gio.ts) với các bảng màu trong mã bối cảnh: đọc bảng từ mã nguồn, so bằng ΔE-OK2.
import fs from 'node:fs';
import path from 'node:path';
import {bangTheoGio} from '../../src/hinh/canh/gio.ts';
import {MAU} from '../../src/hinh/mau.ts';
import {ROOT} from './paths.mjs';

/**
 * ΔE-OK2 × 100 từ đây trở xuống coi là gần. Đã xem ảnh thử: ở 4 cỏ, vỉa hè, sàn quán đổi sắc thấy rõ;
 * ở 3 vẫn còn nhận ra ở mảng lớn (cỏ công viên, ghế sofa) khi đặt cạnh ảnh cũ. Muốn mắt không thấy thì phải khoảng 2.
 */
export const NGUONG = 3;
export const HAI_GIO = ['hoang-hon', 'dem'];

/** Thứ phát sáng: luôn chọn tay, kể cả khi công thức tình cờ ra gần. */
export const PHAT_SANG = {
  'PhongNgu.tsx:NGAY': ['chup'], 'VanPhong.tsx:NGAY': ['sang'], 'LopHoc.tsx:NGAY': ['oSang'],
  'Pho.tsx:NGAY': ['kinh', 'kinhToi'], 'manh/den.tsx:BANG': ['chup'],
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
 * Không dùng OKLab thường: ở đó cỏ vàng ngả xanh hay mặt đường tím ngả ô liu chỉ cách 3, mà nhìn hình thấy rõ.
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

const ds = (v) => [v].flat();
/**
 * Đo một bảng ở một giờ. moc: bảng màu chọn tay để so; không có thì so với màu nơi đó đang vẽ.
 * Mỗi mục: suy (ΔE giữa màu thuần công thức và mốc), ve (ΔE giữa màu đang vẽ và mốc), so (số màu, bảng con tính từng màu).
 */
export const doBang = ({ten, ngay, de, anh}, gio, moc) => {
  const ve = bangTheoGio(ngay, gio, de, anh);
  const suy = bangTheoGio(ngay, gio, undefined, anh);
  const dich = moc?.[gio] ?? ve;
  const xa = (a, b) => Math.max(...ds(a).map((m, i) => deltaE(m, ds(b)[i])));
  return Object.keys(ngay).map((t) => ({
    ten: t, so: ds(ngay[t]).length, ghiDe: de[gio]?.[t] !== undefined, phatSang: PHAT_SANG[ten]?.includes(t) ?? false,
    suy: xa(suy[t], dich[t]), ve: xa(ve[t], dich[t]),
  }));
};
export const demGhiDe = (muc) => muc.filter((m) => m.ghiDe).reduce((s, m) => s + m.so, 0);

/** Tám nơi và các mảnh, đúng màu người dùng đã duyệt trước khi chỉnh công thức. Duyệt màu mới cho một nơi thì sửa mục của nơi đó. */
export const docMoc = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/test/moc-mau-gio.json'), 'utf8'));
