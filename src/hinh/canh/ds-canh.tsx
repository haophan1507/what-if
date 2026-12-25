// Danh mục bối cảnh. Thêm một bối cảnh là thêm một dòng vào DS.
import type {FC} from 'react';
import {YOUTUBE} from '../../types';
import {Hop} from '../co-so';
import {DU} from '../khung-hinh';
import {MAU} from '../mau';
import {LopHoc} from './LopHoc';
import {Pho} from './Pho';
import {PhongKham} from './PhongKham';
import {PhongNgu} from './PhongNgu';
import {VanPhong} from './VanPhong';

// t: giây. mau: chỉ 'tron' dùng. 'lop-hoc' chỉ có ban ngày nên bỏ qua gio.
export type BoiCanhProps = {t: number; gio?: 'ngay' | 'dem'; mau?: string};

const Tron: FC<BoiCanhProps> = ({mau = MAU.kem}) => (
  <Hop x={-DU} y={-DU} w={YOUTUBE.width + 2 * DU} h={YOUTUBE.height + 2 * DU} mau={mau} />
);

// Chú thích cuối mỗi dòng là dữ liệu của danh mục: "Gói: <gói trong ../goi.ts, hoặc chung>. Chân: …".
// Bậc thềm (BacThem.tsx) chuyển nguyên từ mẫu, chỉ xem nội bộ ở bảng duyệt, không nằm trong danh mục này.
const DS = {
  'tron': Tron, // Gói: chung. Chân: tùy cảnh. Nền một màu, khai thêm mau.
  'phong-ngu': PhongNgu, // Gói: nha. Chân: 1010; sau giường 1000. Chữ: tường trái, x 0–650.
  'van-phong': VanPhong, // Gói: van-phong. Chân: 1010; sau bàn 1000. Chữ: tường trái, x 0–1080, y 0–530.
  'lop-hoc': () => <LopHoc />, // Gói: truong-hoc. Chân: 1010. Chỉ ban ngày.
  'phong-kham': PhongKham, // Gói: phong-kham. Chân: 1010; sau quầy 1000. Chữ: tường trái, x 0–800, y 0–340.
  'pho': Pho, // Gói: pho. Chân: vỉa hè 866 với cỡ 1,2; lòng đường 1010 với cỡ 1,4. Chữ: trời giữa, x 480–1080, y 0–480.
} satisfies Record<string, FC<BoiCanhProps>>;

export type TenCanh = keyof typeof DS;
export const BOI_CANH: Record<TenCanh, FC<BoiCanhProps>> = DS;
