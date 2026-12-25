// Đăng ký ba trang bảng bối cảnh và composition xem một địa điểm; Root.tsx gọi <DangKyBangCanh />.
import {Composition} from 'remotion';
import {FPS, YOUTUBE} from '../types';
import {BangCanh} from './BangCanh';
import {XemCanh, type XemCanhProps} from './XemCanh';

const XEM: XemCanhProps = {ten: 'pho', gio: 'ngay', boCuc: 'thuong', nguoi: true};

export const DangKyBangCanh = () => (
  <>
    {([1, 2, 3] as const).map((trang) => (
      <Composition key={trang} id={`BangCanh${trang}`} component={BangCanh} defaultProps={{trang}} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
    ))}
    <Composition id="XemCanh" component={XemCanh} defaultProps={XEM} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
  </>
);
