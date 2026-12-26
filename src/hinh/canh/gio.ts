// Giờ trong ngày và bố cục dùng chung cho mọi bối cảnh. Bối cảnh khai bảng màu ban ngày và một ánh cho mỗi giờ;
// đêm và hoàng hôn suy ra ở đây. Ghi đè chỉ dành cho thứ phát sáng (đèn, kính sáng, màn hình) và vài màu có ghi lý do;
// xem số ghi đè bằng node scripts/do-mau-gio.mjs.
// Tệp thuần (Node đọc thẳng): không JSX, không nhập tệp .tsx.

export type Gio = 'ngay' | 'dem' | 'hoang-hon';
export const CAC_GIO: readonly Gio[] = ['ngay', 'hoang-hon', 'dem'];
export type BoCuc = 'thuong' | 'rong';

type Rgb = [number, number, number];

// Ánh của một giờ: màu mà vật trắng ngả sang ở giờ đó. Đêm ở phòng ngủ ngả chàm, ở quán nước ngả tím, nên mỗi nơi chọn được ánh riêng.
export type Anh = Partial<Record<Gio, string>>;
// Ánh chung cho nơi không khai: hoàng hôn kem hồng, đêm chàm. Nơi ngoài trời có cỏ nên khai ánh đêm ngả lam lục hơn,
// ví dụ '#5A7CB6' của công viên. Mảnh chung trong manh/ có ánh riêng, không theo ánh của nơi.
export const ANH_CHUNG = {'hoang-hon': '#FEE4D3', dem: '#7A88B6'} as const;

// Màu = ánh × (nen + (1 − nen) × màu ngày), từng kênh, sau khi màu ngày bớt rực đi một phần (bac).
// nen: phần ánh còn lại trên vật đen. bac: đêm mắt thấy màu nhạt đi.
// am: phần lục bớt ở màu vàng và cam (đỏ > lục > lam); thiếu nó thì chúng dưới ánh chàm ra nâu ô liu.
const SUY: Record<'hoang-hon' | 'dem', {nen: Rgb; bac: number; am: number}> = {
  'hoang-hon': {nen: [0.08, 0.01, 0.05], bac: 0, am: 0},
  dem: {nen: [0.08, 0.08, 0.11], bac: 0.1, am: 0.4},
};

const docRgb = (mau: string) => [1, 3, 5].map((i) => parseInt(mau.slice(i, i + 2), 16)) as Rgb;
const haiChuSo = (so: number) => Math.round(so).toString(16).padStart(2, '0');

// '#RRGGBB' hoặc '#RRGGBBAA' → cùng dạng, chữ hoa. Độ trong giữ nguyên. anh: '#RRGGBB', bỏ trống thì dùng ánh chung.
export function theoGio(mau: string, gio: Gio, anh?: string): string {
  if (!/^#([0-9a-f]{6}|[0-9a-f]{8})$/i.test(mau)) throw new Error(`Không phải màu #RRGGBB hay #RRGGBBAA: "${mau}"`);
  if (anh !== undefined && !/^#[0-9a-f]{6}$/i.test(anh)) throw new Error(`Ánh phải là màu #RRGGBB: "${anh}"`);
  if (gio === 'ngay') return mau.toUpperCase();
  if (!Object.hasOwn(SUY, gio)) throw new Error(`Không có giờ "${gio}", chỉ có: ${CAC_GIO.join(', ')}`);
  const [sang, {nen, bac, am}] = [docRgb(anh ?? ANH_CHUNG[gio]), SUY[gio]];
  const rgb = docRgb(mau);
  const xam = 0.3 * rgb[0] + 0.59 * rgb[1] + 0.11 * rgb[2];
  const nhat = rgb.map((v) => v + (xam - v) * bac) as Rgb;
  nhat[1] -= am * Math.max(0, Math.min(nhat[0] - nhat[1], nhat[1] - nhat[2]));
  const doi = nhat.map((v, i) => sang[i]! * (nen[i]! + ((1 - nen[i]!) * v) / 255));
  return `#${doi.map(haiChuSo).join('')}${mau.slice(7)}`.toUpperCase();
}

// Đổi cả bảng màu theo giờ, rồi ghi đè những màu chọn tay trong de[gio] (đèn, cửa sổ sáng…).
// anh: ánh riêng của nơi đó theo giờ. Cách chọn: nhìn màu vật trắng (hoặc mảng lớn nhất) phải ra ở giờ đó.
export function bangTheoGio<T extends Record<string, string | readonly string[]>>(
  ngay: T, gio: Gio, de?: Partial<Record<Gio, Partial<T>>>, anh?: Anh,
): T {
  const doi = Object.entries(ngay).map(([ten, mau]) =>
    [ten, typeof mau === 'string' ? theoGio(mau, gio, anh?.[gio]) : mau.map((m) => theoGio(m, gio, anh?.[gio]))]);
  return {...Object.fromEntries(doi), ...de?.[gio]} as T;
}
