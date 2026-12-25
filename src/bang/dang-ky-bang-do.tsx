// Đăng ký hai trang bảng đạo cụ; Root.tsx gọi <DangKyBangDo />.
import {Composition} from 'remotion';
import {FPS, YOUTUBE} from '../types';
import {BangDo} from './BangDo';

export const DangKyBangDo = () => (
  <>
    <Composition id="BangDo1" component={BangDo} defaultProps={{trang: 1 as const}} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
    <Composition id="BangDo2" component={BangDo} defaultProps={{trang: 2 as const}} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
  </>
);
