// Gói truong-hoc: bảng đen treo tường, bàn học sinh.
import {Chu} from '../chu';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

// Gốc: tâm mặt bảng. Rộng 800, cao 460 kể cả khung gỗ; máng phấn thò xuống dưới thêm 24.
// chu: chữ viết phấn giữa bảng, tự thu cỡ cho vừa bề ngang; bỏ trống thì bảng trơn.
export const BangDen: React.FC<DoProps & {chu?: string}> = ({x, y, s, xoay, chu = ''}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Hop x={-392} y={-218} w={800} h={460} mau={BONG} r={12} />
    <Hop x={-400} y={-230} w={800} h={460} mau={MAU.go} r={12} />
    <Hop x={-376} y={-206} w={752} h={412} mau="#2F5D50" r={4} />
    <Duong d="M-376 -206H-120L-330 206H-376Z" mau={SANG} />
    {/* Vệt lau phấn còn mờ. */}
    <Hop x={90} y={96} w={220} h={56} mau={SANG} r={28} />
    {chu ? <Chu chu={chu} x={0} y={-20} co={120} net={800} mau={MAU.kem} can="middle" rongToiDa={660} giua /> : null}
    <Hop x={-410} y={224} w={820} h={30} mau="#8E5F45" r={6} />
    <Hop x={-410} y={224} w={820} h={8} mau={SANG} />
    <Hop x={-250} y={210} w={56} h={14} mau={MAU.trang} r={5} />
    <Hop x={-176} y={210} w={40} h={14} mau={MAU.vang} r={5} />
    <Hop x={196} y={196} w={110} h={28} mau={MAU.thanToi} r={6} />
    <Hop x={196} y={214} w={110} h={10} mau={MAU.da} r={4} />
  </Nhom>
);

// Gốc: giữa bốn chân bàn, trên mặt sàn. Bàn học sinh nhìn ngang: rộng 330, mặt bàn ở y = -226, cao tới thắt lưng người lớn.
// Trên bàn có một cuốn vở và một cây bút; hộc bàn dưới mặt bàn.
export const BanHoc: React.FC<DoProps> = ({x, y, s, xoay}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={0} y={2} rx={176} ry={14} mau={BONG} />
    {[-132, 118].map((cx) => (
      <Hop key={cx} x={cx} y={-210} w={14} h={210} mau={MAU.thep} r={4} />
    ))}
    <Hop x={-150} y={-10} w={52} h={12} mau={MAU.thep} r={5} />
    <Hop x={100} y={-10} w={52} h={12} mau={MAU.thep} r={5} />
    <Hop x={-132} y={-70} w={264} h={12} mau={MAU.thep} r={4} />
    <Hop x={-140} y={-196} w={280} h={52} mau="#8E5F45" r={6} />
    <Hop x={-128} y={-186} w={256} h={32} mau={MAU.nauToi} r={4} />
    <Hop x={-165} y={-226} w={330} h={30} mau={MAU.go} r={8} />
    <Hop x={-165} y={-226} w={330} h={8} mau={SANG} />
    <Hop x={-165} y={-200} w={330} h={8} mau={BONG} />
    <Hop x={-104} y={-238} w={120} h={12} mau={MAU.trang} r={3} />
    <Hop x={-104} y={-244} w={120} h={8} mau={MAU.ngoc} r={3} />
    <Hop x={52} y={-234} w={74} h={8} mau={MAU.vang} r={4} />
    <Duong d="M126 -234L140 -230L126 -226Z" mau={MAU.thanToi} />
  </Nhom>
);

// Gốc: giữa đáy sách, trên mặt đặt. Cuốn sách dày nằm ngang, gáy quay về người xem: rộng 300, dày 92.
// mau: màu bìa. chu: chữ trên gáy, bỏ trống thì gáy chỉ có hai vạch.
export const CuonSach: React.FC<DoProps & {mau?: string; chu?: string}> = ({x, y, s, xoay, mau = MAU.do, chu = ''}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={0} y={2} rx={166} ry={12} mau={BONG} />
    <Hop x={-150} y={-92} w={300} h={92} mau={mau} r={10} />
    <Hop x={-138} y={-80} w={288} h={68} mau={MAU.da} r={4} />
    {[-66, -52, -38, -24].map((yy) => <Hop key={yy} x={60} y={yy} w={90} h={4} mau={BONG} />)}
    <Hop x={-150} y={-92} w={196} h={92} mau={mau} r={10} />
    <Hop x={-150} y={-92} w={196} h={14} mau={SANG} r={7} />
    <Hop x={-128} y={-70} w={10} h={48} mau={MAU.vang} r={3} />
    <Hop x={14} y={-70} w={10} h={48} mau={MAU.vang} r={3} />
    {chu ? <Chu chu={chu} x={-52} y={-46} co={34} net={900} mau={MAU.kem} can="middle" rongToiDa={110} giua /> : null}
  </Nhom>
);
