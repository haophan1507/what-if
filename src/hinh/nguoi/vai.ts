// Sổ vai của kênh. Khung người chung lấy từ mẫu; vai chỉ khai màu, tóc, áo, phụ kiện.

export type KieuToc = 'reNgoi' | 'bui' | 'hoaRam' | 'vuot' | 'xoanNgan' | 'dai' | 'duoiNgua' | 'tocBac'
  | 'maiNgang' | 'dung' | 'buiBac';
export type KieuAo = 'vest' | 'aoThun' | 'doNgu' | 'blouse' | 'soMi' | 'tapDe';

/** Áo cộc tay: tay áo dừng ở khuỷu, thân liền gấu, mặc với quần riêng màu. */
export const aoCocTay = (kieuAo: KieuAo) => kieuAo === 'aoThun' || kieuAo === 'soMi' || kieuAo === 'tapDe';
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
  // "Bạn" lúc bơ phờ: tóc dựng, đồ ngủ.
  'ban-toc-dung': {da: '#F8C39C', ma: '#DF8A68', toc: '#4A2A1E', ao: '#E4633A', vien: '#B9472A', nhan: '#FFE0A3',
    kieuToc: 'dung', kieuAo: 'doNgu', pha: 0},
  // Ba học sinh.
  'hoc-sinh-1': {da: '#FAD0B0', ma: '#E09A7C', toc: '#7B4B2C', ao: '#6FA3C4', vien: '#94BDD6', nhan: '#EDF3F6',
    kieuToc: 'maiNgang', kieuAo: 'soMi', pha: 8},
  'hoc-sinh-2': {da: '#F6C6A4', ma: '#D98B6C', toc: '#D9A24A', ao: '#4F8A5B', vien: '#77AB7F', nhan: '#F4EBC8',
    kieuToc: 'reNgoi', kieuAo: 'aoThun', pha: 9},
  'hoc-sinh-3': {da: '#E8B48C', ma: '#C07F5C', toc: '#1E1A22', ao: '#A8483C', vien: '#C97264', nhan: '#F4EBC8',
    kieuToc: 'vuot', kieuAo: 'soMi', phuKien: 'kinh', pha: 10},
  // Người phục vụ quán: áo thun, tạp dề màu nhan.
  'phuc-vu': {da: '#EBB28A', ma: '#C9805E', toc: '#2A1B1A', ao: '#3F7F6A', vien: '#2F6353', nhan: '#F4EBC8',
    kieuToc: 'xoanNgan', kieuAo: 'tapDe', pha: 11},
  // Bà lão: tóc bạc búi thấp, đeo kính.
  'ba-lao': {da: '#F2C4A6', ma: '#D48C74', toc: '#DAD6CE', ao: '#8A5A7A', vien: '#A9789A', nhan: '#F4EBC8',
    kieuToc: 'buiBac', kieuAo: 'vest', phuKien: 'kinh', nu: true, pha: 12},
} as const satisfies Record<string, Vai>;

export type TenVai = keyof typeof DOAN;
