# Số đo công sức, cổng 2 (chương 1 của "Nếu bạn không ngủ 11 ngày")

Lập ngày 2026-12-25 từ sổ của người điều phối và từ file đã dựng.

## Đọc số thế nào

- **"Token" không phải số bị tính tiền.** Đó là con số mỗi trợ lý tự báo khi kết thúc. Trợ lý được gọi lại để sửa thì số này cộng dồn cả đời của nó. Vì vậy các tổng dưới đây chỉ là **mức "ít nhất"**, dùng để so phần này với phần kia, không phải hóa đơn.
- **Sổ thiếu số.** Sổ của cổng 1 chỉ ghi task, commit và kết luận soát của 8 task và lượt soát cuối; số token, thời gian chạy và số lượt gọi công cụ đều không được ghi, nên không điền được. Ở cổng 2, lượt soát Task 4 và Task 8 không có số. Công của chính người điều phối cũng không được ghi.
- Thời gian chạy là tổng thời gian của từng lượt. Nhiều lượt chạy song song nên thời gian chờ thật ngắn hơn.
- Tôi coi mỗi lượt soát lại là một trợ lý mới. Nếu thật ra là trợ lý cũ được gọi lại thì tổng token bị cộng trùng một phần.

## Phần một: làm một lần

Gồm bộ máy dựng, các lệnh, bối cảnh và bộ vai (Task 1 đến 8 và 10 của kế hoạch cổng 2, cộng toàn bộ kế hoạch cổng 1).

| Phần | Lượt trợ lý có số | Token (ít nhất) | Thời gian chạy | Lượt gọi công cụ |
|---|---|---|---|---|
| Kế hoạch cổng 1 (kho hình, hai cảnh so mẫu) | không ghi | không ghi | không ghi | không ghi |
| Cổng 2: khảo sát mã cũ và viết mã (Task 1–8, 10) | 14 | khoảng 1,8 triệu | khoảng 88 phút | khoảng 240 |
| Cổng 2: soát mã các task đó | 11 (thiếu 2) | khoảng 1,3 triệu | khoảng 11 phút | khoảng 110 |
| Cổng 2: lượt soát cuối cả nhánh | 1 | khoảng 0,33 triệu (327 nghìn) | khoảng 4 phút (243 giây) | 38 |
| Cổng 2: đợt sửa sau lượt soát cuối | 1 | khoảng 0,29 triệu (289 nghìn) | khoảng 9 phút (531 giây) | 36 |
| Cổng 2: soát lại đợt sửa đó | 1 | khoảng 0,20 triệu (198 nghìn) | khoảng 2 phút (99 giây) | 20 |
| **Cộng phần đã ghi** | **28** | **khoảng 3,9 triệu** | **khoảng 114 phút** | **khoảng 440** |

Phần này không lặp lại ở chương sau, trừ khi muốn sửa bộ máy.

## Phần hai: lặp lại mỗi chương

### Công của trợ lý

| Việc | Lượt trợ lý | Token (ít nhất) | Thời gian chạy | Số vòng soát |
|---|---|---|---|---|
| Viết kịch bản (717 từ, 45 câu) | không ghi | không ghi | không ghi | chưa có lượt người dùng duyệt |
| Đạo cụ (Task 11) | 4 | khoảng 0,57 triệu | khoảng 18 phút | 1 vòng sửa và soát lại |
| Bảy cảnh và tiếng động (Task 12) | 4 | khoảng 0,91 triệu | khoảng 31 phút | 1 vòng sửa và soát lại |
| Đóng gói (Task 13) | 1 | khoảng 0,15 triệu (154 nghìn, 47 lượt gọi công cụ) | khoảng 3 phút (188 giây) | chờ người dùng |
| **Cộng phần đã ghi (Task 11 và 12)** | **8** | **ít nhất 1,5 triệu** | **khoảng 49 phút** | |

Số của Task 11 gồm cả việc vẽ thêm chín đạo cụ lớn trong vòng sửa.

### Khối lượng của chương 1

| Hạng mục | Số |
|---|---|
| Cảnh | 7 |
| Nhịp | 65 |
| Độ dài phim | 195,9 giây (gồm 1,5 giây giữ hình sau câu cuối) |
| Dòng mã cảnh (`src/tap/wi001/*.tsx`) | 876 (cảnh 664, phần phụ 212) |
| Mốc tiếng động | 17 |
| Vai trong sổ vai | 12 (8 vai từ cổng 1, 4 vai thêm cho chương này) |
| Đạo cụ đã vẽ | 34 |
| Bối cảnh vẽ mới | 4 (phòng ngủ, văn phòng, phố, phòng khám) |

Bốn bối cảnh được vẽ ở Task 10 nên số token của chúng nằm trong phần một. Chương sau cần bối cảnh mới thì tốn thêm.

### Việc không tốn token

- Xuất video bằng `npm run tap -- wi001 --giong-tam` (mốc câu, trộn tiếng, xuất) mất từ 2 phút 11 giây đến 2 phút 47 giây (hai lần đo) cho khoảng 195 giây phim.
- Lệnh xuất có giữ lại cảnh cũ, nhưng sửa mã dùng chung hoặc đổi giọng thì xuất lại cả tập. Một tập năm chương như vậy mất khoảng 11 đến 14 phút máy.

### Tiền giọng

Đến nay là **0 đồng**. Chương thử dùng giọng máy `say -v Linh` của macOS. Giọng thật chưa được chọn và chưa gọi dịch vụ trả tiền nào, nên chưa có số đo tiền giọng.

### Số phút người dùng bỏ ra duyệt

Số phút duyệt cổng 2: ______ (người dùng điền)

Số phút duyệt kịch bản (khi duyệt): ______ (người dùng điền)

## Nhân lên một tập năm chương

Đây là ước lượng thô từ **một** chương, chưa tính viết kịch bản, đóng gói, soát cả nhánh và công điều phối.

| Cách tính | Token (ít nhất) | Thời gian chạy của trợ lý |
|---|---|---|
| Chương nào cũng tốn như chương 1 (đạo cụ và cảnh) | 5 × 1,5 = khoảng 7,4 triệu | khoảng 4 giờ |
| Dùng lại gần hết đạo cụ và bối cảnh, chương 2–5 chỉ dựng cảnh | 1,5 + 4 × 0,9 = khoảng 5,1 triệu | khoảng 2,9 giờ |

Thực tế nhiều khả năng nằm giữa hai mức, hoặc thấp hơn mức dưới, vì đạo cụ và bối cảnh dùng lại được và bộ máy không phải làm lại. Đây là kỳ vọng, chưa đo: chỉ khi dựng chương 2 mới biết. Phần tốn token nhất của một chương là dựng cảnh và soát cảnh; ghép giọng và xuất video không tốn token.

## Khi thay giọng thật

Cảnh neo vào câu kể nên đổi giọng thì cảnh tự dời theo mốc câu mới. Nhưng 22 trong 65 nhịp bắt đầu ở một số giây cố định bên trong câu, và chữ trên hình cũng hiện theo số giây cố định. Giọng đọc nhanh hơn giọng máy có thể làm một nhịp hoặc một dòng chữ chỉ còn hiện trong tích tắc. Vì vậy, sau khi có giọng thật cần chạy `npm run xem-nhip -- wi001 1-7` một lượt và có thể phải chỉnh vài mốc giây trong `src/tap/wi001/`. Lệnh `xem-nhip` và `xuat` in danh sách mọi nhịp ngắn hơn 1,5 giây và mọi dòng chữ, nhãn góc hiện dưới 1 giây; hai lệnh chỉ nhắc, không dừng. Danh sách không thấy chữ vẽ bên trong đồ vật (thẻ, bong bóng thoại), nên vẫn phải nhìn bảng nhịp.

## Nhịp cần xem lại khi có giọng thật

Giờ dưới đây là của giọng máy. Không nhịp nào dài trên 7 giây (dài nhất 5,27 giây).

| Nhịp | Bắt đầu ở | Độ dài | Ghi chú |
|---|---|---|---|
| Cảnh 6, nhịp 11 "nhai khoai" | 143,3 giây | 2,00 giây | chữ "RỘP!" thứ hai chỉ hiện 0,70 giây; chấp nhận được vì là tiếng nhai |
| Cảnh 7, nhịp 1 "đôi mắt" | 148,2 giây | 1,60 giây | sát ngưỡng 1,5 giây |
| Cảnh 7, nhịp 10 "dụi mắt" | 172,6 giây | 1,50 giây | vừa đúng ngưỡng |
| Cảnh 7, nhịp 11 "ghế huýt sáo" | 174,1 giây | 1,50 giây | vừa đúng ngưỡng |

## Điểm chưa kiểm được

- Chuyển động và âm thanh mới được đánh giá qua ảnh tĩnh và con số. Chưa ai xem và nghe trọn video như khán giả.
- Đường dùng giọng thật (file mp3, `npm run tap` không có `--giong-tam`) chưa chạy thử.
- Giọng thật chưa được chọn, nên độ dài phim, độ dài nhịp và tiền giọng đều có thể khác.
- Kịch bản còn là bản nháp, người dùng chưa duyệt. Sửa kịch bản có thể phải vẽ lại đạo cụ và dựng lại cảnh.
