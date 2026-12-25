// Quán nước: tường gạch nung, cửa kính bên trái, ba đèn thả, bảng thực đơn không chữ và kệ ly bên phải.
// Mảng tường giữa để trống cho chữ. Quầy không vẽ sẵn: cảnh tự đặt <BanQuan {...CHO_BAN_QUAN} /> ở lớp người, SAU người đứng trong quầy.
import {Fragment} from 'react';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {Dai, DAY, DINH, gioCu, type CanhProps} from './dai';
import type {Gio} from './gio.ts';
import {DIA_DIEM} from './dia-diem.ts';

// Chỗ đặt quầy trong cảnh.
export const CHO_BAN_QUAN = {x: DIA_DIEM['quan-nuoc'].mau.x, y: 1016};

const OP = 700;   // mép trên phần ốp gỗ chân tường

const BANG = {
  ngay: {tuong: '#E2A27C', op: '#9A6247', nep: '#B67A5A', chan: '#7C4C36', san: '#E9DCC3', oSan: '#D8C8AA',
    khung: MAU.nauToi, kinh: MAU.troi, xa: '#83BFC6', tay: MAU.vang, bang: MAU.thanToi, phan: MAU.kem, ke: MAU.go,
    ly: [MAU.trang, MAU.ngoc, MAU.kem, MAU.vang], den: MAU.thanToi, bong: MAU.kem,
    quay: '#A8714E', oQuay: '#93603F', mat: '#F0E4CC', may: MAU.thep},
  dem: {tuong: '#6F4A5C', op: '#4A3040', nep: '#5E4052', chan: '#38232F', san: '#6C6684', oSan: '#5E5876',
    khung: '#2A1C22', kinh: '#1D2250', xa: '#343C74', tay: '#B99A3E', bang: '#26243A', phan: '#A9A6C4', ke: '#5E4250',
    ly: ['#A9A6C4', '#2D7F7F', '#9C96A8', '#B99A3E'], den: '#26243A', bong: MAU.vang,
    quay: '#6A4654', oQuay: '#5A3A47', mat: '#9C96A8', may: '#3A3B52'},
};
type Mau = typeof BANG.ngay;

// (x, y): điểm giữa chân quầy, trên mặt sàn. Rộng 900, mặt quầy cao 340 (ngang thắt lưng người đứng cỡ 1,4).
// Mảnh truoc: che: <BanQuan {...CHO_BAN_QUAN} gio=… />. Quầy pha chế; người đứng sau quầy, quầy che thân dưới.
export const BanQuan: React.FC<{x: number; y: number; gio?: Gio}> = ({x, y, gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
  return (
    <Nhom x={x} y={y}>
      <Hop x={-440} y={-6} w={880} h={16} mau={BONG} r={8} />
      <Hop x={-420} y={-316} w={840} h={316} mau={mau.quay} />
      {[-400, -130, 140].map((ox) => <Hop key={ox} x={ox} y={-280} w={250} h={236} mau={mau.oQuay} r={8} />)}
      <Hop x={-420} y={-316} w={840} h={16} mau={BONG} />
      <Hop x={-450} y={-340} w={900} h={28} mau={mau.mat} r={6} />
      {/* Đồ trên quầy đặt lệch hai bên để không che ngực người đứng giữa. */}
      <Hop x={-404} y={-436} w={150} h={96} mau={mau.may} r={10} />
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

function CuaKinh({mau, dem}: {mau: Mau; dem: boolean}) {
  return (
    <Nhom x={90} y={170}>
      <Hop x={0} y={0} w={440} h={787} mau={mau.khung} r={10} />
      <svg x={24} y={24} width={392} height={740} viewBox="0 0 392 740">
        <Hop x={0} y={0} w={392} h={740} mau={mau.kinh} />
        {dem ? (
          <>
            <Oval x={290} y={110} rx={36} ry={36} mau={MAU.kem} />
            {[[70, 70], [160, 190], [230, 60], [330, 260]].map(([x, y]) => <Oval key={x} x={x!} y={y!} rx={4} ry={4} mau={MAU.trang} />)}
          </>
        ) : <Hop x={50} y={90} w={170} h={46} mau={MAU.trang} r={23} />}
        {/* Dãy nhà bên kia đường. */}
        {[[0, 430, 130], [130, 360, 120], [250, 470, 150]].map(([x, y, w], i) => (
          <Fragment key={x}>
            <Hop x={x!} y={y!} w={w!} h={740 - y!} mau={mau.xa} />
            <Hop x={x! + 24} y={y! + 30} w={30} h={40} mau={dem && i !== 1 ? mau.kinh : dem ? MAU.vang : MAU.trang} r={3} />
            <Hop x={x! + 70} y={y! + 30} w={30} h={40} mau={dem ? mau.kinh : MAU.trang} r={3} />
          </Fragment>
        ))}
        <Duong d="M230 0H310L110 740H30Z" mau={SANG} />
      </svg>
      <Hop x={212} y={14} w={16} h={760} mau={mau.khung} />
      <Hop x={236} y={400} w={14} h={90} mau={mau.tay} r={7} />
      <Hop x={190} y={400} w={14} h={90} mau={mau.tay} r={7} />
    </Nhom>
  );
}

// Bảng thực đơn: chỉ có vệt phấn và hình ly, không chữ.
function BangThucDon({mau}: {mau: Mau}) {
  return (
    <Nhom x={1340} y={120}>
      <Hop x={8} y={10} w={470} h={300} mau={BONG} r={10} />
      <Hop x={0} y={0} w={470} h={300} mau={mau.ke} r={10} />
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

function KeLy({mau}: {mau: Mau}) {
  return (
    <Nhom x={1340} y={470}>
      {[0, 110].map((ky) => (
        <Fragment key={ky}>
          {Array.from({length: 8}, (_, i) => (
            (i + ky / 110) % 4 === 3
              ? <Duong key={i} d={`M${22 + i * 56} ${ky + 26}H${58 + i * 56}L${52 + i * 56} ${ky + 80}H${28 + i * 56}Z`} mau={mau.ly[(i + 1) % 4]!} />
              : <Hop key={i} x={22 + i * 56} y={ky + 40 - (i % 3) * 8} w={36} h={40 + (i % 3) * 8} mau={mau.ly[(i + ky / 110) % 4]!} r={6} />
          ))}
          <Hop x={0} y={ky + 80} w={470} h={18} mau={mau.ke} r={5} />
          <Hop x={8} y={ky + 98} w={454} h={8} mau={BONG} />
        </Fragment>
      ))}
    </Nhom>
  );
}

function DenTha({x, mau, dem}: {x: number; mau: Mau; dem: boolean}) {
  return (
    <Nhom x={x} y={-10}>
      {dem ? <Duong d="M-50 150L-200 700H200L50 150Z" mau={SANG} /> : null}
      <Hop x={-3} y={0} w={6} h={90} mau={mau.den} />
      <Duong d="M-22 84H22L60 150H-60Z" mau={mau.den} />
      <Oval x={0} y={152} rx={34} ry={12} mau={mau.bong} />
    </Nhom>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010; đứng sau quầy thì 1000. Chữ: tường giữa, x 620–1260, y 190–640.
export const QuanNuoc: React.FC<CanhProps> = ({gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
  const dem = gio === 'dem';
  return (
    <>
      <Dai y={DINH} den={OP} mau={mau.tuong} />
      <BangThucDon mau={mau} />
      <KeLy mau={mau} />
      <Dai y={OP} den={957} mau={mau.op} />
      <Dai y={OP} den={OP + 18} mau={mau.nep} />
      <Dai y={OP + 18} den={OP + 28} mau={BONG} />
      <CuaKinh mau={mau} dem={dem} />
      <Dai y={943} den={957} mau={mau.chan} />
      <Dai y={957} den={DAY} mau={mau.san} />
      {Array.from({length: 14}, (_, i) => <Hop key={i} x={-200 + i * 180 + 90} y={957} w={90} h={62} mau={mau.oSan} />)}
      {Array.from({length: 14}, (_, i) => <Hop key={i} x={-200 + i * 180} y={1019} w={90} h={62} mau={mau.oSan} />)}
      {[700, 940, 1180].map((x) => <DenTha key={x} x={x} mau={mau} dem={dem} />)}
    </>
  );
};
