import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {CHUONG1} from './chuong-1';

// Mỗi chương xong thì nhập danh sách cảnh của nó và nối vào đây: canh: [...CHUONG1, ...CHUONG2]
export const WI001: {canh: DinhNghiaCanh[]} = {canh: [...CHUONG1]};
