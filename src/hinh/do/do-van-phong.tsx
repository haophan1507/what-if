// Gói van-phong: máy tính xách tay, chồng tập hồ sơ, điện thoại, máy in.
import {useId} from 'react';
import {interpolateColors} from 'remotion';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {clamp, TAU} from '../dong';
import {HinhThat, type ManHinh} from '../hinh-that';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

// Gốc: giữa đáy máy, trên mặt bàn. Máy tính xách tay mở, màn hình quay về người xem: rộng 320, cao 214.
// bat: 0 (màn hình tắt) đến 1 (sáng, có vài dòng nội dung không chữ). man: hình thật phủ kín màn hình (252×164) thay cho nội dung vẽ.
export const MayTinh: React.FC<DoProps & {bat?: number; man?: ManHinh}> = ({x, y, s, xoay, bat: batVao = 1, man}) => {
  const bat = clamp(batVao, 0, 1);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={2} rx={176} ry={10} mau={BONG} />
      <Hop x={-140} y={-214} w={280} h={196} mau={MAU.thep} r={14} />
      <Hop x={-126} y={-200} w={252} h={164} mau={interpolateColors(bat, [0, 1], [MAU.thanToi, '#BFE6EA'])} r={4} />
      <g opacity={bat}>
        {man ? <HinhThat tep={man.tep} giay={man.giay} x={-126} y={-200} w={252} h={164} r={4} /> : (
          <>
            <Hop x={-108} y={-182} w={96} h={14} mau={MAU.ngoc} r={7} />
            {[0, 1, 2].map((i) => <Hop key={i} x={-108} y={-152 + i * 26} w={150 - i * 34} h={10} mau={MAU.trang} r={5} />)}
            <Hop x={52} y={-156} w={56} h={86} mau={MAU.vang} r={6} />
          </>
        )}
      </g>
      <Duong d="M10 -200H90L10 -36H-70Z" mau={SANG} />
      <Duong d="M-160 -20H160L172 -6Q174 0 166 0H-166Q-174 0 -172 -6Z" mau="#8B8DA6" />
      <Hop x={-36} y={-18} w={72} h={8} mau={BONG} r={4} />
    </Nhom>
  );
};

const BIA = [MAU.vangDat, MAU.kem, MAU.ngoc, MAU.vangDat, '#E98B5C', MAU.kem];
const LECH = [0, 10, -8, 6, -12, 4];

// Gốc: giữa đáy chồng, trên mặt bàn. Mỗi tập rộng 280, dày 36. cao: số tập chồng lên nhau, 1 đến 6 (số lẻ thì làm tròn).
export const TapHoSo: React.FC<DoProps & {cao?: number}> = ({x, y, s, xoay, cao = 3}) => {
  const n = Math.round(clamp(cao, 1, 6));
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={2} rx={156} ry={10} mau={BONG} />
      {Array.from({length: n}, (_, i) => (
        <Nhom key={i} x={LECH[i]!} y={-36 * (i + 1)}>
          <Hop x={-140} y={0} w={280} h={36} mau={BIA[i]!} r={6} />
          <Hop x={-132} y={8} w={264} h={12} mau={MAU.trang} r={3} />
          <Hop x={-140} y={28} w={280} h={8} mau={BONG} r={4} />
          <Hop x={84 - (i % 3) * 60} y={-10} w={46} h={14} mau={BIA[i]!} r={5} />
        </Nhom>
      ))}
    </Nhom>
  );
};

const O_MAU = [MAU.ngoc, MAU.vang, MAU.doTuoi, MAU.troi, '#E98B5C', MAU.co, MAU.xanhReu, MAU.vangDat];

// Gốc: tâm máy. Điện thoại dựng đứng, rộng 240, cao 480; màn hình 208×432.
// o: số ô ứng dụng trên màn hình (0 đến 12, ba cột). trong: thứ tự của một ô để trống (từ 0), -1 là không có.
// truot: -1 đến 1, lưới ô trượt ngang sang trang bên. rung: 0 đến 1, máy rung theo t. bat: 0 (tắt) đến 1 (sáng).
// man: hình thật phủ kín màn hình thay cho lưới ô.
export const DienThoai: React.FC<DoProps & {o?: number; trong?: number; truot?: number; rung?: number; bat?: number; man?: ManHinh}> = ({
  x, y, s, xoay = 0, t = 0, o = 12, trong = -1, truot = 0, rung = 0, bat: batVao = 1, man,
}) => {
  const id = useId();
  const bat = clamp(batVao, 0, 1), r = clamp(rung, 0, 1);
  const lac = Math.sin(t * 62) * r;
  const luoi = (lech: number, bo: number) => Array.from({length: Math.round(clamp(o, 0, 12))}, (_, i) => (i === bo ? null : (
    <Hop key={`${lech}-${i}`} x={-82 + (i % 3) * 58 + lech} y={-178 + Math.floor(i / 3) * 74} w={48} h={48} mau={O_MAU[(i * 3 + (lech ? 5 : 0)) % O_MAU.length]!} r={13} />
  )));
  const dx = clamp(truot, -1, 1) * 208;
  return (
    <Nhom x={x + lac * 7} y={y} s={s} xoay={xoay + lac * 0.03}>
      <clipPath id={id}><rect x={-104} y={-216} width={208} height={432} rx={20} /></clipPath>
      <Hop x={-120} y={-240} w={240} h={480} mau={MAU.thanToi} r={36} />
      <Hop x={-104} y={-216} w={208} h={432} mau={interpolateColors(bat, [0, 1], ['#1B1A2E', '#EAF4F5'])} r={20} />
      <g clipPath={`url(#${id})`} opacity={bat}>
        {man ? <HinhThat tep={man.tep} giay={man.giay} x={-104} y={-216} w={208} h={432} /> : (
          <>
            <g transform={`translate(${-dx} 0)`}>{luoi(0, trong)}</g>
            {dx ? <g transform={`translate(${Math.sign(dx) * 208 - dx} 0)`}>{luoi(1, -1)}</g> : null}
            <Hop x={-78} y={150} w={156} h={44} mau={BONG} r={22} />
          </>
        )}
        <Duong d="M-30 -216H60L-50 216H-104V-60Z" mau={SANG} />
      </g>
      <Hop x={-26} y={-232} w={52} h={8} mau="#1B1A2E" r={4} />
    </Nhom>
  );
};

// Gốc: giữa đáy máy, trên mặt đặt. Máy in để bàn: rộng 320, cao 190, khay giấy phía sau cao tới 270.
// loi: 0 đến 1, đèn báo đỏ nhấp nháy theo t. giay: 0 đến 1, tờ giấy chạy ra khay trước.
export const MayIn: React.FC<DoProps & {loi?: number; giay?: number}> = ({x, y, s, xoay, t = 0, loi = 0, giay = 0}) => {
  const nhay = clamp(loi, 0, 1) * (0.55 + 0.45 * Math.sin(t * 9));
  const ra = clamp(giay, 0, 1);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={2} rx={178} ry={12} mau={BONG} />
      <Hop x={-96} y={-270} w={192} h={110} mau={MAU.trang} r={6} />
      <Hop x={-96} y={-270} w={192} h={110} mau={BONG} r={6} />
      <Hop x={-160} y={-190} w={320} h={150} mau="#DCDDE6" r={26} />
      <Hop x={-160} y={-112} w={320} h={112} mau="#B9BBCB" r={22} />
      <Hop x={-118} y={-92} w={236} h={18} mau={MAU.thanToi} r={9} />
      {ra > 0 ? <Hop x={-104} y={-84} w={208} h={10 + 74 * ra} mau={MAU.trang} r={4} /> : null}
      {ra > 0.4 ? [0, 1, 2].map((i) => <Hop key={i} x={-84} y={-58 + i * 16} w={150 - i * 30} h={7} mau="#B9BBCB" r={3} />).slice(0, Math.round((ra - 0.4) * 5)) : null}
      <Hop x={-136} y={-170} w={84} h={26} mau={MAU.thanToi} r={8} />
      <Oval x={104} y={-156} rx={13} ry={13} mau={MAU.ngoc} />
      <Oval x={104} y={-156} rx={13} ry={13} mau={interpolateColors(clamp(loi, 0, 1), [0, 1], ['#2DC9B300', MAU.doTuoi])} />
      <Oval x={104} y={-156} rx={26} ry={26} mau={`rgba(237, 52, 80, ${(0.35 * nhay).toFixed(3)})`} />
      <Oval x={64} y={-156} rx={9} ry={9} mau={MAU.thep} />
      <Duong d="M-150 -186Q-150 -178 -132 -178H40L-20 -120H-160V-170Q-160 -186 -150 -186Z" mau={SANG} />
    </Nhom>
  );
};

// Gốc: giữa đáy máy, trên mặt bàn. Máy ghi âm băng cát-xét để bàn: rộng 300, cao 170.
// quay: 0 (đứng) đến 1 (hai lõi băng quay theo t, đèn đỏ sáng).
export const MayGhiAm: React.FC<DoProps & {quay?: number}> = ({x, y, s, xoay, t = 0, quay = 0}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={0} y={2} rx={166} ry={12} mau={BONG} />
    <Hop x={-150} y={-170} w={300} h={170} mau={MAU.thanToi} r={16} />
    <Hop x={-150} y={-170} w={300} h={16} mau={SANG} r={8} />
    <Hop x={-122} y={-142} w={244} h={88} mau={MAU.da} r={10} />
    <Hop x={-96} y={-128} w={192} h={60} mau={MAU.thep} r={30} />
    {[-58, 58].map((cx, i) => (
      <Nhom key={cx} x={cx} y={-98} xoay={quay * t * 3 + i}>
        <Oval x={0} y={0} rx={24} ry={24} mau={MAU.trang} />
        {[0, 1, 2].map((k) => <Hop key={k} x={-3 + 13 * Math.cos((k * TAU) / 3)} y={-3 + 13 * Math.sin((k * TAU) / 3)} w={6} h={6} mau={MAU.thanToi} r={3} />)}
      </Nhom>
    ))}
    {[-108, -64, -20, 24].map((bx, i) => <Hop key={bx} x={bx} y={-40} w={36} h={24} mau={i === 0 ? MAU.doTuoi : MAU.thep} r={5} />)}
    <Oval x={112} y={-28} rx={9} ry={9} mau={quay > 0.5 ? MAU.doTuoi : MAU.thep} />
  </Nhom>
);
