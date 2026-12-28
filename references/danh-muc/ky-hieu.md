<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# ky-hieu

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `bien-cam` | `BienCam` | `chu1`, `chu2` | Gốc: chỗ nắm trên cán. Biển rộng 222, tâm biển ở y = -196; cán thò xuống dưới tay 44. | `do-ky-hieu.tsx` |
| `mui-ten` | `MuiTen` | `dai`, `mau`, `ve` | Gốc: đuôi mũi tên; mũi chỉ sang phải, dùng xoay để đổi hướng. dai: chiều dài cả mũi tên (mặc định 300), thân dày 28. ve: 0 (chưa vẽ) đến 1 (vẽ hết); thân dài dần ra, đầu nhọn đi theo. mau: màu mũi tên. | `do-ky-hieu.tsx` |
| `dau-hoi` | `DauHoi` | `mau`, `nay` | Gốc: tâm huy hiệu tròn, bán kính 110. mau: màu nền huy hiệu. nay: 0 (chưa hiện) đến 1 (hiện hẳn), giữa chừng dấu hỏi phóng to và nảy lên. | `do-ky-hieu.tsx` |
| `dau-tich` | `DauTich` | `kieu`, `ve` | Gốc: tâm huy hiệu tròn, bán kính 100. kieu: 'tich' là dấu tích trên nền ngọc, 'cheo' là dấu chéo trên nền đỏ. ve: 0 (chỉ có nền) đến 1 (nét trắng vẽ xong). | `do-ky-hieu.tsx` |
| `vuong-mien` | `VuongMien` | `nay` | Gốc: giữa đáy vương miện (đặt lên đỉnh đầu, hoặc trên mặt đặt). Rộng 240, cao 170. nay: 0 (chưa hiện) đến 1 (hiện hẳn); giữa chừng vương miện phóng to rồi lún nhẹ xuống. | `do-ky-hieu.tsx` |
