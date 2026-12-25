import {AbsoluteFill, Composition, Still} from 'remotion';
import {BangAo} from './bang/BangAo';
import {BangDoan} from './bang/BangDoan';
import {BangMat} from './bang/BangMat';
import {DangKyChu} from './bang/dang-ky-chu';
import {DangKyCanh} from './hinh/canh/dang-ky-canh';
import {SoMau} from './so-mau/SoMau';
import {FPS, YOUTUBE} from './types';

// Composition rỗng nền màu trời, để thử render.
const Trong = () => <AbsoluteFill style={{backgroundColor: '#97CED1'}} />;

// Still của Remotion chỉ có khung 0, nên bảng duyệt là Composition 3 giây để xem được các khung khác.
const BANG = {...YOUTUBE, fps: FPS, durationInFrames: 3 * FPS};

export const Root = () => (
  <>
    <Still id="Trong" component={Trong} {...YOUTUBE} />
    <Composition id="BangDoan" component={BangDoan} {...BANG} />
    <Composition id="BangAo" component={BangAo} {...BANG} />
    <Composition id="BangMat" component={BangMat} {...BANG} />
    <DangKyChu />
    <DangKyCanh />
    <Composition id="SoMau" component={SoMau} {...YOUTUBE} fps={FPS} durationInFrames={8 * FPS} />
  </>
);
