// Đoạn so mẫu 8 giây: 4 giây bậc thềm rồi cắt thẳng sang 4 giây lớp học.
import {useCurrentFrame} from 'remotion';
import {KhungHinh} from '../hinh/khung-hinh';
import {FPS} from '../types';
import {SoBacThem} from './SoBacThem';
import {SoLopHoc} from './SoLopHoc';

const CAT = 4;   // giây cắt cảnh

export const SoMau = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <KhungHinh>
      {t < CAT ? <SoBacThem t={t} /> : <SoLopHoc t={t - CAT} />}
    </KhungHinh>
  );
};
