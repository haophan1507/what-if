import type {FC} from 'react';
import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {BIA} from './anh-bia';
import {CHUONG1} from './chuong-1';
import {CHUONG2} from './chuong-2';

// Mỗi chương xong thì nhập danh sách cảnh của nó và nối vào đây: canh: [...CHUONG1, ...CHUONG2]
export const WI001: {canh: DinhNghiaCanh[]; bia: Record<string, FC>} = {canh: [...CHUONG1, ...CHUONG2], bia: BIA};
