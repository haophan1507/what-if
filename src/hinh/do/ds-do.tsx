// Danh mục đạo cụ. Thêm một món là thêm một dòng vào DS. Nhóm của món là tên tệp chứa nó: do-<nhóm>.tsx,
// với <nhóm> là một nhóm chung hoặc một gói địa điểm khai trong ../goi.ts.
import type {FC} from 'react';
import {NHOM_CHUNG, type TenGoi} from '../goi.ts';
import * as tepCoThe from './do-co-the';
import * as tepCongVien from './do-cong-vien';
import * as tepKyHieu from './do-ky-hieu';
import * as tepMinhHoa from './do-minh-hoa';
import * as tepNha from './do-nha';
import * as tepPho from './do-pho';
import * as tepPhongKham from './do-phong-kham';
import * as tepQuanNuoc from './do-quan-nuoc';
import * as tepSoLieu from './do-so-lieu';
import * as tepThoiGian from './do-thoi-gian';
import * as tepTruongHoc from './do-truong-hoc';
import * as tepVanPhong from './do-van-phong';
import {BanTayLon, DauCat, LuoiThatNut, Nao} from './do-co-the';
import {BienCam, DauHoi, DauTich, MuiTen, VuongMien} from './do-ky-hieu';
import {Cay, GheDa} from './do-cong-vien';
import {AnhKhoChiu, AoChoang, BongLa, CanhCua, ConTrau, DenRoi, MatTroi, MayCay, NuiLua, SongDang} from './do-minh-hoa';
import {BongBauDuc, ChauCay, CongTac, Ghe, Goi, Tivi, TuLanh} from './do-nha';
import {LoThuoc, OngNghe} from './do-phong-kham';
import {BienBao, DenGiaoThong, ToBao, XeHoi} from './do-pho';
import {Chuong, CocCaPhe, Khoai, LyNuoc} from './do-quan-nuoc';
import {BanDo, BieuDo, KimDo, SoKyLuc, ThanhTienDo, ToLich} from './do-so-lieu';
import {BanHoc, BangDen, CuonSach} from './do-truong-hoc';
import {DienThoai, MayGhiAm, MayIn, MayTinh, TapHoSo} from './do-van-phong';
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
  'cuon-sach': CuonSach,
  'may-ghi-am': MayGhiAm,
  'to-bao': ToBao,
  'ghe-da': GheDa,
  'cay': Cay,
  'mui-ten': MuiTen,
  'dau-hoi': DauHoi,
  'dau-tich': DauTich,
  'may-tinh': MayTinh,
  'dien-thoai': DienThoai,
  'may-in': MayIn,
  'vuong-mien': VuongMien,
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
  'con-trau': ConTrau,
  'may-cay': MayCay,
  'dau-cat': DauCat,
  'dong-ho-bam-gio': DongHoBamGio,
  'luoi-that-nut': LuoiThatNut,
};

export type TenDo = keyof typeof DS;

// Kiểu chung cho mọi món nên tham số riêng không được soát kiểu ở đây; cần soát thì nhập thẳng component.
export const DO = DS as unknown as Record<TenDo, FC<{x: number; y: number; s?: number; t: number} & Record<string, unknown>>>;

export type NhomDo = (typeof NHOM_CHUNG)[number] | TenGoi;

// Mỗi nhóm một tệp. Thêm gói vào goi.ts mà chưa khai tệp ở đây thì typecheck báo thiếu.
const TEP_NHOM: Record<NhomDo, object> = {
  'ky-hieu': tepKyHieu, 'so-lieu': tepSoLieu, 'thoi-gian': tepThoiGian, 'co-the': tepCoThe, 'minh-hoa': tepMinhHoa,
  'nha': tepNha, 'van-phong': tepVanPhong, 'truong-hoc': tepTruongHoc, 'phong-kham': tepPhongKham,
  'pho': tepPho, 'cong-vien': tepCongVien, 'quan-nuoc': tepQuanNuoc,
};

/** Nhóm của từng món: tên tệp do-<nhóm>.tsx chứa nó. */
export const NHOM_DO = Object.fromEntries(Object.entries(DS).map(([ten, mon]) => {
  const nhom = Object.entries(TEP_NHOM).find(([, tep]) => Object.values(tep).includes(mon));
  if (!nhom) throw new Error(`Đạo cụ "${ten}" không nằm trong tệp do-<nhóm>.tsx nào đã khai ở TEP_NHOM`);
  return [ten, nhom[0]];
})) as Record<TenDo, NhomDo>;
