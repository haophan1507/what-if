// Bảng trắng báo giá, chuyển từ board() (nhánh ngang) trong tham-khao/explainer-video/demo/index.html.
import {Fragment, type ReactNode} from 'react';
import {Chu} from '../chu';
import {Duong, Hop, Net, Nhom} from '../co-so';
import {ramp, spring} from '../dong';
import {MAU} from '../mau';
import {Xu} from './Xu';

const KHUNG = '#283032';
const DO_GACH = '#E3041C';

// Gạch chéo chồng xu cũ, đẩy sang trái, rồi hiện mũi tên và giá mới.
// Chữ "100 đô", "50 đô" dài hơn "$100", "$50" của mẫu nên cỡ chữ nhỏ hơn và gạch chân dài hơn.
// Chữ đặt theo đường chân chữ, chỉnh theo ảnh để tâm chữ hoa và chữ số trùng mẫu.
// t là giây tính từ lúc cảnh bắt đầu; children vẽ đè lên mặt bảng, theo tọa độ của bảng.
export const Bang: React.FC<{x: number; y: number; s: number; t: number; children?: ReactNode}> = ({x, y, s, t, children}) => {
  const truot = ramp(t, 1.14, 0.57);
  const hien = spring(t - 1.93);
  const gach = ramp(t, 0.39, 0.29);
  const gachNguoc = ramp(t, 0.74, 0.29);
  const giam = ramp(t, 1.59, 0.37);
  const gachChan = ramp(t, 2.9, 0.47);
  return (
    <Nhom x={x} y={y} s={s}>
      {[-573, 573].map((chan) => (
        <Fragment key={chan}>
          <Hop x={chan - 13} y={284} w={26} h={248} mau={KHUNG} />
          <Hop x={chan - 83} y={532} w={166} h={20} mau={KHUNG} r={9} />
        </Fragment>
      ))}
      <Hop x={-623} y={-344} w={1246} h={688} mau="#2C3437" r={37} />
      <Hop x={-608} y={-329} w={1216} h={658} mau={MAU.trang} r={24} />
      <Hop x={-136} y={316} w={272} h={25} mau="#4D565C" r={4} />
      <Hop x={-91} y={296} w={110} h={18} mau="#EF334F" r={5} />
      <Hop x={-91} y={296} w={28} h={18} mau={MAU.muc} r={3} />
      <Nhom x={0} y={-6}>
        <Chu chu="GIÁ TRÁI PHIẾU" x={0} y={-206.5} co={52} mau="#242333" can="middle" rongToiDa={441} />
        <Nhom x={-166 * truot} y={0}>
          <Xu x={0} y={90} so={10} />
          {gach > 0 && <Net x1={-113} y1={-149} x2={-113 + 226 * gach} y2={-149 + 267 * gach} mau={`${DO_GACH}E8`} day={43} />}
          {gachNguoc > 0 && <Net x1={113} y1={-149} x2={113 - 226 * gachNguoc} y2={-149 + 267 * gachNguoc} mau={`${DO_GACH}E8`} day={43} />}
          <Chu chu="100 đô" x={0} y={221.7} co={72} mau={MAU.muc} can="middle" />
        </Nhom>
        {giam > 0 && (
          <Nhom x={-3} y={-22} s={giam}>
            <Duong d="M-40 -42L33 49" mau={DO_GACH} day={24} />
            <Duong d="M54 75L-19 54L52 7Z" mau={DO_GACH} />
          </Nhom>
        )}
        {hien > 0 && (
          <Nhom x={171} y={90} s={hien}>
            <Xu x={0} y={0} so={5} />
            <Chu chu="50 đô" x={0} y={132.4} co={74} mau="#137563" can="middle" />
            {gachChan > 0 && <Net x1={-108} y1={166} x2={-108 + 206 * gachChan} y2={166 - 3 * gachChan} mau="#199781" day={8} />}
          </Nhom>
        )}
      </Nhom>
      {children}
    </Nhom>
  );
};
