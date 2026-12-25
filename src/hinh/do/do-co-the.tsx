// Nhóm co-the: bộ não, đầu cắt lớp, lưỡi thắt nút, bàn tay lớn từ trên khung.
import {Fragment, useId, type ReactNode} from 'react';
import {interpolateColors} from 'remotion';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {clamp, lerp, TAU} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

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
