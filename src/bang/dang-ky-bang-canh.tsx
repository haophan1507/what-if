// Đăng ký ba trang bảng bối cảnh; Root.tsx gọi <DangKyBangCanh />.
import {Composition} from 'remotion';
import {FPS, YOUTUBE} from '../types';
import {BangCanh} from './BangCanh';

export const DangKyBangCanh = () => (
  <>
    {([1, 2, 3] as const).map((trang) => (
      <Composition key={trang} id={`BangCanh${trang}`} component={BangCanh} defaultProps={{trang}} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
    ))}
  </>
);
