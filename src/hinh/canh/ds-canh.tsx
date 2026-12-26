// Danh mục bối cảnh. Thêm một bối cảnh là thêm một dòng vào DS và một mục trong dia-diem.ts (số liệu của nơi đó).
import type {FC} from 'react';
import {YOUTUBE} from '../../types';
import {Hop} from '../co-so';
import {DU} from '../khung-hinh';
import {MAU} from '../mau';
import {CongVien} from './CongVien';
import type {CanhProps} from './dai';
import type {DIA_DIEM} from './dia-diem.ts';
import {LopHoc} from './LopHoc';
import {PhongKhach} from './PhongKhach';
import {QuanNuoc} from './QuanNuoc';
import {Pho} from './Pho';
import {PhongKham} from './PhongKham';
import {PhongNgu} from './PhongNgu';
import {VanPhong} from './VanPhong';

// t: giây. mau: chỉ 'tron' dùng.
export type BoiCanhProps = CanhProps & {mau?: string};

const Tron: FC<BoiCanhProps> = ({mau = MAU.kem}) => (
  <Hop x={-DU} y={-DU} w={YOUTUBE.width + 2 * DU} h={YOUTUBE.height + 2 * DU} mau={mau} />
);

const DS = {
  'tron': Tron,
  'phong-ngu': PhongNgu,
  'phong-khach': PhongKhach,
  'van-phong': VanPhong,
  'lop-hoc': LopHoc,
  'phong-kham': PhongKham,
  'pho': Pho,
  'cong-vien': CongVien,
  'quan-nuoc': QuanNuoc,
} satisfies Record<keyof typeof DIA_DIEM, FC<BoiCanhProps>>;

export type TenCanh = keyof typeof DS;
export const BOI_CANH: Record<TenCanh, FC<BoiCanhProps>> = DS;
