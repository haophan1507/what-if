// Chữ và các phần thông tin. Mọi component đều là phần tử SVG, đặt trong <svg> 1920×1080.
import {loadFont} from '@remotion/google-fonts/BeVietnamPro';
import {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender} from 'remotion';
import {YOUTUBE} from '../types';
import {Hop, Nhom} from './co-so';
import {spring} from './dong';
import {BONG, MAU} from './mau';

const {fontFamily, waitUntilDone} = loadFont('normal', {
  weights: ['700', '800', '900'],
  subsets: ['vietnamese', 'latin'],
});

export const PHONG = fontFamily;

// Nét 700 có trong giao diện của kế hoạch, dù chữ trong hình chỉ dùng 800 hoặc 900.
type NetChu = 700 | 800 | 900;

// Vùng an toàn khung ngang, theo runtime/stage.js của mẫu.
const AN_TOAN = {trai: 96, tren: 72, duoi: 92};

// Một canvas dùng chung để đo chữ, chỉ tạo khi cần đo lần đầu.
let butDo: CanvasRenderingContext2D | undefined;

// Chỉ đo chữ sau khi phông nạp xong, nếu không sẽ đo nhầm phông hệ thống.
// Trả về hàm thu cỡ chữ cho vừa bề rộng.
function useVuaKhung() {
  const [san, setSan] = useState(false);
  const [cho] = useState(() => delayRender('Chờ phông Be Vietnam Pro để đo chữ'));
  useEffect(() => {
    waitUntilDone().then(() => setSan(true)).catch(cancelRender);
  }, []);
  useEffect(() => {
    if (san) continueRender(cho);
    return () => continueRender(cho);
  }, [san, cho]);

  return (chu: string, co: number, net: NetChu, rongToiDa?: number): {co: number; rong: number} => {
    if (!san) return {co, rong: 0};
    const but = (butDo ??= document.createElement('canvas').getContext('2d')!);
    but.font = `${net} ${co}px "${fontFamily}"`;
    const rong = but.measureText(chu).width;
    const tiLe = rongToiDa && rong > rongToiDa ? rongToiDa / rong : 1;
    return {co: co * tiLe, rong: rong * tiLe};
  };
}

// Tâm chữ hoa và chữ số nằm trên đường chân chữ 0,35 cỡ chữ.
const CHAN_DEN_TAM = 0.35;

type ThuocTinhChu = {
  chu: string;
  x: number;
  y: number;
  co: number;
  mau?: string;
  net?: NetChu;
  can?: 'start' | 'middle' | 'end';
  bong?: boolean;
  rongToiDa?: number;
  giua?: boolean;   // đúng thì y là tâm dọc của chữ, kể cả khi bị thu cỡ; bỏ trống thì y là đường chân chữ
};

const VeChu: React.FC<Omit<ThuocTinhChu, 'rongToiDa'>> = ({chu, x, y, co, mau = MAU.muc, net = 800, can = 'start', bong, giua}) => {
  const chan = giua ? y + co * CHAN_DEN_TAM : y;
  const lech = co * 0.06;
  const kieu = {fontFamily, fontWeight: net, fontSize: co, textAnchor: can};
  return (
    <>
      {bong ? <text {...kieu} x={x + lech} y={chan + lech} fill={BONG}>{chu}</text> : null}
      <text {...kieu} x={x} y={chan} fill={mau}>{chu}</text>
    </>
  );
};

// Tách riêng để Chu không có rongToiDa thì không giữ khung hình và không đo.
const ChuVua: React.FC<ThuocTinhChu & {rongToiDa: number}> = ({rongToiDa, ...p}) => {
  const vua = useVuaKhung()(p.chu, p.co, p.net ?? 800, rongToiDa);
  return <VeChu {...p} co={vua.co} />;
};

export const Chu: React.FC<ThuocTinhChu> = ({rongToiDa, ...p}) =>
  rongToiDa ? <ChuVua {...p} rongToiDa={rongToiDa} /> : <VeChu {...p} />;

const CHU_THE = '#1C1C21';

// Thẻ lịch trắng thò ra từ mép trái, theo priceSlug() của mẫu. Trượt vào khi t = 0.
export const NhanGoc: React.FC<{nhan: string; giaTri: string; t: number}> = ({nhan, giaTri, t}) => (
  <Nhom x={AN_TOAN.trai - 26 - (1 - spring(t)) * 520} y={AN_TOAN.tren - 12}>
    <Hop x={-90} y={8} w={464} h={150} mau={BONG} r={6} />
    <Hop x={-90} y={0} w={464} h={150} mau={MAU.trang} r={6} />
    <Nhom x={2} y={8} s={1.15}>
      <Hop x={-13} y={29} w={82} h={65} mau="#DE9D28" r={6} />
      <Hop x={-7} y={48} w={70} h={40} mau={MAU.trang} />
      {[4, 46].map((k) => <Hop key={k} x={k} y={20} w={7} h={19} mau="#BC831C" r={3} />)}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => (
        <Hop key={j} x={-3 + (j % 4) * 17} y={53 + Math.floor(j / 4) * 16} w={11} h={11} mau="#F3C348" r={1} />
      ))}
    </Nhom>
    {/* Cỡ chữ chọn để đọc được trên màn hình điện thoại. */}
    <Chu chu={nhan} x={104} y={42} co={40} mau={CHU_THE} rongToiDa={250} giua />
    <Chu chu={giaTri} x={104} y={98} co={64} mau={CHU_THE} net={900} rongToiDa={250} giua />
  </Nhom>
);

// Thẻ thước đo; (x, y) là góc trái trên, rộng 420, cao 128.
export const ThuocDo: React.FC<{x: number; y: number; ten: string; phanTram: number}> = ({x, y, ten, phanTram}) => {
  const muc = Math.min(100, Math.max(0, phanTram));
  const mau = muc > 60 ? '#278C79' : MAU.do;
  return (
    <Nhom x={x} y={y}>
      <Hop x={0} y={8} w={420} h={128} mau={BONG} r={14} />
      <Hop x={0} y={0} w={420} h={128} mau={MAU.trang} r={14} />
      <Chu chu={ten} x={28} y={56} co={34} rongToiDa={250} />
      <Chu chu={`${Math.round(muc)}%`} x={392} y={58} co={44} mau={mau} net={900} can="end" />
      <Hop x={28} y={80} w={364} h={24} mau={BONG} r={12} />
      {muc > 0 ? <Hop x={28} y={80} w={(364 * muc) / 100} h={24} mau={mau} r={12} /> : null}
    </Nhom>
  );
};

// Màn con số lớn phủ kín khung; con số và ghi chú bật ra theo lò xo.
export const ConSo: React.FC<{so: string; ghiChu?: string; mau?: string; t: number}> = ({so, ghiChu, mau = MAU.do, t}) => {
  const {width, height} = YOUTUBE;
  const rongToiDa = width - AN_TOAN.trai * 2;
  return (
    <g>
      <Hop x={0} y={0} w={width} h={height} mau={mau} />
      <Nhom x={width / 2} y={height / 2} s={spring(t)}>
        <Chu chu={so} x={0} y={ghiChu ? 60 : 115} co={320} mau={MAU.trang} net={900} can="middle" bong rongToiDa={rongToiDa} />
        {ghiChu ? (
          <Chu chu={ghiChu} x={0} y={210} co={72} mau={MAU.kem} can="middle" bong rongToiDa={rongToiDa} />
        ) : null}
      </Nhom>
    </g>
  );
};

// Phụ đề một dòng trên nền tối, theo drawCaptions() của mẫu.
export const PhuDe: React.FC<{chu: string}> = ({chu}) => {
  const vua = useVuaKhung()(chu, 34, 800, YOUTUBE.width - AN_TOAN.trai * 2 - 48);
  const x = YOUTUBE.width / 2;
  const y = YOUTUBE.height - AN_TOAN.duoi - 28;
  const rong = vua.rong + 56;
  const cao = 62;
  return (
    <g>
      {vua.rong > 0 ? (
        <rect x={x - rong / 2} y={y - cao / 2} width={rong} height={cao} rx={16}
          fill="#0A0E17D6" stroke="#FACC1573" strokeWidth={1.5} />
      ) : null}
      <Chu chu={chu} x={x} y={y} co={vua.co} mau={MAU.trang} can="middle" giua />
    </g>
  );
};
