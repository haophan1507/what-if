// BẢN PHÁC, chưa duyệt: đoạn nhận diện của kênh, dùng lại ở mọi tập, đặt ở lời chào sau câu dụi mắt.
// Bốn giây: người dụi mắt trong tối, chớp mắt một cái, cảnh sáng nhòe rồi rõ dần, tên kênh bật ra.
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {Chu} from '../hinh/chu';
import {Duong, Hop, Nhom, Oval} from '../hinh/co-so';
import {clamp, lerp, ramp, spring} from '../hinh/dong';
import {KhungHinh} from '../hinh/khung-hinh';
import {DongHoBaoThuc} from '../hinh/do/do-thoi-gian';
import {MAU, SANG} from '../hinh/mau';
import type {TenVai} from '../hinh/nguoi/vai';
import {DEM, Dv} from './phu';

// Các mốc, tính bằng giây từ đầu đoạn.
export const NHAN_DIEN = {
  dai: 4,        // cả đoạn
  nham: 1.22,    // mí bắt đầu khép
  cat: 1.4,      // mí khép kín: đổi từ cảnh tối sang cảnh sáng
  mo: 0.5,       // số giây mí mở lại
  ten: 1.75,     // tên kênh bật ra
};

// Hai mí mắt màu mực khép từ trên và dưới. mo: 0 là khép kín, 1 là mở hết (không còn gì trong khung).
const HaiMi: React.FC<{mo: number}> = ({mo}) => {
  if (mo >= 1) return null;
  const k = 540 - 2600 * mo;
  return (
    <>
      <Duong d={`M-400 -400H2320V540Q960 ${k} -400 540Z`} mau={MAU.muc} />
      <Duong d={`M-400 1480H2320V540Q960 ${1080 - k} -400 540Z`} mau={MAU.muc} />
    </>
  );
};

// Trăng khuyết, gốc ở tâm.
const Trang: React.FC<{x: number; y: number; s: number; xoay: number}> = (p) => (
  <Nhom {...p}>
    <Duong d="M34 -84A90 90 0 1 0 84 34A70 70 0 1 1 34 -84Z" mau={MAU.vang} />
  </Nhom>
);

// Sao lấp lánh; vị trí cố định, mỗi ngôi một pha.
const SAO: [number, number, number][] = [[0, 0, 1], [150, 70, 0.7], [270, -30, 0.85], [90, 190, 0.6], [300, 170, 1], [200, 290, 0.75], [30, 330, 0.9]];
const Sao: React.FC<{x: number; y: number; t: number; mau?: string}> = ({x, y, t, mau = MAU.kem}) => (
  <>
    {SAO.map(([dx, dy, co], i) => (
      <Nhom key={i} x={x + dx} y={y + dy} s={co * (0.75 + 0.25 * Math.sin(t * 3.2 + i * 1.9))} xoay={0.3 * Math.sin(t * 1.3 + i)}>
        <Duong d="M0 -26Q4 -4 26 0Q4 4 0 26Q-4 4 -26 0Q-4 -4 0 -26Z" mau={mau} />
      </Nhom>
    ))}
  </>
);

// Mây dẹt, gốc ở giữa đáy.
const May: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <Nhom x={x} y={y} s={s}>
    <Oval x={-70} y={-34} rx={66} ry={38} mau={MAU.trang} />
    <Oval x={10} y={-62} rx={84} ry={62} mau={MAU.trang} />
    <Oval x={92} y={-30} rx={60} ry={34} mau={MAU.trang} />
    <Hop x={-136} y={-36} w={288} h={36} mau={MAU.trang} r={18} />
  </Nhom>
);

// Cảnh tối: cận sát mặt, hai tay che mắt mà dụi. Sau lưng là tường giấy dán, cửa sổ đêm và đồng hồ đang reo.
const MAT = {s: 6, y: 3484};
const DuiMat: React.FC<{vai: TenVai; t: number}> = ({vai, t}) => {
  const buong = ramp(t, 0.95, 0.3);   // tay rời mắt trước khi chớp
  const dui = (1 - buong) * Math.sin(t * 13);
  const l = (a: number, b: number) => lerp(a, b, buong);   // từ dáng dụi mắt về dáng buông
  return (
    <>
      <Hop x={-200} y={-200} w={2320} h={1480} mau={DEM} />
      {[...Array(13)].map((_, i) => <Hop key={i} x={-90 + i * 170} y={-200} w={56} h={1480} mau={SANG} />)}
      <Nhom x={1500} y={330}>
        <Hop x={-250} y={-290} w={500} h={600} mau="#3E4A9E" r={26} />
        <Hop x={-222} y={-262} w={444} h={544} mau="#111742" r={12} />
        <Trang x={70} y={-90} s={1.1} xoay={-0.3 + 0.04 * Math.sin(t * 2)} />
        <Nhom x={-190} y={-220} s={0.62}><Sao x={0} y={0} t={t} /></Nhom>
        <Hop x={-12} y={-262} w={24} h={544} mau="#3E4A9E" />
        <Hop x={-222} y={-2} w={444} h={24} mau="#3E4A9E" />
        <Hop x={-290} y={296} w={580} h={40} mau="#5361BC" r={12} />
      </Nhom>
      <Hop x={-200} y={676} w={640} h={36} mau="#3E4A9E" r={10} />
      <DongHoBaoThuc x={240} y={676} s={1.7} t={t} rung={1 - buong} />
      {[0, 1, 2].map((i) => {
        const k = (t * 0.5 + i / 3) % 1;
        return (
          <g key={i} opacity={Math.min(1, k * 5, (1 - k) * 3) * 0.8}>
            <Chu chu="z" x={520 + 130 * k + 18 * Math.sin(k * 8 + i)} y={330 - 230 * k} co={60 + 70 * k} net={900} mau={MAU.kem} can="middle" giua />
          </g>
        );
      })}
      <Hop x={-200} y={-200} w={2320} h={1480} mau="#0D0C2B33" />
      <Dv vai={vai} ao="doNgu" x={900} {...MAT} t={t} nhin={1} ngaDau={0.05 * Math.sin(t * 6.5)} banTay={30}
        tayT={{x: l(-10 - 4 * dui, -78), y: l(2 + 3 * dui, 274), khuyu: [l(-112, -90), l(64, 188)], dang: 'nam'}}
        tayP={{x: l(38 + 4 * dui, 78), y: l(2 - 3 * dui, 274), khuyu: [l(130, 90), l(64, 188)], dang: 'nam'}}
        mi={buong > 0.12 ? 1 - 0.45 * buong : undefined} />
    </>
  );
};

// Cảnh sáng: tia nắng xoay sau tên kênh, mây trôi, đồi cỏ; người vẫy tay, tên kênh bật ra cạnh trăng khuyết.
const ChaoKenh: React.FC<{vai: TenVai; t: number}> = ({vai, t}) => {
  const u = t - NHAN_DIEN.ten;
  const vay = Math.sin(t * 9);
  const toa = spring(u + 0.1);
  return (
    <>
      <Hop x={-200} y={-200} w={2320} h={1480} mau={MAU.troi} />
      <Nhom x={1210} y={560} s={toa} xoay={t * 0.12}>
        {[...Array(12)].map((_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}><Duong d="M0 0L-190 -1700H190Z" mau={SANG} /></g>
        ))}
      </Nhom>
      <May x={300 + 26 * t} y={250} s={1.1} />
      <May x={1010 + 16 * t} y={170} s={0.7} />
      <May x={1790 - 20 * t} y={860} s={0.85} />
      <Oval x={420} y={1180} rx={900} ry={270} mau="#B5CB5E" />
      <Oval x={1500} y={1230} rx={1000} ry={290} mau={MAU.co} />
      <Hop x={-200} y={1010} w={2320} h={270} mau={MAU.co} />
      <Nhom x={830} y={250} s={0.7 * toa}><Sao x={0} y={0} t={t} mau={MAU.vang} /></Nhom>
      <Dv vai={vai} ao="doNgu" x={360} y={1010} s={1.5} t={t} nhin={1} cuoi
        tayP={{x: 128 + 16 * vay, y: 44 - 6 * Math.abs(vay), khuyu: [122, 142], dang: 'xoe'}} />
      <Trang x={1640} y={250 + 8 * Math.sin(t * 2)} s={1.15 * spring(u - 0.12)} xoay={-0.25 + 0.05 * Math.sin(t * 2)} />
      {[0, 1, 2].map((i) => {
        const k = (((t * 0.45 + i / 3) % 1) + 1) % 1;
        return (
          <g key={i} opacity={clamp(u * 4) * Math.min(1, k * 5, (1 - k) * 3)}>
            <Chu chu="z" x={1500 - 150 * k + 14 * Math.sin(k * 9 + i)} y={300 - 190 * k} co={54 + 46 * k} net={900} mau={MAU.kem} can="middle" giua />
          </g>
        );
      })}
      <Nhom x={1210} y={560} s={spring(u)} xoay={-0.03}>
        <Chu chu="NGỦ MƠ" x={0} y={0} co={230} net={900} mau={MAU.muc} can="middle" giua bong />
      </Nhom>
    </>
  );
};

// Hình của đoạn nhận diện tại giây t; là phần tử SVG, đặt trong khung 1920×1080.
export const NhanDien: React.FC<{t: number; vai?: TenVai}> = ({t, vai = 'ban'}) => {
  const {nham, cat, mo} = NHAN_DIEN;
  const sang = t >= cat;
  const mi = sang ? ramp(t, cat + 0.05, mo) : 1 - ramp(t, nham, cat - nham);
  const nhoe = sang ? 22 * (1 - ramp(t, cat, 0.75)) : 0;
  return (
    <>
      <defs>
        <filter id="nhan-dien-nhoe" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={nhoe} />
        </filter>
      </defs>
      <g filter={nhoe > 0.3 ? 'url(#nhan-dien-nhoe)' : undefined}>
        {sang ? <ChaoKenh vai={vai} t={t} /> : <DuiMat vai={vai} t={t} />}
      </g>
      <HaiMi mo={mi} />
    </>
  );
};

// Composition xem thử trong studio, có tiếng.
export const NhanDienThu: React.FC = () => {
  const {fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const tai = (giay: number) => Math.round(giay * fps);
  return (
    <AbsoluteFill>
      <KhungHinh><NhanDien t={t} /></KhungHinh>
      <Sequence from={tai(NHAN_DIEN.nham)}><Audio src={staticFile('sfx/whoosh/whoosh.mp3')} volume={0.6} /></Sequence>
      <Sequence from={tai(NHAN_DIEN.ten)}><Audio src={staticFile('sfx/ting/ting.mp3')} volume={0.7} /></Sequence>
    </AbsoluteFill>
  );
};
