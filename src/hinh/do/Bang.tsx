// Bảng trắng trống (khung, khay, bút), chuyển từ board() (nhánh ngang) trong tham-khao/explainer-video/demo/index.html.
import {Fragment, type ReactNode} from 'react';
import {Hop, Nhom} from '../co-so';
import {MAU} from '../mau';

const KHUNG = '#283032';

// (x, y) là tâm mặt bảng; children vẽ đè lên mặt bảng, theo tọa độ của bảng.
export const Bang: React.FC<{x: number; y: number; children?: ReactNode}> = ({x, y, children}) => (
  <Nhom x={x} y={y}>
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
    {children}
  </Nhom>
);
