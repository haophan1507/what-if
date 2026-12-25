// Danh mục đạo cụ. Thêm một món là thêm một dòng vào DS. Nhóm của món là tên tệp chứa nó: do-<nhóm>.tsx,
// với <nhóm> là một nhóm chung hoặc một gói địa điểm khai trong ../goi.ts.
import type {FC} from 'react';
import {BanTayLon, DauCat, LuoiThatNut, Nao} from './do-co-the';
import {BienCam, DauHoi, DauTich, MuiTen} from './do-ky-hieu';
import {Cay, GheDa} from './do-cong-vien';
import {AnhKhoChiu, AoChoang, BongLa, CanhCua, DenRoi, MatTroi, NuiLua, SongDang} from './do-minh-hoa';
import {BongBauDuc, ChauCay, CongTac, Ghe, Goi, Tivi, TuLanh} from './do-nha';
import {LoThuoc, OngNghe} from './do-phong-kham';
import {BienBao, DenGiaoThong, XeHoi} from './do-pho';
import {Chuong, CocCaPhe, Khoai, LyNuoc} from './do-quan-nuoc';
import {BanDo, BieuDo, KimDo, SoKyLuc, ThanhTienDo, ToLich} from './do-so-lieu';
import {BanHoc, BangDen} from './do-truong-hoc';
import {MayTinh, TapHoSo} from './do-van-phong';
import {DongHoBamGio, DongHoBaoThuc, DongHoCat, DongHoTreo} from './do-thoi-gian';

const DS = {
  'bien-bao': BienBao,
  'to-lich': ToLich,
  'bien-cam': BienCam,
  'so-ky-luc': SoKyLuc,
  'ban-do': BanDo,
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
  'bang-den': BangDen,
  'ban-hoc': BanHoc,
  'ghe-da': GheDa,
  'cay': Cay,
  'mui-ten': MuiTen,
  'dau-hoi': DauHoi,
  'dau-tich': DauTich,
  'may-tinh': MayTinh,
  'tap-ho-so': TapHoSo,
  'ong-nghe': OngNghe,
  'lo-thuoc': LoThuoc,
  'den-giao-thong': DenGiaoThong,
  'bieu-do': BieuDo,
  'ao-choang': AoChoang,
  'khoai': Khoai,
  'tivi': Tivi,
  'ghe': Ghe,
  'chau-cay': ChauCay,
  'thanh-tien-do': ThanhTienDo,
  'ban-tay-lon': BanTayLon,
  'song-dang': SongDang,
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
