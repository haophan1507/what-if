// Sổ vai của kênh. Khung người chung lấy từ mẫu; vai chỉ khai màu, tóc, áo, phụ kiện.

export type KieuToc = 'reNgoi' | 'bui' | 'hoaRam' | 'vuot' | 'xoanNgan' | 'dai' | 'duoiNgua' | 'tocBac';
export type KieuAo = 'vest' | 'aoThun' | 'doNgu' | 'blouse';
export type PhuKien = 'kinh' | 'kinhDen' | 'rau' | 'khuyenTai' | 'no';

// da: màu da; ma: má, tai trong và mũi; vien: ve áo, cổ áo, nẹp; nhan: cà vạt, nơ, sọc, cúc, dây buộc tóc;
// pha: lệch nhịp thở, chớp mắt, nói giữa các vai; con số tùy ý, chỉ để các vai không cử động cùng lúc (năm vai trong cảnh bậc thềm lấy theo mẫu).
export type Vai = {da: string; ma: string; toc: string; ao: string; vien: string; nhan: string;
  kieuToc: KieuToc; kieuAo: KieuAo; phuKien?: PhuKien; nu?: boolean; pha: number};

export const DOAN = {
  'ban': {da: '#F8C39C', ma: '#DF8A68', toc: '#4A2A1E', ao: '#E4633A', vien: '#B9472A', nhan: '#FFE0A3',
    kieuToc: 'reNgoi', kieuAo: 'aoThun', pha: 0},
  'bac-si': {da: '#E3A078', ma: '#BF7352', toc: '#2B1A20', ao: '#2F8F9D', vien: '#DDD8C6', nhan: '#EF334F',
    kieuToc: 'bui', kieuAo: 'blouse', phuKien: 'kinh', nu: true, pha: 4},
  'sep': {da: '#EFAE88', ma: '#CC7C5E', toc: '#5B2E1C', ao: '#1F4A41', vien: '#30665A', nhan: '#E0A030',
    kieuToc: 'vuot', kieuAo: 'vest', phuKien: 'rau', pha: 5},
  'dong-nghiep': {da: '#7A462E', ma: '#5C3121', toc: '#1B1418', ao: '#5B86A6', vien: '#7CA3BF', nhan: '#C8452F',
    kieuToc: 'xoanNgan', kieuAo: 'vest', pha: 3},
  'co-giao': {da: '#C68058', ma: '#9E5B3E', toc: '#3A1F1B', ao: '#7A2F5C', vien: '#9A4A79', nhan: '#FFCE44',
    kieuToc: 'dai', kieuAo: 'vest', phuKien: 'khuyenTai', nu: true, pha: 1},
  'ong-lao': {da: '#F6CBB2', ma: '#DB917B', toc: '#D9D5CC', ao: '#6B6238', vien: '#877D4C', nhan: '#AD3131',
    kieuToc: 'tocBac', kieuAo: 'vest', phuKien: 'no', pha: 2},
  'ban-than': {da: '#99593A', ma: '#743D28', toc: '#201820', ao: '#F2B632', vien: '#C98B1C', nhan: '#2A6F97',
    kieuToc: 'duoiNgua', kieuAo: 'aoThun', nu: true, pha: 6},
  'nguoi-la': {da: '#D6966C', ma: '#AF6A48', toc: '#4B4A54', ao: '#3E4A78', vien: '#56639A', nhan: '#0D0C2B',
    kieuToc: 'hoaRam', kieuAo: 'vest', phuKien: 'kinhDen', pha: 7},
} as const satisfies Record<string, Vai>;

export type TenVai = keyof typeof DOAN;
