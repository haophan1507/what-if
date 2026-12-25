// Hàm chuyển động thuần theo thời gian t (giây). Thuật toán lấy từ
// tham-khao/explainer-video (runtime/motion.js và face() của demo/index.html).

export const TAU = Math.PI * 2;

export function clamp(v: number, a = 0, b = 1): number {
  return v < a ? a : v > b ? b : v;
}

export function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

export function smoothstep(a: number, b: number, x: number): number {
  if (Math.abs(b - a) < 1e-9) return 0;
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
}

export function ramp(t: number, batDau: number, dai: number): number {
  return smoothstep(batDau, batDau + dai, t);
}

// Lò xo tắt dần 0 -> 1 (độ cứng 190, cản 20, khối lượng 1 như mẫu).
export function spring(t: number): number {
  if (t <= 0) return 0;
  const w0 = Math.sqrt(190);
  const zeta = 20 / (2 * w0);
  const wd = w0 * Math.sqrt(1 - zeta * zeta);
  const bien = Math.exp(-zeta * w0 * t);
  return 1 - bien * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
}

// Độ mở mắt: 1 là mở, 0.06 là nhắm; chu kỳ 3,1 giây, pha lệch theo nhân vật.
export function chopMat(t: number, pha: number): number {
  return clamp((Math.abs(((t + pha * 0.61) % 3.1) - 1.55) - 0.016) * 22, 0.06, 1);
}

// Độ mở miệng khi nói, trong 0..1.
export function moMieng(t: number, pha: number): number {
  return (0.5 + 0.5 * Math.sin(t * 22 + pha)) * Math.abs(Math.sin(t * 4.8 + pha));
}
