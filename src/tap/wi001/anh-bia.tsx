// wi001: ba bản ảnh bìa thử. Khuôn chung của kênh: "bạn" mặc đồ ngủ bên trái, một vật của tập bên phải, chữ tối đa ba dòng.
import type {FC, ReactNode} from 'react';
import {ChuBia, TiaNen} from '../../hinh/bia';
import {Duong, Hop, Nhom, Oval} from '../../hinh/co-so';
import {DauHoi} from '../../hinh/do/do-ky-hieu';
import {DienThoai} from '../../hinh/do/do-van-phong';
import {KhungHinh} from '../../hinh/khung-hinh';
import {MAU} from '../../hinh/mau';
import {Nguoi, type NguoiProps} from '../../hinh/nguoi/Nguoi';
import {GanDau, HAI_MAT} from '../../hoat-hinh/phu';

const T = 0.4;   // giây cố định của tư thế, chọn lúc mắt mở
const XANH_DEM = '#161A52';
const TIM = '#4A27B5';
const BONG_DAM = '#0D0C2B55';

// "Bạn" cận từ ngực trở lên, mặt sốc: lông mày lo, mắt tròn có lòng trắng và miệng chữ O vẽ đè lên mặt thường của khung người.
const Ban: FC<Partial<NguoiProps> & {x: number; y: number; s: number}> = ({vai = 'ban', ...p}) => (
  <>
    <Nguoi vai={vai} ao="doNgu" t={T} nuaNguoi may="lo" tayT={{x: -80, y: 300}} tayP={{x: 80, y: 300}} {...p} />
    <GanDau vai={vai} x={p.x} y={p.y} s={p.s} t={T} nhin={p.nhin} ngaDau={p.ngaDau}>
      {HAI_MAT.map((x) => (
        <g key={x}>
          <Oval x={x} y={4} rx={10.5} ry={11.5} mau={MAU.trang} />
          <Oval x={x + 1.5} y={5} rx={4.6} ry={5.2} mau={MAU.muc} />
          <Oval x={x + 3} y={3} rx={1.6} ry={1.6} mau={MAU.trang} />
        </g>
      ))}
      <Oval x={13.5} y={39} rx={14} ry={15} mau="#541F32" />
      <Oval x={14} y={46} rx={8} ry={5} mau="#F5756F" />
    </GanDau>
  </>
);

const Nen: FC<{mau: string}> = ({mau}) => <Hop x={0} y={0} w={1920} h={1080} mau={mau} />;
// Quầng sáng tròn nhiều lớp quanh một điểm.
const Quang: FC<{x: number; y: number; r: number; mau: string}> = ({x, y, r, mau}) => (
  <>{[1, 0.78, 0.58].map((k) => <Oval key={k} x={x} y={y} rx={r * k} ry={r * k} mau={mau} />)}</>
);
// Điện thoại lớn có bóng đổ; con: hình vẽ thêm trong hệ của máy (gốc ở tâm máy).
const May: FC<{x: number; y: number; s: number; xoay: number; trong?: number; o?: number; con?: ReactNode}> = ({x, y, s, xoay, trong, o, con}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Hop x={-102} y={-222} w={240} h={480} mau={BONG_DAM} r={36} />
    <DienThoai x={0} y={0} t={T} trong={trong} o={o} />
    {con}
  </Nhom>
);
// Ô trống trên lưới ứng dụng (ô thứ 4, tâm ở (0, -80) trong hệ của máy): vòng đỏ và dấu hỏi.
const O_TRONG = (
  <>
    <Oval x={0} y={-80} rx={50} ry={50} mau={MAU.doTuoi} />
    <Oval x={0} y={-80} rx={40} ry={40} mau="#EAF4F5" />
    <DauHoi x={0} y={-80} s={0.3} mau={MAU.vang} />
  </>
);

// Bản 1, nền đêm: điện thoại phát sáng giữa khung, bạn ôm má, chữ vàng khối nổi.
const NenDem: FC = () => (
  <KhungHinh>
    <Nen mau={XANH_DEM} />
    <TiaNen x={1010} y={560} mau="#FFFFFF0D" so={14} lech={0.1} />
    <Quang x={1010} y={560} r={640} mau="#2DC9B32E" />
    <Ban x={400} y={2280} s={3.7} tayT={{x: -62, y: 52, dang: 'xoe', khuyu: [-128, 176]}} tayP={{x: 70, y: 52, dang: 'xoe', khuyu: [134, 176]}} />
    <May x={1010} y={585} s={2.05} xoay={0.11} trong={4} con={O_TRONG} />
    <ChuBia x={1250} y={128} xoay={-0.045} khoi={18} mauKhoi="#070620" dong={[
      {chu: 'AI', co: 330, rong: 600, mau: MAU.vang},
      {chu: 'BIẾN', co: 196, rong: 590, nen: MAU.doTuoi, mau: MAU.trang},
      {chu: 'MẤT?', co: 196, rong: 590, nen: MAU.doTuoi, mau: MAU.trang},
    ]} />
  </KhungHinh>
);

// Bản 2, chia chéo: nửa ngọc có bạn, nửa vàng có chữ, điện thoại nằm vắt qua đường chia.
const ChiaCheo: FC = () => (
  <KhungHinh>
    <Nen mau="#12B3A2" />
    <TiaNen x={420} y={520} mau="#FFFFFF1F" so={12} />
    <Duong d="M1060 0H1920V1080H860Z" mau={MAU.muc} />
    <Duong d="M1090 0H1920V1080H890Z" mau={MAU.vang} />
    <Ban x={400} y={2200} s={3.5} tayT={{x: -62, y: 52, dang: 'xoe', khuyu: [-128, 176]}} tayP={{x: 150, y: 150, dang: 'nam'}} />
    <May x={1010} y={590} s={1.75} xoay={-0.1} trong={4} con={O_TRONG} />
    <ChuBia x={1300} y={70} xoay={0.03} khoi={16} dong={[
      {chu: 'AI', co: 340, rong: 560, mau: MAU.muc, },
      {chu: 'BIẾN', co: 184, rong: 550, nen: MAU.do},
      {chu: 'MẤT?', co: 184, rong: 550, nen: MAU.do},
    ]} mauKhoi="#C98E12" />
  </KhungHinh>
);

// Bản 3, nền tím: bạn cầm máy hỏi, bong bóng trả lời khổng lồ chỉ có ba chấm.
const BongTrong: FC = () => (
  <KhungHinh>
    <Nen mau={TIM} />
    <TiaNen x={1400} y={300} mau="#FFFFFF12" so={14} />
    <Ban x={400} y={2280} s={3.7} tayT={{x: -62, y: 52, dang: 'xoe', khuyu: [-128, 176]}} tayP={{x: 142, y: 176, dang: 'nam'}}
      doCam={<DienThoai x={136} y={84} s={0.36} xoay={0.16} t={T} o={0} />} />
    <Nhom x={1000} y={70} xoay={-0.04}>
      <Duong d="M110 330L-70 520L290 380Z" mau={MAU.muc} />
      <Hop x={22} y={24} w={840} h={380} mau={MAU.muc} r={80} />
      <Duong d="M90 310L-90 498L270 360Z" mau={MAU.trang} />
      <Hop x={0} y={0} w={840} h={380} mau={MAU.trang} r={80} />
      {[0, 1, 2].map((i) => <Oval key={i} x={230 + i * 170} y={190} rx={50} ry={50} mau={[MAU.muc, '#8E8CA8', '#C9CCD6'][i]!} />)}
      <DauHoi x={790} y={40} s={0.8} mau={MAU.doTuoi} />
    </Nhom>
    <ChuBia x={1040} y={560} xoay={-0.04} khoi={16} mauKhoi="#1B0D52" dong={[
      {chu: 'AI ĐÂU', co: 210, rong: 800, mau: MAU.vang},
      {chu: 'HẾT RỒI?', co: 176, rong: 800, nen: MAU.doTuoi, mau: MAU.trang},
    ]} />
  </KhungHinh>
);

// Tên bản là đuôi của id Still: AnhBia-wi001-<tên>.
export const BIA: Record<string, FC> = {'nen-dem': NenDem, 'chia-cheo': ChiaCheo, 'bong-trong': BongTrong};
