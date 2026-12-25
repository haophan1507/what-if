// Đăng ký hai bối cảnh để xem nền trống.
import type {ReactNode} from 'react';
import {Still} from 'remotion';
import {YOUTUBE} from '../../types';
import {BacThem} from './BacThem';
import {LopHoc} from './LopHoc';

const Khung = ({children}: {children: ReactNode}) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080}>{children}</svg>
);
const ThuBacThem = () => <Khung><BacThem /></Khung>;
const ThuLopHoc = () => <Khung><LopHoc /></Khung>;

export const DangKyCanh = () => (
  <>
    <Still id="ThuBacThem" component={ThuBacThem} {...YOUTUBE} />
    <Still id="ThuLopHoc" component={ThuLopHoc} {...YOUTUBE} />
  </>
);
