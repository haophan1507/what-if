// Khung người chung, chuyển từ person() trong tham-khao/explainer-video/demo/index.html.
// Hệ người: gốc ở tâm đầu, vai (±51, 105), cạp quần 246, mặt đất 494.
import type {FC, ReactNode} from 'react';
import {Nhom} from '../co-so';
import {Ao} from './Ao';
import {Chan} from './Chan';
import type {May, Tay} from './kieu';
import {Mat, TocSau} from './Mat';
import {BanTay, TayAo} from './Tay';
import {DOAN, type KieuAo, type TenVai, type Vai} from './vai';

export const DAU_DEN_DAT = 494;   // từ tâm đầu xuống mặt đất, trong hệ người

export type NguoiProps = {
  vai: TenVai; x: number; y: number; s?: number; t: number;   // (x, y): điểm giữa hai bàn chân trên khung hình; t: giây
  nhin?: -1 | 1;
  quay?: number;                                              // độ xoay mặt, từ -1 đến 1: 1 là bình thường; nhỏ hơn thì mắt, mũi, miệng trượt về phía gáy
  ngaDau?: number; nghieng?: number; goi?: number;
  tayT?: Tay; tayP?: Tay; banTay?: number;
  chiHuong?: 1 | -1;                                          // ngón của tay dáng 'chi' trỏ sang phải (1) hay sang trái (-1) màn hình
  noi?: boolean; mo?: number;                                 // mo: độ mở miệng 0..1 khi nói; bỏ trống thì miệng tự mấp máy
  cuoi?: boolean; may?: May; nuaNguoi?: boolean;
  ao?: KieuAo;                                                // đè kiểu áo của vai
  doCam?: ReactNode;                                          // vẽ giữa lớp tay áo và lớp bàn tay
};

export const Nguoi: FC<NguoiProps> = ({
  vai: ten, x, y, s = 1, t, nhin = 1, quay = 1, ngaDau = 0, nghieng = 0, goi = 0,
  tayT = {x: -71, y: 257}, tayP = {x: 71, y: 257}, banTay = 32, chiHuong = 1,
  noi = false, mo, cuoi = false, may = 'thuong', nuaNguoi = false, ao, doCam,
}) => {
  const vai: Vai = DOAN[ten];
  const kieuAo = ao ?? vai.kieuAo;
  const tho = Math.sin(3 * t + vai.pha) * 1.9;
  return (
    <Nhom x={x} y={y - DAU_DEN_DAT * s} s={s}>
      {!nuaNguoi && <Chan vai={vai} kieuAo={kieuAo} goi={goi} />}
      <Nhom x={241 * Math.sin(nghieng)} y={tho + 241 * (1 - Math.cos(nghieng))} xoay={nghieng}>
        <TocSau vai={vai} />
        <Ao vai={vai} kieuAo={kieuAo} />
        <Mat vai={vai} t={t} nhin={nhin} quay={quay} ngaDau={ngaDau} noi={noi} mo={mo} cuoi={cuoi} may={may} />
        <TayAo vai={vai} kieuAo={kieuAo} ben={-1} tay={tayT} />
        <TayAo vai={vai} kieuAo={kieuAo} ben={1} tay={tayP} />
        {doCam}
        <BanTay vai={vai} ben={-1} tay={tayT} r={banTay} chiHuong={chiHuong} />
        <BanTay vai={vai} ben={1} tay={tayP} r={banTay} chiHuong={chiHuong} />
      </Nhom>
    </Nhom>
  );
};
