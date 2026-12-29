<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# truong-hoc

## Địa điểm

| Địa điểm | Giờ | Bố cục | Chân người (y, cỡ) | Vùng chữ | Màu chữ | Ghi chú |
|---|---|---|---|---|---|---|
| `lop-hoc` | `ngay`, `hoang-hon`, `dem` | `thuong`, `rong` | 1010, cỡ 1,4 | thuong: tường giữa, x 620–1480, y 60–640; rong: tường trái và giữa, x 60–1240, y 60–660 | ngay: muc; hoang-hon: muc; dem: trang | Vùng chữ cũng là chỗ treo bang-den. |

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `bang-den` | `BangDen` | `chu` | Gốc: tâm mặt bảng. Rộng 800, cao 460 kể cả khung gỗ; máng phấn thò xuống dưới thêm 24. chu: chữ viết phấn giữa bảng, tự thu cỡ cho vừa bề ngang; bỏ trống thì bảng trơn. | `do-truong-hoc.tsx` |
| `ban-hoc` | `BanHoc` | (không) | Gốc: giữa bốn chân bàn, trên mặt sàn. Bàn học sinh nhìn ngang: rộng 330, mặt bàn ở y = -226, cao tới thắt lưng người lớn. Trên bàn có một cuốn vở và một cây bút; hộc bàn dưới mặt bàn. | `do-truong-hoc.tsx` |
| `cuon-sach` | `CuonSach` | `mau`, `chu` | Gốc: giữa đáy sách, trên mặt đặt. Cuốn sách dày nằm ngang, gáy quay về người xem: rộng 300, dày 92. mau: màu bìa. chu: chữ trên gáy, bỏ trống thì gáy chỉ có hai vạch. | `do-truong-hoc.tsx` |
