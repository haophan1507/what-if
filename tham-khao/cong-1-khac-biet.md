# Còn khác mẫu ở đâu

So ảnh mẫu (vẽ bằng Canvas) với hình của ta (vẽ bằng SVG) ở hai khung chính: bậc thềm giây 3,2 và lớp học giây 17,0. Ngoài ra có xem thêm mười khung khác của mẫu cạnh khung tương ứng của đoạn 8 giây.

## Khác do SVG

**Trong hai cảnh đã so, gồm mảng màu phẳng, nét vẽ, lớp trong suốt và chữ, không thấy khác biệt do SVG khi xem ở cỡ thật.** Hai cảnh này không cần chuyển phần nào sang Canvas.

**Chưa thử, nên chưa kết luận được:** chuyển màu, cắt hình theo khuôn, bộ lọc và làm mờ, nét đứt. Cảnh nào sau này dùng tới thì phải so lại.

Cách kiểm: `npm run so-svg` chạy mã Canvas của mẫu (bản lưu trong `tham-khao/`) bằng đúng trình duyệt Remotion dùng để xuất hình, rồi so từng điểm ảnh với hình SVG của ta. Chỉ so những vùng hai bên vẽ cùng màu. Độ lệch theo thang màu 0 đến 255.

| Cảnh | Vùng | Lệch lớn nhất | Điểm ảnh lệch trên 40 |
|---|---|---|---|
| Bậc thềm | Bụi cây trái | 4 | 0 |
| Bậc thềm | Cột và tường | 1 | 0 |
| Bậc thềm | Đèn và vòm cửa | 0 | 0 |
| Bậc thềm | Cột phải | 0 | 0 |
| Bậc thềm | Bậc thềm và cỏ | 4 | 0 |
| Bậc thềm | Thẻ góc: bóng, lịch | 0 | 0 |
| Bậc thềm | Phiếu: vạch, con dấu | 17 | 0 |
| Bậc thềm | Giày và bóng chân | 11 | 0 |
| Lớp học | Gạch đỏ mờ trên xu | 43 | 1 trên 81.600 |
| Lớp học | Mũi tên và xu mới | 39 | 0 |
| Lớp học | Góc bo của bảng | 1 | 0 |
| Lớp học | Khay và bút | 1 | 0 |
| Lớp học | Học viên và ghế | 5 | 0 |
| Chữ thử, phông Arial | Chữ thẳng | 0 | 0 |
| Chữ thử, phông Arial | Chữ nghiêng | 133 | 168 trên 126.000 |

Khác biệt đo được rõ nhất là **chữ nghiêng**: vài chữ cái xê dịch chưa tới một điểm ảnh nên mép chữ lệch màu. Trong hai cảnh, chỉ chữ trên tờ phiếu bị nghiêng. Phóng to 5 lần mới nhận ra.

**Nhân vật chỉ được so bằng mắt.** Phần thân và mặt không nằm trong bảng trên, vì màu và tóc cố ý khác mẫu, nên không có số đo nào cho phần này.

**Phép so chữ chỉ dùng phông Arial.** Chưa so Be Vietnam Pro, phông thật của kênh, giữa Canvas và SVG, nên hai dòng chữ trong bảng không nói gì về phông đó.

Khi phóng to 5 đến 10 lần hai ảnh ghép, mép hình bên mẫu hơi gợn hơn bên ta. Nguyên nhân là ảnh mẫu chụp bằng Chrome thường, còn hình của ta xuất bằng trình duyệt của Remotion.

## Cố ý

- **Nhân vật:** tóc, màu da, quần áo, phụ kiện là vai riêng của kênh. Dáng, tỉ lệ, tay chân và vị trí giữ như mẫu.
- **Màu áo:** tươi hơn các bộ vest tối của mẫu, để phân biệt tám vai. Đây là chỗ đổi cảm giác chung của khung hình nhiều nhất.
- **Người cầm phiếu** mặc áo thun nên lộ cẳng tay và quần khác màu áo. Mẫu mặc vest liền màu.
- **Người dạy** ở cảnh lớp học là nữ, không đeo kính đen.
- **Chữ:** tiếng Việt, phông Be Vietnam Pro. Mẫu dùng Arial.
- **Dòng nhỏ trên thẻ góc** đậm hơn mẫu, vì kênh quy định chữ nét 800 hoặc 900. Mẫu dùng nét thường.
- **Tiêu đề bảng "GIÁ TRÁI PHIẾU"** cao bằng "BOND PRICE" (41 so với 40 điểm ảnh) nhưng rộng hơn 28% (432 so với 338 điểm ảnh) và trông đậm hơn rõ: diện tích mực nhiều hơn 41%. Lý do là câu dài hơn và phông Be Vietnam Pro nét 800, còn mẫu dùng Arial nét 700.
- **"100 đô", "50 đô", "4 đô"** dài hơn "$100", "$50", "$4" nên chữ nhỏ hơn: chữ số trên bảng thấp hơn khoảng 6 điểm ảnh, số 4 trên phiếu thấp hơn khoảng một phần năm. Gạch chân "50 đô" cũng dài hơn.

## Chưa đạt

- **"50 đô" sát tay học viên** ở cuối cảnh lớp học. Chữ và gạch chân không chạm tay, nhưng khoảng trống hẹp hơn mẫu nhiều.
- **"4 đô/năm" nhỏ hơn "$4 a year"** một chút, vì phải vừa bề rộng của thẻ.
- **Miệng, lông mày và nhịp thở của người dạy** lệch nhịp với mẫu, thân lệch vài điểm ảnh. Vai cô giáo đóng hai người khác nhau của mẫu nên chỉ khớp nhịp được ở một cảnh; đã chọn cảnh bậc thềm.

## Đã sửa trong lúc so

- Chỏm tóc của người cầm phiếu không còn chui dưới thẻ góc.
- "4 đô mỗi năm" đổi thành "4 đô/năm" để chữ to gần bằng mẫu.
- Tiêu đề bảng đổi từ "GIÁ" thành "GIÁ TRÁI PHIẾU" cho đủ nghĩa như "BOND PRICE".
- Chữ trên thẻ, bảng và phiếu được dời lên vài điểm ảnh; màu chữ trên thẻ lấy đúng màu của mẫu.
- Bốn người hàng sau cử động và mở miệng cùng lúc với người tương ứng của mẫu.
- Đoạn video ghi đúng chuẩn màu HD. Bản xuất đầu tiên thiếu thông tin này, nên trình phát có thể hiện lệch màu (áo cam sáng hơn, cây tối hơn).

## Lưu ý khi xem video

`so-mau.mp4` là video nén, nên mép giữa hai màu tươi hơi nhòe hơn ảnh PNG khi phóng to. Đây là do nén video, không phải do SVG. Muốn xét độ nét thì xem hai ảnh ghép.
