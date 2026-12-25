import {AbsoluteFill, Composition, Still} from 'remotion';
import {BangAo} from './bang/BangAo';
import {BangDoan} from './bang/BangDoan';
import {BangMat} from './bang/BangMat';
import {DangKyBangCanh} from './bang/dang-ky-bang-canh';
import {DangKyChu} from './bang/dang-ky-chu';
import {DangKyCanh} from './hinh/canh/dang-ky-canh';
import {HoatHinh, tinhHoatHinh, type HoatHinhProps} from './hoat-hinh/HoatHinh';
import {ThuCanh} from './hoat-hinh/ThuCanh';
import {SoMau} from './so-mau/SoMau';
import {FPS, YOUTUBE} from './types';

// Composition rỗng nền màu trời, để thử render.
const Trong = () => <AbsoluteFill style={{backgroundColor: '#97CED1'}} />;

// Still của Remotion chỉ có khung 0, nên bảng duyệt là Composition 3 giây để xem được các khung khác.
const BANG = {...YOUTUBE, fps: FPS, durationInFrames: 3 * FPS};

// Ba câu thử để HoatHinh chạy được trên bản sạch (chưa có public/wi001/). Muốn dùng cau.json thì truyền props cau: [].
const HOAT_HINH: HoatHinhProps = {
  ma: 'wi001',
  canh: [],
  giong: 'wi001/tron.wav',
  amThanh: false,
  cau: [
    {ch: 1, i: 0, text: 'Ba giờ sáng, một cậu học sinh.', start: 0, end: 2},
    {ch: 1, i: 1, text: 'Bây giờ, thử đặt bạn vào chỗ đó.', start: 2.5, end: 5},
    {ch: 1, i: 2, text: 'Bây giờ thì khác.', start: 5.5, end: 7},
  ],
};

export const Root = () => (
  <>
    <Still id="Trong" component={Trong} {...YOUTUBE} />
    <Composition id="BangDoan" component={BangDoan} {...BANG} />
    <Composition id="BangAo" component={BangAo} {...BANG} />
    <Composition id="BangMat" component={BangMat} {...BANG} />
    <DangKyChu />
    <DangKyCanh />
    <DangKyBangCanh />
    <Composition id="ThuCanh" component={ThuCanh} {...YOUTUBE} fps={FPS} durationInFrames={90} />
    <Composition id="HoatHinh" component={HoatHinh} {...YOUTUBE} fps={FPS} durationInFrames={1}
      defaultProps={HOAT_HINH} calculateMetadata={tinhHoatHinh} />
    <Composition id="SoMau" component={SoMau} {...YOUTUBE} fps={FPS} durationInFrames={8 * FPS} />
  </>
);
