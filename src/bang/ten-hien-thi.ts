// Tên tiếng Việt của địa điểm, gói và nhóm đạo cụ, cho chữ trên bảng duyệt (trong mã và tên tệp thì không dấu).
// Thiếu một mục thì typecheck báo. Tệp thuần (Node đọc thẳng): không JSX.
import type {TenCanh} from '../hinh/canh/ds-canh';
import type {NhomDo} from '../hinh/do/ds-do';
import type {TenGoi} from '../hinh/goi.ts';

export const TEN_CANH: Record<TenCanh, string> = {
  'tron': 'Nền một màu', 'phong-ngu': 'Phòng ngủ', 'phong-khach': 'Phòng khách', 'van-phong': 'Văn phòng', 'lop-hoc': 'Lớp học',
  'phong-kham': 'Phòng khám', 'pho': 'Phố', 'cong-vien': 'Công viên', 'quan-nuoc': 'Quán nước',
};

export const TEN_GOI: Record<TenGoi | 'chung', string> = {
  'chung': 'Dùng chung', 'nha': 'Nhà', 'van-phong': 'Văn phòng', 'truong-hoc': 'Trường học', 'phong-kham': 'Phòng khám',
  'pho': 'Phố', 'cong-vien': 'Công viên', 'quan-nuoc': 'Quán nước',
};

export const TEN_NHOM: Record<NhomDo, string> = {
  'ky-hieu': 'Ký hiệu', 'so-lieu': 'Số liệu', 'thoi-gian': 'Thời gian', 'co-the': 'Cơ thể', 'minh-hoa': 'Minh họa',
  'nha': TEN_GOI['nha'], 'van-phong': TEN_GOI['van-phong'], 'truong-hoc': TEN_GOI['truong-hoc'], 'phong-kham': TEN_GOI['phong-kham'],
  'pho': TEN_GOI['pho'], 'cong-vien': TEN_GOI['cong-vien'], 'quan-nuoc': TEN_GOI['quan-nuoc'],
};
