// Phần dùng chung của bốn bối cảnh phòng ngủ, văn phòng, phố, phòng khám.
import {YOUTUBE} from '../../types';
import {Hop} from '../co-so';
import {DU} from '../khung-hinh';
import type {BoCuc, Gio} from './gio.ts';

export type CanhProps = {t: number; gio?: Gio; boCuc?: BoCuc};

// Tạm, xóa ở Task 8
// Bối cảnh cũ chỉ có bảng màu ngày và đêm: hoàng hôn vẽ như ngày. boCuc thì chúng không đọc, rộng vẽ như thường.
export const gioCu = (gio: Gio = 'ngay'): Exclude<Gio, 'hoang-hon'> => (gio === 'dem' ? 'dem' : 'ngay');

export const TRAI = -DU;
export const PHAI = YOUTUBE.width + DU;
export const DINH = -DU;
export const DAY = YOUTUBE.height + DU;

// Dải ngang phủ hết bề rộng, kể cả phần vẽ dư hai bên.
export function Dai({y, den, mau}: {y: number; den: number; mau: string}) {
  return <Hop x={TRAI} y={y} w={PHAI - TRAI} h={den - y} mau={mau} />;
}
