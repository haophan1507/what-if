// Đăng ký bảng chữ; Root.tsx gọi <DangKyChu />.
import {Composition} from 'remotion';
import {FPS, YOUTUBE} from '../types';
import {BangChu} from './BangChu';

export const DangKyChu = () => (
  <>
    <Composition id="BangChu" component={BangChu} {...YOUTUBE} fps={FPS} durationInFrames={3 * FPS} />
  </>
);
