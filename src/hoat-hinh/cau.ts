// Mốc câu kể (public/<mã>/cau.json, do scripts/moc-cau.mjs ghi) và cách neo cảnh, nhịp vào câu.
// Neo là mấy chữ đầu câu, so không phân biệt hoa thường, bỏ dấu câu. Câu lặp lại (ví dụ "Khụ.") thì thêm "#2", "#3".
// File này không có JSX để `node --test` nhập thẳng được.
import {createContext, useContext, type FC} from 'react';

export type Cau = {ch: number; i: number; text: string; start: number; end: number};

const chuan = (s: string) => s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();

// Chỉ số câu khớp neo, tìm từ câu `tu` trở đi
export const timCau = (cau: Cau[], neo: string, tu = 0): number => {
  const [chu, lan = '1'] = neo.split('#');
  const c = chuan(chu);
  let gap = 0;
  for (let k = tu; k < cau.length; k++) if (chuan(cau[k].text).startsWith(c) && ++gap === Number(lan)) return k;
  throw new Error(`Không tìm thấy câu bắt đầu bằng "${neo}" (từ câu số ${tu}). Sửa neo trong src/tap/ hoặc chạy lại scripts/moc-cau.mjs`);
};

// timCau cho một cảnh: lỗi nêu thêm số cảnh
const timCauCanh = (cau: Cau[], neo: string, tu: number, id: number) => {
  try {
    return timCau(cau, neo, tu);
  } catch (loi) {
    throw new Error(`Cảnh ${id}: ${(loi as Error).message}`);
  }
};

// Một cảnh của tập: neo là câu mở cảnh. Cảnh kéo tới câu mở cảnh sau. Cảnh cuối đã dựng kéo tới hết chương của nó
// (dựng dở tập vẫn render được), hoặc hết câu cuối cộng DUOI_CUOI giây nếu là chương cuối.
export type DinhNghiaCanh = {id: number; ten: string; neo: string; C: FC};
export type KhoangCanh = {id: number; i0: number; tu: number; den: number}; // tu, den: khung hình tính từ đầu audio

// Giây giữ hình sau câu cuối của phim, để không cắt ngay sau tiếng cuối. scripts/lib/giong.mjs có cùng số này cho phần tiếng.
export const DUOI_CUOI = 1.5;

const hetChuong = (cau: Cau[], i: number) => {
  const sau = cau.findIndex((c, k) => k > i && c.ch !== cau[i].ch);
  return sau >= 0 ? cau[sau].start : cau[cau.length - 1].end + DUOI_CUOI;
};

export const chiaCanh = (cau: Cau[], canh: DinhNghiaCanh[], fps: number): KhoangCanh[] => {
  let tu = 0;
  const mo = canh.map((c) => { const i0 = timCauCanh(cau, c.neo, tu, c.id); tu = i0; return i0; });
  return canh.map((c, k) => ({
    id: c.id, i0: mo[k],
    tu: Math.round(cau[mo[k]].start * fps),
    den: Math.round((k + 1 < canh.length ? cau[mo[k + 1]].start : hetChuong(cau, mo[k])) * fps),
  }));
};

// Trong một cảnh: n('neo') = khung hình (tính từ đầu cảnh) lúc câu bắt đầu; lech: cộng thêm giây. e('neo') = lúc câu kết thúc.
// tu: khung bắt đầu cảnh trong cả tập.
export type Ctx = {cau: Cau[]; id: number; i0: number; tu: number; dur: number; fps: number};
export const CanhCtx = createContext<Ctx | null>(null);
export const useCanh = () => {
  const c = useContext(CanhCtx);
  if (!c) throw new Error('useCanh() chỉ dùng trong một cảnh');
  const moc = (neo: string) => c.cau[timCauCanh(c.cau, neo, c.i0, c.id)];
  const n = (neo: string, lech = 0) => Math.round((moc(neo).start + lech) * c.fps) - c.tu;
  const e = (neo: string, lech = 0) => Math.round((moc(neo).end + lech) * c.fps) - c.tu;
  return {n, e, dur: c.dur, fps: c.fps, tu: c.tu};
};
