<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# minh-hoa

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `nui-lua` | `NuiLua` | `phun` | Gốc: giữa đáy khay, trên mặt bàn. Rộng 300, thân cao 200, bọt lên tới 330. phun: 0 đến 1. | `do-minh-hoa.tsx` |
| `den-roi` | `DenRoi` | `cao`, `rong`, `mo` | Gốc: tâm vệt sáng trên sàn. cao: từ sàn lên đèn; rong: bề rộng vệt sáng. mo: 0 đến 1, độ mở của luồng sáng. Vẽ trước người để người đứng trong luồng sáng. Dùng trên nền tối. | `do-minh-hoa.tsx` |
| `ao-choang` | `AoChoang` | `phan`, `bay` | Khăn trải giường khoác làm áo choàng. Gốc trùng gốc của Nguoi (giữa hai bàn chân): truyền cùng x, y, s. Vẽ hai lần: phan 'sau' trước Nguoi, phan 'truoc' (nút buộc ở cổ) sau Nguoi. bay: 0 (rủ thẳng) đến 1 (bay sang trái). | `do-minh-hoa.tsx` |
| `song-dang` | `SongDang` | `muc`, `mau` | Gốc: góc trái trên của khung hình (x = 0, y = 0). Vẽ dư DU mỗi phía. muc: 0 (sóng nằm dưới cả phần vẽ dư) đến 1 (phủ kín cả phần vẽ dư); mặt sóng ở khoảng y = 1400 - 1700 × muc. mau: một màu cho cả ba lớp sóng (lớp sau nhạt hơn); bỏ trống thì sóng tím xanh. | `do-minh-hoa.tsx` |
| `mat-troi` | `MatTroi` | `cao` | Gốc: điểm giữa trên đường chân trời; phần dưới đường này bị cắt. Đĩa rộng 280, cả tia rộng 480. cao: 0 (chưa ló) đến 1 (cả đĩa và tia đã lên khỏi chân trời). | `do-minh-hoa.tsx` |
| `canh-cua` | `CanhCua` | `mo`, `mau`, `trong` | Gốc: giữa ngưỡng cửa, trên mặt sàn. Khung rộng 316, cao 632; lòng cửa rộng 260, cao 600, lọt một người lớn. mo: 0 (đóng) đến 1 (cánh mở vào trong, bản lề bên trái). trong: màu phía sau cửa. children vẽ trong lòng cửa, sau cánh cửa, theo tọa độ của cửa (ví dụ <BongLa x={30} y={0} />). | `do-minh-hoa.tsx` |
| `anh-kho-chiu` | `AnhKhoChiu` | `xoe` | Gốc: tâm chồng ảnh. Mỗi ảnh 204×248. xoe: 0 (xếp chồng) đến 1 (xòe ngang, cả chồng rộng khoảng 600). | `do-minh-hoa.tsx` |
| `bong-la` | `BongLa` | `mau` | Gốc: giữa hai bàn chân, như Nguoi. Cao 556, rộng 190, không mặt mũi. | `do-minh-hoa.tsx` |
| `con-trau` | `ConTrau` | `buon` | Gốc: giữa bốn chân, trên mặt đất. Con trâu nhìn ngang, đầu quay sang phải: dài 560, cao 380 kể cả sừng. buon: 0 (ngẩng đầu) đến 1 (cúi đầu, tai cụp, mí sụp). | `do-minh-hoa.tsx` |
| `may-cay` | `MayCay` | `quang`, `khoi`, `mau` | Gốc: giữa hai bánh, trên mặt đất. Máy cày (máy kéo) nhìn ngang, đầu quay sang phải: dài 560, cao 420. quang: quãng máy đã đi (đơn vị hình), chỉ để quay bánh. khoi: 0 đến 1, khói ống xả bốc theo t. mau: màu thân máy. | `do-minh-hoa.tsx` |
