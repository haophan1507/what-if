import type {FC} from 'react';
import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {BIA} from './anh-bia';
import {CHUONG1} from './chuong-1';
import {CHUONG2} from './chuong-2';
import {CHUONG3} from './chuong-3';
import {CHUONG4} from './chuong-4';
import {CHUONG5} from './chuong-5';

// Mỗi chương xong thì nhập danh sách cảnh của nó và nối vào đây: canh: [...CHUONG1, ...CHUONG2, ...CHUONG3, ...CHUONG4, ...CHUONG5]
export const WI001: {canh: DinhNghiaCanh[]; bia: Record<string, FC>} = {canh: [...CHUONG1, ...CHUONG2, ...CHUONG3, ...CHUONG4, ...CHUONG5], bia: BIA};
