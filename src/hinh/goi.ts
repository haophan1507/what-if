// Hai lớp của kho hình. Lớp chung dùng ở mọi cảnh; mỗi gói địa điểm gom bối cảnh, mảnh che, đạo cụ và tiếng của một nơi.
// Lệnh danh mục (scripts/lib/danh-muc.mjs) đọc tệp này: giữ mỗi gói trên một dòng dạng 'tên': 'thời đại',

/** Nhóm đạo cụ của lớp chung; tệp đạo cụ là src/hinh/do/do-<nhóm>.tsx. */
export const NHOM_CHUNG = ['ky-hieu', 'so-lieu', 'thoi-gian', 'co-the', 'minh-hoa'] as const;

export type ThoiDai = 'hien-dai' | 'co' | 'tuong-lai';

/** Gói địa điểm và thời đại của nó. Thêm một nơi mới là thêm một dòng ở đây, rồi thêm bối cảnh và tệp do-<gói>.tsx. */
export const GOI = {
  'nha': 'hien-dai',
  'van-phong': 'hien-dai',
  'truong-hoc': 'hien-dai',
  'phong-kham': 'hien-dai',
  'pho': 'hien-dai',
  'cong-vien': 'hien-dai',
  'quan-nuoc': 'hien-dai',
} as const satisfies Record<string, ThoiDai>;

export type TenGoi = keyof typeof GOI;
