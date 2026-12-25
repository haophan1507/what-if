// Đồ cỡ lớn của cảnh: bàn tay từ trên khung, sóng dâng, mặt trời mọc, cửa, bóng người lạ.
import {useId, type ReactNode} from 'react';
import {DU, YOUTUBE} from '../../types';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {clamp, lerp, TAU} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

// Gốc: điểm giữa hai đầu ngón đang kẹp. Bàn tay ở trên gốc, tay áo kéo lên tới y = -1500 để luôn ra khỏi mép trên khung.
// mo: 0 (kẹp, hai đầu ngón cách nhau 2 × khe) đến 1 (xòe). Đặt gốc ở ngang vai người (y = -389 tính từ chân) thì đầu nằm gọn giữa các ngón.
export const BanTayLon: React.FC<DoProps & {mo?: number; khe?: number; da?: string}> = ({
  x, y, s, xoay, mo = 0, khe = 72, da = '#E3A078',
}) => {
  const m = clamp(mo);
  const tip = khe + 36 + 95 * m;
  const bung = khe + 100 + 80 * m;   // khớp ngón phình ra ngoài
  const ngon = (ben: number, lech: number) => `M${ben * 84} -330Q${ben * (bung + lech)} -230 ${ben * (tip + lech)} ${-34 - lech}`;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Hop x={-128} y={-1500} w={256} h={990} mau="#2F6FB5" />
      <Hop x={66} y={-1500} w={62} h={990} mau={BONG} />
      {/* Ba ngón sau xếp bậc phía ngoài ngón trỏ. */}
      {[58, 30].map((lech) => (
        <g key={lech}>
          <Duong d={ngon(1, lech)} mau={da} day={70} />
          <Duong d={ngon(1, lech)} mau={BONG} day={70} />
        </g>
      ))}
      <Duong d="M-96 -510H96Q132 -440 126 -350L112 -316Q70 -336 0 -336Q-70 -336 -112 -316L-126 -350Q-130 -440 -96 -510Z" mau={da} />
      <Duong d="M50 -510H96Q132 -440 126 -350L112 -316Q86 -330 50 -334Q70 -420 50 -510Z" mau={BONG} />
      <Duong d={ngon(1, 0)} mau={da} day={72} />
      <Duong d={ngon(-1, 0)} mau={da} day={76} />
      {[-1, 1].map((ben) => <Oval key={ben} x={ben * (tip + 12)} y={-30} rx={13} ry={19} mau="#F3C4A4" />)}
      <Hop x={-146} y={-560} w={292} h={66} mau={MAU.trang} r={12} />
      <Hop x={-146} y={-512} w={292} h={18} mau={BONG} r={9} />
    </Nhom>
  );
};

const LAN_SONG = [
  {lech: -64, bien: 62, dai: 620, toc: 46, mau: '#9AA2D6'},
  {lech: -14, bien: 54, dai: 500, toc: -64, mau: '#7981C2'},
  {lech: 40, bien: 46, dai: 740, toc: 88, mau: '#5B5F9E'},
];

// Gốc: góc trái trên của khung hình (x = 0, y = 0). Vẽ dư DU mỗi phía.
// muc: 0 (sóng nằm dưới cả phần vẽ dư) đến 1 (phủ kín cả phần vẽ dư); mặt sóng ở khoảng y = 1400 - 1700 × muc.
// mau: một màu cho cả ba lớp sóng (lớp sau nhạt hơn); bỏ trống thì sóng tím xanh.
export const SongDang: React.FC<DoProps & {muc?: number; mau?: string}> = ({x, y, s, xoay, t = 0, muc = 0.5, mau: mauRieng}) => {
  const mat = 1400 - 1700 * clamp(muc);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      {LAN_SONG.map(({lech, bien, dai, toc, mau}, i) => {
        const troi = ((t * toc) % dai) - dai - DU;
        const nhip = Math.ceil((YOUTUBE.width + 2 * DU) / dai) + 2;
        return (
          <g key={mau} opacity={mauRieng ? [0.5, 0.75, 1][i] : 1}><Duong mau={mauRieng ?? mau}
            d={`M${troi} ${mat + lech}q${dai / 4} ${-bien} ${dai / 2} 0${`t${dai / 2} 0`.repeat(nhip * 2 - 1)}V${YOUTUBE.height + 2 * DU}H${troi}Z`} /></g>
        );
      })}
    </Nhom>
  );
};

// Gốc: điểm giữa trên đường chân trời; phần dưới đường này bị cắt. Đĩa rộng 280, cả tia rộng 480.
// cao: 0 (chưa ló) đến 1 (cả đĩa và tia đã lên khỏi chân trời).
export const MatTroi: React.FC<DoProps & {cao?: number}> = ({x, y, s, xoay, t = 0, cao = 1}) => {
  const id = useId();
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <clipPath id={id}><rect x={-320} y={-600} width={640} height={600} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <Nhom x={0} y={lerp(250, -250, clamp(cao))}>
          <Nhom x={0} y={0} xoay={0.12 * t}>
            {Array.from({length: 12}, (_, i) => (
              <Nhom key={i} x={0} y={0} xoay={(i * TAU) / 12}><Duong d="M-30 -158H30L0 -240Z" mau={i % 2 ? '#F9B92C' : MAU.vang} /></Nhom>
            ))}
          </Nhom>
          <Oval x={0} y={0} rx={140} ry={140} mau="#F9B92C" />
          <Oval x={0} y={0} rx={116} ry={116} mau={MAU.vang} />
          <Duong d="M-84 -20Q-76 -66 -34 -84" mau="#FFF0A5" day={16} />
        </Nhom>
      </g>
    </Nhom>
  );
};

// Gốc: giữa ngưỡng cửa, trên mặt sàn. Khung rộng 316, cao 632; lòng cửa rộng 260, cao 600, lọt một người lớn.
// mo: 0 (đóng) đến 1 (cánh mở vào trong, bản lề bên trái). trong: màu phía sau cửa.
// children vẽ trong lòng cửa, sau cánh cửa, theo tọa độ của cửa (ví dụ <BongLa x={30} y={0} />).
export const CanhCua: React.FC<DoProps & {mo?: number; mau?: string; trong?: string; children?: ReactNode}> = ({
  x, y, s, xoay, mo = 0, mau = '#B8724D', trong = '#20265A', children,
}) => {
  const id = useId();
  const goc = (clamp(mo) * Math.PI) / 2 * 0.86;
  const rong = 260 * Math.cos(goc), hut = 34 * Math.sin(goc);
  // u: từ bản lề ra mép, v: từ đỉnh xuống sàn; cạnh xa nhỏ lại vì cánh lùi vào trong.
  const diem = (u: number, v: number) => `${(-130 + rong * u).toFixed(1)} ${(-600 + hut * u + (600 - 2 * hut * u) * v).toFixed(1)}`;
  const o = (u0: number, v0: number, u1: number, v1: number) => `M${diem(u0, v0)}L${diem(u1, v0)}L${diem(u1, v1)}L${diem(u0, v1)}Z`;
  const [nx, ny] = diem(0.87, 0.54).split(' ').map(Number) as [number, number];
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <clipPath id={id}><rect x={-130} y={-600} width={260} height={600} /></clipPath>
      <Hop x={-166} y={-4} w={332} h={14} mau={BONG} r={7} />
      <Hop x={-158} y={-632} w={316} h={632} mau={MAU.kem} r={6} />
      <Hop x={-136} y={-606} w={272} h={606} mau="#CFC7B2" />
      <Hop x={-130} y={-600} w={260} h={600} mau={trong} />
      <g clipPath={`url(#${id})`}>
        {children}
        <Duong d={o(0, 0, 1, 1)} mau={mau} />
        {[[0.07, 0.44], [0.53, 0.94]].map(([v0, v1]) => (
          <g key={v0}>
            <Duong d={o(0.14, v0!, 0.86, v1!)} mau={BONG} />
            <Duong d={o(0.18, v0! + 0.02, 0.82, v1! - 0.02)} mau={SANG} />
          </g>
        ))}
        {goc > 0.02 ? <Duong d={o(0, 0, 1, 1)} mau={BONG} /> : null}
        <Oval x={nx} y={ny} rx={13 * (0.4 + 0.6 * Math.cos(goc))} ry={13} mau={MAU.vang} />
      </g>
    </Nhom>
  );
};

// Gốc: giữa hai bàn chân, như Nguoi. Cao 556, rộng 190, không mặt mũi.
export const BongLa: React.FC<DoProps & {mau?: string}> = ({x, y, s, xoay, mau = MAU.muc}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={0} y={0} rx={88} ry={9} mau={BONG} />
    <Oval x={0} y={-494} rx={50} ry={60} mau={mau} />
    <Hop x={-20} y={-450} w={40} h={60} mau={mau} />
    <Duong d="M-50 -408Q0 -424 50 -408Q76 -402 74 -370L62 -220H-62L-74 -370Q-76 -402 -50 -408Z" mau={mau} />
    {[-1, 1].map((ben) => (
      <g key={ben}>
        <Duong d={`M${ben * 60} -382Q${ben * 86} -300 ${ben * 78} -222`} mau={mau} day={38} />
        <Net x1={ben * 34} y1={-232} x2={ben * 34} y2={-30} mau={mau} day={54} />
        <Duong d={`M${ben * 6} 0V-22Q${ben * 30} -36 ${ben * 62} -24Q${ben * 84} -18 ${ben * 84} 0Z`} mau={mau} />
      </g>
    ))}
  </Nhom>
);
