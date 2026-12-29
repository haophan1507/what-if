// Nhóm minh-hoa, đồ minh họa ý trừu tượng và đồ cỡ lớn của cảnh: sóng dâng, mặt trời mọc, cánh cửa, bóng lạ,
// chồng ảnh, đèn rọi, áo choàng, núi lửa phun bọt.
import {Fragment, useId, type ReactNode} from 'react';
import {DU, YOUTUBE} from '../../types';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {clamp, lerp, TAU} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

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

// Gốc: tâm vệt sáng trên sàn. cao: từ sàn lên đèn; rong: bề rộng vệt sáng. mo: 0 đến 1, độ mở của luồng sáng.
// Vẽ trước người để người đứng trong luồng sáng. Dùng trên nền tối.
export const DenRoi: React.FC<DoProps & {cao?: number; rong?: number; mo?: number}> = ({
  x, y, s, xoay, cao = 720, rong = 360, mo = 1,
}) => {
  const k = clamp(mo);
  const r = (rong / 2) * k;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      {k > 0 ? (
        <>
          <Duong d={`M-34 ${-cao + 44}H34L${r} 0A${r} ${r * 0.17} 0 0 1 ${-r} 0Z`} mau="#FFE08A52" />
          <Oval x={0} y={0} rx={r} ry={r * 0.17} mau="#FFE9A88C" />
        </>
      ) : null}
      <Hop x={-7} y={-cao - 90} w={14} h={60} mau={MAU.thanToi} />
      <Duong d={`M-30 ${-cao - 40}H30L46 ${-cao + 36}H-46Z`} mau={MAU.thep} />
      <Duong d={`M6 ${-cao - 40}H30L46 ${-cao + 36}H14Z`} mau={BONG} />
      <Hop x={-50} y={-cao + 32} w={100} h={15} mau={k > 0 ? '#FFF0BC' : MAU.thanToi} r={7} />
    </Nhom>
  );
};

// Khăn trải giường khoác làm áo choàng. Gốc trùng gốc của Nguoi (giữa hai bàn chân): truyền cùng x, y, s.
// Vẽ hai lần: phan 'sau' trước Nguoi, phan 'truoc' (nút buộc ở cổ) sau Nguoi. bay: 0 (rủ thẳng) đến 1 (bay sang trái).
export const AoChoang: React.FC<DoProps & {phan?: 'sau' | 'truoc'; bay?: number}> = ({x, y, s, xoay, t = 0, phan = 'sau', bay = 0}) => {
  const b = clamp(bay);
  const gio = 14 * b * Math.sin(t * 6);
  const trai = -104 - 176 * b, day = -58 - 70 * b;
  const phai = 104 - 74 * b;
  // Mép dưới lượn ba nhịp giữa trai và phai.
  const mep = [0, 1, 2, 3].map((i) => [phai + ((trai - phai) * i) / 3, day + (i % 2 ? gio : -gio) - 46 * b * (i / 3)] as const);
  const lon = mep.slice(1).map(([mx, my], i) => {
    const [tx, ty] = mep[i]!;
    return `Q${(tx + mx) / 2} ${(ty + my) / 2 + 30} ${mx} ${my}`;
  }).join('');
  const veSau = `M-46 -404H46Q${92 - 30 * b} -300 ${phai} ${mep[0]![1]}${lon}Q${-96 - 70 * b} -290 -46 -404Z`;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      {phan === 'sau' ? (
        <>
          <Duong d={veSau} mau={MAU.ngoc} />
          {[1, 2].map((i) => {
            const [mx, my] = mep[i]!;
            return <Duong key={i} d={`M${20 - 34 * i} -350Q${mx * 0.5 - 20} -230 ${mx} ${my - 8}`} mau={BONG} day={13} />;
          })}
          <Duong d={`M${mep[0]![0]} ${mep[0]![1]}${lon}`} mau={MAU.trang} day={18} />
        </>
      ) : (
        <>
          <Duong d="M-64 -392Q-36 -368 0 -362Q36 -368 64 -392" mau={MAU.ngoc} day={24} />
          <Duong d="M-4 -358L-32 -312L-8 -316L4 -350Z M4 -358L36 -318L12 -314L-4 -350Z" mau="#1F9E8E" />
          <Oval x={0} y={-360} rx={17} ry={15} mau={MAU.ngoc} />
          <Duong d="M-8 -364Q-2 -370 6 -367" mau={SANG} day={5} />
        </>
      )}
    </Nhom>
  );
};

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

const TRAU = '#5B5870', TRAU_TOI = '#474459', SUNG = '#E9DFC2';
// Gốc: giữa bốn chân, trên mặt đất. Con trâu nhìn ngang, đầu quay sang phải: dài 560, cao 380 kể cả sừng.
// buon: 0 (ngẩng đầu) đến 1 (cúi đầu, tai cụp, mí sụp).
export const ConTrau: React.FC<DoProps & {buon?: number}> = ({x, y, s, xoay, buon = 0}) => {
  const b = clamp(buon);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={4} rx={240} ry={18} mau={BONG} />
      <Duong d="M-214 -262Q-262 -220 -248 -120" mau={TRAU_TOI} day={14} />
      <Oval x={-248} y={-112} rx={14} ry={22} mau={TRAU_TOI} />
      {[-176, 96].map((cx) => <Hop key={cx} x={cx} y={-140} w={46} h={140} mau={TRAU_TOI} r={10} />)}
      <Hop x={-220} y={-300} w={410} h={196} mau={TRAU} r={92} />
      <Oval x={-60} y={-270} rx={130} ry={22} mau={SANG} />
      {[-116, 150].map((cx) => (
        <Fragment key={cx}>
          <Hop x={cx} y={-150} w={48} h={150} mau={TRAU} r={10} />
          <Hop x={cx} y={-22} w={48} h={22} mau={MAU.muc} r={6} />
        </Fragment>
      ))}
      <Nhom x={176} y={-268 + b * 56} xoay={b * 0.38}>
        <Duong d="M34 -34Q-10 -120 70 -142" mau={SUNG} day={22} />
        <Oval x={-4} y={-6 + b * 16} rx={34} ry={17} mau={TRAU_TOI} />
        <Hop x={-10} y={-56} w={150} h={116} mau={TRAU} r={54} />
        <Duong d="M78 -40Q126 -112 176 -84" mau={SUNG} day={22} />
        <Oval x={132} y={22} rx={44} ry={38} mau="#8A8799" />
        <Oval x={146} y={16} rx={6} ry={8} mau={MAU.muc} />
        <Oval x={78} y={-10} rx={10} ry={11} mau={MAU.muc} />
        {b > 0.05 ? <Hop x={64} y={-24} w={28} h={14 * b + 2} mau={TRAU} r={4} /> : null}
      </Nhom>
    </Nhom>
  );
};

// Gốc: giữa hai bánh, trên mặt đất. Máy cày (máy kéo) nhìn ngang, đầu quay sang phải: dài 560, cao 420.
// quang: quãng máy đã đi (đơn vị hình), chỉ để quay bánh. khoi: 0 đến 1, khói ống xả bốc theo t. mau: màu thân máy.
export const MayCay: React.FC<DoProps & {quang?: number; khoi?: number; mau?: string}> = ({x, y, s, xoay, t = 0, quang = 0, khoi = 0, mau = MAU.do}) => {
  const banh = (cx: number, r: number) => (
    <>
      <Oval x={cx} y={-r} rx={r} ry={r} mau={MAU.thanToi} />
      <Oval x={cx} y={-r} rx={r * 0.46} ry={r * 0.46} mau={MAU.vang} />
      {[0, 1, 2, 3].map((i) => {
        const a = quang / r + (i * TAU) / 4;
        return <Oval key={i} x={cx + Math.cos(a) * r * 0.74} y={-r + Math.sin(a) * r * 0.74} rx={r * 0.1} ry={r * 0.1} mau={MAU.thep} />;
      })}
    </>
  );
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={4} rx={270} ry={18} mau={BONG} />
      {clamp(khoi) > 0 ? [0, 1, 2].map((i) => {
        const u = (t * 0.7 + i / 3) % 1;
        return <Oval key={i} x={150 - u * 70} y={-420 - u * 110} rx={(18 + u * 26) * clamp(khoi)} ry={(16 + u * 22) * clamp(khoi)} mau="#FFFFFF66" />;
      }) : null}
      <Hop x={138} y={-410} w={24} h={130} mau={MAU.thep} r={8} />
      <Hop x={-250} y={-96} w={110} h={16} mau={MAU.thep} r={8} />
      <Duong d="M-262 -92L-292 0H-236Z" mau={MAU.thep} />
      <Hop x={-200} y={-420} w={200} h={220} mau={mau} r={22} />
      <Hop x={-174} y={-394} w={148} h={108} mau="#CFE9EA" r={12} />
      <Hop x={-40} y={-280} w={290} h={150} mau={mau} r={24} />
      <Hop x={-40} y={-280} w={290} h={34} mau={SANG} r={17} />
      <Hop x={206} y={-240} w={44} h={50} mau={MAU.vang} r={10} />
      {banh(-110, 124)}
      {banh(180, 76)}
    </Nhom>
  );
};
