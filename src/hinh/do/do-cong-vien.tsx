// Gói cong-vien: ghế đá, cây.
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {clamp} from '../dong';
import {BONG, SANG} from '../mau';
import type {DoProps} from './chung';

const DA = '#D9D6C8';
const DA_TOI = '#B9B6A8';

// Gốc: giữa hai chân ghế, trên mặt đất. Ghế đá công viên nhìn từ trước: rộng 460, mặt ghế ở y = -132, lưng ghế cao tới y = -262.
export const GheDa: React.FC<DoProps> = ({x, y, s, xoay}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={0} y={2} rx={240} ry={14} mau={BONG} />
    {[-180, 136].map((cx) => (
      <Hop key={cx} x={cx} y={-132} w={44} h={132} mau={DA_TOI} r={6} />
    ))}
    <Hop x={-214} y={-262} w={428} h={96} mau={DA} r={14} />
    <Hop x={-214} y={-262} w={428} h={16} mau={SANG} r={8} />
    <Hop x={-196} y={-222} w={392} h={10} mau={BONG} r={5} />
    <Hop x={-186} y={-170} w={30} h={40} mau={DA_TOI} />
    <Hop x={156} y={-170} w={30} h={40} mau={DA_TOI} />
    <Hop x={-230} y={-146} w={460} h={38} mau={DA} r={10} />
    <Hop x={-230} y={-116} w={460} h={8} mau={BONG} />
  </Nhom>
);

// Gốc: gốc cây, trên mặt đất. Cao 640, tán rộng 380. lac: -1 đến 1, tán nghiêng sang trái hay phải như bị gió đẩy.
export const Cay: React.FC<DoProps & {lac?: number}> = ({x, y, s, xoay, lac: lacVao = 0}) => {
  const lac = clamp(lacVao, -1, 1);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={2} rx={130} ry={14} mau={BONG} />
      <Duong d="M-30 0Q-16 -150 -22 -330H22Q16 -150 34 0Z" mau="#8A5B3C" />
      <Duong d="M4 0Q12 -150 6 -330H22Q16 -150 34 0Z" mau={BONG} />
      <Nhom x={0} y={-300} xoay={0.09 * lac}>
        <Oval x={-90 + 16 * lac} y={-110} rx={110} ry={100} mau="#519748" />
        <Oval x={96 + 16 * lac} y={-120} rx={104} ry={96} mau="#519748" />
        <Oval x={24 * lac} y={-220} rx={136} ry={120} mau="#519748" />
        <Oval x={-40 + 30 * lac} y={-250} rx={84} ry={70} mau="#68AB49" />
        <Oval x={-110 + 20 * lac} y={-140} rx={50} ry={42} mau="#68AB49" />
        <Oval x={90 + 16 * lac} y={-70} rx={70} ry={30} mau={BONG} />
      </Nhom>
    </Nhom>
  );
};
