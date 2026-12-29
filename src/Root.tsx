import {AbsoluteFill, Composition, Still} from 'remotion';
import {BangAo} from './bang/BangAo';
import {BangDoan} from './bang/BangDoan';
import {BangMat} from './bang/BangMat';
import {DangKyBangCanh} from './bang/dang-ky-bang-canh';
import {DangKyBangDo} from './bang/dang-ky-bang-do';
import {DangKyChu} from './bang/dang-ky-chu';
import {DangKyCanh} from './hinh/canh/dang-ky-canh';
import {NHAN_DIEN, NhanDienThu} from './hoat-hinh/NhanDien';
import {HoatHinh, tinhHoatHinh, type HoatHinhProps} from './hoat-hinh/HoatHinh';
import {ThuCanh} from './hoat-hinh/ThuCanh';
import {TAP} from './tap';
import {FPS, YOUTUBE} from './types';

// Composition rỗng nền màu trời, để thử render.
const Trong = () => <AbsoluteFill style={{backgroundColor: '#97CED1'}} />;

// Still của Remotion chỉ có khung 0, nên bảng duyệt là Composition 3 giây để xem được các khung khác.
const BANG = {...YOUTUBE, fps: FPS, durationInFrames: 3 * FPS};

// Studio mở sẵn tập khai sau cùng trong src/tap/index.ts; các lệnh xuất truyền mã tập riêng. Kho chưa có tập thì không đăng ký HoatHinh.
// cau rỗng thì đọc public/<mã>/cau.json; bản sạch phải chạy `node scripts/moc-cau.mjs <mã> --giong-tam` trước.
const MA = Object.keys(TAP).at(-1);
const hoatHinh = (ma: string): HoatHinhProps => ({ma, canh: [], giong: `${ma}/tron.wav`, amThanh: false, cau: []});

export const Root = () => (
  <>
    <Still id="Trong" component={Trong} {...YOUTUBE} />
    <Composition id="BangDoan" component={BangDoan} {...BANG} />
    <Composition id="BangAo" component={BangAo} {...BANG} />
    <Composition id="BangMat" component={BangMat} {...BANG} />
    <DangKyChu />
    <DangKyCanh />
    <DangKyBangCanh />
    <DangKyBangDo />
    <Composition id="ThuCanh" component={ThuCanh} {...YOUTUBE} fps={FPS} durationInFrames={90} />
    <Composition id="NhanDien" component={NhanDienThu} {...YOUTUBE} fps={FPS} durationInFrames={NHAN_DIEN.dai * FPS} />
    {Object.entries(TAP).flatMap(([ma, tap]) => Object.entries(tap.bia ?? {}).map(([ten, Bia]) => (
      <Still key={`${ma}-${ten}`} id={`AnhBia-${ma}-${ten}`} component={Bia} {...YOUTUBE} />
    )))}
    {MA ? (
      <Composition id="HoatHinh" component={HoatHinh} {...YOUTUBE} fps={FPS} durationInFrames={1}
        defaultProps={hoatHinh(MA)} calculateMetadata={tinhHoatHinh} />
    ) : null}
  </>
);
