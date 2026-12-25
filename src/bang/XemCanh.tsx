// Xem một địa điểm cả khung hình, có hoặc không có người. Lệnh duyet-hinh và `remotion still … XemCanh --props=…` dùng.
import {useCurrentFrame} from 'remotion';
import {BOI_CANH, type TenCanh} from '../hinh/canh/ds-canh';
import {KhungHinh} from '../hinh/khung-hinh';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import {FPS} from '../types';
import {CHO, type Gio} from './cho-dung';

export type XemCanhProps = {ten: TenCanh; gio?: Gio; boCuc?: 'thuong' | 'rong'; nguoi?: boolean};

// boCuc: nhận vào nhưng chưa dùng, chưa bối cảnh nào có bố cục rộng.
// nguoi={false} chỉ bỏ người; mảnh che là đồ đạc của nơi đó nên vẫn vẽ.
export const XemCanh: React.FC<XemCanhProps> = ({ten, gio = 'ngay', nguoi = true}) => {
  const t = useCurrentFrame() / FPS;
  const Canh = BOI_CANH[ten];
  const {sau, truoc, nguoi: cho} = CHO[ten];
  return (
    <KhungHinh>
      <Canh t={t} gio={gio} />
      {sau?.(gio)}
      {nguoi && <Nguoi vai="ban" t={t} {...cho} />}
      {truoc?.(gio)}
    </KhungHinh>
  );
};
