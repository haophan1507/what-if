// Tay áo và bàn tay, chuyển từ sleeve() và hand() trong tham-khao/explainer-video/demo/index.html.
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {BLOUSE_VIEN, mauAo} from './Ao';
import {tinhKhuyu, VAI_X, VAI_Y} from './khuyu';
import type {Tay} from './kieu';
import type {KieuAo, Vai} from './vai';

type Ben = -1 | 1;

export function TayAo({vai, kieuAo, ben, tay}: {vai: Vai; kieuAo: KieuAo; ben: Ben; tay: Tay}) {
  const {khuyu: [kx, ky], goc} = tinhKhuyu(ben, [tay.x, tay.y], tay.khuyu);
  const mau = mauAo(vai, kieuAo);
  const vaiX = VAI_X * ben;
  const dotTren = (
    <>
      <Net x1={vaiX} y1={VAI_Y} x2={kx} y2={ky} mau={mau} day={39} />
      <Net x1={vaiX} y1={VAI_Y} x2={kx} y2={ky} mau={BONG} day={39} />
    </>
  );
  // Áo thun, sơ mi cộc: tay áo dừng ở khuỷu và trùm lên cẳng tay trần, nên vẽ cẳng tay trước.
  if (kieuAo === 'aoThun' || kieuAo === 'soMi') {
    return (
      <>
        <Net x1={kx} y1={ky} x2={tay.x} y2={tay.y} mau={vai.da} day={38} />
        {dotTren}
      </>
    );
  }
  const dai = Math.hypot(tay.x - kx, tay.y - ky);
  const cx = Math.cos(goc), cy = Math.sin(goc);
  const vien = {vest: MAU.trang, blouse: BLOUSE_VIEN, doNgu: vai.vien}[kieuAo];
  const nep = kieuAo === 'blouse' ? BONG : SANG;   // vệt trắng chìm mất trên áo trắng
  return (
    <>
      {dotTren}
      <Net x1={kx} y1={ky} x2={tay.x} y2={tay.y} mau={mau} day={38} />
      {[[4, 25], [33, 41]].map(([dau, cuoi]) => dai > cuoi + 21 && (
        <Net key={dau} x1={kx + cx * dau - 3} y1={ky + cy * dau - 4}
          x2={kx + cx * cuoi - 3} y2={ky + cy * cuoi - 4} mau={nep} day={5} />
      ))}
      <Nhom x={tay.x} y={tay.y} xoay={goc}>
        <Hop x={-27} y={-16} w={15} h={32} mau={vien} r={3} />
        {[-35, -44].map((x) => <Oval key={x} x={x} y={10} rx={2} ry={2} mau={nep} />)}
      </Nhom>
    </>
  );
}

export function BanTay({vai, ben, tay, r, chiHuong}: {vai: Vai; ben: Ben; tay: Tay; r: number; chiHuong: 1 | -1}) {
  const ngon = ben * chiHuong;   // nhân ben để bù phép lật của nhóm dưới
  return (
    <Nhom x={tay.x} y={tay.y} s={r / 30}>
      <g transform={`scale(${ben} 1)`}>
        {tay.dang === 'xoe' ? (
          <Duong d="M-24 -7Q-20 -20 -5 -13L1 -22Q9 -29 15 -20L14 -10L37 -13Q54 -11 43 3Q23 24 1 20Q-22 17 -24 -7Z" mau={vai.da} />
        ) : (
          <>
            {tay.dang === 'chi' && <Net x1={4 * ngon} y1={-9} x2={51 * ngon} y2={-25} mau={vai.da} day={14} />}
            <Oval x={0} y={0} rx={31} ry={31} mau={vai.da} />
            <Duong d="M-28 12Q-10 28 13 22Q27 18 30 6Q26 30 1 31Q-21 31 -28 12Z" mau="#68322D18" />
          </>
        )}
      </g>
    </Nhom>
  );
}
