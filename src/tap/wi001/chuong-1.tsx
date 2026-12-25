// Chương 1. Hiện mới có một cảnh tạm để thử lõi tính giờ.
import {Chu} from '../../hinh/chu';
import {Hop} from '../../hinh/co-so';
import {KhungHinh} from '../../hinh/khung-hinh';
import {MAU} from '../../hinh/mau';
import {YOUTUBE} from '../../types';

export const Canh1: React.FC = () => (
  <KhungHinh>
    <Hop x={0} y={0} w={YOUTUBE.width} h={YOUTUBE.height} mau={MAU.troi} />
    <Chu chu="Cảnh 1" x={YOUTUBE.width / 2} y={YOUTUBE.height / 2} co={120} net={900} can="middle" giua />
  </KhungHinh>
);
