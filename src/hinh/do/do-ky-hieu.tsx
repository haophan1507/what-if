// Nhóm ky-hieu: biển cấm cầm tay và các dấu hiệu dùng ở mọi cảnh.
import {Chu} from '../chu';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {clamp, TAU} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

const batGiac = (r: number) => `M${Array.from({length: 8}, (_, i) => {
  const goc = ((i + 0.5) * TAU) / 8;
  return `${(r * Math.cos(goc)).toFixed(1)} ${(r * Math.sin(goc)).toFixed(1)}`;
}).join('L')}Z`;

// Gốc: chỗ nắm trên cán. Biển rộng 222, tâm biển ở y = -196; cán thò xuống dưới tay 44.
export const BienCam: React.FC<DoProps & {chu1?: string; chu2?: string}> = ({x, y, s, xoay, chu1 = 'CẤM', chu2 = ''}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Hop x={-9} y={-120} w={18} h={164} mau={MAU.go} r={7} />
    <Hop x={1} y={-120} w={8} h={164} mau={BONG} r={4} />
    <Nhom x={0} y={-196}>
      <Nhom x={4} y={7}><Duong d={batGiac(120)} mau={BONG} /></Nhom>
      <Duong d={batGiac(120)} mau={MAU.trang} />
      <Duong d={batGiac(109)} mau="#D62A40" />
      <Duong d="M-100.7 -41.7L-41.7 -100.7H41.7L-100.7 41.7Z" mau={SANG} />
      <Chu chu={chu1} x={0} y={chu2 ? -26 : 4} co={chu2 ? 56 : 72} net={900} mau={MAU.trang} can="middle" rongToiDa={176} giua />
      {chu2 ? <Chu chu={chu2} x={0} y={34} co={56} net={900} mau={MAU.trang} can="middle" rongToiDa={184} giua /> : null}
    </Nhom>
  </Nhom>
);

// Gốc: đuôi mũi tên; mũi chỉ sang phải, dùng xoay để đổi hướng. dai: chiều dài cả mũi tên (mặc định 300), thân dày 28.
// ve: 0 (chưa vẽ) đến 1 (vẽ hết); thân dài dần ra, đầu nhọn đi theo. mau: màu mũi tên.
export const MuiTen: React.FC<DoProps & {dai?: number; mau?: string; ve?: number}> = ({x, y, s, xoay, dai = 300, mau = MAU.muc, ve = 1}) => {
  const den = Math.max(dai, 90) * clamp(ve, 0, 1);
  if (den < 6) return null;
  const dau = Math.min(70, den);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Nhom x={5} y={8}>
        <Hop x={0} y={-14} w={den - dau + 2} h={28} mau={BONG} r={14} />
        <Duong d={`M${den - dau} -46L${den} 0L${den - dau} 46Z`} mau={BONG} />
      </Nhom>
      <Hop x={0} y={-14} w={den - dau + 2} h={28} mau={mau} r={14} />
      <Duong d={`M${den - dau} -46L${den} 0L${den - dau} 46Z`} mau={mau} />
    </Nhom>
  );
};

// Gốc: tâm huy hiệu tròn, bán kính 110. mau: màu nền huy hiệu. nay: 0 (chưa hiện) đến 1 (hiện hẳn), giữa chừng dấu hỏi phóng to và nảy lên.
export const DauHoi: React.FC<DoProps & {mau?: string; nay?: number}> = ({x, y, s, xoay, mau = MAU.vang, nay: nayVao = 1}) => {
  const nay = clamp(nayVao, 0, 1);
  if (nay === 0) return null;
  const bat = Math.sin(Math.PI * nay);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Nhom x={0} y={-46 * bat} s={nay * (1 + 0.2 * bat)}>
        <Oval x={6} y={9} rx={110} ry={110} mau={BONG} />
        <Oval x={0} y={0} rx={110} ry={110} mau={mau} />
        <Duong d="M-110 0A110 110 0 0 1 0 -110L-40 -110L-110 -40Z" mau={SANG} />
        <Chu chu="?" x={0} y={2} co={170} net={900} mau={MAU.muc} can="middle" giua />
      </Nhom>
    </Nhom>
  );
};

// Gốc: tâm huy hiệu tròn, bán kính 100. kieu: 'tich' là dấu tích trên nền ngọc, 'cheo' là dấu chéo trên nền đỏ.
// ve: 0 (chỉ có nền) đến 1 (nét trắng vẽ xong).
export const DauTich: React.FC<DoProps & {kieu?: 'tich' | 'cheo'; ve?: number}> = ({x, y, s, xoay, kieu = 'tich', ve = 1}) => {
  const con = 1 - clamp(ve, 0, 1);
  const net = (d: string, tre: number) => {
    // Hai nét của dấu chéo vẽ nối nhau: nét sau đợi nét trước xong nửa đường.
    const lui = clamp(con * 2 - tre, 0, 1);
    return lui >= 1 ? null : (
      <path d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={lui} fill="none" stroke={MAU.trang} strokeWidth={30}
        strokeLinecap="round" strokeLinejoin="round" />
    );
  };
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={6} y={9} rx={100} ry={100} mau={BONG} />
      <Oval x={0} y={0} rx={100} ry={100} mau={kieu === 'tich' ? MAU.ngoc : MAU.do} />
      <Duong d="M-100 0A100 100 0 0 1 0 -100L-36 -100L-100 -36Z" mau={SANG} />
      {kieu === 'tich' ? (
        <path d="M-48 4L-14 40L52 -36" pathLength={1} strokeDasharray={1} strokeDashoffset={con} fill="none" stroke={MAU.trang}
          strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" opacity={con >= 1 ? 0 : 1} />
      ) : (
        <>
          {net('M-40 -40L40 40', 1)}
          {net('M40 -40L-40 40', 0)}
        </>
      )}
    </Nhom>
  );
};

// Gốc: giữa đáy vương miện (đặt lên đỉnh đầu, hoặc trên mặt đặt). Rộng 240, cao 170.
// nay: 0 (chưa hiện) đến 1 (hiện hẳn); giữa chừng vương miện phóng to rồi lún nhẹ xuống.
export const VuongMien: React.FC<DoProps & {nay?: number}> = ({x, y, s = 1, xoay, nay = 1}) => {
  const k = clamp(nay, 0, 1);
  if (k <= 0) return null;
  const co = k < 0.7 ? (k / 0.7) * 1.15 : 1.15 - ((k - 0.7) / 0.3) * 0.15;
  return (
    <Nhom x={x} y={y} s={s * co} xoay={xoay}>
      <Duong d="M-120 0L-120 -112L-66 -62L0 -170L66 -62L120 -112L120 0Z" mau={MAU.vang} />
      <Duong d="M0 -170L66 -62L120 -112L120 0H0Z" mau={BONG} />
      <Hop x={-120} y={-34} w={240} h={34} mau={MAU.vangDat} r={8} />
      <Oval x={-120} y={-116} rx={15} ry={15} mau={MAU.vang} />
      <Oval x={120} y={-116} rx={15} ry={15} mau={MAU.vang} />
      <Oval x={0} y={-174} rx={17} ry={17} mau={MAU.vang} />
      <Oval x={0} y={-17} rx={14} ry={11} mau={MAU.doTuoi} />
      <Oval x={-70} y={-17} rx={11} ry={9} mau={MAU.ngoc} />
      <Oval x={70} y={-17} rx={11} ry={9} mau={MAU.ngoc} />
      <Duong d="M-104 -30H-60L-84 -96L-108 -72Z" mau={SANG} />
    </Nhom>
  );
};
