// Đồ của phần khoa học: núi lửa phun bọt và bộ não.
import {Fragment} from 'react';
import {interpolateColors} from 'remotion';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {clamp, TAU} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

// Bọt: vị trí, bán kính, thứ tự trào ra (0 trước, 1 sau).
const BOT = [
  [0, -206, 30, 0], [-30, -200, 24, 0.1], [30, -202, 25, 0.12], [-52, -168, 21, 0.3], [54, -166, 22, 0.34],
  [-10, -240, 27, 0.25], [22, -250, 24, 0.35], [-72, -128, 20, 0.5], [74, -122, 19, 0.55], [2, -282, 24, 0.5],
  [-94, -86, 18, 0.7], [-34, -272, 17, 0.6], [40, -290, 15, 0.7],
] as const;

// Gốc: giữa đáy khay, trên mặt bàn. Rộng 300, thân cao 200, bọt lên tới 330. phun: 0 đến 1.
export const NuiLua: React.FC<DoProps & {phun?: number}> = ({x, y, s, xoay, t = 0, phun = 0}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Hop x={-146} y={-6} w={300} h={14} mau={BONG} r={7} />
    <Hop x={-150} y={-20} w={300} h={20} mau="#E6AF8E" r={6} />
    <Oval x={-104} y={-24} rx={30} ry={20} mau="#68AB49" />
    <Oval x={110} y={-22} rx={26} ry={16} mau="#519748" />
    <Duong d="M-124 -20Q-66 -70 -42 -188Q0 -202 42 -188Q66 -70 124 -20Z" mau="#8A5A3C" />
    <Duong d="M10 -196Q28 -194 42 -188Q66 -70 124 -20H40Q30 -120 10 -196Z" mau={BONG} />
    <Duong d="M-46 -90Q-54 -66 -70 -46 M-12 -120Q-14 -90 -22 -66" mau={SANG} day={9} />
    <Oval x={0} y={-190} rx={42} ry={12} mau={MAU.nauToi} />
    {BOT.map(([bx, by, r, tre], i) => {
      const k = clamp((phun - tre * 0.75) * 5);
      if (k <= 0) return null;
      const no = r * k * (1 + 0.06 * Math.sin(t * 6 + i * 2));
      const dy = by + (1 - k) * 34;
      return (
        <Fragment key={i}>
          <Oval x={bx} y={dy} rx={no} ry={no} mau={i % 3 === 1 ? '#FFB3BE' : '#FF8FA0'} />
          <Oval x={bx - no * 0.3} y={dy - no * 0.32} rx={no * 0.32} ry={no * 0.26} mau="#FFD6DC" />
        </Fragment>
      );
    })}
    {phun > 0.6 ? [[-66, -262], [70, -244], [-54, -314], [66, -312]].map(([bx, by], i) => (
      <Oval key={i} x={bx!} y={by! + 6 * Math.sin(t * 5 + i)} rx={8} ry={8} mau="#FFB3BE" />
    )) : null}
  </Nhom>
);

const THUY = [[-104, -8, 52, 50], [-66, -56, 60, 52], [2, -76, 66, 50], [70, -54, 60, 52], [108, -4, 48, 46], [70, 32, 60, 38], [0, 14, 92, 58], [-62, 26, 60, 42]] as const;

// Gốc: tâm bộ não. Rộng 312, cao khoảng 240 (từ -126 đến 116), đáy thân não ở y = 116.
// bat: 0 (tắt, xám) đến 1 (hoạt động, hồng). camXuc: 0 đến 1, vùng cảm xúc phát sáng.
// mat: có mặt. daoDien: đội mũ nồi, cầm loa (đặt trên Ghe kiểu 'daoDien': y của ghế = y của não + 266).
export const Nao: React.FC<DoProps & {bat?: number; camXuc?: number; mat?: boolean; daoDien?: boolean}> = ({
  x, y, s, xoay, t = 0, bat = 1, camXuc = 0, mat = false, daoDien = false,
}) => {
  const b = clamp(bat), c = clamp(camXuc);
  const mau = (tat: string, bat1: string) => interpolateColors(b, [0, 1], [tat, bat1]);
  const [hong, sang, ranh, dam] = [mau('#8B8799', '#F59AA6'), mau('#9C98A9', '#FFB3BE'), mau('#6B677B', '#D9687D'), mau('#5F5B70', '#C9566E')];
  const nhip = 1 + 0.06 * Math.sin(t * 7);
  const coMat = mat || daoDien;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Duong d="M-34 40H22Q14 82 20 108Q4 120 -16 114Q-18 80 -34 40Z" mau={dam} />
      <Oval x={-70} y={62} rx={52} ry={32} mau={ranh} />
      <Duong d="M-108 58Q-72 46 -36 60 M-104 74Q-72 62 -40 76" mau={dam} day={6} />
      {THUY.map(([tx, ty, rx, ry], i) => <Oval key={i} x={tx} y={ty} rx={rx} ry={ry} mau={hong} />)}
      <Duong d="M-140 -14Q-136 -44 -112 -46 M-106 -82Q-84 -104 -54 -96 M-24 -112Q6 -126 36 -110 M76 -94Q104 -90 116 -66" mau={sang} day={13} />
      <Duong d={coMat
        ? 'M-122 6Q-96 -18 -84 12 M-104 -44Q-76 -66 -58 -40 M-34 -92Q-22 -66 6 -78Q28 -86 32 -62 M68 -84Q56 -58 88 -50 M124 -28Q104 -26 110 0 M-96 40Q-76 28 -62 42 M92 40Q104 30 108 20'
        : 'M-122 6Q-96 -18 -84 12Q-76 34 -52 20 M-104 -44Q-76 -66 -58 -40Q-46 -14 -20 -30 M-34 -92Q-22 -66 6 -78Q28 -86 32 -62Q36 -34 6 -28 M68 -84Q56 -58 88 -50Q112 -40 96 -16 M124 -28Q104 -26 110 0 M40 -8Q66 -20 74 6Q80 28 104 20 M-30 44Q-10 20 18 34Q40 46 60 34'}
        mau={ranh} day={9} />
      {c > 0 ? (
        <Nhom x={6} y={8} s={(0.55 + 0.45 * c) * nhip}>
          {Array.from({length: 10}, (_, i) => {
            const goc = (i * TAU) / 10;
            return <Net key={i} x1={48 * Math.cos(goc)} y1={48 * Math.sin(goc)} x2={(50 + 24 * c) * Math.cos(goc)} y2={(50 + 24 * c) * Math.sin(goc)} mau={MAU.vang} day={10} />;
          })}
          <Oval x={0} y={0} rx={38} ry={38} mau="#FF7A2F" />
          <Oval x={0} y={0} rx={27} ry={27} mau={MAU.vang} />
          <Oval x={-7} y={-8} rx={10} ry={8} mau="#FFF0A5" />
        </Nhom>
      ) : null}
      {coMat ? (
        <>
          {/* Não gần tắt thì mắt nhắm. */}
          {[-20, 48].map((mx) => (b > 0.3 ? (
            <Fragment key={mx}>
              <Oval x={mx} y={-18} rx={21} ry={25} mau={MAU.trang} />
              <Oval x={mx + 6} y={-15} rx={10} ry={13} mau={MAU.muc} />
              <Oval x={mx + 10} y={-21} rx={4} ry={4} mau={MAU.trang} />
            </Fragment>
          ) : <Duong key={mx} d={`M${mx - 17} -16Q${mx} -4 ${mx + 17} -16`} mau={MAU.muc} day={7} />))}
          {daoDien ? <Oval x={18} y={34} rx={15} ry={17} mau="#541F32" /> : <Duong d="M0 28Q16 42 34 28" mau="#6B302B" day={7} />}
        </>
      ) : null}
      {daoDien ? (
        <>
          <Nhom x={-26} y={-112} xoay={-0.16}>
            <Net x1={4} y1={-34} x2={10} y2={-52} mau={MAU.thanToi} day={9} />
            <Duong d="M-84 6Q-104 -36 -20 -42Q74 -46 84 -8Q86 10 60 12H-64Q-80 12 -84 6Z" mau={MAU.thanToi} />
            <Hop x={-62} y={2} w={124} h={16} mau="#CA3042" r={8} />
            <Duong d="M-62 -14Q-44 -28 -16 -30" mau={SANG} day={9} />
          </Nhom>
          <Duong d="M106 40Q138 74 152 44" mau={ranh} day={17} />
          <Nhom x={154} y={36} xoay={-0.16}>
            <Duong d="M-18 -14L62 -50V50L-18 14Z" mau={MAU.vang} />
            <Duong d="M-18 2L62 6V50L-18 14Z" mau="#E79D21" />
            <Oval x={62} y={0} rx={15} ry={50} mau="#FFF0A5" />
            <Hop x={-32} y={-17} w={18} h={34} mau={MAU.thanToi} r={5} />
          </Nhom>
          <Oval x={152} y={48} rx={22} ry={22} mau={sang} />
        </>
      ) : null}
    </Nhom>
  );
};
