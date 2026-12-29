<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# van-phong

## Địa điểm

| Địa điểm | Giờ | Bố cục | Chân người (y, cỡ) | Vùng chữ | Màu chữ | Ghi chú |
|---|---|---|---|---|---|---|
| `van-phong` | `ngay`, `hoang-hon`, `dem` | `thuong`, `rong` | 1010, cỡ 1,4; sau bàn 1000, cỡ 1,4 | thuong: tường trái, x 0–1080, y 0–530; rong: tường trái và giữa, x 60–1300, y 60–660 | ngay: muc; hoang-hon: muc; dem: trang |  |

## Mảnh che

- `BanLam` (đè lên người, `src/hinh/canh/VanPhong.tsx`). che: <BanLam x={…} y={1016} gio=… />. Bàn làm việc; bối cảnh không vẽ sẵn.

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `may-ghi-am` | `MayGhiAm` | `quay` | Gốc: giữa đáy máy, trên mặt bàn. Máy ghi âm băng cát-xét để bàn: rộng 300, cao 170. quay: 0 (đứng) đến 1 (hai lõi băng quay theo t, đèn đỏ sáng). | `do-van-phong.tsx` |
| `may-tinh` | `MayTinh` | `bat`, `man` | Gốc: giữa đáy máy, trên mặt bàn. Máy tính xách tay mở, màn hình quay về người xem: rộng 320, cao 214. bat: 0 (màn hình tắt) đến 1 (sáng, có vài dòng nội dung không chữ). man: hình thật phủ kín màn hình (252×164) thay cho nội dung vẽ. | `do-van-phong.tsx` |
| `dien-thoai` | `DienThoai` | `o`, `trong`, `truot`, `rung`, `bat`, `man` | Gốc: tâm máy. Điện thoại dựng đứng, rộng 240, cao 480; màn hình 208×432. o: số ô ứng dụng trên màn hình (0 đến 12, ba cột). trong: thứ tự của một ô để trống (từ 0), -1 là không có. truot: -1 đến 1, lưới ô trượt ngang sang trang bên. rung: 0 đến 1, máy rung theo t. bat: 0 (tắt) đến 1 (sáng). man: hình thật phủ kín màn hình thay cho lưới ô. | `do-van-phong.tsx` |
| `may-in` | `MayIn` | `loi`, `giay` | Gốc: giữa đáy máy, trên mặt đặt. Máy in để bàn: rộng 320, cao 190, khay giấy phía sau cao tới 270. loi: 0 đến 1, đèn báo đỏ nhấp nháy theo t. giay: 0 đến 1, tờ giấy chạy ra khay trước. | `do-van-phong.tsx` |
| `tap-ho-so` | `TapHoSo` | `cao` | Gốc: giữa đáy chồng, trên mặt bàn. Mỗi tập rộng 280, dày 36. cao: số tập chồng lên nhau, 1 đến 6 (số lẻ thì làm tròn). | `do-van-phong.tsx` |
