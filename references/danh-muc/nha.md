<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# nha

## Địa điểm

| Địa điểm | Giờ | Bố cục | Chân người (y, cỡ) | Vùng chữ | Màu chữ | Ghi chú |
|---|---|---|---|---|---|---|
| `phong-ngu` | `ngay`, `hoang-hon`, `dem` | `thuong`, `rong` | 1010, cỡ 1,4; sau giường 1000, cỡ 1,4 | thuong: tường trái, x 0–650, y 0–700; rong: tường trái và giữa, x 60–1170, y 60–700 | ngay: muc; hoang-hon: muc; dem: trang |  |
| `phong-khach` | `ngay`, `hoang-hon`, `dem` | `thuong`, `rong` | 1010, cỡ 1,4; sau sofa 1000, cỡ 1,4 | thuong: tường giữa, x 560–1220, y 60–560; rong: tường trái và giữa, x 60–1320, y 60–700 | ngay: muc; hoang-hon: muc; dem: trang |  |

Bố cục `rong`, chỗ đứng gợi ý: `phong-ngu` x 900.

## Mảnh che

- `GiuongSau` (sau lưng người, `src/hinh/canh/PhongNgu.tsx`). sauNguoi: <GiuongSau {...GIUONG} gio=… />. Đầu giường và gối, luôn đi cùng Chan.
- `Sofa` (đè lên người, `src/hinh/canh/PhongKhach.tsx`). che: <Sofa {...CHO_SOFA} gio=… />. Sofa nhìn từ phía trước; người đứng sau lưng ghế, sofa che thân dưới.
- `Chan` (đè lên người, `src/hinh/canh/PhongNgu.tsx`). che: <Chan {...GIUONG} gio=… />. Chăn và thành giường, che thân dưới.

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `goi` | `Goi` | `mat`, `nhin`, `gach` | Gốc: giữa mép dưới. Rộng 260, cao 172; kiểu 'doNo' đội mũ nên cao 244. mat: 'khong' là gối thường; 'buon' rơm rớm; 'doNo' là gối đội mũ, vẻ nghiêm. nhin: hướng mắt. gach: 0 đến 1, dấu gạch chéo đỏ. | `do-nha.tsx` |
| `cong-tac` | `CongTac` | `bat` | Gốc: tâm mặt công tắc. Rộng 150, cao 224. bat: 0 (tắt, cần gạt xuống) đến 1 (bật, cần gạt lên). | `do-nha.tsx` |
| `tu-lanh` | `TuLanh` | `mo` | Gốc: giữa đáy tủ, trên mặt sàn. Thân rộng 300, cao 620; cánh mở sang phải, tới x = 150 + 250 × mo. mo: 0 (đóng) đến 1 (mở hết, lộ ba ngăn kệ và ánh đèn trong tủ). | `do-nha.tsx` |
| `bong-bau-duc` | `BongBauDuc` | (không) | Gốc: tâm quả bóng. Dài 150, cao 92, nằm ngang; xoay để đổi hướng. | `do-nha.tsx` |
| `tivi` | `Tivi` | `bat`, `nhieu`, `man` | Gốc: giữa bốn chân, trên mặt sàn. Rộng 360, thân cao 306, cần ăng ten tới 392. bat: 0 (tắt) đến 1 (hình phủ kín màn), ở giữa là vệt sáng co lại. nhieu: 0 đến 1, độ đậm của sọc nhiễu. man: hình thật phủ kín màn (216×176) thay cho hình vẽ. | `do-nha.tsx` |
| `ghe` | `Ghe` | `kieu`, `buoc`, `huytSao`, `chu` | Gốc: giữa các chân, trên mặt sàn. Kiểu 'go': rộng 176, cao 350, mặt ghế ở y = -160. Kiểu 'daoDien': rộng 250, cao 494, mặt ghế ở y = -170; lưng ghế cao để chữ lộ trên đầu bộ não. buoc: 0 đến 1, ghế nhấc chân nhích sang trái 60 đơn vị. huytSao: hiện mặt huýt sáo (chỉ kiểu 'go'). | `do-nha.tsx` |
| `chau-cay` | `ChauCay` | `lac` | Gốc: giữa đáy chậu, trên mặt sàn. Rộng khoảng 250, cao 330. lac: -1 đến 1, lá ngả sang trái hoặc phải, chậu nghiêng nhẹ theo. | `do-nha.tsx` |
