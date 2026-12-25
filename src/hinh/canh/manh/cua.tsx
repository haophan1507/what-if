// Cửa sổ và cửa ra vào. Cảnh sau ô kính dùng lại trời và chân trời của troi.tsx nên đổi theo giờ cùng một kiểu.
import type {ReactNode} from 'react';
import {Duong, Hop, Nhom, Oval} from '../../co-so';
import {BONG, MAU, SANG} from '../../mau';
import {bangTheoGio, type Gio} from '../gio.ts';
import {day} from './rai.ts';
import {BauTroi, ChanTroi} from './troi';

type Ngoai = 'troi' | 'nha' | 'cay' | 'bien';

const BANG = {khung: MAU.trang, rem: '#E07A5F', go: '#8A5A41', thanh: MAU.go, cua: MAU.nauToi, tan: '#519748', tanSang: '#68AB49', than: '#8A5B3C'};
const DE = {
  'hoang-hon': {khung: '#FBE6D2'},
  dem: {khung: '#C9CDE4', rem: '#8A4A5E', go: '#6A4E60', thanh: '#6B5566', cua: '#3A2A3E', tan: '#24514F', tanSang: '#2E655C'},
} as const;

const kep = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// Cảnh ngoài ô kính w × h, gốc ở góc trái trên. che: mép trên bị rèm lá che, nên trăng hạ thấp và bớt mây.
function CanhNgoai({gio, w, h, ngoai, che = false}: {gio: Gio; w: number; h: number; ngoai: Ngoai; che?: boolean}) {
  const mau = bangTheoGio(BANG, gio, DE);
  const s = kep(Math.min(w, h) / 480, 0.2, 1);
  // Cỡ cảnh xa: theo chiều cao ô, nhưng luôn đủ phủ hết bề ngang.
  const xa = Math.max(kep(h / 480, 0.2, 1.15), w / 2200);
  const caoTan = h * 0.4;
  // Chỉ ban ngày có cụm mây thứ hai, vì nó nằm đúng chỗ mặt trời và trăng.
  return (
    <>
      <BauTroi gio={gio} w={w} h={h} s={s} may={gio === 'ngay' && w >= 170 && !che ? 2 : 1} maTroi={gio === 'ngay' ? false : [w * 0.7, h * (gio === 'dem' && !che ? 0.24 : 0.5)]} />
      {ngoai === 'troi' ? null : (
        <Nhom x={w / 2 - 960 * xa} y={h} s={xa}><ChanTroi gio={gio} y={0} kieu={ngoai} /></Nhom>
      )}
      {ngoai === 'cay' ? (
        <>
          <Hop x={w * 0.2 - caoTan * 0.06} y={h - caoTan} w={caoTan * 0.12} h={caoTan} mau={mau.than} />
          <Oval x={w * 0.2} y={h - caoTan * 1.12} rx={caoTan * 0.46} ry={caoTan * 0.44} mau={mau.tan} />
          <Oval x={w * 0.2 - caoTan * 0.13} y={h - caoTan * 1.26} rx={caoTan * 0.27} ry={caoTan * 0.24} mau={mau.tanSang} />
        </>
      ) : null}
      {/* Vệt phản chiếu chéo trên kính. */}
      <Duong d={`M${w * 0.52} 0H${w * 0.72}L${w * 0.36} ${h}H${w * 0.16}Z`} mau={SANG} />
    </>
  );
}

// Ô kính cắt gọn cảnh ngoài, có bóng khung đổ ở mép trên.
function OKinh({x, y, w, h, bong, children}: {x: number; y: number; w: number; h: number; bong: number; children: ReactNode}) {
  return (
    <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {children}
      <Hop x={0} y={0} w={w} h={bong} mau={BONG} />
    </svg>
  );
}

function CuaTron({w, h, k, khung, children}: {w: number; h: number; k: number; khung: string; children: ReactNode}) {
  // Tên vùng cắt tính từ kích thước: hai cửa cùng cỡ dùng chung một hình cắt y hệt nhau.
  const id = `cua-tron-${w}-${h}`.replaceAll('.', '_');
  const [rx, ry] = [w / 2, h / 2];
  return (
    <>
      <Oval x={rx + k * 0.3} y={ry + k * 0.6} rx={rx} ry={ry} mau={BONG} />
      <Oval x={rx} y={ry} rx={rx} ry={ry} mau={khung} />
      <Oval x={rx} y={ry} rx={rx - k * 0.7} ry={ry - k * 0.7} mau={BONG} />
      <clipPath id={id}><ellipse cx={rx} cy={ry} rx={rx - k} ry={ry - k} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </>
  );
}

// Rèm vải vén hai bên và thanh treo; rèm thò ra ngoài khung mỗi bên một đoạn a.
function RemVai({w, h, rem, thanh}: {w: number; h: number; rem: string; thanh: string}) {
  const a = w * 0.08;
  const tren = -h * 0.03;
  const day = h * 1.09;
  const canh = (
    <>
      <Duong d={`M${-a} ${tren}H${w * 0.27}Q${w * 0.24} ${h * 0.5} ${w * 0.03} ${h * 0.68}Q${w * 0.01} ${h * 0.86} ${w * 0.05} ${day}H${-a}Z`} mau={rem} />
      <Duong d={`M${-a} ${tren}H${w * 0.02}Q${w * 0.01} ${h * 0.44} ${-a * 0.45} ${h * 0.68}Q${-a * 0.5} ${h * 0.86} ${-a * 0.3} ${day}H${-a}Z`} mau={BONG} />
      <Duong d={`M${w * 0.13} ${tren}H${w * 0.18}Q${w * 0.15} ${h * 0.46} ${0} ${h * 0.66}Q${w * 0.1} ${h * 0.42} ${w * 0.13} ${tren}Z`} mau={SANG} />
      <Hop x={-a - w * 0.005} y={h * 0.655} w={a + w * 0.045} h={h * 0.035} mau={thanh} r={h * 0.018} />
    </>
  );
  const day2 = kep(h * 0.045, 8, 22);
  return (
    <>
      {canh}
      <Nhom x={w} y={0} latX>{canh}</Nhom>
      <Hop x={-a * 1.7} y={tren - day2 * 0.7} w={w + a * 3.4} h={day2} mau={thanh} r={day2 / 2} />
      {[-a * 1.7, w + a * 1.7].map((x) => <Oval key={x} x={x} y={tren - day2 * 0.2} rx={day2 * 0.8} ry={day2 * 0.8} mau={thanh} />)}
    </>
  );
}

// (x, y): góc trái trên của khung; w × h tính cả khung, chưa tính bậu cửa và rèm thò ra ngoài. khung, rem bỏ trống thì trắng và cam đất.
export const CuaSo: React.FC<{
  x: number; y: number; w: number; h: number; gio: Gio; kieu?: 'chu-thap' | 'kinh-lon' | 'rem-vai' | 'rem-la' | 'tron';
  ngoai?: Ngoai; khung?: string; rem?: string;
}> = ({x, y, w, h, gio, kieu = 'chu-thap', ngoai = 'troi', khung: khungVao, rem}) => {
  const mau = bangTheoGio(BANG, gio, DE);
  const khung = khungVao ?? mau.khung;
  const k = kep(Math.min(w, h) * 0.05, 7, 20);
  if (kieu === 'tron') {
    return (
      <Nhom x={x} y={y}>
        <CuaTron w={w} h={h} k={k * 1.3} khung={khung}><CanhNgoai gio={gio} w={w} h={h} ngoai={ngoai} /></CuaTron>
      </Nhom>
    );
  }
  const [kw, kh] = [w - 2 * k, h - 2 * k];
  const nan = k * 0.8;
  // Kính lớn và rèm lá chia ô dọc theo bề rộng; hai kiểu kia luôn hai cánh.
  const o = kieu === 'kinh-lon' || kieu === 'rem-la' ? Math.max(1, Math.round(w / 250)) : 2;
  const la = kep(h * 0.06, 7, 26);
  const soLa = Math.max(2, Math.round((h * 0.24) / la));
  return (
    <Nhom x={x} y={y}>
      <Hop x={0} y={0} w={w} h={h} mau={khung} r={k * 0.4} />
      <OKinh x={k} y={k} w={kw} h={kh} bong={k * 0.6}><CanhNgoai gio={gio} w={kw} h={kh} ngoai={ngoai} che={kieu === 'rem-la'} /></OKinh>
      {day(o - 1).map((i) => <Hop key={i} x={k + (kw * (i + 1)) / o - nan / 2} y={k * 0.5} w={nan} h={h - k} mau={khung} />)}
      {kieu === 'chu-thap' || kieu === 'rem-vai' ? <Hop x={k * 0.5} y={h * 0.5 - nan / 2} w={w - k} h={nan} mau={khung} /> : null}
      {kieu === 'rem-la' ? (
        <>
          {/* Cả tấm rèm là một mảng, lấn 1 đơn vị lên khung để không hở khe; lá chỉ là các vệt bóng. */}
          <Hop x={k - 1} y={k - 1} w={kw + 2} h={(soLa + 0.5) * la + 1} mau={rem ?? khung} r={2} />
          {day(soLa).map((i) => <Hop key={i} x={k} y={k + (i + 0.76) * la} w={kw} h={la * 0.24} mau={BONG} />)}
          <Hop x={w - k * 2.4} y={k + soLa * la} w={k * 0.25} h={h * 0.26} mau={rem ?? khung} />
          <Oval x={w - k * 2.28} y={k + soLa * la + h * 0.26} rx={k * 0.4} ry={k * 0.55} mau={rem ?? khung} />
        </>
      ) : null}
      <Hop x={-k * 1.1} y={h - k * 0.3} w={w + k * 2.2} h={k * 1.3} mau={khung} r={k * 0.25} />
      <Hop x={-k * 0.5} y={h + k} w={w + k} h={k * 0.6} mau={BONG} />
      {kieu === 'rem-vai' ? <RemVai w={w} h={h} rem={rem ?? mau.rem} thanh={mau.thanh} /> : null}
    </Nhom>
  );
};

// (x, y): điểm giữa chân cửa trên mặt sàn; w × h tính cả khung. mau: màu gỗ hoặc màu khung kính, bỏ trống thì nâu.
// Cao mặc định 760 để người đứng cỡ 1,4 (692 đơn vị) đi lọt. Kiểu kính từ 300 trở lên là hai cánh.
export const CuaRaVao: React.FC<{x: number; y: number; w?: number; h?: number; gio: Gio; kieu?: 'go' | 'kinh'; mau?: string}> = ({
  x, y, w = 340, h = 760, gio, kieu = 'go', mau: mauVao,
}) => {
  const bang = bangTheoGio(BANG, gio, DE);
  const mau = mauVao ?? (kieu === 'go' ? bang.go : bang.cua);
  const k = kep(w * 0.06, 9, 22);
  const tay = gio === 'dem' ? '#B99A3E' : MAU.vang;
  const cw = w - 2 * k;
  const ch = h - k;
  const doi = w >= 300;
  return (
    <Nhom x={x - w / 2} y={y - h}>
      <Hop x={0} y={0} w={w} h={h} mau={mau} r={k * 0.3} />
      {kieu === 'go' ? (
        <>
          <Hop x={0} y={0} w={w} h={h} mau={SANG} r={k * 0.3} />
          <Hop x={k} y={k} w={cw} h={ch} mau={mau} />
          <Hop x={k} y={k} w={cw} h={k * 0.5} mau={BONG} />
          {([[0.07, 0.36], [0.55, 0.38]] as const).map(([tren, cao]) => (
            <g key={tren}>
              <Hop x={k + cw * 0.15} y={k + ch * tren} w={cw * 0.7} h={ch * cao} mau={BONG} r={6} />
              <Hop x={k + cw * 0.21} y={k + ch * (tren + 0.025)} w={cw * 0.58} h={ch * (cao - 0.05)} mau={mau} r={5} />
              <Hop x={k + cw * 0.21} y={k + ch * (tren + 0.025)} w={cw * 0.58} h={6} mau={SANG} r={3} />
            </g>
          ))}
          <Oval x={k + cw * 0.9} y={h * 0.53} rx={kep(w * 0.035, 6, 13)} ry={kep(w * 0.035, 6, 13)} mau={tay} />
        </>
      ) : (
        <>
          <OKinh x={k} y={k} w={cw} h={ch - k} bong={k * 0.5}><CanhNgoai gio={gio} w={cw} h={ch - k} ngoai="nha" /></OKinh>
          {doi ? <Hop x={w / 2 - k * 0.45} y={k * 0.5} w={k * 0.9} h={h - k} mau={mau} /> : null}
          {(doi ? [w / 2 - k * 1.7, w / 2 + k * 1.05] : [w - k * 2.4]).map((tx) => (
            <Hop key={tx} x={tx} y={h * 0.47} w={k * 0.65} h={h * 0.13} mau={tay} r={k * 0.33} />
          ))}
        </>
      )}
      <Hop x={-k * 0.4} y={h - 6} w={w + k * 0.8} h={12} mau={BONG} r={6} />
    </Nhom>
  );
};
