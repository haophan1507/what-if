// Chân và giày, chuyển từ legs() trong tham-khao/explainer-video/demo/index.html.
import {Fragment} from 'react';
import {Duong, Hop, Net, Oval} from '../co-so';
import {BONG, SANG} from '../mau';
import type {KieuAo, Vai} from './vai';

// Vest và đồ ngủ là cả bộ nên quần cùng màu áo.
function mauQuan(vai: Vai, kieuAo: KieuAo): string {
  if (kieuAo === 'aoThun' || kieuAo === 'soMi') return '#33456B';
  if (kieuAo === 'blouse') return '#3B4658';
  return vai.ao;
}

export function Chan({vai, kieuAo, goi}: {vai: Vai; kieuAo: KieuAo; goi: number}) {
  const vaiQuan = mauQuan(vai, kieuAo);
  return (
    <>
      <Oval x={-5} y={493} rx={105} ry={11} mau="#17203824" />
      <Hop x={-42} y={234} w={84} h={37} mau={vaiQuan} r={15} />
      {[-1, 1].map((ben) => {
        const x = ben * 33, gap = x + goi, chan = x * 1.08 + goi * 0.25;
        return (
          <Fragment key={ben}>
            <Net x1={x} y1={239} x2={gap} y2={350} mau={vaiQuan} day={59} />
            <Net x1={gap} y1={350} x2={chan} y2={455} mau={vaiQuan} day={56} />
            <Duong d={`M${x - 14} 246L${gap - 16} 350L${chan - 16} 465`} mau={BONG} day={10} />
            <Net x1={gap + 14} y1={371} x2={chan + 14} y2={435} mau="#FFFFFF0C" day={6} />
            <g transform={`translate(${chan} 0) scale(${ben} 1)`}>
              <Duong d="M-26 460H26L37 467Q65 473 64 490H-28Z" mau="#20202A" />
              <Hop x={-29} y={487} w={94} h={7} mau="#161722" r={3} />
              <Duong d="M35 472L48 478" mau={SANG} day={4} />
            </g>
          </Fragment>
        );
      })}
    </>
  );
}
