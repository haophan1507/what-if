// Máy quay: nội suy theo mốc, trôi theo chiều sâu, và chặn máy đi quá phần bối cảnh vẽ dư.
// File này không có JSX để `node --test` nhập thẳng được.
import {DU, YOUTUBE} from '../types.ts';
import {theoMoc} from './moc.ts';

export const GIUA_X = YOUTUBE.width / 2;
export const GIUA_Y = YOUTUBE.height / 2;

// Một mốc: tới khung này, phóng `phong` lần quanh điểm (tamX, tamY) của khung hình.
// Điểm ấy đứng yên trên màn hình khi phóng; ở phong = 1 thì tâm nào cũng cho khung gốc, không lia được.
export type MocMay = [khung: number, phong: number, tamX: number, tamY: number];
// s: độ phóng; (x, y): độ dời của máy so với giữa khung, dương là sang phải, xuống dưới.
export type May = {s: number; x: number; y: number};

export const mayTai = (moc: MocMay[], khung: number): May => {
  if (!moc.length) throw new Error('Máy quay cần ít nhất một mốc [khung, phóng, tâm x, tâm y]');
  const cot = (c: 1 | 2 | 3) => theoMoc(khung, moc.map((m): [number, number] => [m[0], m[c]]));
  const s = cot(1);
  return {s, x: ((cot(2) - GIUA_X) * (s - 1)) / s, y: ((cot(3) - GIUA_Y) * (s - 1)) / s};
};

// Máy nhìn từ một lớp có độ sâu d: lớp xa (d < 1) phóng ít và trôi chậm hơn người, lớp gần (d > 1) thì ngược lại.
export const lopTai = (m: May, d: number): May => ({s: 1 + (m.s - 1) * d, x: m.x * d, y: m.y * d});

// Phép biến hình của máy: điểm p trong cảnh hiện ở s * p + (dx, dy) trên màn hình.
export const khopKhung = ({s, x, y}: May) => ({s, dx: GIUA_X - s * (GIUA_X + x), dy: GIUA_Y - s * (GIUA_Y + y)});

const SAI_SO = 1e-6;

// Báo lỗi nếu ở khung nào đó máy nhìn ra ngoài phần vẽ dư DU của một trong các lớp sâu `lop`.
// Soát từng khung chứ không chỉ các mốc: hai mốc đều lọt mà giữa đường vẫn có thể lộ mép.
export const kiemMay = (moc: MocMay[], lop: number[]) => {
  const dau = moc[0]?.[0] ?? 0;
  const cuoi = moc[moc.length - 1]?.[0] ?? 0;
  for (let khung = dau; khung <= cuoi; khung++) {
    const m = mayTai(moc, khung);
    for (const d of lop) {
      const {s, x, y} = lopTai(m, d);
      for (const [truc, giua, doi] of [['ngang', GIUA_X, x], ['dọc', GIUA_Y, y]] as const) {
        const du = giua + DU - giua / s - Math.abs(doi);   // còn cách mép phần vẽ dư chừng này
        if (s > 0 && du >= -SAI_SO) continue;
        throw new Error(
          `Máy quay lộ mép bối cảnh theo chiều ${truc} ở khung ${khung}: phóng ${m.s.toFixed(3)}, dời (${m.x.toFixed(0)}, ${m.y.toFixed(0)}), `
          + `lớp sâu ${d} hụt ${s > 0 ? Math.ceil(-du) : 'hết'} đơn vị. Phóng lớn hơn hoặc đưa tâm về gần (${GIUA_X}, ${GIUA_Y}).`,
        );
      }
    }
  }
};
