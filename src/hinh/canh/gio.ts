// Giờ trong ngày và bố cục dùng chung cho mọi bối cảnh. Bối cảnh chỉ khai bảng màu ban ngày, đêm và hoàng hôn suy ra ở đây.
// Tệp thuần (Node đọc thẳng): không JSX, không nhập tệp .tsx.

export type Gio = 'ngay' | 'dem' | 'hoang-hon';
export const CAC_GIO: readonly Gio[] = ['ngay', 'hoang-hon', 'dem'];
export type BoCuc = 'thuong' | 'rong';

type Rgb = [number, number, number];

const TRON: Record<Gio, (mau: Rgb) => Rgb> = {
  ngay: (mau) => mau,
  // Đêm: hạ sáng rồi nâng nền chàm, lam được giữ nhiều nhất nên màu ngả xanh sẫm mà không xám.
  dem: ([r, g, b]) => [r * 0.26 + 20, g * 0.3 + 24, b * 0.38 + 60],
  // Hoàng hôn: bớt lục và lam, thêm đỏ. Màu lạnh (lam trội hơn đỏ) được bù đỏ nhiều hơn để trời ngả hồng, không xám.
  'hoang-hon': ([r, g, b]) => [r * 0.98 + 16 + 0.5 * Math.max(0, b - r), g * 0.79 + 8, b * 0.72 + 18],
};

const haiChuSo = (so: number) => Math.min(255, Math.round(so)).toString(16).padStart(2, '0');

// '#RRGGBB' hoặc '#RRGGBBAA' → cùng dạng, chữ hoa. Độ trong giữ nguyên.
export function theoGio(mau: string, gio: Gio): string {
  if (!/^#([0-9a-f]{6}|[0-9a-f]{8})$/i.test(mau)) throw new Error(`Không phải màu #RRGGBB hay #RRGGBBAA: "${mau}"`);
  const rgb = [1, 3, 5].map((i) => parseInt(mau.slice(i, i + 2), 16)) as Rgb;
  return `#${TRON[gio](rgb).map(haiChuSo).join('')}${mau.slice(7)}`.toUpperCase();
}

// Đổi cả bảng màu theo giờ, rồi ghi đè những màu chọn tay trong de[gio] (đèn, cửa sổ sáng…).
export function bangTheoGio<T extends Record<string, string | readonly string[]>>(
  ngay: T, gio: Gio, de?: Partial<Record<Gio, Partial<T>>>,
): T {
  const doi = Object.entries(ngay).map(([ten, mau]) =>
    [ten, typeof mau === 'string' ? theoGio(mau, gio) : mau.map((m) => theoGio(m, gio))]);
  return {...Object.fromEntries(doi), ...de?.[gio]} as T;
}
