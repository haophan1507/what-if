// Xem một địa điểm cả khung hình, có hoặc không có người. Lệnh duyet-hinh và `remotion still … XemCanh --props=…` dùng.
import {useCurrentFrame} from 'remotion';
import {BOI_CANH, type TenCanh} from '../hinh/canh/ds-canh';
import type {BoCuc, Gio} from '../hinh/canh/gio.ts';
import {KhungHinh} from '../hinh/khung-hinh';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import {FPS} from '../types';
import {choCua} from './cho-dung';

export type XemCanhProps = {ten: TenCanh; gio?: Gio; boCuc?: BoCuc; nguoi?: boolean};

// nguoi={false} chỉ bỏ người; mảnh che là đồ đạc của nơi đó nên vẫn vẽ (bố cục rộng không có mảnh che).
export const XemCanh: React.FC<XemCanhProps> = ({ten, gio = 'ngay', boCuc = 'thuong', nguoi = true}) => {
  const t = useCurrentFrame() / FPS;
  const Canh = BOI_CANH[ten];
  const {sau, truoc, nguoi: cho} = choCua(ten, boCuc);
  return (
    <KhungHinh>
      <Canh t={t} gio={gio} boCuc={boCuc} />
      {sau?.(gio)}
      {nguoi && <Nguoi vai="ban" t={t} {...cho} />}
      {truoc?.(gio)}
    </KhungHinh>
  );
};
