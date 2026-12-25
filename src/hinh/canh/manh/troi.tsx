// Trời và chân trời: hai mảnh có bảng màu riêng cho từng giờ, chọn tay vì theoGio suy trời hoàng hôn ra hồng xám.
// Chỉ mây trôi, và chỉ khi địa điểm truyền t; còn lại vẽ tĩnh.
import {Fragment} from 'react';
import {Duong, Hop, Net, Nhom, Oval} from '../../co-so';
import {DU} from '../../khung-hinh';
import {BONG, MAU, SANG} from '../../mau';
import {PHAI, TRAI} from '../dai';
import type {Gio} from '../gio.ts';
import {YOUTUBE} from '../../../types';
import {day, rai, trai} from './rai.ts';
import {CHONG} from './vo-phong';

type BangTroi = {bac: readonly string[]; may: string; bongMay: string; tron: string};
// bac: các dải trời từ trên xuống chân trời; tron: mặt trời hoặc trăng.
const TROI: Record<Gio, BangTroi> = {
  ngay: {bac: [MAU.troi, '#A9D9DA', '#BFE4E2'], may: MAU.trang, bongMay: '#E2F2F3', tron: MAU.vang},
  'hoang-hon': {bac: ['#E88F93', '#F2A48E', '#F9BC8C', '#FFD596'], may: '#FFE4CC', bongMay: '#F7B8A2', tron: '#FFF0B8'},
  dem: {bac: ['#1C2154', '#232A64', '#2C3576'], may: '#36407F', bongMay: '#2E3772', tron: '#FFF0BC'},
};

// Tâm từng cụm mây theo tỉ lệ khung nhìn, rồi tới cỡ. Hai bên trước, giữa sau, để chỗ cho chữ.
const CHO_MAY = [
  [0.12, 0.2, 1], [0.7, 0.36, 0.8], [0.34, 0.4, 0.62], [0.95, 0.5, 0.75], [0.52, 0.16, 0.7], [0.2, 0.62, 0.6], [0.56, 0.6, 0.55], [0.31, 0.1, 0.5],
] as const;

function May({x, y, s, mau}: {x: number; y: number; s: number; mau: BangTroi}) {
  return (
    <Nhom x={x} y={y} s={s}>
      <Hop x={-140} y={-32} w={280} h={64} mau={mau.may} r={32} />
      <Oval x={-34} y={-34} rx={64} ry={54} mau={mau.may} />
      <Oval x={48} y={-24} rx={48} ry={40} mau={mau.may} />
      <Duong d="M-134 12H134Q124 32 108 32H-108Q-124 32 -134 12Z" mau={mau.bongMay} />
    </Nhom>
  );
}

function MatTroi({x, y, s, gio, mau}: {x: number; y: number; s: number; gio: Gio; mau: BangTroi}) {
  const r = gio === 'hoang-hon' ? 88 : 62;
  return (
    <Nhom x={x} y={y} s={s}>
      <Oval x={0} y={0} rx={r * 2.1} ry={r * 2.1} mau={SANG} />
      <Oval x={0} y={0} rx={r * 1.5} ry={r * 1.5} mau={SANG} />
      <Oval x={0} y={0} rx={r} ry={r} mau={mau.tron} />
      {gio === 'dem' ? (
        <>
          <Oval x={-20} y={-18} rx={14} ry={14} mau={BONG} />
          <Oval x={20} y={22} rx={10} ry={10} mau={BONG} />
          <Oval x={26} y={-20} rx={6} ry={6} mau={BONG} />
        </>
      ) : null}
    </Nhom>
  );
}

// Bầu trời trong khung nhìn w × h, gốc ở góc trái trên; du là phần vẽ thêm ba phía trái, phải, trên.
// Dùng cho Troi và cho cảnh sau ô cửa; s là cỡ mây, sao, trăng; t (giây) làm mây trôi.
export const BauTroi: React.FC<{
  gio: Gio; w: number; h: number; du?: number; s?: number; may: number; maTroi: readonly [number, number] | false; t?: number;
}> = ({gio, w, h, du = 0, s = 1, may, maTroi, t = 0}) => {
  const mau = TROI[gio];
  const buoc = h / mau.bac.length;
  const cong = buoc * 0.16;
  return (
    <>
      <Hop x={-du} y={-du} w={w + 2 * du} h={h + du + CHONG} mau={mau.bac[0]!} />
      {mau.bac.slice(1).map((m, i) => {
        const y = buoc * (i + 1);
        return <Duong key={m} d={`M${-du} ${y + cong}Q${w / 2} ${y - cong} ${w + du} ${y + cong}V${h + CHONG}H${-du}Z`} mau={m} />;
      })}
      {gio === 'dem' ? day(w > 1000 ? 34 : 9).map((i) => {
        const [a, b] = rai(i);
        const x = -du + a * (w + 2 * du);
        const y = -du + b * (h * 0.82 + du);
        if (maTroi && Math.hypot(x - maTroi[0], y - maTroi[1]) < 150 * s) return null;
        const r = (i % 4 === 0 ? 6 : 3.8) * Math.max(s, 0.7);
        return <Oval key={i} x={x} y={y} rx={r} ry={r} mau={i % 4 === 0 ? MAU.kem : '#AEB8E6'} />;
      }) : null}
      {maTroi ? <MatTroi x={maTroi[0]} y={maTroi[1]} s={s} gio={gio} mau={mau} /> : null}
      {day(may).map((i) => {
        const [a, b] = rai(i + 3);
        const [mx, my, ms] = CHO_MAY[i] ?? [a, 0.1 + b * 0.5, 0.6];
        const le = du + 150 * ms * s;   // mây khuất hẳn sau phần vẽ dư rồi mới quấn vòng
        return <May key={i} x={trai(mx * w, t, 9 * ms * s, -le, w + le)} y={my * h} s={ms * s} mau={mau} />;
      })}
    </>
  );
};

// Trời phủ từ mép trên tới y = den. may: số cụm mây. t (giây): có thì mây trôi chậm sang phải và quấn vòng, bỏ trống thì đứng yên.
// maTroi: tâm mặt trời hay trăng, đúng chỗ đó ở mọi giờ; bỏ trống thì cao bên phải, riêng hoàng hôn hạ xuống gần chân trời; false thì không vẽ.
export const Troi: React.FC<{gio: Gio; den: number; may?: number; maTroi?: [number, number] | false; t?: number}> = ({gio, den, may = 3, maTroi, t}) => (
  <BauTroi gio={gio} w={YOUTUBE.width} h={den} du={DU} may={may} t={t}
    maTroi={maTroi ?? (gio === 'hoang-hon' ? [1500, den - 210] : [1640, Math.min(150, den * 0.4)])} />
);

const XA = {
  nha: {ngay: ['#A3D3D7', '#7FBBC5', '#D8EFF0'], 'hoang-hon': ['#E09A8C', '#B8707F', '#D08E8E'], dem: ['#3A4589', '#272F68', '#272F68']},
  cay: {ngay: ['#8FC9AC', '#68AE8E', '#7CBD9C'], 'hoang-hon': ['#CF9277', '#9B6A6B', '#B17B70'], dem: ['#2C4C6E', '#1B3350', '#25415F']},
  doi: {ngay: ['#A6D3B0', '#86C08E', '#A2CB68'], 'hoang-hon': ['#E3A284', '#C98672', '#AE8A58'], dem: ['#35467C', '#294064', '#22475A']},
  nui: {ngay: ['#A9CFDA', '#7BA8B9', '#8CC284'], 'hoang-hon': ['#DE9C98', '#A97088', '#B58B62'], dem: ['#3C4888', '#2A3468', '#22475A']},
  bien: {ngay: ['#62B8C9', '#4AA3B9', '#C9EDF0'], 'hoang-hon': ['#D98585', '#B96C80', '#FFDDA0'], dem: ['#294C8C', '#1E3A72', '#93A9DE']},
  dong: {ngay: [MAU.co, '#AFCB58', '#74B48C'], 'hoang-hon': ['#E6B75E', '#CF994F', '#A3705F'], dem: ['#3D6B60', '#305650', '#213F5A']},
} satisfies Record<string, Record<Gio, [string, string, string]>>;
export type KieuChanTroi = keyof typeof XA;
type VeXa = {gio: Gio; y: number; mau: readonly string[]};

const TUYET: Record<Gio, string> = {ngay: MAU.trang, 'hoang-hon': '#FFE2CC', dem: '#98A5DB'};

// Một dãy nhà: bề rộng và chiều cao lặp theo hai mảng; nha thứ i có mái nhọn khi mai[i] đúng.
function DayNha({gio, y, mau, o, rong, cao, mai, pha}: {
  gio: Gio; y: number; mau: string; o: string; rong: readonly number[]; cao: readonly number[]; mai: readonly number[]; pha: number;
}) {
  const nha = [];
  for (let x = TRAI, i = 0; x < PHAI; x += rong[i % rong.length]!, i++) nha.push({x, i, w: rong[i % rong.length]!, h: cao[i % cao.length]!});
  return nha.map(({x, i, w, h}) => (
    <Fragment key={i}>
      <Hop x={x} y={y - h} w={w + 1} h={h} mau={mau} />
      {mai[i % mai.length] ? <Duong d={`M${x} ${y - h + 1}L${x + w / 2} ${y - h - w * 0.32}L${x + w} ${y - h + 1}Z`} mau={mau} />
        : i % 3 === 0 ? <Hop x={x + w * 0.56} y={y - h - 20} w={w * 0.24} h={22} mau={mau} /> : null}
      {day(((h - 24) / 52)).flatMap((hang) => day((w - 20) / 44).map((cot) => {
        // Chọn ô sáng đèn bằng phép tính trên chỉ số: đêm khoảng một phần tư, hoàng hôn lác đác.
        const so = i * 3 + hang * 5 + cot * 7 + pha;
        const den = gio === 'dem' ? so % 4 === 0 : gio === 'hoang-hon' && so % 7 === 0;
        if (gio === 'dem' && !den) return null;
        const le = (w - Math.floor((w - 20) / 44) * 44) / 2;
        return <Hop key={`${hang}-${cot}`} x={x + le + 11 + cot * 44} y={y - h + 22 + hang * 52} w={22} h={30}
          mau={den ? (gio === 'dem' ? MAU.vang : '#FFE9A8') : o} r={2} />;
      }))}
    </Fragment>
  ));
}

const Nha = ({gio, y, mau}: VeXa) => (
  <>
    <DayNha gio={gio} y={y} mau={mau[0]!} o={gio === 'ngay' ? '#BFE2E4' : '#E9AD9C'} pha={1} mai={[0]}
      rong={[130, 112, 150, 122, 142, 104]} cao={[176, 236, 142, 262, 196, 222]} />
    <DayNha gio={gio} y={y} mau={mau[1]!} o={mau[2]!} pha={0} mai={[1, 0, 0, 1, 0]}
      rong={[152, 178, 120, 164, 138]} cao={[104, 132, 82, 96, 148]} />
  </>
);

// Tán cây nửa bầu dục đáy phẳng, không lấn xuống dưới y.
const tan = (x: number, y: number, rx: number, ry: number) => `M${x - rx} ${y}A${rx} ${ry} 0 0 1 ${x + rx} ${y}Z`;

const Cay = ({y, mau}: VeXa) => (
  <>
    {day(17).map((i) => <Duong key={i} d={tan(TRAI + 30 + i * 146, y, 106, 132 + ((i * 5) % 4) * 17)} mau={mau[0]!} />)}
    {day(19).map((i) => {
      const x = TRAI + i * 132;
      const ry = 74 + ((i * 3) % 5) * 11;
      return (
        <Fragment key={i}>
          <Duong d={tan(x, y, 94, ry)} mau={mau[1]!} />
          <Oval x={x - 26} y={y - ry * 0.6} rx={36} ry={ry * 0.24} mau={mau[2]!} />
        </Fragment>
      );
    })}
  </>
);

// Đường lượn của đồi: cao trung bình h, nhấp nhô a, chu kỳ dai, lệch pha.
function luon(y: number, h: number, a: number, dai: number, pha: number): string {
  const diem = day((PHAI - TRAI) / 20 + 1).map((k) => {
    const x = TRAI + k * 20;
    return `${x} ${(y - h - a * Math.sin(x / dai + pha) - a * 0.35 * Math.sin(x / (dai * 0.43) + pha * 2)).toFixed(1)}`;
  });
  return `M${TRAI} ${y}L${diem.join('L')}L${PHAI} ${y}Z`;
}

const Doi = ({y, mau}: VeXa) => (
  <>
    <Duong d={luon(y, 178, 48, 210, 0.6)} mau={mau[0]!} />
    <Duong d={luon(y, 112, 36, 170, 2.4)} mau={mau[1]!} />
    {day(9).map((i) => {
      const x = TRAI + 90 + i * 262 + (i % 3) * 40;
      return (
        <Fragment key={i}>
          {[-34, 0, 30].map((lech, k) => {
            const d = tan(x + lech, y - 40, 22 + k * 3, 62 + ((i + k) % 3) * 16);
            return <Fragment key={lech}><Duong d={d} mau={mau[1]!} /><Duong d={d} mau={BONG} /></Fragment>;
          })}
        </Fragment>
      );
    })}
    <Duong d={luon(y, 48, 20, 250, 4.2)} mau={mau[2]!} />
  </>
);

// [tâm, cao, nửa bề rộng chân núi]
const DINH_XA = [[-90, 210, 250], [300, 270, 300], [760, 216, 270], [1180, 292, 320], [1640, 236, 280], [2040, 270, 270]] as const;
const DINH_GAN = [[60, 150, 230], [540, 186, 270], [980, 138, 230], [1420, 192, 280], [1880, 160, 250]] as const;

const Nui = ({gio, y, mau}: VeXa) => (
  <>
    {DINH_XA.map(([x, h, r]) => {
      const k = 0.3;   // phần đỉnh phủ tuyết
      const [a, b] = [r * k, h * k];
      return (
        <Fragment key={x}>
          <Duong d={`M${x - r} ${y}L${x} ${y - h}L${x + r} ${y}Z`} mau={mau[0]!} />
          <Duong d={`M${x} ${y - h}L${x - a} ${y - h + b}L${x - a * 0.45} ${y - h + b * 0.74}L${x} ${y - h + b * 1.12}L${x + a * 0.45} ${y - h + b * 0.74}L${x + a} ${y - h + b}Z`} mau={TUYET[gio]} />
          <Duong d={`M${x} ${y - h}L${x + r} ${y}H${x + r * 0.2}L${x - r * 0.06} ${y - h * 0.5}Z`} mau={BONG} />
        </Fragment>
      );
    })}
    {DINH_GAN.map(([x, h, r]) => (
      <Fragment key={x}>
        <Duong d={`M${x - r} ${y}L${x} ${y - h}L${x + r} ${y}Z`} mau={mau[1]!} />
        <Duong d={`M${x} ${y - h}L${x + r} ${y}H${x + r * 0.2}L${x - r * 0.06} ${y - h * 0.5}Z`} mau={BONG} />
      </Fragment>
    ))}
    <Duong d={luon(y, 34, 14, 190, 1.2)} mau={mau[2]!} />
  </>
);

const CAO_BIEN = 130;
const Bien = ({y, mau}: VeXa) => (
  <>
    <Duong d={`M330 ${y - CAO_BIEN + 1}Q380 ${y - CAO_BIEN - 44} 450 ${y - CAO_BIEN - 40}Q520 ${y - CAO_BIEN - 70} 590 ${y - CAO_BIEN - 26}Q650 ${y - CAO_BIEN - 20} 680 ${y - CAO_BIEN + 1}Z`} mau={mau[1]!} />
    <Hop x={TRAI} y={y - CAO_BIEN} w={PHAI - TRAI} h={CAO_BIEN} mau={mau[0]!} />
    <Duong d={luon(y, 52, 7, 90, 0)} mau={mau[1]!} />
    {day(26).map((i) => {
      const [a, b] = rai(i);
      return <Hop key={i} x={TRAI + a * (PHAI - TRAI)} y={y - CAO_BIEN + 12 + b * (CAO_BIEN - 28)} w={44 + b * 70} h={5 + b * 3} mau={mau[2]!} r={4} />;
    })}
  </>
);

const Dong = ({y, mau}: VeXa) => {
  const mep = [118, 96, 68, 34, 0];
  return (
    <>
      {day(24).map((i) => <Duong key={i} d={tan(TRAI + i * 101, y - 112, 62 + (i % 3) * 12, 40 + ((i * 5) % 4) * 13)} mau={mau[2]!} />)}
      {mep.slice(0, -1).map((h, i) => <Hop key={h} x={TRAI} y={y - h} w={PHAI - TRAI} h={h - mep[i + 1]! + (i < 3 ? 1 : 0)} mau={mau[i % 2]!} />)}
      {/* Bờ ruộng xòe về phía người xem. */}
      {day(13).map((i) => {
        const x = TRAI + 40 + i * 187;
        return <Net key={i} x1={960 + (x - 960) * 0.72} y1={y - 114} x2={x} y2={y - 4} mau={i % 2 ? mau[1]! : mau[0]!} day={6} />;
      })}
    </>
  );
};

const VE_XA: Record<KieuChanTroi, (p: VeXa) => React.ReactNode> = {nha: Nha, cay: Cay, doi: Doi, nui: Nui, bien: Bien, dong: Dong};

// Dải cảnh xa phủ hết bề rộng. y: chân dải, tức mép trên của mặt đất phía trước; mọi thứ nằm trên y
// (cao tối đa: nha 285, nui 295, doi 240, cay 185, dong 195; bien 130, mặt nước từ y − 130 tới y).
export const ChanTroi: React.FC<{gio: Gio; y: number; kieu: KieuChanTroi}> = ({gio, y, kieu}) => (
  <>
    {VE_XA[kieu]({gio, y, mau: XA[kieu][gio]})}
    <Hop x={TRAI} y={y - 2} w={PHAI - TRAI} h={2 + CHONG} mau={XA[kieu][gio][kieu === 'doi' || kieu === 'nui' ? 2 : 1]!} />
  </>
);
