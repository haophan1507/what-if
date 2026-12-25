// Nhóm ky-hieu: biển cấm cầm tay và các dấu hiệu dùng ở mọi cảnh.
import {Chu} from '../chu';
import {Duong, Hop, Nhom} from '../co-so';
import {TAU} from '../dong';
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
