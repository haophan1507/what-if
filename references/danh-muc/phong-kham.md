<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# phong-kham

## Địa điểm

| Địa điểm | Giờ | Bố cục | Chân người (y, cỡ) | Vùng chữ | Màu chữ | Ghi chú |
|---|---|---|---|---|---|---|
| `phong-kham` | `ngay`, `hoang-hon`, `dem` | `thuong`, `rong` | 1010, cỡ 1,4; sau quầy 1000, cỡ 1,4 | thuong: tường trái, x 0–800, y 0–340; rong: tường trái và giữa, x 230–1400, y 40–640 | ngay: muc; hoang-hon: muc; dem: trang |  |

Bố cục `rong`, chỗ đứng gợi ý: `phong-kham` x 960.

## Mảnh che

- `Quay` (đè lên người, `src/hinh/canh/PhongKham.tsx`). che: <Quay {...CHO_QUAY} gio=… />. Quầy; vẽ lại đúng chỗ để che người đứng sau.

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `ong-nghe` | `OngNghe` | (không) | Gốc: tâm món đồ. Ống nghe đặt nằm: rộng 220, cao 300, hai tai nghe ở trên, mặt nghe tròn ở dưới bên phải. | `do-phong-kham.tsx` |
| `lo-thuoc` | `LoThuoc` | `chu` | Gốc: giữa đáy lọ, trên mặt bàn. Rộng 120, cao 190 kể cả nắp. chu: chữ trên nhãn, tự thu cỡ cho vừa; bỏ trống thì nhãn có dấu cộng và hai vạch. | `do-phong-kham.tsx` |
