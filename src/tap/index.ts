// Dữ liệu cảnh của các tập. Mỗi tập một thư mục src/tap/<mã>/, xuất danh sách cảnh theo thứ tự.
import type {DinhNghiaCanh} from '../hoat-hinh/cau';
import {WI001} from './wi001';

export const TAP: Record<string, {canh: DinhNghiaCanh[]}> = {wi001: WI001};
