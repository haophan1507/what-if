<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# quan-nuoc

## Địa điểm

| Địa điểm | Giờ | Bố cục | Chân người (y, cỡ) | Vùng chữ | Màu chữ | Ghi chú |
|---|---|---|---|---|---|---|
| `quan-nuoc` | `ngay`, `hoang-hon`, `dem` | `thuong`, `rong` | 1010, cỡ 1,4; sau quầy 1000, cỡ 1,4 | thuong: tường giữa, x 620–1260, y 190–640; rong: tường giữa, x 410–1530, y 160–690 | ngay: muc; hoang-hon: muc; dem: trang |  |

## Mảnh che

- `BanQuan` (đè lên người, `src/hinh/canh/QuanNuoc.tsx`). che: <BanQuan {...CHO_BAN_QUAN} gio=… />. Quầy pha chế; người đứng sau quầy, quầy che thân dưới.

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `coc-ca-phe` | `CocCaPhe` | `ben`, `hoi`, `chu` | Gốc: chỗ nắm ở quai. Thân cốc nằm bên phải tay (ben = 1) hoặc bên trái (ben = -1), rộng 118, cao 128; đáy ở y = 62. hoi: 0 đến 1, độ cao của hơi nóng. | `do-quan-nuoc.tsx` |
| `chuong` | `Chuong` | `rung`, `bit` | Gốc: giữa miệng chuông, trên mặt đặt. Chuông rộng 176, cao 172; hạt cà phê phía sau cao tới 268. rung: 0 đến 1, độ lắc. bit: 0 đến 1, hạt cà phê trồi lên và ôm hai tay bịt chuông, tiếng rung tắt dần theo. | `do-quan-nuoc.tsx` |
| `ly-nuoc` | `LyNuoc` | `muc` | Gốc: chỗ nắm, giữa thân ly. Rộng 92, cao 156, đáy ở y = 72. muc: 0 đến 1, mực nước. | `do-quan-nuoc.tsx` |
| `khoai` | `Khoai` | `kieu`, `can`, `chu` | kieu 'goi': gói khoai, gốc giữa đáy gói, rộng 190, cao 250. kieu 'mieng': một lát khoai, gốc ở chỗ nắm mép dưới, rộng 96, cao 84; can: 0 đến 1, độ sâu vết cắn. | `do-quan-nuoc.tsx` |
