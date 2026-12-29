// Khối dùng chung của ảnh bìa. Ảnh bìa vẽ trong KhungHinh như mọi cảnh, xuất một khung tĩnh.
import type {FC} from 'react';
import {Chu} from './chu';
import {Duong, Hop, Nhom} from './co-so';
import {MAU} from './mau';

// Tia nền tỏa từ (x, y) ra kín khung: `so` cặp nan sáng tối, nan sáng tô màu `mau` (nên là màu mờ đè lên nền).
export const TiaNen: FC<{x: number; y: number; mau: string; so?: number; lech?: number}> = ({x, y, mau, so = 12, lech = 0}) => {
  const R = 2600, buoc = Math.PI / so;
  const diem = (a: number) => `${(x + R * Math.cos(a)).toFixed(1)} ${(y + R * Math.sin(a)).toFixed(1)}`;
  return (
    <>
      {Array.from({length: so}, (_, i) => {
        const a = lech + 2 * i * buoc;
        return <Duong key={i} d={`M${x} ${y}L${diem(a)}L${diem(a + buoc)}Z`} mau={mau} />;
      })}
    </>
  );
};

// rong: bề ngang tối đa của dòng, chữ tự thu cỡ cho vừa. nen: có thì chữ nằm trên một mảng màu rộng đúng `rong`.
export type DongBia = {chu: string; co: number; rong: number; mau?: string; nen?: string};

// Khối chữ xếp dọc, canh trái. (x, y): góc trái trên. Chữ nét 900, ảnh bìa nên có tối đa ba dòng.
// khoi: độ dày khối nổi (đơn vị khung hình) đổ về phía dưới bên phải, màu `mauKhoi`.
export const ChuBia: FC<{x: number; y: number; dong: DongBia[]; xoay?: number; khoi?: number; mauKhoi?: string}> = ({
  x, y, dong, xoay, khoi = 14, mauKhoi = MAU.muc,
}) => {
  const lop = Array.from({length: Math.ceil(khoi / 2)}, (_, i) => khoi - 2 * i);   // vẽ từ lớp xa nhất về gần
  let yy = 0;
  return (
    <Nhom x={x} y={y} xoay={xoay}>
      {dong.map((d) => {
        const cao = d.co * 1.16, le = d.co * 0.16, tren = yy, r = d.co * 0.12;
        yy += cao + d.co * 0.12;
        const chu = (dx: number, mau: string) => (
          <Chu key={dx} chu={d.chu} x={(d.nen ? le : 0) + dx} y={tren + cao / 2 + dx} co={d.co} net={900} mau={mau}
            rongToiDa={d.rong - (d.nen ? 2 * le : 0)} giua />
        );
        return (
          <g key={d.chu}>
            {d.nen
              ? lop.map((k) => <Hop key={k} x={k} y={tren + k} w={d.rong} h={cao} mau={mauKhoi} r={r} />)
              : lop.map((k) => chu(k, mauKhoi))}
            {d.nen ? <Hop x={0} y={tren} w={d.rong} h={cao} mau={d.nen} r={r} /> : null}
            {chu(0, d.mau ?? MAU.kem)}
          </g>
        );
      })}
    </Nhom>
  );
};
