<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# cong-vien

## Địa điểm

| Địa điểm | Giờ | Bố cục | Chân người (y, cỡ) | Vùng chữ | Màu chữ | Ghi chú |
|---|---|---|---|---|---|---|
| `cong-vien` | `ngay`, `hoang-hon`, `dem` | `thuong`, `rong` | lối đi 1010, cỡ 1,4 | thuong: trời giữa, x 420–1420, y 40–440; rong: trời giữa, x 400–1600, y 0–530 | ngay: muc; hoang-hon: muc; dem: trang |  |

Bố cục `rong`, chỗ đứng gợi ý: `cong-vien` x 1040.

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `ghe-da` | `GheDa` | (không) | Gốc: giữa hai chân ghế, trên mặt đất. Ghế đá công viên nhìn từ trước: rộng 460, mặt ghế ở y = -132, lưng ghế cao tới y = -262. | `do-cong-vien.tsx` |
| `cay` | `Cay` | `lac` | Gốc: gốc cây, trên mặt đất. Cao 640, tán rộng 380. lac: -1 đến 1, tán nghiêng sang trái hay phải như bị gió đẩy. | `do-cong-vien.tsx` |
