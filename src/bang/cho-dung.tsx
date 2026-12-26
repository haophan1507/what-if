// Chỗ đứng của người và mảnh che ở từng bối cảnh, dùng chung cho BangCanh và XemCanh: gọi choCua(ten, boCuc).
// Số liệu lấy từ dia-diem.ts, ở đây chỉ khai mảnh che.
import type {ReactNode} from 'react';
import {DIA_DIEM, type DiaDiem} from '../hinh/canh/dia-diem.ts';
import type {TenCanh} from '../hinh/canh/ds-canh';
import type {BoCuc, Gio} from '../hinh/canh/gio.ts';
import {CHO_SOFA, Sofa} from '../hinh/canh/PhongKhach';
import {BanQuan, CHO_BAN_QUAN} from '../hinh/canh/QuanNuoc';
import {CHO_QUAY, Quay} from '../hinh/canh/PhongKham';
import {Chan, GIUONG, GiuongSau} from '../hinh/canh/PhongNgu';
import {BanLam} from '../hinh/canh/VanPhong';
import type {NguoiProps} from '../hinh/nguoi/Nguoi';

// Chân và cỡ người của từng nơi; sau: mảnh che vẽ trước người, truoc: vẽ sau người.
export type Cho = {nguoi: Pick<NguoiProps, 'x' | 'y' | 's' | 'ao'>; sau?: (gio: Gio) => ReactNode; truoc?: (gio: Gio) => ReactNode};

// Có mảnh che thì người đứng ở chỗ sau đồ (mục cuối của chan), không thì ở chỗ mặc định (mục đầu).
const cho = (ten: TenCanh, manh: Pick<Cho, 'sau' | 'truoc'> = {}): Cho => {
  const {chan, mau}: DiaDiem = DIA_DIEM[ten];
  const {y, s} = chan[manh.sau || manh.truoc ? chan.length - 1 : 0]!;
  return {nguoi: {x: mau.x, y, s, ao: mau.ao}, ...manh};
};

// Chỗ đứng ở bố cục thường.
export const CHO: Record<TenCanh, Cho> = {
  'tron': cho('tron'),
  'phong-ngu': cho('phong-ngu', {sau: (gio) => <GiuongSau {...GIUONG} gio={gio} />, truoc: (gio) => <Chan {...GIUONG} gio={gio} />}),
  'phong-khach': cho('phong-khach', {truoc: (gio) => <Sofa {...CHO_SOFA} gio={gio} />}),
  'van-phong': cho('van-phong', {truoc: (gio) => <BanLam x={DIA_DIEM['van-phong'].mau.x} y={1016} gio={gio} />}),
  'lop-hoc': cho('lop-hoc'),
  'phong-kham': cho('phong-kham', {truoc: (gio) => <Quay {...CHO_QUAY} gio={gio} />}),
  'pho': cho('pho'),
  'cong-vien': cho('cong-vien'),
  'quan-nuoc': cho('quan-nuoc', {truoc: (gio) => <BanQuan {...CHO_BAN_QUAN} gio={gio} />}),
};

/** Chỗ đứng và mảnh che theo bố cục. Bố cục rộng đã vẽ sẵn đồ đạc dồn về một bên nên không có mảnh che, người đứng ở chỗ mặc định. */
export const choCua = (ten: TenCanh, boCuc: BoCuc = 'thuong'): Cho => {
  if (boCuc === 'thuong') return CHO[ten];
  const {chan, mau, mauRong}: DiaDiem = DIA_DIEM[ten];
  const {y, s} = chan[0]!;
  return {nguoi: {x: (mauRong ?? mau).x, y, s, ao: mau.ao}};
};
