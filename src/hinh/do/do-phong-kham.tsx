// Gói phong-kham: ống nghe, lọ thuốc.
import {Chu} from '../chu';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

// Gốc: tâm món đồ. Ống nghe đặt nằm: rộng 220, cao 300, hai tai nghe ở trên, mặt nghe tròn ở dưới bên phải.
export const OngNghe: React.FC<DoProps> = ({x, y, s, xoay}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Nhom x={5} y={8}>
      <Duong d="M-60 -130Q-80 -20 -10 10Q40 30 40 80Q40 132 82 118" mau={BONG} day={16} />
      <Duong d="M60 -130Q80 -20 10 10" mau={BONG} day={16} />
      <Oval x={84} y={108} rx={38} ry={38} mau={BONG} />
    </Nhom>
    <Duong d="M-60 -130Q-80 -20 -10 10Q40 30 40 80Q40 132 82 118" mau={MAU.thanToi} day={16} />
    <Duong d="M60 -130Q80 -20 10 10" mau={MAU.thanToi} day={16} />
    <Duong d="M-60 -130Q-66 -146 -52 -150M60 -130Q66 -146 52 -150" mau={MAU.thep} day={12} />
    <Oval x={-50} y={-150} rx={13} ry={13} mau={MAU.ngoc} />
    <Oval x={50} y={-150} rx={13} ry={13} mau={MAU.ngoc} />
    <Oval x={84} y={108} rx={38} ry={38} mau={MAU.thep} />
    <Oval x={84} y={108} rx={26} ry={26} mau={MAU.da} />
    <Oval x={76} y={100} rx={10} ry={10} mau={SANG} />
  </Nhom>
);

// Gốc: giữa đáy lọ, trên mặt bàn. Rộng 120, cao 190 kể cả nắp.
// chu: chữ trên nhãn, tự thu cỡ cho vừa; bỏ trống thì nhãn có dấu cộng và hai vạch.
export const LoThuoc: React.FC<DoProps & {chu?: string}> = ({x, y, s, xoay, chu = ''}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={0} y={2} rx={70} ry={9} mau={BONG} />
    <Hop x={-60} y={-150} w={120} h={150} mau="#E98B5C" r={16} />
    <Hop x={20} y={-150} w={40} h={150} mau={BONG} r={16} />
    <Hop x={-60} y={-112} w={120} h={82} mau={MAU.trang} />
    {chu ? <Chu chu={chu} x={0} y={-71} co={34} net={900} mau={MAU.muc} can="middle" rongToiDa={104} giua /> : (
      <>
        <Hop x={-40} y={-84} w={30} h={10} mau={MAU.ngoc} r={3} />
        <Hop x={-30} y={-94} w={10} h={30} mau={MAU.ngoc} r={3} />
        <Hop x={0} y={-90} w={42} h={8} mau={BONG} r={4} />
        <Hop x={0} y={-72} w={30} h={8} mau={BONG} r={4} />
      </>
    )}
    <Hop x={-50} y={-190} w={100} h={46} mau={MAU.trang} r={10} />
    <Hop x={-50} y={-156} w={100} h={12} mau={BONG} r={6} />
    <Hop x={-36} y={-190} w={10} h={34} mau={SANG} />
  </Nhom>
);
