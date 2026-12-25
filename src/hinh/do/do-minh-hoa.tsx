// Đồ minh họa ý trừu tượng: ảnh khó chịu, đầu cắt lớp, lưỡi thắt nút.
import {useId, type ReactNode} from 'react';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {clamp, lerp} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

function TamAnh({nen, children}: {nen: string; children: ReactNode}) {
  return (
    <>
      <Hop x={-96} y={-116} w={204} h={248} mau={BONG} r={8} />
      <Hop x={-102} y={-124} w={204} h={248} mau={MAU.trang} r={8} />
      <Hop x={-86} y={-108} w={172} h={176} mau={nen} r={4} />
      <Hop x={-54} y={90} w={108} h={11} mau="#E6E5DE" r={5} />
      {children}
    </>
  );
}

const MAY_DONG = 'M-58 10Q-78 6 -76 -16Q-74 -36 -52 -36Q-46 -70 -10 -70Q20 -72 30 -46Q62 -50 66 -20Q68 8 42 10Z';

// Gốc: tâm chồng ảnh. Mỗi ảnh 204×248. xoe: 0 (xếp chồng) đến 1 (xòe ngang, cả chồng rộng khoảng 600).
export const AnhKhoChiu: React.FC<DoProps & {xoe?: number}> = ({x, y, s, xoay, xoe = 1}) => {
  const k = clamp(xoe);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Nhom x={-194 * k} y={12 * k} xoay={lerp(-0.12, -0.14, k)}>
        <TamAnh nen="#7C8494">
          <Duong d={MAY_DONG} mau="#343F5C" />
          <Duong d="M-58 10Q-78 6 -76 -16Q-40 -2 66 -20Q68 8 42 10Z" mau={BONG} />
          <Duong d="M6 0L-20 34H-2L-14 62L28 22H8L22 0Z" mau={MAU.vang} />
          <Duong d="M-48 24L-56 44 M52 22L44 42" mau="#BFE3EC" day={7} />
        </TamAnh>
      </Nhom>
      <Nhom x={194 * k} y={12 * k} xoay={lerp(0.1, 0.14, k)}>
        <TamAnh nen="#9A6A72">
          <Net x1={0} y1={-108} x2={0} y2={-30} mau={MAU.trang} day={4} />
          {[-1, 1].map((ben) => (
            <Duong key={ben} mau={MAU.muc} day={7}
              d={`M${ben * 16} -24L${ben * 50} -50L${ben * 66} -26 M${ben * 20} -12L${ben * 58} -20L${ben * 72} 8 M${ben * 20} 0L${ben * 54} 10L${ben * 64} 40 M${ben * 14} 10L${ben * 36} 32L${ben * 38} 58`} />
          ))}
          <Oval x={0} y={-6} rx={28} ry={30} mau={MAU.muc} />
          <Oval x={0} y={24} rx={18} ry={16} mau={MAU.muc} />
          {[-7, 7].map((mx) => <Oval key={mx} x={mx} y={26} rx={4} ry={5} mau={MAU.trang} />)}
        </TamAnh>
      </Nhom>
      <TamAnh nen="#D9A947">
        <Oval x={0} y={-22} rx={66} ry={66} mau={MAU.trang} />
        <Oval x={0} y={-22} rx={43} ry={43} mau="#CFDCE2" />
        <Oval x={0} y={-20} rx={37} ry={37} mau="#EAF6F8" />
        {/* Vết nứt là nét màu nền ảnh, cắt cái đĩa thành ba mảnh. */}
        <Duong d="M-12 -96L6 -58L-14 -36L10 -10L-8 18L12 54 M-14 -36L-44 -18L-76 -26 M10 -10L40 -24L76 -2" mau="#D9A947" day={9} />
        <Duong d="M-72 56L-58 44L-52 60Z M58 48L74 52L62 62Z" mau={MAU.trang} />
      </TamAnh>
    </Nhom>
  );
};

// Chỗ đặt đồng hồ cát trong DauCat, tính từ gốc của đầu: <DongHoCat x={CHO_CAT.x} y={CHO_CAT.y} /> (s = 1) nằm gọn trong ô cắt.
export const CHO_CAT = {x: -60, y: -366};
const O_CAT = {x: -60, y: -516, r: 184};

const SO = 'M-150 -40V-130Q-160 -200 -215 -270Q-300 -370 -290 -500Q-270 -745 -20 -748Q214 -746 238 -560Q242 -505 233 -474Q242 -450 268 -402Q302 -348 286 -334Q266 -322 242 -322L247 -292Q264 -276 242 -264Q258 -246 240 -228Q232 -206 242 -182Q236 -128 160 -128Q96 -128 84 -92V-40Z';

// Gốc: giữa mép dưới cổ áo. Rộng 600, cao 750, mặt quay sang phải.
// mi: 0 (mở mắt) đến 1 (mí sụp kín). children vẽ trong ô cắt, theo tọa độ của đầu.
export const DauCat: React.FC<DoProps & {mi?: number; da?: string; toc?: string; ao?: string; children?: ReactNode}> = ({
  x, y, s, xoay, mi = 0, da = '#F8C39C', toc = MAU.nauToi, ao = '#E4633A', children,
}) => {
  const id = useId();
  const m = clamp(mi);
  const mep = lerp(-474, -404, m);   // mép dưới mí mắt
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Duong d={SO} mau={da} />
      <Duong d="M84 -92Q96 -128 160 -128Q60 -140 -20 -190Q0 -110 -60 -40H84Z" mau="#58212921" />
      <Duong d="M-250 0Q-236 -66 -160 -84Q-30 -40 94 -84Q170 -64 190 0Z" mau={ao} />
      <Duong d="M-160 -84Q-30 -40 94 -84" mau="#B9472A" day={20} />
      {/* Tóc trùm từ trán ra gáy; ô cắt khoét vào giữa mảng tóc. */}
      <Duong d="M238 -560Q214 -746 -20 -752Q-276 -750 -296 -500Q-304 -366 -214 -266Q-150 -262 -146 -330L120 -520Q180 -590 238 -560Z" mau={toc} />
      <Duong d="M-262 -560Q-236 -680 -130 -712" mau={SANG} day={16} />
      <Oval x={-70} y={-268} rx={40} ry={48} mau={da} />
      <Oval x={-68} y={-266} rx={20} ry={28} mau="#DF8A68" />
      <Oval x={O_CAT.x} y={O_CAT.y} rx={O_CAT.r + 16} ry={O_CAT.r + 16} mau={MAU.kem} />
      <Oval x={O_CAT.x} y={O_CAT.y} rx={O_CAT.r} ry={O_CAT.r} mau="#3B4A78" />
      <Duong d={`M${O_CAT.x - O_CAT.r} ${O_CAT.y}A${O_CAT.r} ${O_CAT.r} 0 0 1 ${O_CAT.x + O_CAT.r} ${O_CAT.y}A${O_CAT.r} ${O_CAT.r - 26} 0 0 0 ${O_CAT.x - O_CAT.r} ${O_CAT.y}Z`} mau={BONG} />
      {children}
      <Oval x={190} y={-436} rx={27} ry={35} mau={MAU.trang} />
      <Oval x={202} y={-432} rx={12} ry={16} mau={MAU.muc} />
      {/* Mí mắt là mảng da sẫm hơn, hạ dần xuống che mắt. */}
      <clipPath id={id}><ellipse cx={190} cy={-436} rx={29} ry={37} /></clipPath>
      {m > 0 ? <g clipPath={`url(#${id})`}><Duong d={`M155 -480H225V${mep}Q190 ${mep + 12} 155 ${mep}Z`} mau="#DF9C78" /></g> : null}
      {m > 0 ? <Duong d={`M161 ${mep}Q190 ${mep + 12} 219 ${mep}`} mau={MAU.muc} day={6} /> : null}
      <Duong d={`M156 ${-502 + 10 * m}Q186 ${-522 + 14 * m} 218 ${-506 + 16 * m}`} mau={toc} day={14} />
      <Duong d="M196 -262Q222 -258 242 -264" mau="#6B302B" day={7} />
    </Nhom>
  );
};

const LUOI = '#F5756F';
const LUOI_DUOI = 'M0 -62C0 -10 74 -20 74 34C74 78 -10 84 -52 58';
const LUOI_TREN = 'M-52 58C-92 34 -76 -14 -30 -8C6 -4 22 26 40 60';

// Gốc: đầu nhọn của bong bóng thoại (đặt cạnh miệng người nói), bong bóng ở phía trên bên phải. Rộng 400, cao 370.
export const LuoiThatNut: React.FC<DoProps> = ({x, y, s, xoay, t = 0}) => {
  const id = useId();
  const v = 6 * Math.sin(t * 8);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Duong d="M8 8L58 -110H138Z" mau={BONG} />
      <Hop x={14} y={-362} w={400} h={286} mau={BONG} r={64} />
      <Duong d="M0 0L52 -120H140Z" mau={MAU.trang} />
      <Hop x={6} y={-372} w={400} h={286} mau={MAU.trang} r={64} />
      <Nhom x={206} y={-230}>
        <Duong d="M-92 -104H92Q88 -44 0 -44Q-88 -44 -92 -104Z" mau="#541F32" />
        <Duong d="M-78 -104H78L72 -86H-72Z" mau="#E6E5DE" />
        {/* Đoạn lưỡi nằm dưới, rồi bóng của đoạn vắt qua (chỉ hiện trên đoạn dưới), rồi đoạn vắt qua. */}
        <mask id={id} maskUnits="userSpaceOnUse" x={-150} y={-110} width={300} height={260}><Duong d={LUOI_DUOI} mau="#fff" day={36} /></mask>
        <Duong d={LUOI_DUOI} mau={LUOI} day={36} />
        <g mask={`url(#${id})`}><Duong d={LUOI_TREN} mau="#D9535C" day={54} /></g>
        <Duong d={LUOI_TREN} mau={LUOI} day={36} />
        <Duong d={`M40 60Q58 92 ${104 + v} ${84 - v}`} mau={LUOI} day={42} />
        <Duong d={`M52 74Q70 90 ${100 + v} ${82 - v}`} mau="#D9535C" day={6} />
      </Nhom>
    </Nhom>
  );
};
