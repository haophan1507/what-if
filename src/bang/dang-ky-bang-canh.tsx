// Đăng ký bảng bối cảnh; Root.tsx gọi <DangKyBangCanh />.
import {Composition} from 'remotion';
import {FPS, YOUTUBE} from '../types';
import {BangCanh} from './BangCanh';

export const DangKyBangCanh = () => (
  <Composition id="BangCanh" component={BangCanh} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
);
