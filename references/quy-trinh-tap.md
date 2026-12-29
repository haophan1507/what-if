# Quy trình làm một chương: bốn bước

Viết cho trợ lý của phiên sau. Mục tiêu: ít token nhất mà hình vẫn đúng. Mỗi bước chỉ đọc đúng những tệp được nêu.
Không biết tập đang ở bước nào thì chạy `node scripts/status.mjs <mã>`: dòng "Bước tiếp theo" trả lời.

Luật chung cho cả bốn bước:

- Một trợ lý làm hết, ngay trong phiên. Không gọi trợ lý con, không nhờ trợ lý khác soát: `npm run kiem` là lượt soát.
- Không mở mã bộ máy (`src/hoat-hinh/`, `src/hinh/`) và không mở mã cảnh của tập cũ để "tham khảo". Thiếu thông tin thì thiếu ở
  `references/viet-canh.md` hoặc danh mục (`references/danh-muc.md`, `references/danh-muc/`): bổ sung vào đó (danh mục sinh từ mã,
  nên bổ sung ở chú thích trong mã rồi chạy `npm run danh-muc`), đừng đi đọc nguồn mỗi lần.
- Không gọi GenMax khi người dùng chưa đồng ý tiền giọng cho đúng lần gọi đó. Không đẩy, không gộp nhánh khi chưa được bảo.
- Người dùng chỉ dừng ở hai chỗ: duyệt kịch bản (cuối bước 1) và xem video (cuối bước 4); chương có hình thật thì thêm một chỗ: duyệt danh sách tệp trước khi tải (đầu bước 2).

Tập mới: `node scripts/new-episode.mjs <mã> <slug> "<tên tập>"`. Chương mới của tập đã có: thêm `{"n": N, "ten": "…"}` vào
`chapters` của `episode.json` và thêm `## Chương N` vào `bang-canh.md`.

## Bước 1: kịch bản và bảng cảnh, rồi người dùng duyệt

Đọc: `references/danh-muc.md` (mục lục, không mở trang chi tiết), `references/soat-truoc-giong.md`, và `bang-canh.md` của tập (có ví dụ ở đầu).
Danh mục có hai lớp: chọn nơi diễn ra cảnh trong "Gói địa điểm" trước, rồi lấy đồ của gói ấy và của lớp "Dùng chung".

1. Viết lời vào `episodes/<tập>/script/chNN.tts.txt`: số viết bằng chữ, mỗi đoạn cách nhau một dòng trống. Câu có con số phải có
   nguồn trong `nguon.md` và số `[n]` trong `nhap-chNN.md`.
   Câu mở của kênh: chương 1 của mọi tập vào thẳng câu hỏi, chưa chào: "Sẽ thế nào, nếu mai bạn thức dậy, …" (phần "…" là tiền đề
   của tập, một đến ba câu), rồi "Bạn dụi mắt một cái, không biết mình có đang ngủ mơ không." Ngay sau đó mới là lời chào, đứng
   riêng một đoạn để tạo tương phản: "Chào mừng bạn đến với kênh Ngủ Mơ."
   Giọng văn: kể như nói với bạn bè, xưng "bạn", hơi hài một chút; chỗ cười đến từ tình huống và ví von, không nhằm vào một người hay một nghề.
   Phát âm: chữ mà giọng đọc sai khai ở `channel/phat-am.json`, so đúng hoa thường và trọn từ; lời kể vẫn viết như bình thường.
   Ba dạng: `"TP": "thành phố"` (đọc bằng chữ khác); `"X": {"lang": "en"}` (gen riêng chữ đó bằng ngôn ngữ khác rồi ghép vào);
   `"AI": {"tep": "channel/am/ay-ai.mp3", "tocDo": 1.2}` (ghép một tệp âm thu sẵn, phát nhanh `tocDo` lần, không tốn credit cho chữ đó).
   Kênh đã chốt chữ AI theo dạng thứ nhất, `"AI": "ây ai"`: gen liền trong câu để cùng nhịp với lời. Hai dạng ghép đã thử và bỏ
   (đổi sang tiếng Anh thì chất giọng lệch, ghép tệp rời thì không liền nhịp). Đổi bảng thì chương có chữ đó phải gen lại.
   Thẻ giọng: giọng của kênh (`channel/giong.json`, model `eleven_v3`) đọc theo thẻ `{tên}` đặt ngay trước câu, tên bằng tiếng Anh
   chữ thường. Đặt ở chỗ đổi sắc thái (câu hỏi mở, chỗ gây cười, chỗ hạ giọng), khoảng một thẻ cho một đến ba câu; thiếu thẻ thì
   giọng dễ lên xuống quá tay. Năm thẻ đã nghe thử: `{curious}`, `{casual}`, `{serious}`, `{excited}`, `{whispers}`; thẻ khác thì
   nghe thử trước khi dùng cả chương. Thẻ viết ngoặc nhọn để không lẫn với mốc hiệu ứng `[tên giây]`; thẻ không tính vào số câu,
   số chữ hay bước soát, nhưng mỗi ký tự của thẻ vẫn tính tiền giọng.
2. Viết `bang-canh.md`: mỗi dòng một nhịp hình, khoảng 3 đến 5 giây một nhịp; câu dài hai ý thì hai dòng cùng số câu.
   Chỉ dùng tên có trong danh mục. Thứ thật sự cần mà chưa có thì viết `+tên`; mỗi chương tối đa ba thứ như vậy, vì mỗi món vẽ mới
   là khoản tốn nhất của cả quy trình. Mỗi người trong truyện một vai riêng.
   Một cảnh chỉ một bối cảnh, giờ và bố cục: các dòng có ghi ô Bối cảnh trong cùng cảnh phải trùng nhau, đổi thì mở cảnh mới.
   Nhịp dùng hình thật (ảnh, clip quay thật): khung `canVat`, ô Diễn tả mở bằng `hình thật:` rồi tả thứ cần tìm và cách hiện
   ("toàn khung", hoặc nằm trong đồ vật nào). Khoảng 15 đến 20% số nhịp, phần lớn nằm trong đồ vật. Bản duyệt gom chúng vào mục "Hình thật cần tìm".
3. Chạy `npm run duyet -- <mã>`, sửa cho tới khi không còn lỗi.
4. **Dừng.** Đưa người dùng `out/<mã>/duyet.md` và nói rõ ba điều họ đang duyệt: lời, hình (kể cả các thứ cần vẽ mới), tiền giọng.

Không làm ở bước này: không viết mã cảnh, không vẽ đạo cụ.

## Bước 2: dựng cảnh

Đọc: `references/viet-canh.md`, `references/danh-muc.md`, trang `references/danh-muc/<gói hoặc nhóm>.md` của các gói và nhóm mà chương
dùng (mục lục cho biết tên nào thuộc đâu), và tệp khung vừa sinh. Không đọc gì khác.

1. `node scripts/moc-cau.mjs <mã> --giong-tam` (mốc câu bằng giọng máy, không tốn tiền), rồi `npm run khung-canh -- <mã> <chương>`.
   Lệnh in ra dòng cần thêm vào `src/tap/<mã>/index.ts`; thêm nó.
   Chương có nhịp hình thật: tìm tệp ở Pexels, Pixabay hoặc Wikimedia Commons (với Wikimedia chỉ nhận CC0, phạm vi công cộng, CC BY),
   đưa người dùng danh sách kèm đường dẫn trang gốc và **chờ họ đồng ý rồi mới tải** về `public/<mã>/hinh-that/`; mỗi tệp ghi một dòng
   vào `hinh-that.md` của tập. Cách đặt vào cảnh: mục 8c của `viet-canh.md`.
2. Vẽ các thứ `+tên` trước: mỗi món một thành phần trong `src/hinh/do/`, có dòng chú thích `// Gốc: …` ngay trên, thêm vào bảng `DS`
   của `ds-do.tsx`, rồi `npm run danh-muc`. Xem món mới bằng một nhịp `canVat` trong chính cảnh dùng nó, không dựng trang thử riêng.
3. Thay từng nhịp mang dấu `CHUA_DIEN` (bỏ luôn dấu). Khung đã đặt sẵn đạo cụ và chữ ở giữa: chỉnh vị trí, cỡ, thời điểm, dáng người.
4. `npm run kiem -- <mã> --canh=<cảnh đầu>-<cảnh cuối của chương>`. Sửa hết lỗi. Mỗi cảnh báo hoặc sửa, hoặc ghi một dòng lý do.
5. Mở mỗi cảnh **một** ảnh `out/<mã>/nhip/canh-NN.png` (mỗi nhịp hai ô: 35% và 90% thời lượng) và đối chiếu các lỗi ở mục 9 của
   `viet-canh.md`. Không chụp từng khung lẻ. Tối đa hai vòng sửa rồi xem lại; còn lỗi sau vòng hai thì ghi lại và đi tiếp.
6. Ghi tên những nhịp có chuyển động riêng (lật, rung, trượt, đổi dáng) để người dùng để ý khi xem video: ảnh tĩnh không cho thấy độ mượt.

Mô hình nên dùng cho bước này: bậc giữa. Ngân sách tham khảo cho một chương khoảng 38 nhịp, 2 đạo cụ mới: khoảng 12 lệnh,
11 ảnh, 2 vòng sửa. Vượt gấp đôi mức này thì dừng lại xem mình đang đọc thừa gì.

## Bước 3: ghép giọng (chỉ chạy lệnh)

```sh
node scripts/soat-kich-ban.mjs <mã> --ghi     # xem bảng, xử lý từng dòng theo references/soat-truoc-giong.md
node scripts/soat-kich-ban.mjs <mã> --chot
node scripts/gen-voice.mjs <mã> --dry-run     # số ký tự sẽ gen
node scripts/gen-voice.mjs <mã> --only <chương> --da-duoc-dong-y   # TỐN TIỀN: cờ này chỉ thêm khi người dùng đã đồng ý
```

Chưa chọn giọng của kênh (`channel/giong.json` chưa có `voiceId`) thì dừng và hỏi người dùng; lệnh nghe thử là `scripts/mau-giong.mjs`.
Tập chưa có `voice.voiceId` trong `episode.json` thì lấy trọn bộ của kênh (hãng, model, giọng, ngôn ngữ, tốc độ, `stability`); dòng
"Giọng: …" mà `--dry-run` in ra là bộ sẽ dùng, đọc nó trước khi xin tiền. `eleven_v3` chỉ nhận `stability` 0, 0.5 hoặc 1. Chương dài
hơn giới hạn của model được gen từng mảnh rồi nối lại (cần `ffmpeg`); lỗi giữa chừng thì chạy lại, mảnh đã gen không tính tiền lần nữa.
Muốn xem hình trước khi có giọng thật: bỏ bước này, chạy bước 4 với `--giong-tam`.

## Bước 4: xuất video

```sh
npm run tap -- <mã>              # giọng thật; thêm --giong-tam nếu chưa có giọng thật
node scripts/status.mjs <mã>
```

Giọng thật dài ngắn khác giọng máy, nên lệnh có thể nhắc nhịp dưới 1,5 giây hoặc chữ hiện dưới 1 giây: chỉnh `lech`, `tu`, `den`
của đúng những nhịp bị nhắc rồi chạy `npm run xuat -- <mã>` (chỉ xuất lại cảnh đã đổi). Sau đó đưa người dùng đường dẫn
`out/<mã>/chuong-N.mp4` cùng danh sách nhịp có chuyển động riêng. Họ góp ý theo số giây; sửa gộp một lượt rồi `npm run xuat`.

## Khi quy trình vướng

- Thêm một chương làm nhịp cuối của chương trước dài ra (nó kéo tới câu đầu chương mới), nên vài giây cuối chương trước đổi nhẹ.
  Muốn chứng minh phần còn lại không đổi: `node scripts/so-khung.mjs luu <mp4 cũ> <thư mục>` trước, `so <mp4 mới> <thư mục>` sau.
- Lệnh báo lỗi neo: câu trong lời đã đổi. Chạy lại `npm run khung-canh -- <mã> <chương>`: nó không ghi đè, chỉ kể câu nào chưa có nhịp
  và neo nào không còn câu.
- Thiếu vai, bối cảnh hoặc dáng người (đi, ngồi, nằm): không tự thêm vào bộ máy. Đổi cách diễn tả trong bảng cảnh, hoặc hỏi người dùng.
- Một điều phải tra trong mã bộ máy mới biết: tra một lần, rồi ghi vào `references/viet-canh.md` để lần sau không phải tra.
