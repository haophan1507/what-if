import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {Canh1, Canh2, Canh3, Canh4, Canh5, Canh6, Canh7} from './chuong-1';
import {CHUONG2} from './chuong-2';

export const WI001: {canh: DinhNghiaCanh[]} = {
  canh: [
    {id: 1, ten: 'Phố đêm, Randy và biển báo', neo: 'Ba giờ sáng', C: Canh1},
    {id: 2, ten: 'Đổi chỗ cho bạn, cấm làm thử', neo: 'Bây giờ, thử đặt', C: Canh2},
    {id: 3, ten: 'Hội thi khoa học', neo: 'Cậu học sinh ấy', C: Canh3},
    {id: 4, ten: 'Ngày đầu, adenosin, cà phê', neo: 'Đồng hồ bắt đầu chạy', C: Canh4},
    {id: 5, ten: 'Đêm đầu và mốc 24 giờ', neo: 'Đến nửa đêm', C: Canh5},
    {id: 6, ten: 'Chạm đáy, tỉnh giả, tâm trạng', neo: 'Khoảng chín giờ sáng', C: Canh6},
    {id: 7, ten: 'Đôi mắt, mốc 48 giờ, kết', neo: 'Tiếp theo là đôi mắt', C: Canh7},
    ...CHUONG2,
  ],
};
