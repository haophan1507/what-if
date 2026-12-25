// Tờ phiếu có con dấu, chuyển từ coupon() và seal() trong tham-khao/explainer-video/demo/index.html.
import {loadFont} from '@remotion/google-fonts/BeVietnamPro';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {TAU} from '../dong';
import {BONG, MAU} from '../mau';

const {fontFamily} = loadFont('normal', {weights: ['800', '900'], subsets: ['vietnamese', 'latin']});

// Chữ trên đạo cụ, tâm ở (x, y). Dài quá `rong` thì thu cỡ chữ, không bóp ngang.
// Bề rộng ước theo 0,6 em mỗi ký tự nên không phải đo chữ lúc render.
export function ChuDo({x, y, co, rong, mau, net = 800, children}: {
  x: number; y: number; co: number; rong: number; mau: string; net?: 800 | 900; children: string;
}) {
  const coVua = Math.min(co, rong / (children.length * 0.6));
  return (
    <text x={x} y={y + coVua * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={net} fontSize={coVua} fill={mau}>
      {children}
    </text>
  );
}

function ConDau({x, y, r}: {x: number; y: number; r: number}) {
  return (
    <Nhom x={x} y={y} s={r / 50}>
      <Duong d="M-35 14L-38 78L-14 64L0 85L11 22Z M-6 16L19 83L30 62L53 68L30 6Z" mau="#CA3042" />
      {Array.from({length: 18}, (_, i) => (
        <Oval key={i} x={41 * Math.cos((i * TAU) / 18)} y={41 * Math.sin((i * TAU) / 18)} rx={10} ry={10} mau={MAU.vang} />
      ))}
      <Oval x={0} y={0} rx={44} ry={44} mau="#DE8A25" />
      <Oval x={0} y={0} rx={37} ry={37} mau={MAU.vang} />
      <Duong d="M0 -28L8 -9L28 -9L13 5L17 25L0 15L-17 25L-13 5L-28 -9L-8 -9Z" mau="#FFF0A5" />
    </Nhom>
  );
}

const VIEN = '#298D7B';
const CHU = '#166451';

export const Phieu: React.FC<{
  x: number; y: number; s: number; xoay: number; dong1: string; dong2: string;
}> = ({x, y, s, xoay, dong1, dong2}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Hop x={-130} y={-78} w={266} h={168} mau={BONG} r={5} />
    <Hop x={-133} y={-84} w={266} h={168} mau={MAU.kem} r={5} />
    <Hop x={-124} y={-75} w={248} h={150} mau={VIEN} r={3} />
    <Hop x={-119} y={-70} w={238} h={140} mau={MAU.kem} />
    {[-1, 1].map((i) => [-1, 1].map((j) => (
      <Oval key={`${i} ${j}`} x={113 * i} y={65 * j} rx={10} ry={10} mau={VIEN} />
    )))}
    {[0, 1, 2, 3].map((j) => <Hop key={j} x={42} y={-46 + j * 9} w={56} h={4} mau="#9BBF9E" r={2} />)}
    <ConDau x={69} y={17} r={25} />
    {/* Mẫu giới hạn 79 cho "$4"; "4 đô" dài hơn nên nới tới mép con dấu để chữ còn to. */}
    <ChuDo x={-39} y={-15} co={71} rong={136} mau={CHU}>{dong1}</ChuDo>
    <ChuDo x={-29} y={38} co={20} rong={112} mau={CHU}>{dong2}</ChuDo>
  </Nhom>
);
