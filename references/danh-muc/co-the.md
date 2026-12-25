<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# co-the

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `nao` | `Nao` | `bat`, `camXuc`, `mat`, `daoDien` | Gốc: tâm bộ não. Rộng 312, cao khoảng 240 (từ -126 đến 116), đáy thân não ở y = 116. bat: 0 (tắt, xám) đến 1 (hoạt động, hồng). camXuc: 0 đến 1, vùng cảm xúc phát sáng. mat: có mặt. daoDien: đội mũ nồi, cầm loa (đặt trên Ghe kiểu 'daoDien': y của ghế = y của não + 266). | `do-co-the.tsx` |
| `ban-tay-lon` | `BanTayLon` | `mo`, `khe`, `da` | Gốc: điểm giữa hai đầu ngón đang kẹp. Bàn tay ở trên gốc, tay áo kéo lên tới y = -1500 để luôn ra khỏi mép trên khung. mo: 0 (kẹp, hai đầu ngón cách nhau 2 × khe) đến 1 (xòe). Đặt gốc ở ngang vai người (y = -389 tính từ chân) thì đầu nằm gọn giữa các ngón. | `do-co-the.tsx` |
| `dau-cat` | `DauCat` | `mi`, `da`, `toc`, `ao` | Gốc: giữa mép dưới cổ áo. Rộng 600, cao 750, mặt quay sang phải. mi: 0 (mở mắt) đến 1 (mí sụp kín). children vẽ trong ô cắt, theo tọa độ của đầu. | `do-co-the.tsx` |
| `luoi-that-nut` | `LuoiThatNut` | (không) | Gốc: đầu nhọn của bong bóng thoại (đặt cạnh miệng người nói), bong bóng ở phía trên bên phải. Rộng 400, cao 370. | `do-co-the.tsx` |
