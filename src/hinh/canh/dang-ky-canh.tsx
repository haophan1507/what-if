// Đăng ký hai bối cảnh để xem nền trống.
import {Still} from 'remotion';
import {YOUTUBE} from '../../types';
import {KhungHinh} from '../khung-hinh';
import {BacThem} from './BacThem';
import {LopHoc} from './LopHoc';

const ThuBacThem = () => <KhungHinh><BacThem /></KhungHinh>;
const ThuLopHoc = () => <KhungHinh><LopHoc t={0} /></KhungHinh>;

export const DangKyCanh = () => (
  <>
    <Still id="ThuBacThem" component={ThuBacThem} {...YOUTUBE} />
    <Still id="ThuLopHoc" component={ThuLopHoc} {...YOUTUBE} />
  </>
);
