// Chỗ đứng của người ở từng bối cảnh, dùng chung cho BangCanh và XemCanh.
import type {ReactNode} from 'react';
import type {TenCanh} from '../hinh/canh/ds-canh';
import {CHO_SOFA, Sofa} from '../hinh/canh/PhongKhach';
import {BanQuan, CHO_BAN_QUAN} from '../hinh/canh/QuanNuoc';
import {CHO_QUAY, Quay} from '../hinh/canh/PhongKham';
import {Chan, GIUONG, GiuongSau} from '../hinh/canh/PhongNgu';
import {BanLam} from '../hinh/canh/VanPhong';
import type {NguoiProps} from '../hinh/nguoi/Nguoi';

export type Gio = 'ngay' | 'dem';

// Chân và cỡ người của từng nơi; sau: mảnh che vẽ trước người, truoc: vẽ sau người.
export type Cho = {nguoi: Pick<NguoiProps, 'x' | 'y' | 's' | 'ao'>; sau?: (gio: Gio) => ReactNode; truoc?: (gio: Gio) => ReactNode};

export const CHO: Record<TenCanh, Cho> = {
  'tron': {nguoi: {x: 960, y: 1010, s: 1.4}},
  'phong-ngu': {nguoi: {x: GIUONG.x, y: 1000, s: 1.4, ao: 'doNgu'},
    sau: (gio) => <GiuongSau {...GIUONG} gio={gio} />, truoc: (gio) => <Chan {...GIUONG} gio={gio} />},
  'phong-khach': {nguoi: {x: CHO_SOFA.x, y: 1000, s: 1.4}, truoc: (gio) => <Sofa {...CHO_SOFA} gio={gio} />},
  'van-phong': {nguoi: {x: 960, y: 1000, s: 1.4}, truoc: (gio) => <BanLam x={960} y={1016} gio={gio} />},
  'lop-hoc': {nguoi: {x: 1050, y: 1010, s: 1.4}},
  'phong-kham': {nguoi: {x: CHO_QUAY.x, y: 1000, s: 1.4}, truoc: (gio) => <Quay {...CHO_QUAY} gio={gio} />},
  'pho': {nguoi: {x: 760, y: 866, s: 1.2}},
  'cong-vien': {nguoi: {x: 960, y: 1010, s: 1.4}},
  'quan-nuoc': {nguoi: {x: CHO_BAN_QUAN.x, y: 1000, s: 1.4}, truoc: (gio) => <BanQuan {...CHO_BAN_QUAN} gio={gio} />},
};
