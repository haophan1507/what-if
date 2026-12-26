// Đăng ký các trang bảng đạo cụ (số trang tính từ dữ liệu) và bảng ghép thử; Root.tsx gọi <DangKyBangDo />.
import {Composition} from 'remotion';
import {FPS, YOUTUBE} from '../types';
import {BangDo, BangDoGhep, SO_TRANG_DO} from './BangDo';

export const DangKyBangDo = () => (
  <>
    {Array.from({length: SO_TRANG_DO}, (_, i) => (
      <Composition key={i} id={`BangDo${i + 1}`} component={BangDo} defaultProps={{trang: i + 1}} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
    ))}
    <Composition id="BangDoGhep" component={BangDoGhep} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
  </>
);
