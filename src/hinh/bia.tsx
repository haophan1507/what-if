// Khối dùng chung của ảnh bìa. Ảnh bìa vẽ trong KhungHinh như mọi cảnh, xuất một khung tĩnh.
import type {FC} from 'react';
import {Chu} from './chu';
import {Hop, Nhom} from './co-so';
import {BONG, MAU} from './mau';

// rong: bề ngang tối đa của dòng, chữ tự thu cỡ cho vừa. nen: có thì chữ nằm trên một mảng màu rộng đúng `rong`.
export type DongBia = {chu: string; co: number; rong: number; mau?: string; nen?: string};

// Khối chữ xếp dọc, canh trái. (x, y): góc trái trên. Chữ nét 900, ảnh bìa nên có tối đa ba dòng.
export const ChuBia: FC<{x: number; y: number; dong: DongBia[]; xoay?: number}> = ({x, y, dong, xoay}) => {
  let yy = 0;
  return (
    <Nhom x={x} y={y} xoay={xoay}>
      {dong.map((d) => {
        const cao = d.co * 1.16, le = d.co * 0.16, tren = yy;
        yy += cao + d.co * 0.1;
        return (
          <g key={d.chu}>
            {d.nen ? (
              <>
                <Hop x={10} y={tren + 12} w={d.rong} h={cao} mau={BONG} r={d.co * 0.12} />
                <Hop x={0} y={tren} w={d.rong} h={cao} mau={d.nen} r={d.co * 0.12} />
              </>
            ) : null}
            <Chu chu={d.chu} x={d.nen ? le : 0} y={tren + cao / 2} co={d.co} net={900} mau={d.mau ?? MAU.kem}
              bong={!d.nen} rongToiDa={d.rong - (d.nen ? 2 * le : 0)} giua />
          </g>
        );
      })}
    </Nhom>
  );
};
