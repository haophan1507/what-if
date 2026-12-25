// Danh mục đạo cụ chương 1. Thêm một món là thêm một dòng vào DS.
import type {FC} from 'react';
import {Chuong, CocCaPhe, Khoai, LyNuoc} from './do-an-uong';
import {BanTayLon, BongLa, CanhCua, MatTroi, SongBuonNgu} from './do-canh-lon';
import {DongHoBamGio, DongHoBaoThuc, DongHoCat, DongHoTreo} from './do-dong-ho';
import {AoChoang, BongBauDuc, ChauCay, CongTac, Ghe, Goi, Tivi, TuLanh} from './do-gia-dung';
import {Nao, NuiLua} from './do-khoa-hoc';
import {AnhKhoChiu, DauCat, LuoiThatNut} from './do-minh-hoa';
import {BienBao, BienCam, DenRoi, XeHoi} from './do-pho';
import {BanDoMy, BieuDo, KimDo, SoKyLuc, ThanhTienDo, ToLich} from './do-so-lieu';

const DS = {
  'bien-bao': BienBao,
  'to-lich': ToLich,
  'bien-cam': BienCam,
  'so-ky-luc': SoKyLuc,
  'ban-do-my': BanDoMy,
  'nui-lua': NuiLua,
  'goi': Goi,
  'den-roi': DenRoi,
  'dong-ho-bao-thuc': DongHoBaoThuc,
  'dong-ho-treo': DongHoTreo,
  'dong-ho-cat': DongHoCat,
  'coc-ca-phe': CocCaPhe,
  'chuong': Chuong,
  'ly-nuoc': LyNuoc,
  'kim-do': KimDo,
  'nao': Nao,
  'cong-tac': CongTac,
  'tu-lanh': TuLanh,
  'bong-bau-duc': BongBauDuc,
  'xe-hoi': XeHoi,
  'bieu-do': BieuDo,
  'ao-choang': AoChoang,
  'khoai': Khoai,
  'tivi': Tivi,
  'ghe': Ghe,
  'chau-cay': ChauCay,
  'thanh-tien-do': ThanhTienDo,
  'ban-tay-lon': BanTayLon,
  'song-buon-ngu': SongBuonNgu,
  'mat-troi': MatTroi,
  'canh-cua': CanhCua,
  'anh-kho-chiu': AnhKhoChiu,
  'bong-la': BongLa,
  'dau-cat': DauCat,
  'dong-ho-bam-gio': DongHoBamGio,
  'luoi-that-nut': LuoiThatNut,
};

export type TenDo = keyof typeof DS;

// Kiểu chung cho mọi món nên tham số riêng không được soát kiểu ở đây; cần soát thì nhập thẳng component.
export const DO = DS as unknown as Record<TenDo, FC<{x: number; y: number; s?: number; t: number} & Record<string, unknown>>>;
