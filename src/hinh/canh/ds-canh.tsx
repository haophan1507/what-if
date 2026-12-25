// Danh mục bối cảnh. Thêm một bối cảnh là thêm một dòng vào DS.
import type {FC} from 'react';
import {YOUTUBE} from '../../types';
import {Hop} from '../co-so';
import {DU} from '../khung-hinh';
import {MAU} from '../mau';
import {BacThem} from './BacThem';
import {LopHoc} from './LopHoc';
import {Pho} from './Pho';
import {PhongKham} from './PhongKham';
import {PhongNgu} from './PhongNgu';
import {VanPhong} from './VanPhong';

// t: giây. mau: chỉ 'tron' dùng. 'bac-them', 'lop-hoc' chỉ có ban ngày nên bỏ qua gio.
export type BoiCanhProps = {t: number; gio?: 'ngay' | 'dem'; mau?: string};

const Tron: FC<BoiCanhProps> = ({mau = MAU.kem}) => (
  <Hop x={-DU} y={-DU} w={YOUTUBE.width + 2 * DU} h={YOUTUBE.height + 2 * DU} mau={mau} />
);

const DS = {
  'bac-them': () => <BacThem />,
  'lop-hoc': () => <LopHoc />,
  'tron': Tron,
  'phong-ngu': PhongNgu,
  'van-phong': VanPhong,
  'pho': Pho,
  'phong-kham': PhongKham,
} satisfies Record<string, FC<BoiCanhProps>>;

export type TenCanh = keyof typeof DS;
export const BOI_CANH: Record<TenCanh, FC<BoiCanhProps>> = DS;
