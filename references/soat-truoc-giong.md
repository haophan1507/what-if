# Soát kịch bản trước giọng đọc

Bản giao việc cho trợ lý đọc soát. Phiên điều phối giao nguyên file này kèm mã tập. Lớp máy là lệnh `node scripts/soat-kich-ban.mjs <mã>`, lớp đọc là trợ lý đọc.

## Phần chung: việc của người đọc soát

- Tìm chỗ sai. Không chấm hay dở và không đề nghị đổi cách kể.
- Đầu vào nằm trong thư mục tập `episodes/<mã>-*/`: lời kể `script/chNN.tts.txt`, bản nháp có số nguồn `nhap-chNN.md`, danh sách nguồn `nguon.md` và file `soat.md`.
- Đọc trọn mọi chương trong `script/`, đọc `nguon.md` (cả mục "Điểm còn bỏ ngỏ") và phần "Bảng của lớp máy" trong `soat.md`.
- Coi bảng của lớp máy là chỗ để dò, không phải kết luận: một dòng trong bảng chưa chắc là lỗi.
- Trước khi ghi một mục Cao, tự tìm xem kịch bản có giải thích ở câu hoặc chương khác không.
- Không sửa file nào.

### Sáu loại lỗi

1. Con số, sự kiện không có nguồn, hoặc lời kể nói khác nguồn đã ghi trong `nguon.md`.
2. Nói quá nguồn: "có thể" thành "chắc chắn", số trung bình thành số của mọi người, suy giảm tương đương thành bằng nhau, một ca thành quy luật.
3. Con số, ngày giờ, đơn vị lệch nhau giữa các câu hoặc các chương.
4. Rủi ro: chi tiết dễ làm video bị hạn chế phân phối, hoặc người xem có thể làm theo và bị hại.
5. Tên tập hứa điều lời kể không có. Lấy tên ở ô `ten` của `episode.json`, viết ra từng điều tên hứa, rồi tìm điều đó trong các chương đã có. Tập chưa viết đủ chương thì chỉ ghi điều đã có và điều còn thiếu, không ghi thành mục.
6. Khác.

### Hai mức

- **Cao**: người nghe sẽ bị hiểu sai sự thật, hoặc dễ bị hạn chế phân phối, hoặc tên tập hứa điều lời kể không có.
- **Vừa**: nên sửa, không sửa vẫn đăng được.

### Kết quả trả về

Trả về một bảng đúng tám cột dưới đây, mỗi mục một dòng. Không tìm thấy gì thì nói rõ là không có mục nào.

```markdown
| Mã | Mức | Loại | Chỗ | Câu gốc | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|---|---|
| S1 | Cao | Nói quá nguồn | ch01:12 | "Ai thức một đêm cũng thấy ảo giác." | Nguồn 9 chỉ nói méo thị giác có thể bắt đầu sau một đêm. | Đổi thành "Sau một đêm, mắt có thể bắt đầu nhìn méo." | mở |
```

- **Mã**: S1, S2, S3 theo thứ tự, không dùng lại mã đã có trong bảng.
- **Mức**: chỉ ghi `Cao` hoặc `Vừa`.
- **Chỗ**: dạng `chNN:dòng`, số dòng trong `script/chNN.tts.txt`.
- **Câu gốc**: chép nguyên văn từ kịch bản.
- **Vấn đề**: một đến hai câu.
- **Cách sửa**: cụ thể tới câu chữ khi được.
- **Trạng thái**: ghi `mở`.
- Gặp dấu gạch đứng trong một ô thì viết `\|`. Không xuống dòng trong ô.

## Phần của kênh

### Hai luật của lớp máy (bật tắt ở `channel/soat.json`)

- **Lời kể không có chữ số.** `soat-kich-ban --chot` từ chối khi `chNN.tts.txt` còn chữ số. Mốc hiệu ứng `[tên giây]` không tính.
- **Câu có con số phải có nguồn.** Lời kể không mang số nguồn, nên lệnh tìm câu cùng chữ trong mục "Lời kể" của `nhap-chNN.md`, đọc `[n]` ở đó và đối chiếu với mục "Nguồn" của `nguon.md`. Sửa lời kể thì sửa cả bản nháp, nếu không câu bị báo là không khớp. Lệnh chỉ nêu, không chặn, vì có câu là tình huống minh họa của "bạn" (giờ giấc, phép cộng giờ). Người đọc soát xét từng câu bị nêu: con số nói về thế giới thật mà thiếu nguồn thì ghi một mục; tình huống minh họa thì bỏ qua.

### Ngưỡng rủi ro

- **Mức Cao**: khuyến khích làm thử điều nguy hiểm, hoặc chỉ cách làm; đưa lời khuyên y tế như của bác sĩ; tả chi tiết thương tích, tự hại; từ rủi ro nằm trong tên tập hoặc 150 chữ mở đầu mà không cần cho ý.
- **Mức Vừa**: từ rủi ro ở phần sau có thể nói tránh mà không mất nghĩa.

## Dành cho phiên điều phối

### Lần soát đầu

1. Chạy `node scripts/soat-kich-ban.mjs <mã> --ghi` để tạo `soat.md` có bảng của lớp máy. Dòng `- Vân tay kịch bản:` lúc này là `chưa chốt`, dòng `- Lớp đọc:` là `chưa chạy`. `node scripts/soat-doc.mjs <mã>` in thêm các lỗi hình thức.
2. Giao trợ lý đọc file này và mã tập.
3. Chép các dòng trợ lý trả về vào mục "Phát hiện" của `soat.md`.
4. Sửa dòng `- Lớp đọc:` thành phạm vi đã đọc, ví dụ `cả tập`. Lệnh không tự sửa dòng này.
5. Đọc lại đoạn gốc của mọi mục Cao và bỏ báo động giả.
6. Lỗi sửa bằng tối đa một câu và không đổi ý thì sửa thẳng vào lời kể và bản nháp, ghi câu trước và câu sau vào cột Cách sửa, đổi trạng thái thành `đã sửa`. Chỉ sửa đúng câu được nêu, không viết lại đoạn.
7. Lỗi phải thêm, bỏ ý hoặc đổi con số thì để `mở` và nêu hai cách sửa cho người dùng chọn. Mục người dùng quyết định giữ nguyên thì ghi ở cột Trạng thái đúng dạng `bỏ qua: <lý do>`.
8. Chạy `--ghi` rồi `--chot` để bảng của lớp máy và vân tay khớp với kịch bản đã sửa. `gen-voice` chỉ chạy khi `soat.md` đã chốt, lớp đọc đã chạy và không còn mục Cao mở.

### Khi kịch bản đổi về sau

1. Chạy lại lớp máy cho cả tập bằng `--ghi`.
2. Giao trợ lý đọc riêng những chương có thay đổi, kèm phần chữ đã đổi (`git diff`).
3. Ghi nối kết quả vào bảng "Phát hiện".
4. Xử lý các mục mới như lần soát đầu, rồi chạy `--chot`.
