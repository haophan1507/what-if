// Đăng ký ba trang bảng bối cảnh, các trang bảng mảnh ghép và composition xem một địa điểm; Root.tsx gọi <DangKyBangCanh />.
import {Composition} from 'remotion';
import {FPS, YOUTUBE} from '../types';
import {BangCanh} from './BangCanh';
import {BangManh, SO_TRANG_MANH} from './BangManh';
import {XemCanh, type XemCanhProps} from './XemCanh';

const XEM: XemCanhProps = {ten: 'pho', gio: 'ngay', boCuc: 'thuong', nguoi: true};

export const DangKyBangCanh = () => (
  <>
    {([1, 2, 3] as const).map((trang) => (
      <Composition key={trang} id={`BangCanh${trang}`} component={BangCanh} defaultProps={{trang}} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
    ))}
    {Array.from({length: SO_TRANG_MANH}, (_, i) => (
      <Composition key={i} id={`BangManh${i + 1}`} component={BangManh} defaultProps={{trang: i + 1}} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
    ))}
    <Composition id="XemCanh" component={XemCanh} defaultProps={XEM} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
  </>
);
