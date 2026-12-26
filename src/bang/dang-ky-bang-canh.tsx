// Đăng ký các trang bảng bối cảnh (số trang tính từ dữ liệu), các trang bảng mảnh ghép và composition xem một địa điểm; Root.tsx gọi <DangKyBangCanh />.
import {Composition} from 'remotion';
import {FPS, YOUTUBE} from '../types';
import {BangCanh, SO_TRANG_CANH} from './BangCanh';
import {BangManh, SO_TRANG_MANH} from './BangManh';
import {XemCanh, type XemCanhProps} from './XemCanh';

const XEM: XemCanhProps = {ten: 'pho', gio: 'ngay', boCuc: 'thuong', nguoi: true};

export const DangKyBangCanh = () => (
  <>
    {Array.from({length: SO_TRANG_CANH}, (_, i) => (
      <Composition key={i} id={`BangCanh${i + 1}`} component={BangCanh} defaultProps={{trang: i + 1}} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
    ))}
    {Array.from({length: SO_TRANG_MANH}, (_, i) => (
      <Composition key={i} id={`BangManh${i + 1}`} component={BangManh} defaultProps={{trang: i + 1}} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
    ))}
    <Composition id="XemCanh" component={XemCanh} defaultProps={XEM} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
  </>
);
