// Tính khuỷu tay theo sleeve() trong tham-khao/explainer-video/demo/index.html.

export type Diem = [number, number];

export const VAI_X = 51;
export const VAI_Y = 105;
export const DOT = 89; // chiều dài mỗi đốt tay

// ben: -1 là tay trái trên màn hình, 1 là tay phải.
// khuyu: đặt tay để tay bắt qua ngực không bị lật khớp; bỏ trống thì tự tính.
// goc: góc cẳng tay (radian).
export function tinhKhuyu(ben: -1 | 1, coTay: Diem, khuyu?: Diem): {khuyu: Diem; goc: number} {
  const k = khuyu ?? tuTinh(ben, coTay);
  return {khuyu: k, goc: Math.atan2(coTay[1] - k[1], coTay[0] - k[0])};
}

function tuTinh(ben: -1 | 1, [x, y]: Diem): Diem {
  const vaiX = VAI_X * ben;
  const vx = x - vaiX, vy = y - VAI_Y;
  const dai = Math.hypot(vx, vy);
  // Pháp tuyến của đoạn vai–cổ tay; cổ tay với ra ngoài quá 22 thì đảo phía gập.
  const phia = vx * ben > 22 ? -1 : 1;
  // Cổ tay quá tầm với (hoặc đúng 2 đốt) thì lệch bằng 0: tay duỗi thẳng.
  const lech = Math.min(71, Math.sqrt(Math.max(0, DOT * DOT - (dai * dai) / 4)));
  const k = (phia * lech) / (dai || 1);
  return [(vaiX + x) / 2 + vy * ben * k, (VAI_Y + y) / 2 - vx * ben * k];
}
