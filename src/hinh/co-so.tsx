// Khối SVG cơ sở, mỗi khối ứng với một hàm vẽ canvas của mẫu:
// Nhom = local, Hop = box, Oval = oval, Net = line, Duong = path.
import type {ReactNode} from 'react';

export function Nhom({x, y, s = 1, xoay = 0, latX, children}: {
  x: number; y: number; s?: number; xoay?: number; latX?: boolean; children?: ReactNode;
}) {
  const goc = (xoay * 180) / Math.PI;
  return <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${latX ? -s : s} ${s})`}>{children}</g>;
}

export function Hop({x, y, w, h, mau, r = 0}: {
  x: number; y: number; w: number; h: number; mau: string; r?: number;
}) {
  // Canvas giữ góc tròn đều khi r quá lớn; SVG thì không, nên kẹp r ở đây.
  return <rect x={x} y={y} width={w} height={h} rx={Math.min(r, w / 2, h / 2)} fill={mau} />;
}

export function Oval({x, y, rx, ry, mau}: {x: number; y: number; rx: number; ry: number; mau: string}) {
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={mau} />;
}

export function Net({x1, y1, x2, y2, mau, day}: {
  x1: number; y1: number; x2: number; y2: number; mau: string; day: number;
}) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={mau} strokeWidth={day} strokeLinecap="round" />;
}

// Có day thì vẽ nét, không thì tô kín.
export function Duong({d, mau, day}: {d: string; mau: string; day?: number}) {
  return day
    ? <path d={d} fill="none" stroke={mau} strokeWidth={day} strokeLinecap="round" strokeLinejoin="round" />
    : <path d={d} fill={mau} />;
}
