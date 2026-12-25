// Đồ ăn uống và cái chuông bị hạt cà phê bịt. Cốc, ly, miếng khoai cầm được: truyền vào doCam của Nguoi, đặt gốc trùng tọa độ bàn tay.
import {useId} from 'react';
import {Chu} from '../chu';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {clamp} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

// Gốc: chỗ nắm ở quai. Thân cốc nằm bên phải tay (ben = 1) hoặc bên trái (ben = -1), rộng 118, cao 128; đáy ở y = 62.
// hoi: 0 đến 1, độ cao của hơi nóng.
export const CocCaPhe: React.FC<DoProps & {ben?: 1 | -1; hoi?: number; chu?: string}> = ({
  x, y, s, xoay, t = 0, ben = 1, hoi = 1, chu = 'CÀ PHÊ',
}) => {
  const tam = ben * 84;
  const v = 7 * Math.sin(t * 3);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      {hoi > 0 ? [-24, 20].map((dx, i) => (
        <Nhom key={dx} x={tam + dx} y={-82} s={clamp(hoi)}>
          <Duong d={`M0 0Q${-20 + v} -18 0 -36T${i ? 6 : -2} -72`} mau="#FFFFFFC8" day={11} />
        </Nhom>
      )) : null}
      <Duong d={`M${ben * 32} -34Q${ben * -8} -40 ${ben * -6} -2Q${ben * -4} 34 ${ben * 34} 30`} mau="#CA3042" day={16} />
      <Duong d={`M${tam - 59} -62H${tam + 59}L${tam + 52} 48Q${tam + 50} 62 ${tam + 36} 62H${tam - 36}Q${tam - 50} 62 ${tam - 52} 48Z`} mau={MAU.doTuoi} />
      <Duong d={`M${tam + 30} -62H${tam + 59}L${tam + 52} 48Q${tam + 50} 62 ${tam + 36} 62H${tam + 18}Z`} mau={BONG} />
      <Oval x={tam} y={-62} rx={59} ry={13} mau={MAU.kem} />
      <Oval x={tam} y={-60} rx={50} ry={9} mau={MAU.nauToi} />
      <Hop x={tam - 55} y={-24} w={110} h={46} mau={MAU.kem} />
      <Chu chu={chu} x={tam} y={-1} co={28} net={900} mau={MAU.nauToi} can="middle" rongToiDa={98} giua />
    </Nhom>
  );
};

// Gốc: chỗ nắm, giữa thân ly. Rộng 92, cao 156, đáy ở y = 72. muc: 0 đến 1, mực nước.
export const LyNuoc: React.FC<DoProps & {muc?: number}> = ({x, y, s, xoay, t = 0, muc = 0.7}) => {
  const m = clamp(muc);
  const dinh = 60 - 134 * m;
  const rong = 33 + 11 * m;   // nửa bề rộng mặt nước theo thành ly loe
  const song = 2 * Math.sin(t * 4);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Duong d="M-46 -84H46L37 64Q36 72 28 72H-28Q-36 72 -37 64Z" mau="#EAF6F8" />
      {/* Vệt trắng đặc cho phần kính trống; nước che lên rồi phủ thêm SANG. */}
      <Duong d="M-32 -64L-26 44" mau={MAU.trang} day={7} />
      {m > 0 ? (
        <>
          <Duong d={`M${-rong + 2} ${dinh}H${rong - 2}L31 60H-31Z`} mau="#5DB3DB" />
          <Oval x={0} y={dinh} rx={rong - 2} ry={6 + song * 0.5} mau="#8FD0EA" />
        </>
      ) : null}
      <Duong d="M20 -84H46L37 64Q36 72 28 72H12Z" mau={BONG} />
      <Duong d="M-32 -64L-26 44" mau={SANG} day={7} />
    </Nhom>
  );
};

const LAT = 'M-46 -6Q-50 -34 -22 -42Q4 -54 28 -40Q54 -30 46 -2Q42 26 14 34Q-12 42 -32 26Q-44 16 -46 -6Z';

function LatKhoai({can = 0}: {can?: number}) {
  const id = useId();
  const c = clamp(can);
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x={-70} y={-70} width={140} height={140}>
        <rect x={-70} y={-70} width={140} height={140} fill="#fff" />
        {[[34, -48], [6, -58], [54, -20]].map(([x, y]) => <Oval key={x} x={x!} y={y!} rx={27 * c} ry={27 * c} mau="#000" />)}
      </mask>
      <g mask={`url(#${id})`}>
        <Duong d={LAT} mau="#F2B632" />
        <Nhom x={-3} y={-4} s={0.84}><Duong d={LAT} mau="#FFD765" /></Nhom>
        <Duong d="M-24 -20Q0 -34 26 -20 M-28 2Q0 -12 32 2 M-18 22Q2 12 20 20" mau="#E79D21" day={5} />
      </g>
    </>
  );
}

// kieu 'goi': gói khoai, gốc giữa đáy gói, rộng 190, cao 250.
// kieu 'mieng': một lát khoai, gốc ở chỗ nắm mép dưới, rộng 96, cao 84; can: 0 đến 1, độ sâu vết cắn.
export const Khoai: React.FC<DoProps & {kieu?: 'goi' | 'mieng'; can?: number; chu?: string}> = ({
  x, y, s, xoay, kieu = 'goi', can = 0, chu = 'KHOAI TÂY',
}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    {kieu === 'mieng' ? <Nhom x={0} y={-44}><LatKhoai can={can} /></Nhom> : (
      <>
        <Oval x={0} y={0} rx={92} ry={9} mau={BONG} />
        <Nhom x={34} y={-246} xoay={0.3} s={0.8}><LatKhoai /></Nhom>
        <Nhom x={-32} y={-242} xoay={-0.4} s={0.76}><LatKhoai /></Nhom>
        <Duong d="M-88 -226L-66 -238L-44 -226L-22 -238L0 -226L22 -238L44 -226L66 -238L88 -226Q76 -120 92 -10Q94 0 82 0H-82Q-94 0 -92 -10Q-76 -120 -88 -226Z" mau={MAU.doTuoi} />
        <Duong d="M44 -226L66 -238L88 -226Q76 -120 92 -10Q94 0 82 0H50Q38 -120 44 -226Z" mau={BONG} />
        <Duong d="M-66 -196Q-60 -150 -66 -110" mau={SANG} day={11} />
        <Hop x={-88} y={-18} w={176} h={7} mau={BONG} />
        <Oval x={0} y={-72} rx={52} ry={42} mau={MAU.vang} />
        <Nhom x={0} y={-68} s={0.72}><LatKhoai /></Nhom>
        <Chu chu={chu} x={0} y={-150} co={32} net={900} mau={MAU.trang} can="middle" rongToiDa={146} giua />
      </>
    )}
  </Nhom>
);

// Gốc: giữa miệng chuông, trên mặt đặt. Chuông rộng 176, cao 172; hạt cà phê phía sau cao tới 268.
// rung: 0 đến 1, độ lắc. bit: 0 đến 1, hạt cà phê trồi lên và ôm hai tay bịt chuông, tiếng rung tắt dần theo.
export const Chuong: React.FC<DoProps & {rung?: number; bit?: number}> = ({x, y, s, xoay, t = 0, rung = 0, bit = 0}) => {
  const b = clamp(bit);
  const vang = clamp(rung) * (1 - 0.85 * b);
  const lac = 16 * vang * Math.sin(t * 24);
  const tayX = 150 - 74 * b;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={6} rx={90} ry={9} mau={BONG} />
      {b > 0 ? (
        <Nhom x={0} y={-120 - 46 * b} s={0.6 + 0.4 * b}>
          <Oval x={0} y={0} rx={92} ry={102} mau="#7A4A2E" />
          <Duong d="M20 -99.6A92 102 0 0 1 20 99.6Q74 0 20 -99.6Z" mau={BONG} />
          <Duong d="M6 -98Q-14 -78 2 -56" mau={MAU.nauToi} day={10} />
          <Duong d="M-66 -40Q-58 -62 -42 -74" mau={SANG} day={9} />
          {[-24, 24].map((mx) => (
            <Nhom key={mx} x={mx} y={-26}>
              <Oval x={0} y={0} rx={14} ry={16} mau={MAU.trang} />
              <Oval x={0} y={4} rx={6} ry={7} mau={MAU.muc} />
              <Net x1={-12} y1={mx < 0 ? -26 : -20} x2={12} y2={mx < 0 ? -20 : -26} mau={MAU.nauToi} day={6} />
            </Nhom>
          ))}
        </Nhom>
      ) : null}
      <g transform={`rotate(${lac} 0 -158)`}>
        <Oval x={-lac * 1.6} y={-8} rx={17} ry={17} mau="#B87316" />
        <Oval x={0} y={-160} rx={15} ry={15} mau="#E79921" />
        <Duong d="M-80 -24Q-58 -42 -56 -92Q-54 -152 0 -152Q54 -152 56 -92Q58 -42 80 -24Z" mau={MAU.vang} />
        <Duong d="M14 -151Q54 -148 56 -92Q58 -42 80 -24H30Q36 -110 14 -151Z" mau="#EEA622" />
        <Hop x={-88} y={-32} w={176} h={20} mau="#E79921" r={10} />
        <Duong d="M-36 -98Q-36 -124 -18 -134" mau="#FFF0A5" day={9} />
      </g>
      {b > 0 ? [-1, 1].map((ben) => (
        <Nhom key={ben} x={0} y={0} latX={ben < 0}>
          <Duong d={`M70 -140Q${tayX + 44} -130 ${tayX} -78`} mau="#5C3522" day={17} />
          <Oval x={tayX - 6} y={-72} rx={27} ry={27} mau={MAU.kem} />
          <Duong d={`M${tayX - 30} -60Q${tayX - 6} -44 ${tayX + 18} -60Q${tayX + 10} -45 ${tayX - 6} -45Q${tayX - 22} -45 ${tayX - 30} -60Z`} mau={BONG} />
        </Nhom>
      )) : null}
      {vang > 0.2 && b < 0.3 ? [-1, 1].map((ben) => (
        <Nhom key={ben} x={ben * 104} y={-104} latX={ben < 0} s={0.7 + 0.3 * vang}>
          <Duong d="M0 -24Q14 0 0 24 M22 -40Q46 0 22 40" mau={MAU.muc} day={9} />
        </Nhom>
      )) : null}
    </Nhom>
  );
};
