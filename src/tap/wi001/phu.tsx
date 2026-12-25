// Đồ phụ chỉ dùng trong wi001: bàn hội thi, đường trống, vô lăng, người lái.
import {useId} from 'react';
import {Chu} from '../../hinh/chu';
import {Hop, Net, Nhom, Oval} from '../../hinh/co-so';
import {DU} from '../../hinh/khung-hinh';
import {BONG, MAU, SANG} from '../../hinh/mau';
import {Dv, RONG} from '../../hoat-hinh/phu';
import {YOUTUBE} from '../../types';

// Bàn phủ khăn của hội thi; (x, y) là giữa chân bàn, mặt bàn ở y - 310.
export const BanHoiThi: React.FC<{x: number; y: number; w: number; mau: string; chu: string}> = ({x, y, w, mau, chu}) => (
  <Nhom x={x} y={y}>
    <Hop x={-w / 2} y={-4} w={w} h={14} mau={BONG} r={7} />
    <Hop x={-w / 2 + 14} y={-300} w={w - 28} h={298} mau={mau} />
    <Hop x={-w / 2 + 14} y={-286} w={w - 28} h={18} mau={BONG} />
    <Hop x={-w / 2} y={-310} w={w} h={28} mau={MAU.kem} r={6} />
    <Hop x={-w / 2 + 60} y={-216} w={w - 120} h={136} mau={MAU.trang} r={10} />
    <Chu chu={chu} x={0} y={-148} co={66} net={900} mau={MAU.muc} can="middle" rongToiDa={w - 180} giua />
  </Nhom>
);

// Đường trống ban ngày; quang: quãng đã đi (đơn vị hình), làm vạch đường, cây và đồi lùi về sau. Bánh xe ở y = 900.
export const DuongTrong: React.FC<{quang: number}> = ({quang}) => {
  const lap = (dai: number, toc: number) => -((quang * toc) % dai);
  return (
    <>
      <Hop {...RONG} y={-DU} h={YOUTUBE.height + 2 * DU} mau={MAU.troi} />
      {[0, 1, 2, 3, 4].map((i) => <Oval key={i} x={i * 700 - 200 + lap(700, 0.12)} y={760} rx={480} ry={230} mau="#A9CC7C" />)}
      <Hop {...RONG} y={690} h={YOUTUBE.height + DU - 690} mau={MAU.co} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Nhom key={i} x={i * 640 - 200 + lap(640, 0.45)} y={742}>
          <Oval x={0} y={0} rx={70} ry={9} mau={BONG} />
          <Hop x={-11} y={-90} w={22} h={90} mau={MAU.go} />
          <Oval x={0} y={-150} rx={72} ry={84} mau="#519748" />
          <Oval x={-18} y={-172} rx={42} ry={48} mau="#68AB49" />
        </Nhom>
      ))}
      <Hop {...RONG} y={786} h={210} mau={MAU.thep} />
      <Hop {...RONG} y={786} h={12} mau={BONG} />
      <Hop {...RONG} y={776} h={14} mau={MAU.da} />
      <Hop {...RONG} y={986} h={14} mau={MAU.da} />
      {Array.from({length: 11}, (_, i) => <Hop key={i} x={i * 260 - 260 + lap(260, 1)} y={934} w={140} h={14} mau={MAU.trang} />)}
    </>
  );
};

export const VoLang: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Nhom x={x} y={y} s={s}>
    <ellipse cx={0} cy={0} rx={300} ry={250} fill="none" stroke={MAU.thanToi} strokeWidth={46} />
    <ellipse cx={0} cy={0} rx={300} ry={250} fill="none" stroke={SANG} strokeWidth={14} />
    <Net x1={-280} y1={20} x2={280} y2={20} mau={MAU.thanToi} day={42} />
    <Oval x={0} y={20} rx={78} ry={66} mau={MAU.thep} />
  </Nhom>
);

// Người lái, chỉ thấy đầu qua cửa kính trước của XeHoi; cùng x, y, s với xe.
export const TaiXe: React.FC<{x: number; y: number; s: number; t: number; mi: number; ngaDau: number}> = ({x, y, s, t, mi, ngaDau}) => {
  const id = useId();
  return (
    <Nhom x={x} y={y} s={s}>
      <clipPath id={id}><path d="M-10 -232H44Q74 -230 128 -146H-10Z" /></clipPath>
      <g clipPath={`url(#${id})`}><Dv vai="ban-toc-dung" ao="aoThun" may={mi === 1 ? 'lo' : 'thuong'} x={34} y={92} s={0.55} t={t} nhin={1} nuaNguoi mi={mi} tham ngaDau={ngaDau} /></g>
    </Nhom>
  );
};
