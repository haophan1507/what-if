// Trạng thái mẫu của từng đạo cụ trên bảng duyệt; thêm một món vào ds-do.tsx thì thêm một mục ở đây.
// Tệp thuần (Node đọc thẳng): không JSX, không nhập tệp .tsx.
import {MAU} from '../mau.ts';

const TOI = '#2B3163';

// ten: nhãn dưới ô; s: cỡ; nen: màu nền ô. mon: mỗi món trong ô, tọa độ tính từ tâm ô, rồi tới tham số của món.
export type MauDo = {ten: string; s: number; nen?: string; mon: readonly ({x: number; y: number} & Record<string, unknown>)[]};

export const MAU_DO: Record<string, MauDo> = {
  'bien-bao': {ten: 'Biển báo', s: 0.4, mon: [{x: -20, y: 78}, {x: 142, y: 78, bongNguoi: 1}]},
  'to-lich': {ten: 'Tờ lịch lật', s: 0.6, mon: [{x: -90, y: 10, ngay: 4}, {x: 90, y: 10, ngay: 10.3}]},
  'bien-cam': {ten: 'Biển cấm', s: 0.74, mon: [{x: 0, y: 100}]},
  'so-ky-luc': {ten: 'Cuốn sổ có khóa', s: 0.43, mon: [{x: -14, y: 66, mo: 1}, {x: 114, y: 66, khoa: 1}]},
  'ban-do': {ten: 'Bản đồ thế giới', s: 0.36, mon: [{x: -56, y: -68}, {x: 56, y: 68, ghim: 1, kinh: 106, vi: 16, chu: 'VIỆT NAM'}]},
  'nui-lua': {ten: 'Núi lửa phun bọt', s: 0.56, mon: [{x: -90, y: 104, phun: 0.3}, {x: 90, y: 104, phun: 1}]},
  'goi': {ten: 'Gối', s: 0.52, mon: [{x: -88, y: -32, gach: 1}, {x: 88, y: -30, mat: 'buon', nhin: -1}, {x: 0, y: 128, mat: 'doNo'}]},
  'den-roi': {ten: 'Đèn rọi', s: 0.3, nen: TOI, mon: [{x: -90, y: 116, mo: 0.4}, {x: 90, y: 116, mo: 1}]},
  'dong-ho-bao-thuc': {ten: 'Đồng hồ báo thức', s: 0.62, mon: [{x: -84, y: 84, gio: 7, rung: 1}, {x: 80, y: 84, gio: 9, tayChan: true}]},
  'dong-ho-treo': {ten: 'Đồng hồ treo', s: 0.62, mon: [{x: -90, y: 0, gio: 0}, {x: 90, y: 0, gio: 3.5}]},
  'dong-ho-cat': {ten: 'Đồng hồ cát', s: 0.76, mon: [{x: -86, y: 114, day: 0.2}, {x: 86, y: 114, day: 0.85}]},
  'coc-ca-phe': {ten: 'Cốc cà phê', s: 0.9, mon: [{x: -160, y: 50, hoi: 0.3}, {x: 24, y: 50, hoi: 1}]},
  'chuong': {ten: 'Chuông, hạt cà phê bịt', s: 0.66, mon: [{x: -84, y: 90, rung: 1}, {x: 92, y: 90, rung: 1, bit: 1}]},
  'ly-nuoc': {ten: 'Ly nước', s: 1.1, mon: [{x: -70, y: 6, muc: 0.3}, {x: 70, y: 6, muc: 0.9}]},
  'kim-do': {ten: 'Kim đo', s: 0.53, mon: [{x: -89, y: 0}, {x: 89, y: 0, muc: 0.8, giaTri: '80%', nhan1: 'MỨC', nhan2: 'ĐÃ ĐẦY'}]},
  'nao': {ten: 'Bộ não', s: 0.5, mon: [{x: -92, y: -64, bat: 0}, {x: 92, y: -64, camXuc: 1}, {x: -14, y: 74, daoDien: true}]},
  'cong-tac': {ten: 'Công tắc', s: 0.95, mon: [{x: -88, y: 0, bat: 0}, {x: 88, y: 0, bat: 1}]},
  'xe-hoi': {ten: 'Xe hơi, thước dây', s: 0.3, mon: [{x: 0, y: -28}, {x: 72, y: 104, thuoc: 420, chu: '50 M'}]},
  'bieu-do': {ten: 'Biểu đồ', s: 0.28, mon: [{x: 0, y: -8}, {x: 0, y: 134, muc: 1, nhan: 'NHIỆT ĐỘ', chu: 'ĐỈNH', diem: [[0, 0.2], [0.4, 0.9], [0.7, 0.3], [1, 0.6]]}]},
  'khoai': {ten: 'Khoai tây', s: 0.8, mon: [{x: -78, y: 112}, {x: 82, y: -20, kieu: 'mieng'}, {x: 82, y: 104, kieu: 'mieng', can: 1}]},
  'dien-thoai': {ten: 'Điện thoại', s: 0.5, mon: [{x: -92, y: 0, trong: 4}, {x: 92, y: 0, truot: 0.5, rung: 1}]},
  'may-in': {ten: 'Máy in', s: 0.5, mon: [{x: -92, y: 80}, {x: 92, y: 80, loi: 1, giay: 1}]},
  'vuong-mien': {ten: 'Vương miện', s: 0.6, mon: [{x: -88, y: 60}, {x: 88, y: 60, nay: 0.6}]},
  'tivi': {ten: 'Tivi cũ', s: 0.47, mon: [{x: -90, y: 90, bat: 1, nhieu: 0.8}, {x: 90, y: 90, bat: 0}]},
  'ghe': {ten: 'Ghế', s: 0.5, mon: [{x: -112, y: 118, buoc: 0.4}, {x: -14, y: 118, huytSao: true}, {x: 112, y: 118, kieu: 'daoDien'}]},
  'chau-cay': {ten: 'Chậu cây', s: 0.66, mon: [{x: -92, y: 112}, {x: 60, y: 112, lac: 1}]},
  'thanh-tien-do': {ten: 'Thanh tiến độ', s: 0.38, mon: [{x: 0, y: -56}, {x: 0, y: 56, so: 4.5, tong: 7, nhan: 'ĐÃ ĐI', donVi: 'NGÀY'}]},
  'ban-tay-lon': {ten: 'Bàn tay lớn', s: 0.36, mon: [{x: -98, y: 96, mo: 0}, {x: 78, y: 96, mo: 1}]},
  'mat-troi': {ten: 'Mặt trời mọc', s: 0.38, mon: [{x: -90, y: 90, cao: 0.5}, {x: 90, y: 90, cao: 1}]},
  'canh-cua': {ten: 'Cánh cửa', s: 0.42, mon: [{x: -88, y: 132, mo: 0}, {x: 88, y: 132, mo: 0.7}]},
  'anh-kho-chiu': {ten: 'Ảnh khó chịu', s: 0.46, mon: [{x: 0, y: -70, xoe: 1}, {x: 0, y: 74, xoe: 0}]},
  'bong-la': {ten: 'Bóng lạ', s: 0.48, mon: [{x: 0, y: 134}]},
  'dau-cat': {ten: 'Đầu cắt lớp', s: 0.28, mon: [{x: -84, y: 110, mi: 0}, {x: 92, y: 110, mi: 0.7}]},
  'dong-ho-bam-gio': {ten: 'Đồng hồ bấm giờ', s: 0.52, mon: [{x: -90, y: 14, gio: 0, bam: 1}, {x: 90, y: 14, gio: 17}]},
  'luoi-that-nut': {ten: 'Lưỡi thắt nút', s: 0.68, mon: [{x: -140, y: 128}]},
  'bang-den': {ten: 'Bảng đen', s: 0.34, mon: [{x: -40, y: -58}, {x: 40, y: 62, chu: 'BÀI HỌC'}]},
  'ban-hoc': {ten: 'Bàn học', s: 0.8, mon: [{x: 0, y: 120}]},
  'ghe-da': {ten: 'Ghế đá', s: 0.66, mon: [{x: 0, y: 110}]},
  'cay': {ten: 'Cây', s: 0.38, mon: [{x: -90, y: 128}, {x: 90, y: 128, lac: 1}]},
  'mui-ten': {ten: 'Mũi tên', s: 0.7, mon: [{x: -120, y: -70}, {x: -120, y: 20, ve: 0.5, mau: MAU.doTuoi}, {x: 60, y: 110, xoay: -0.9, dai: 160, mau: MAU.ngoc}]},
  'dau-hoi': {ten: 'Dấu hỏi', s: 0.7, mon: [{x: -88, y: 20}, {x: 88, y: 20, nay: 0.5, mau: MAU.ngoc}]},
  'dau-tich': {ten: 'Dấu tích, dấu chéo', s: 0.62, mon: [{x: -88, y: -62}, {x: 88, y: -62, kieu: 'cheo'}, {x: -88, y: 74, ve: 0.5}, {x: 88, y: 74, kieu: 'cheo', ve: 0.6}]},
  'may-tinh': {ten: 'Máy tính', s: 0.52, mon: [{x: -90, y: 60}, {x: 90, y: 60, bat: 0}]},
  'tap-ho-so': {ten: 'Tập hồ sơ', s: 0.52, mon: [{x: -90, y: 110}, {x: 90, y: 110, cao: 6}]},
  'ong-nghe': {ten: 'Ống nghe', s: 0.74, mon: [{x: 0, y: 14}]},
  'lo-thuoc': {ten: 'Lọ thuốc', s: 0.9, mon: [{x: -80, y: 100}, {x: 80, y: 100, chu: 'VITAMIN'}]},
  'den-giao-thong': {ten: 'Đèn giao thông', s: 0.5, mon: [{x: -110, y: 128}, {x: 0, y: 128, den: 'vang'}, {x: 110, y: 128, den: 'xanh'}]},
  'ao-choang': {ten: 'Áo choàng', s: 0.5, mon: [{x: -80, y: 134}, {x: 100, y: 134, bay: 1}]},
  // Gốc của sóng là góc trái trên khung hình: thu khung 1920 × 1080 cho cao bằng ô.
  'song-dang': {ten: 'Sóng dâng', s: 0.2667, mon: [{x: -256, y: -144, muc: 0.5}]},
  'tu-lanh': {ten: 'Tủ lạnh', s: 0.36, mon: [{x: -112, y: 130, mo: 0}, {x: 8, y: 130, mo: 1}]},
  'bong-bau-duc': {ten: 'Bóng bầu dục', s: 1, mon: [{x: -85, y: 0}, {x: 90, y: 0, xoay: -0.7}]},
};
