// wi001: ba bản ảnh bìa thử. Khuôn chung của kênh: "bạn" mặc đồ ngủ bên trái, một vật của tập bên phải, chữ tối đa ba dòng.
import type {FC} from 'react';
import {ChuBia} from '../../hinh/bia';
import {Duong, Hop, Nhom, Oval} from '../../hinh/co-so';
import {DauHoi} from '../../hinh/do/do-ky-hieu';
import {CuonSach} from '../../hinh/do/do-truong-hoc';
import {DienThoai, MayTinh} from '../../hinh/do/do-van-phong';
import {KhungHinh} from '../../hinh/khung-hinh';
import {BONG, MAU, SANG} from '../../hinh/mau';
import {Nguoi, type NguoiProps} from '../../hinh/nguoi/Nguoi';
import {GanDau} from '../../hoat-hinh/phu';

const T = 0.4;   // giây cố định của tư thế, chọn lúc mắt mở
const DEM = '#20265A';
// "Bạn" cận từ ngực trở lên, lông mày lo. haMieng: miệng tròn chữ O vẽ đè lên miệng thường của khung người.
const Ban: FC<Partial<NguoiProps> & {x: number; y: number; s: number; haMieng?: number}> = ({haMieng = 0, vai = 'ban', ...p}) => (
  <>
    <Nguoi vai={vai} t={T} nuaNguoi may="lo" tayT={{x: -80, y: 300}} tayP={{x: 80, y: 300}} {...p} />
    {haMieng ? (
      <GanDau vai={vai} x={p.x} y={p.y} s={p.s} t={T} nhin={p.nhin} ngaDau={p.ngaDau}>
        <Oval x={13.5} y={38} rx={14 * haMieng} ry={16 * haMieng} mau="#541F32" />
        <Oval x={14} y={45} rx={8 * haMieng} ry={5 * haMieng} mau="#F5756F" />
      </GanDau>
    ) : null}
  </>
);
const Nen: FC<{mau: string}> = ({mau}) => <Hop x={0} y={0} w={1920} h={1080} mau={mau} />;

// Bản 1, đảo ngược: điện thoại có một ô trống, bạn há hốc.
const DaoNguoc: FC = () => (
  <KhungHinh>
    <Nen mau={DEM} />
    <Oval x={440} y={560} rx={520} ry={520} mau={SANG} />
    <Ban ao="doNgu" x={420} y={2130} s={3.4} haMieng={1} />
    <Nhom x={1010} y={560} s={1.72} xoay={0.1}>
      <Hop x={-108} y={-224} w={240} h={480} mau={BONG} r={36} />
      <DienThoai x={0} y={0} t={T} trong={4} />
      <DauHoi x={0} y={-80} s={0.3} mau={MAU.doTuoi} />
    </Nhom>
    <ChuBia x={1270} y={110} dong={[
      {chu: 'AI', co: 300, rong: 560, mau: MAU.vang},
      {chu: 'BIẾN', co: 200, rong: 560, nen: MAU.do},
      {chu: 'MẤT?', co: 200, rong: 560, nen: MAU.do},
    ]} />
  </KhungHinh>
);

// Bản 2, trước và sau: nửa trái có máy làm hộ, nửa phải tự làm với chồng sách.
const TruocSau: FC = () => (
  <KhungHinh>
    <Nen mau={MAU.troi} />
    <Duong d="M1040 0H1920V1080H880Z" mau={DEM} />
    <Oval x={350} y={640} rx={400} ry={400} mau={SANG} />
    <Nguoi vai="ban" x={330} y={1900} s={2.7} t={T} nuaNguoi cuoi
      tayT={{x: -80, y: 300}} tayP={{x: 80, y: 300}} />
    <MayTinh x={640} y={1110} s={1.7} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <CuonSach key={i} x={1640 + [0, 26, -18, 12, -24, 8][i]!} y={1080 - i * 132} s={1.45}
        mau={[MAU.do, MAU.xanhReu, MAU.vangDat, MAU.ngoc, MAU.do, MAU.xanhReu][i]} />
    ))}
    <Ban vai="ban-toc-dung" x={1290} y={1900} s={2.7} ngaDau={0.1} />
    <ChuBia x={70} y={60} dong={[{chu: 'CÓ AI', co: 150, rong: 480, nen: MAU.ngoc, mau: MAU.muc}]} />
    <ChuBia x={1090} y={60} dong={[{chu: 'KHÔNG CÓ AI', co: 150, rong: 780, nen: MAU.do}]} />
  </KhungHinh>
);

// Bản 3, ngay trước khi vỡ lẽ: bạn gọi trợ lý, bong bóng trả lời trống trơn.
const KhongTraLoi: FC = () => (
  <KhungHinh>
    <Nen mau={MAU.ngoc} />
    <Oval x={440} y={580} rx={500} ry={500} mau={SANG} />
    <Ban ao="doNgu" x={420} y={2130} s={3.4} haMieng={1} tayP={{x: 138, y: 168, dang: 'nam'}}
      doCam={<DienThoai x={132} y={70} s={0.36} xoay={0.16} t={T} o={0} />} />
    <Nhom x={1030} y={90}>
      <Duong d="M70 330L-60 470L210 372Z" mau={BONG} />
      <Hop x={12} y={14} w={800} h={370} mau={BONG} r={70} />
      <Duong d="M60 320L-70 456L200 362Z" mau={MAU.trang} />
      <Hop x={0} y={0} w={800} h={370} mau={MAU.trang} r={70} />
      {[0, 1, 2].map((i) => <Oval key={i} x={250 + i * 150} y={185} rx={42} ry={42} mau="#C9CCD6" />)}
    </Nhom>
    <ChuBia x={1010} y={590} dong={[
      {chu: 'KHÔNG AI', co: 180, rong: 830, mau: MAU.muc},
      {chu: 'TRẢ LỜI', co: 180, rong: 760, nen: MAU.muc},
    ]} />
  </KhungHinh>
);

// Tên bản là đuôi của id Still: AnhBia-wi001-<tên>.
export const BIA: Record<string, FC> = {'dao-nguoc': DaoNguoc, 'truoc-sau': TruocSau, 'khong-tra-loi': KhongTraLoi};
