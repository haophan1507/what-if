// Gói van-phong: máy tính xách tay, chồng tập hồ sơ.
import {interpolateColors} from 'remotion';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {clamp} from '../dong';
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
