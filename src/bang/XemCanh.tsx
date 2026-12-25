// Xem một địa điểm cả khung hình, có hoặc không có người. Lệnh duyet-hinh và `remotion still … XemCanh --props=…` dùng.
import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {BOI_CANH, type TenCanh} from '../hinh/canh/ds-canh';
import {CHO_SOFA, Sofa} from '../hinh/canh/PhongKhach';
import {BanQuan, CHO_BAN_QUAN} from '../hinh/canh/QuanNuoc';
import {CHO_QUAY, Quay} from '../hinh/canh/PhongKham';
import {Chan, GIUONG, GiuongSau} from '../hinh/canh/PhongNgu';
import {BanLam} from '../hinh/canh/VanPhong';
import {KhungHinh} from '../hinh/khung-hinh';
import {Nguoi, type NguoiProps} from '../hinh/nguoi/Nguoi';
import {FPS} from '../types';

type Gio = 'ngay' | 'dem';
export type XemCanhProps = {ten: TenCanh; gio?: Gio; boCuc?: 'thuong' | 'rong'; nguoi?: boolean};

// Chân và cỡ người của từng nơi; sau: mảnh che vẽ trước người, truoc: vẽ sau người.
type Cho = Pick<NguoiProps, 'x' | 'y' | 's' | 'ao'> & {sau?: (gio: Gio) => ReactNode; truoc?: (gio: Gio) => ReactNode};

const CHO: Record<TenCanh, Cho> = {
  'tron': {x: 960, y: 1010, s: 1.4},
  'phong-ngu': {x: GIUONG.x, y: 1000, s: 1.4, ao: 'doNgu',
    sau: (gio) => <GiuongSau {...GIUONG} gio={gio} />, truoc: (gio) => <Chan {...GIUONG} gio={gio} />},
  'phong-khach': {x: CHO_SOFA.x, y: 1000, s: 1.4, truoc: (gio) => <Sofa {...CHO_SOFA} gio={gio} />},
  'van-phong': {x: 960, y: 1000, s: 1.4, truoc: (gio) => <BanLam x={960} y={1016} gio={gio} />},
  'lop-hoc': {x: 1050, y: 1010, s: 1.4},
  'phong-kham': {x: CHO_QUAY.x, y: 1000, s: 1.4, truoc: (gio) => <Quay {...CHO_QUAY} gio={gio} />},
  'pho': {x: 760, y: 866, s: 1.2},
  'cong-vien': {x: 960, y: 1010, s: 1.4},
  'quan-nuoc': {x: CHO_BAN_QUAN.x, y: 1000, s: 1.4, truoc: (gio) => <BanQuan {...CHO_BAN_QUAN} gio={gio} />},
};

// boCuc: nhận vào nhưng chưa dùng, chưa bối cảnh nào có bố cục rộng.
// nguoi={false} chỉ bỏ người; mảnh che là đồ đạc của nơi đó nên vẫn vẽ.
export const XemCanh: React.FC<XemCanhProps> = ({ten, gio = 'ngay', nguoi = true}) => {
  const t = useCurrentFrame() / FPS;
  const Canh = BOI_CANH[ten];
  const {sau, truoc, ...cho} = CHO[ten];
  return (
    <KhungHinh>
      <Canh t={t} gio={gio} />
      {sau?.(gio)}
      {nguoi && <Nguoi vai="ban" t={t} {...cho} />}
      {truoc?.(gio)}
    </KhungHinh>
  );
};
