// Phần dùng chung của mọi bối cảnh: tham số, mép vẽ, dải ngang.
import {YOUTUBE} from '../../types';
import {Hop} from '../co-so';
import {DU} from '../khung-hinh';
import type {BoCuc, Gio} from './gio.ts';

export type CanhProps = {t: number; gio?: Gio; boCuc?: BoCuc};

export const TRAI = -DU;
export const PHAI = YOUTUBE.width + DU;
export const DINH = -DU;
export const DAY = YOUTUBE.height + DU;

// Dải ngang phủ hết bề rộng, kể cả phần vẽ dư hai bên.
export function Dai({y, den, mau}: {y: number; den: number; mau: string}) {
  return <Hop x={TRAI} y={y} w={PHAI - TRAI} h={den - y} mau={mau} />;
}
