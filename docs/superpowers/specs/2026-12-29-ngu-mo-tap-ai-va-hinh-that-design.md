# Kênh Ngủ Mơ: tập đầu về AI và hình thật trong video

Ngày viết: 2026-12-29. Nối tiếp bản thiết kế kênh (`research/docs/superpowers/specs/2026-12-25-kenh-what-if-design.md`); chỗ nào hai bản lệch nhau thì bản này thắng.

## 1. Ý định

Người dùng đã chốt ba điều (2026-12-28 và 2026-12-29):

1. Kênh tên là **Ngủ Mơ**. Mỗi tập mở bằng cùng một khuôn câu:
   "Sẽ thế nào, nếu mai bạn thức dậy, … Bạn dụi mắt một cái, không biết mình có đang ngủ mơ không." rồi mới chào: "Chào mừng bạn đến với kênh Ngủ Mơ." (người dùng sửa ngày 2026-12-29: vào thẳng câu hỏi, lời chào đến sau để tạo tương phản).
2. Tập đầu nói về AI: bạn thức dậy trong một thế giới **chưa từng có AI**, chỉ mình bạn còn nhớ.
3. Ngoài hình phẳng, video có thêm **footage và ảnh thật** cho sinh động.

Vì sao: câu mở cố định cho kênh một dấu nhận ra ngay từ ba giây đầu và gắn với tên kênh. Đề tài AI gần với người xem đi làm và đi học. Hình thật để video bớt đều một tông (đây là cách hiểu của người viết thiết kế về chữ "sinh động").

## 2. Mục tiêu, việc không làm, điều coi là thất bại

**Mục tiêu của đợt này**
- Lời cho trọn tập khoảng 15 phút, năm chương, người dùng duyệt được mạch truyện một lần.
- Bộ máy đặt được ảnh và clip thật vào video theo hai cách ở mục 5.3.
- Chương 1 (khoảng 3 phút) dựng xong, có giọng thật: đây là chương thử của kênh, thay cho đề tài "không ngủ 11 ngày" ở cổng 2 của thiết kế cũ. Bảng số đo công sức của cổng 2 vẫn giữ.

**Không làm trong đợt này**
- Dựng chương 2 đến 5, ảnh bìa, tiêu đề, đăng bài, nhạc nền.
- Đổi tên thư mục kho hay kho GitHub (vẫn là `what-if`), đổi tiền tố mã tập (vẫn là `wi`).
- Ghép hình thật bằng phần mềm ngoài.

**Coi là thất bại, kể cả khi chạy được**
- Hình thật lấn át hình phẳng, video trông như một kênh ghép footage có vài hình vẽ chen vào.
- Lời đọc như bài giảng hoặc bài báo về AI: không có "bạn", không có chuyện, không có chỗ cười.
- Lời chê bai, dìm một nghề cụ thể, hoặc kết luận kiểu dọa dẫm ("AI sẽ thay hết").
- Dùng hình, clip hay nhạc không rõ giấy phép; dùng khung hình của phim "Thượng đế cũng phải cười".
- Mã, test hay tài liệu của luồng phụ thuộc vào tập này (ràng buộc sẵn có của kho).

## 3. Ràng buộc

- Mọi ràng buộc trong `CLAUDE.md` của kho giữ nguyên.
- Kho công khai: tệp footage và ảnh thật **không vào git**. Chúng nằm ở `public/<mã>/…`, vốn đã bị bỏ qua (`public/wi*/`). Trong git chỉ có danh sách nguồn.
- Mỗi tệp hình thật phải có: đường dẫn trang gốc, tên tác giả nếu có, tên giấy phép, ngày tải. Chỉ lấy từ Pexels, Pixabay, Wikimedia Commons (với Wikimedia chỉ nhận CC0, phạm vi công cộng, hoặc CC BY kèm ghi công). Không lấy ảnh có logo, giao diện sản phẩm thật hay mặt người nổi tiếng làm trọng tâm.
- Trợ lý đưa danh sách hình thật kèm đường dẫn cho người dùng duyệt **trước khi tải**.
- Câu có con số phải có nguồn (luật sẵn có của bước soát trước giọng).
- Giọng: kênh chưa chọn giọng. Chọn giọng là việc của bước 3 trong quy trình; không gen giọng thật khi người dùng chưa đồng ý tiền.

## 4. Các cách đã cân nhắc

| Cách | Nội dung | Vì sao chọn hay bỏ |
|---|---|---|
| **A (người dùng chọn)** | Viết kịch bản cả tập trước, đánh dấu chỗ dùng hình thật. Lời được duyệt rồi mới thêm khả năng hình thật vào bộ máy, sau đó dựng chương 1. | Bộ máy chỉ làm đúng thứ kịch bản cần; người dùng có lời để duyệt sớm. Rủi ro nhận trước: vài chỗ đánh dấu có thể phải đổi nếu không tìm được clip hợp. |
| B | Làm khả năng hình thật trước bằng một cảnh thử, rồi mới viết kịch bản. | Biết giới hạn trước khi viết, nhưng người dùng chờ lâu hơn và có thể làm thừa. |
| C | Giữ nguyên bộ máy, ghép hình thật bằng phần mềm dựng phim sau khi xuất. | Mất khớp giọng tự động; mỗi lần sửa lời hay giọng phải ghép tay lại. |

## 5. Thiết kế

### 5.1 Tên kênh và câu mở

- Đổi "what-if" thành "Ngủ Mơ" ở những chỗ nói về **tên kênh** trong `CLAUDE.md`, `README.md` và skill `lam-tap`. Tên thư mục, tên gói trong `package.json`, tên kho GitHub giữ nguyên.
- Ghi khuôn câu mở vào tài liệu bước 1 của quy trình (`references/quy-trinh-tap.md`): chương 1 mọi tập vào thẳng "Sẽ thế nào, nếu mai bạn thức dậy, …", tới "Bạn dụi mắt một cái, không biết mình có đang ngủ mơ không.", rồi lời chào "Chào mừng bạn đến với kênh Ngủ Mơ." đứng riêng một đoạn. Phần "…" là tiền đề của tập, một đến ba câu.
- Đây là luật viết, không phải mã: không thêm lệnh kiểm tự động cho nó (quyết định của người viết thiết kế).

### 5.2 Tập đầu: nội dung

Mã `wi001`. Tên làm việc: "Nếu mai thức dậy, AI chưa từng tồn tại". Nhân vật chính là vai `ban`, kể ở ngôi thứ hai.

Khung năm chương (người dùng đã duyệt 2026-12-29), mỗi chương khoảng 3 phút:

1. **Buổi sáng lạ.** Câu mở của kênh. Bạn gọi trợ lý AI trên điện thoại, không có gì; hỏi người quanh mình, không ai biết AI là gì. Bạn là dân IT: vẫn là vua mọi nghề, công ty nào cũng săn đón.
2. **Thời hoàng kim của tay nghề.** Dịch giả tự hào với bản dịch của mình và bĩu môi trước bản dịch máy. Nhà báo nghiền ngẫm lâu cho một bài có giá trị. Nhà toán học thức nhiều đêm với một bài toán khó.
3. **Cái giá.** Việc học khó trở lại: không còn chỗ để cái gì cũng hỏi được. Việc văn phòng quay về làm tay từng dòng thay vì nêu ý và duyệt. (Ý "các ứng dụng giải bài tập biến mất" của người dùng đặt ở đây; người viết kịch bản chọn góc kể cho khớp tiền đề.)
4. **Con trâu và cái máy cày.** Ước AI chưa từng có cũng như con trâu ước đừng có máy cày: lời tự nhận là ví von hơi khập khiễng. Xã hội luôn đổi, người cũng phải đổi theo. Nhắc ý của đoạn mở đầu phim "Thượng đế cũng phải cười": con người mất nhiều năm ăn học để thích nghi với những thứ chính mình tạo ra. Chỉ nhắc tên phim và kể lại ý, hình là cảnh vẽ của kênh.
5. **Tỉnh dậy.** Bạn dụi mắt lần nữa, về lại thực tại. Phần của bạn bây giờ: nêu ý tưởng, đặt câu hỏi, duyệt. Kết mở, không rao giảng.

Người viết kịch bản được thêm nghề, thêm tình huống và đổi thứ tự ý trong một chương; không đổi tiền đề, số chương và ý chính của từng chương.

**Giọng văn** (người dùng yêu cầu: hơi hài hước một chút, lấy các kênh Vui Vẻ và Lóng làm mốc). Người viết thiết kế không đọc được lời của các kênh đó trong phiên này, nên các luật dưới đây là cách hiểu của người viết thiết kế, người dùng sửa khi duyệt kịch bản:

- Nói như kể chuyện cho bạn bè: câu ngắn, từ đời thường, xưng hô "bạn".
- Cái hài đến từ tình huống và ví von đời thường, từ chỗ tự giễu của người kể. Không chơi chữ gượng, không tục, không lôi người thật ra giễu.
- Liều lượng "một chút": khoảng mỗi đoạn một chỗ cười, và chương 4, 5 lắng hơn ba chương đầu.
- Nghề nào cũng được kể với sự nể trọng; chỗ cười nhằm vào tình huống, không nhằm vào người làm nghề.
- Không dùng từ lóng mà giọng máy đọc sai; bước soát trước giọng là chỗ bắt lỗi này.

### 5.3 Hình thật

Người dùng chọn cả hai cách, hình thật chiếm khoảng 15 đến 20% thời lượng:

- **Trong đồ vật của cảnh vẽ** (phần lớn): ảnh hoặc clip thật hiện trong màn hình `may-tinh`, `tivi`, khung ảnh, tờ báo… Đồ vật vẫn là hình phẳng, chỉ phần "mặt kính" là hình thật.
- **Toàn khung** (vài điểm nhấn mỗi chương): cắt hẳn sang ảnh hoặc clip thật, chữ của kênh đè lên được.

Bộ máy cần thêm:

- Một thành phần hình thật dùng chung: nhận đường dẫn tệp (ảnh hoặc clip), khung chữ nhật, cách cắt cho vừa khung, và với clip thì đoạn bắt đầu. Clip luôn tắt tiếng. Dùng được trong lớp phụ `them` và trong `canVat`.
- Một khuôn nhịp toàn khung cho hình thật, nhận `neo`, `ten`, `lech`, `them` như bốn khuôn đang có, có đẩy máy nhẹ như mọi nhịp khác.
- Các đồ vật có mặt kính (ít nhất `may-tinh` và `tivi`) nhận một nội dung tùy chọn cho mặt kính. Mặc định vẫn trung tính như hiện nay.
- Một lớp phủ màu mỏng tùy chọn trên hình thật để nó ngả về bảng màu của kênh; mức phủ do người dựng chỉnh khi nhìn ảnh.
- Bảng cảnh có cách ghi một nhịp dùng hình thật kèm mô tả thứ cần tìm, và `npm run duyet` liệt kê các hình thật cần có, giống mục "cần vẽ mới".
- `npm run kiem` báo lỗi khi một nhịp trỏ tới tệp hình thật không tồn tại, hoặc tệp không có dòng nào trong danh sách nguồn.
- Tài liệu: thêm mục hình thật vào `references/viet-canh.md` và bước tương ứng vào `references/quy-trinh-tap.md`.

Tệp và nguồn:

- Tệp nằm ở `public/<mã>/hinh-that/`, không vào git.
- Danh sách nguồn nằm ở `episodes/<mã>-<slug>/hinh-that.md`, vào git: mỗi tệp một dòng với các mục ở mục 3.
- Mẫu tập mới (`scripts/new-episode.mjs`) sinh sẵn tệp danh sách trống.

Mọi thứ thêm vào bộ máy phải trung tính: không tên, chữ hay mặc định nào gắn với tập AI; test dùng tệp giả.

### 5.4 Thứ tự làm và các chỗ người dùng duyệt

1. Đổi tên kênh và ghi câu mở vào tài liệu (5.1).
2. Mở tập `wi001`; viết lời năm chương và bảng cảnh chương 1, đánh dấu chỗ dùng hình thật. **Người dùng duyệt** `out/wi001/duyet.md` (lời, hình, tiền giọng), như cuối bước 1 của quy trình. Bảng cảnh các chương 2 đến 5 chưa viết.
3. Thêm khả năng hình thật vào bộ máy (5.3), có test.
4. Trợ lý đưa danh sách hình thật của chương 1 kèm đường dẫn. **Người dùng duyệt** rồi mới tải.
5. Dựng chương 1, chọn giọng, ghép giọng, xuất video theo bước 2 đến 4 của quy trình. **Người dùng xem video.**

## 6. Phần để người dựng tự quyết

- Tên thành phần, tên khuôn, cú pháp ghi hình thật trong bảng cảnh.
- Cách cắt cho vừa khung, mức phủ màu, chỗ nào trong chương 1 dùng hình thật, miễn giữ tỉ lệ ở 5.3.
- Thêm đồ vật có mặt kính nào ngoài `may-tinh` và `tivi`.
- Câu chữ cụ thể của lời kể, miễn giữ tiền đề, khung năm chương và luật giọng văn.

## 7. Điểm còn bỏ ngỏ

- Tên chính thức của tập và tiêu đề đăng: để sau khi có video chương 1.
- Giọng đọc của kênh: chọn ở bước 3, cần một giọng hợp lối kể tếu.
- Nhạc nền: vẫn chưa quyết, như thiết kế cũ.
