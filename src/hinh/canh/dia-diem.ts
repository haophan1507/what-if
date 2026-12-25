// Số liệu của từng địa điểm: gói, giờ, bố cục, chỗ đặt chân, vùng chữ. Mã vẽ, lệnh danh mục và bảng duyệt cùng đọc tệp này.
// Thêm một nơi: khai một mục ở đây và một dòng trong DS của ds-canh.tsx.
// Tệp thuần (Node đọc thẳng): không JSX, không nhập tệp .tsx.
// Bậc thềm (BacThem.tsx) chuyển nguyên từ mẫu, chỉ xem nội bộ ở bảng duyệt, không khai ở đây.
import type {TenGoi} from '../goi.ts';
import type {KieuAo} from '../nguoi/vai.ts';
import {CAC_GIO, type BoCuc, type Gio} from './gio.ts';

export type VungChu = {x: [number, number]; y: [number, number]; ta: string};   // ta: "tường trái", "trời giữa"…
export type ChoDung = {y: number; s: number; ta?: string};                        // ta: "vỉa hè", "sau quầy"…
export type DiaDiem = {
  goi: TenGoi | 'chung';
  gio: readonly Gio[];                       // các giờ có; nơi kín chỉ ['ngay', 'dem']
  boCuc: readonly BoCuc[];
  chan: readonly ChoDung[];                  // mục đầu là mặc định; nơi có mảnh che thì mục CUỐI là chỗ đứng sau mảnh che
  chu: Partial<Record<BoCuc, VungChu>>;      // phải có cho mọi bố cục đã khai (trừ 'tron': cả khung trống)
  mauChu?: Partial<Record<Gio, 'muc' | 'trang'>>;   // bỏ trống: ngay và hoang-hon là 'muc', dem là 'trang'
  // mau.x: chỗ người đứng ở bảng duyệt. Với nơi có mảnh che, đó cũng là vị trí đồ đạc trong cảnh thật
  // (GIUONG, CHO_SOFA, CHO_QUAY, CHO_BAN_QUAN, và BanLam ở bảng duyệt): đổi mau.x là dời đồ của mọi cảnh.
  mau: {x: number; ao?: KieuAo};
  mauRong?: {x: number};                     // chỗ người đứng khi bố cục rộng (bảng duyệt; khung-canh khi cảnh có một người); bỏ trống thì dùng mau.x ở bảng duyệt
  ghiChu?: string;
};

export const DIA_DIEM = {
  'tron': {
    goi: 'chung', gio: ['ngay'], boCuc: ['thuong'],
    chan: [{y: 1010, s: 1.4}], chu: {}, mau: {x: 960},
    ghiChu: 'Nền một màu theo mau (khai thêm mau), không đổi theo giờ: muốn tối thì khai màu tối.',
  },
  'phong-ngu': {
    goi: 'nha', gio: CAC_GIO, boCuc: ['thuong', 'rong'],
    chan: [{y: 1010, s: 1.4}, {y: 1000, s: 1.4, ta: 'sau giường'}],
    chu: {
      thuong: {x: [0, 650], y: [0, 700], ta: 'tường trái'},
      rong: {x: [60, 1170], y: [60, 700], ta: 'tường trái và giữa'},
    },
    // mau.x cũng là chỗ đặt giường (GIUONG) trong cảnh: đừng đổi chỉ để dời người ở bảng duyệt.
    mau: {x: 1080, ao: 'doNgu'},
    mauRong: {x: 900},   // tránh tủ đầu giường
  },
  'phong-khach': {
    goi: 'nha', gio: CAC_GIO, boCuc: ['thuong', 'rong'],
    chan: [{y: 1010, s: 1.4}, {y: 1000, s: 1.4, ta: 'sau sofa'}],
    chu: {
      thuong: {x: [560, 1220], y: [60, 560], ta: 'tường giữa'},
      rong: {x: [60, 1320], y: [60, 700], ta: 'tường trái và giữa'},
    },
    // mau.x cũng là chỗ đặt sofa (CHO_SOFA) trong cảnh: đừng đổi chỉ để dời người ở bảng duyệt.
    mau: {x: 900},
  },
  'van-phong': {
    goi: 'van-phong', gio: CAC_GIO, boCuc: ['thuong', 'rong'],
    chan: [{y: 1010, s: 1.4}, {y: 1000, s: 1.4, ta: 'sau bàn'}],
    chu: {
      thuong: {x: [0, 1080], y: [0, 530], ta: 'tường trái'},
      rong: {x: [60, 1300], y: [60, 660], ta: 'tường trái và giữa'},
    },
    // mau.x cũng là chỗ đặt bàn làm (BanLam) trong cảnh: đừng đổi chỉ để dời người ở bảng duyệt.
    mau: {x: 960},
  },
  'lop-hoc': {
    goi: 'truong-hoc', gio: CAC_GIO, boCuc: ['thuong', 'rong'],
    chan: [{y: 1010, s: 1.4}],
    chu: {
      thuong: {x: [620, 1480], y: [60, 640], ta: 'tường giữa'},
      rong: {x: [60, 1240], y: [60, 660], ta: 'tường trái và giữa'},
    },
    // mau.x là chỗ người đứng, giữa vùng chữ nơi các cảnh treo bang-den: đừng đổi.
    mau: {x: 1050},
    ghiChu: 'Vùng chữ cũng là chỗ treo bang-den.',
  },
  'phong-kham': {
    goi: 'phong-kham', gio: ['ngay', 'hoang-hon', 'dem'], boCuc: ['thuong', 'rong'],
    chan: [{y: 1010, s: 1.4}, {y: 1000, s: 1.4, ta: 'sau quầy'}],
    chu: {
      thuong: {x: [0, 800], y: [0, 340], ta: 'tường trái'},
      rong: {x: [230, 1400], y: [40, 640], ta: 'tường trái và giữa'},
    },
    // mau.x cũng là chỗ đặt quầy (CHO_QUAY) trong cảnh thật: đừng đổi.
    mau: {x: 1330},
    mauRong: {x: 960},   // tránh hàng ghế chờ
  },
  'pho': {
    goi: 'pho', gio: ['ngay', 'hoang-hon', 'dem'], boCuc: ['thuong', 'rong'],
    chan: [{y: 866, s: 1.2, ta: 'vỉa hè'}, {y: 1010, s: 1.4, ta: 'lòng đường'}],
    chu: {
      thuong: {x: [480, 1080], y: [0, 480], ta: 'trời giữa'},
      rong: {x: [260, 1370], y: [0, 530], ta: 'trời giữa'},
    },
    // mau.x là chỗ đứng trên vỉa hè, giữa hai căn nhà và tránh cột đèn: đừng đổi.
    mau: {x: 760},
    mauRong: {x: 560},   // tránh trăng mọc giữa hai tòa nhà xa
  },
  'cong-vien': {
    goi: 'cong-vien', gio: ['ngay', 'hoang-hon', 'dem'], boCuc: ['thuong', 'rong'],
    chan: [{y: 1010, s: 1.4, ta: 'lối đi'}],
    chu: {
      thuong: {x: [420, 1420], y: [40, 440], ta: 'trời giữa'},
      rong: {x: [400, 1600], y: [0, 530], ta: 'trời giữa'},
    },
    // mau.x là chỗ đứng giữa lối đi, tránh bụi hoa và cột đèn: đừng đổi.
    mau: {x: 960},
    mauRong: {x: 1040},  // tránh hồ nước
  },
  'quan-nuoc': {
    goi: 'quan-nuoc', gio: ['ngay', 'hoang-hon', 'dem'], boCuc: ['thuong', 'rong'],
    chan: [{y: 1010, s: 1.4}, {y: 1000, s: 1.4, ta: 'sau quầy'}],
    chu: {
      thuong: {x: [620, 1260], y: [190, 640], ta: 'tường giữa'},
      rong: {x: [410, 1530], y: [160, 690], ta: 'tường giữa'},
    },
    // mau.x cũng là chỗ đặt quầy (CHO_BAN_QUAN) trong cảnh thật: đừng đổi.
    mau: {x: 960},
  },
} as const satisfies Record<string, DiaDiem>;

/** Màu chữ đọc được trên nền của một địa điểm ở giờ đó. */
export const mauChuCua = (ten: string, gio: Gio): 'muc' | 'trang' => {
  const noi = (DIA_DIEM as Record<string, DiaDiem>)[ten];
  if (!noi) throw new Error(`Không có địa điểm "${ten}" trong src/hinh/canh/dia-diem.ts`);
  return noi.mauChu?.[gio] ?? (gio === 'dem' ? 'trang' : 'muc');
};
