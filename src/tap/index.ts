// Dữ liệu cảnh của các tập. Mỗi tập một thư mục src/tap/<mã>/, xuất danh sách cảnh theo thứ tự.
// bia: các bản ảnh bìa của tập (không bắt buộc), mỗi bản thành một Still tên AnhBia-<mã>-<tên>.
// `node scripts/new-episode.mjs` tự thêm dòng import và mục trong TAP; đừng đổi dạng của hai chỗ đó.
import type {FC} from 'react';
import type {DinhNghiaCanh} from '../hoat-hinh/cau';
import {WI001} from './wi001';

export const TAP: Record<string, {canh: DinhNghiaCanh[]; bia?: Record<string, FC>}> = {wi001: WI001};
