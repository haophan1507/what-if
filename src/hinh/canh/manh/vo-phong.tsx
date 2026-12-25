// Vỏ phòng và mặt đất: tường, ốp chân tường, sàn. Mọi dải phủ hết bề rộng kể cả phần vẽ dư.
import {Fragment} from 'react';
import {Duong, Hop, Net, Oval} from '../../co-so';
import {BONG, SANG} from '../../mau';
import {Dai, DAY, DINH, PHAI, TRAI} from '../dai';
import {day, rai} from './rai.ts';

// Tường, ốp chân và trời đều vẽ lấn xuống CHONG đơn vị dưới den, để máy quay phóng to không hở khe sáng ở mép giáp sàn.
// Vì vậy vẽ San sau cùng trong ba mảnh.
export const CHONG = 2;

// Tường phủ từ mép trên (cả phần vẽ dư) tới y = den.
export const Tuong: React.FC<{den: number; mau: string}> = ({den, mau}) => <Dai y={DINH} den={den + CHONG} mau={mau} />;

// Mảng ốp chân tường từ y = tu tới y = den. nep: nẹp chạy ở mép trên; chan: len chân tường sát sàn.
export const OpChan: React.FC<{tu: number; den: number; mau: string; nep?: string; chan?: string}> = ({tu, den, mau, nep, chan}) => (
  <>
    <Dai y={tu} den={den + CHONG} mau={mau} />
    {nep ? (
      <>
        <Dai y={tu} den={tu + 18} mau={nep} />
        <Dai y={tu + 18} den={tu + 27} mau={BONG} />
      </>
    ) : null}
    {chan ? <Dai y={den - 16} den={den + CHONG} mau={chan} /> : null}
  </>
);

type KieuSan = 'tron' | 'go' | 'gach' | 'tham' | 'be-tong' | 'dat' | 'co' | 'cat' | 'duong';

const GIUA = (TRAI + PHAI) / 2;
const RONG = PHAI - TRAI;

// Các mép hàng từ y = tu xuống đáy, càng gần người xem càng thưa.
function mepHang(tu: number, dau: number, he: number): number[] {
  const mep = [tu];
  for (let cao = dau; mep.at(-1)! < DAY; cao *= he) mep.push(mep.at(-1)! + cao);
  return mep;
}

// Đường dọc trên sàn tụ về một điểm phía trên tường. x là vị trí ở mép sàn, trả về vị trí ở độ cao y.
const xoe = (x: number, y: number, tu: number) => GIUA + (x - GIUA) * (1 + (y - tu) / 900);

function SanGo({tu, van}: {tu: number; van: string}) {
  const mep = mepHang(tu, 42, 1.25);
  return (
    <>
      {mep.slice(1).map((y, i) => (
        <Fragment key={y}>
          <Dai y={y} den={y + 5} mau={van} />
          {day(5).map((k) => {
            const x = TRAI + 90 + k * 500 + (i % 3) * 170;
            return <Hop key={k} x={x} y={mep[i]! + (i ? 5 : 0)} w={5} h={y - mep[i]! - (i ? 5 : 0)} mau={van} />;
          })}
        </Fragment>
      ))}
    </>
  );
}

function SanGach({tu, van}: {tu: number; van: string}) {
  const mep = mepHang(tu, 34, 1.3);
  const o = 116;
  return (
    <>
      {mep.slice(1).flatMap((duoi, hang) => day(RONG / o + 1).filter((c) => (c + hang) % 2 === 0).map((c) => {
        const tren = mep[hang]!;
        const [a, b] = [TRAI + c * o, TRAI + (c + 1) * o];
        return <Duong key={`${hang}-${c}`} mau={van}
          d={`M${xoe(a, tren, tu)} ${tren}H${xoe(b, tren, tu)}L${xoe(b, duoi, tu)} ${duoi}H${xoe(a, duoi, tu)}Z`} />;
      }))}
    </>
  );
}

function SanBeTong({tu, van}: {tu: number; van: string}) {
  return (
    <>
      {mepHang(tu, 62, 1.5).slice(1).map((y) => <Dai key={y} y={y} den={y + 5} mau={van} />)}
      {day(RONG / 330 + 1).map((k) => {
        const x = TRAI + 10 + k * 330;
        return <Net key={k} x1={x} y1={tu + 3} x2={xoe(x, DAY, tu)} y2={DAY} mau={van} day={5} />;
      })}
    </>
  );
}

// Thảm: các hàng sợi ngắn so le, đều nhau nên khác hẳn đất và cát.
function SanTham({tu, van}: {tu: number; van: string}) {
  const mep = mepHang(tu, 26, 1.14);
  return (
    <>
      {mep.slice(1).flatMap((y, hang) => day(RONG / 62 + 1).map((c) => {
        const s = 1 + (y - tu) / 420;
        const x = xoe(TRAI + (c + (hang % 2) / 2) * 62, y, tu);
        return <Duong key={`${hang}-${c}`} mau={van} day={5 * s} d={`M${x - 10 * s} ${y - 5 * s}l${10 * s} ${5 * s}l${10 * s} ${-5 * s}`} />;
      }))}
    </>
  );
}

// Vệt, sỏi, bụi cỏ rải khắp mặt đất; hàng dưới to hơn hàng trên cho có xa gần.
function Rac({tu, van, kieu}: {tu: number; van: string; kieu: 'dat' | 'co' | 'cat'}) {
  const cao = DAY - tu;
  const so = {dat: 40, co: 46, cat: 36}[kieu] * Math.sqrt(cao / 320);
  return (
    <>
      {day(so).map((i) => {
        const [a, b] = rai(i);
        const x = TRAI + a * RONG;
        const y = tu + 22 + b * (cao - 22);
        const s = 0.9 + 0.7 * b;
        if (kieu === 'dat') {
          return i % 3
            ? <Oval key={i} x={x} y={y} rx={(9 + (i % 4) * 4) * s} ry={(5 + (i % 4) * 1.5) * s} mau={van} />
            : <Hop key={i} x={x} y={y} w={(110 + (i % 4) * 40) * s} h={11 * s} mau={van} r={8} />;
        }
        if (kieu === 'co') {
          return i % 3
            ? <Duong key={i} mau={van} d={`M${x} ${y}l${-13 * s} ${-20 * s}l${11 * s} ${10 * s}l${5 * s} ${-23 * s}l${6 * s} ${23 * s}l${12 * s} ${-11 * s}l${-9 * s} ${21 * s}Z`} />
            : <Hop key={i} x={x} y={y} w={(120 + (i % 4) * 45) * s} h={11 * s} mau={van} r={8} />;
        }
        return i % 3
          ? <Duong key={i} mau={van} day={7 * s} d={`M${x} ${y}q${34 * s} ${-15 * s} ${68 * s} 0t${68 * s} 0t${68 * s} 0`} />
          : <Oval key={i} x={x} y={y} rx={7 * s} ry={4.5 * s} mau={van} />;
      })}
    </>
  );
}

function SanDuong({tu, van}: {tu: number; van: string}) {
  const y = tu + 112;
  return (
    <>
      <Dai y={tu} den={tu + 12} mau={BONG} />
      {day(RONG / 270 + 1).map((i) => <Duong key={i} d={`M${TRAI + 20 + i * 270} ${y}h150l-8 18h-150Z`} mau={van} />)}
    </>
  );
}

// Vân mặc định của thảm, đất, cỏ, cát: nền sáng thì vân tối, nền tối (ban đêm) thì vân sáng, vì bóng mờ gần như mất trên nền tối.
function vanTheoNen(mau: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(mau.slice(i, i + 2), 16)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 105 ? SANG : BONG;
}

// Mặt sàn hoặc mặt đất từ y = tu xuống hết phần vẽ dư. van: màu vân, mạch gạch, cỏ, vạch đường; bỏ trống thì là lớp mờ.
// Với tham, dat, co, cat nên bỏ trống van: vân tự chọn sáng hay tối theo nền nên rõ ở cả ba giờ.
export const San: React.FC<{tu: number; mau: string; kieu?: KieuSan; van?: string}> = ({tu, mau, kieu = 'tron', van}) => (
  <>
    <Dai y={tu} den={DAY} mau={mau} />
    {kieu === 'go' ? <SanGo tu={tu} van={van ?? BONG} /> : null}
    {kieu === 'gach' ? <SanGach tu={tu} van={van ?? BONG} /> : null}
    {kieu === 'be-tong' ? <SanBeTong tu={tu} van={van ?? BONG} /> : null}
    {kieu === 'tham' ? <SanTham tu={tu} van={van ?? vanTheoNen(mau)} /> : null}
    {kieu === 'dat' || kieu === 'co' || kieu === 'cat' ? <Rac tu={tu} van={van ?? vanTheoNen(mau)} kieu={kieu} /> : null}
    {kieu === 'duong' ? <SanDuong tu={tu} van={van ?? SANG} /> : null}
  </>
);
