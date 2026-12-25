// Đoạn so mẫu 8 giây: 4 giây bậc thềm rồi cắt thẳng sang 4 giây lớp học.
import {useCurrentFrame} from 'remotion';
import {FPS, YOUTUBE} from '../types';
import {SoBacThem} from './SoBacThem';
import {SoLopHoc} from './SoLopHoc';

const CAT = 4;   // giây cắt cảnh

export const SoMau = () => {
  const t = useCurrentFrame() / FPS;
  const {width, height} = YOUTUBE;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height}>
      {t < CAT ? <SoBacThem t={t} /> : <SoLopHoc t={t - CAT} />}
    </svg>
  );
};
