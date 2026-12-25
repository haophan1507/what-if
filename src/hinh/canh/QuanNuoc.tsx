// Quán nước: tường gạch nung, cửa kính bên trái, ba đèn thả, bảng thực đơn không chữ và kệ ly bên phải.
// Mảng tường giữa để trống cho chữ. Bố cục rộng: cửa nép sát mép trái, bảng và kệ thu nhỏ về mép phải, đèn treo cao hơn.
// Quầy không vẽ sẵn: cảnh tự đặt <BanQuan {...CHO_BAN_QUAN} /> ở lớp người, SAU người đứng trong quầy.
import {Fragment} from 'react';
import {Duong, Hop, Nhom} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import type {CanhProps} from './dai';
import {bangTheoGio, type Gio} from './gio.ts';
import {DIA_DIEM} from './dia-diem.ts';
import {CuaRaVao, DenTran, KeDo, OpChan, San, Tuong} from './manh';

// Chỗ đặt quầy trong cảnh.
export const CHO_BAN_QUAN = {x: DIA_DIEM['quan-nuoc'].mau.x, y: 1016};

const SAN = 957;  // mép trên của sàn
const OP = 700;   // mép trên phần ốp gỗ chân tường
const MAT_QUAY = 676;   // mặt quầy, nơi vệt sáng của đèn dừng lại

const NGAY = {
  tuong: '#E2A27C', op: '#9A6247', nep: '#B67A5A', chan: '#7C4C36', san: '#E9DCC3', oSan: '#D8C8AA',
  khung: MAU.nauToi, bang: MAU.thanToi, phan: MAU.kem, ke: MAU.go, ly: [MAU.trang, MAU.ngoc, MAU.kem, MAU.vang], den: MAU.thanToi,
  quay: '#A8714E', oQuay: '#93603F', mat: '#F0E4CC', may: MAU.thep,
};
type Mau = typeof NGAY;
const DE: Partial<Record<Gio, Partial<Mau>>> = {
  'hoang-hon': {
    tuong: '#D2836F', op: '#84493F', nep: '#A96452', chan: '#63342D', san: '#F0C9A0', oSan: '#DDAF86',
    khung: '#4A2620', bang: '#3F2C40', phan: '#FFE9C9', ke: '#97583D', ly: ['#FFEBD6', '#3FAF98', '#FFE2B4', '#FFC044'], den: '#43293A',
    quay: '#A3603F', oQuay: '#8B4E33', mat: '#FBDDB8', may: '#5A4A5A',
  },
  dem: {
    tuong: '#6F4A5C', op: '#4A3040', nep: '#5E4052', chan: '#38232F', san: '#6C6684', oSan: '#5E5876',
    khung: '#2A1C22', bang: '#26243A', phan: '#C2BEDA', ke: '#7A5866', ly: ['#B4B1CE', '#2F8A89', '#A7A1B4', '#C2A344'], den: '#2B2840',
    quay: '#6A4654', oQuay: '#5A3A47', mat: '#A6A0B2', may: '#454762',
  },
};
const bang = (gio: Gio): Mau => bangTheoGio(NGAY, gio, DE);

// (x, y): điểm giữa chân quầy, trên mặt sàn. Rộng 900, mặt quầy cao 340 (ngang thắt lưng người đứng cỡ 1,4).
// Mảnh truoc: che: <BanQuan {...CHO_BAN_QUAN} gio=… />. Quầy pha chế; người đứng sau quầy, quầy che thân dưới.
export const BanQuan: React.FC<{x: number; y: number; gio?: Gio}> = ({x, y, gio = 'ngay'}) => {
  const mau = bang(gio);
  return (
    <Nhom x={x} y={y}>
      <Hop x={-440} y={-6} w={880} h={16} mau={BONG} r={8} />
      <Hop x={-420} y={-316} w={840} h={316} mau={mau.quay} />
      {[-400, -130, 140].map((ox) => (
        <Fragment key={ox}>
          <Hop x={ox} y={-280} w={250} h={236} mau={mau.oQuay} r={8} />
          <Hop x={ox} y={-280} w={250} h={8} mau={BONG} r={4} />
        </Fragment>
      ))}
      <Hop x={-420} y={-316} w={840} h={16} mau={BONG} />
      <Hop x={-450} y={-340} w={900} h={28} mau={mau.mat} r={6} />
      <Hop x={-450} y={-340} w={900} h={8} mau={SANG} r={4} />
      {/* Đồ trên quầy đặt lệch hai bên để không che ngực người đứng giữa. */}
      <Hop x={-404} y={-436} w={150} h={96} mau={mau.may} r={10} />
      <Hop x={-404} y={-436} w={150} h={10} mau={SANG} r={5} />
      <Hop x={-386} y={-420} w={114} h={34} mau={BONG} r={6} />
      <Hop x={-372} y={-372} w={26} h={32} mau={mau.ly[0]!} r={4} />
      <Hop x={-318} y={-372} w={26} h={32} mau={mau.ly[0]!} r={4} />
      <Duong d="M262 -340L272 -420H344L354 -340Z" mau={mau.ly[2]!} />
      <Duong d="M272 -420H344L346 -404H270Z" mau={mau.ly[1]!} />
      <Hop x={370} y={-396} w={44} h={56} mau={mau.ly[3]!} r={6} />
      <Hop x={370} y={-396} w={44} h={12} mau={BONG} r={6} />
    </Nhom>
  );
};

// Bảng thực đơn: chỉ có vệt phấn và hình ly, không chữ. (x, y): góc trái trên; rộng 470 × s, cao 300 × s.
function BangThucDon({mau, x, y, s = 1}: {mau: Mau; x: number; y: number; s?: number}) {
  return (
    <Nhom x={x} y={y} s={s}>
      <Hop x={8} y={10} w={470} h={300} mau={BONG} r={10} />
      <Hop x={0} y={0} w={470} h={300} mau={mau.ke} r={10} />
      <Hop x={0} y={0} w={470} h={8} mau={SANG} r={4} />
      <Hop x={16} y={16} w={438} h={268} mau={mau.bang} r={4} />
      <Duong d="M54 70H110L102 132H62Z" mau={mau.phan} />
      <Duong d="M110 84Q136 84 132 104Q128 120 106 118" mau={mau.phan} day={7} />
      <Duong d="M68 56Q60 44 70 34M92 56Q84 44 94 34" mau={mau.phan} day={5} />
      {[0, 1, 2, 3].map((i) => (
        <Fragment key={i}>
          <Hop x={170} y={62 + i * 50} w={150 - (i % 2) * 34} h={12} mau={mau.phan} r={6} />
          <Hop x={370} y={62 + i * 50} w={50} h={12} mau={mau.phan} r={6} />
        </Fragment>
      ))}
      <Hop x={54} y={170} w={66} h={10} mau={mau.phan} r={5} />
      <Hop x={54} y={196} w={46} h={10} mau={mau.phan} r={5} />
    </Nhom>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010; đứng sau quầy thì 1000. Vùng chữ: xem dia-diem.ts.
export const QuanNuoc: React.FC<CanhProps> = ({gio = 'ngay', boCuc = 'thuong'}) => {
  const mau = bang(gio);
  const rong = boCuc === 'rong';
  return (
    <>
      <Tuong den={SAN} mau={mau.tuong} />
      <OpChan tu={OP} den={SAN} mau={mau.op} nep={mau.nep} chan={mau.chan} />
      <San tu={SAN} mau={mau.san} kieu="gach" van={mau.oSan} />
      {rong ? (
        <>
          <CuaRaVao x={190} y={SAN} w={380} h={787} gio={gio} kieu="kinh" mau={mau.khung} />
          <BangThucDon mau={mau} x={1560} y={150} s={0.7} />
          <KeDo x={1725} y={640} w={330} tang={2} gio={gio} kieu="ly" mau={mau.ke} do={mau.ly} />
        </>
      ) : (
        <>
          <CuaRaVao x={310} y={SAN} w={440} h={787} gio={gio} kieu="kinh" mau={mau.khung} />
          <BangThucDon mau={mau} x={1340} y={120} />
          <KeDo x={1575} y={668} w={470} tang={2} gio={gio} kieu="ly" mau={mau.ke} do={mau.ly} />
        </>
      )}
      {(rong ? [700, 970, 1240] : [700, 940, 1180]).map((x) => (
        <DenTran key={x} x={x} gio={gio} dai={rong ? 130 : 144} mau={mau.den} san={rong ? 1000 : MAT_QUAY} />
      ))}
    </>
  );
};
