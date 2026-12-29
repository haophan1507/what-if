# what-if

Kho dựng video kênh Ngủ Mơ: video giải thích bằng hình phẳng, vẽ bằng mã SVG và dựng bằng Remotion (1920×1080, 30 khung mỗi giây).

Kho gồm hai phần dùng chung cho mọi tập, và chưa chứa tập nào:

- **Luồng làm tập**: các lệnh trong `scripts/` đưa một tập đi qua bốn bước, từ kịch bản tới video.
- **Kho hình**: người, bối cảnh, đạo cụ và bộ máy dựng cảnh trong `src/`, liệt kê ở mục lục `references/danh-muc.md`, chi tiết từng nhóm và gói ở `references/danh-muc/`. Kho chia hai lớp: lớp chung dùng ở mọi cảnh, và các gói địa điểm (nhà, văn phòng, trường học…), mỗi gói thuộc một thời đại; danh sách gói ở `src/hinh/goi.ts`.

## Cần có

- macOS có giọng tiếng Việt "Linh", dùng cho giọng tạm. Thiếu giọng này thì lệnh dừng và chỉ cách cài.
- Node 24.
- `ffmpeg` và `ffprobe` (cài bằng `brew install ffmpeg`).
- Mạng ở lần chạy đầu, để tải phông chữ và trình duyệt của Remotion.

```sh
npm ci
npm test
npm run typecheck
```

## Thư mục

| Chỗ | Chứa gì |
|---|---|
| `episodes/<mã>-<slug>/` | Dữ liệu của một tập: `episode.json`, lời kể `script/chNN.tts.txt`, bản nháp có nguồn `nhap-chNN.md`, `nguon.md`, `bang-canh.md`, `sfx-moc.json`, `soat.md`. Giọng thật nằm ở `audio/` (không vào git). |
| `src/tap/<mã>/` | Mã cảnh của tập; `src/tap/index.ts` là danh sách các tập. |
| `src/hinh/` | Kho hình: `nguoi/` (khung người và sổ vai), `canh/` (bối cảnh), `do/` (đạo cụ), bảng màu, chữ. |
| `src/hoat-hinh/` | Bộ máy dựng cảnh: nhịp, khuôn nhịp, máy quay, mốc câu. |
| `src/bang/` | Các bảng duyệt hình, xem trong Studio. |
| `scripts/` | Lệnh của luồng; phần dùng chung ở `scripts/lib/`, test ở `scripts/test/`. |
| `references/` | Sổ tay: `quy-trinh-tap.md`, `viet-canh.md`, `soat-truoc-giong.md`, `danh-muc.md` và `danh-muc/` (sinh tự động). |
| `channel/` | Thiết lập của kênh: luật soát kịch bản, giọng đã chọn. |
| `tham-khao/explainer-video/` | Mã mẫu về phong cách hình, chỉ để đối chiếu (xem `NGUON.md`). |
| `public/<mã>/`, `out/<mã>/` | Tệp sinh ra: mốc câu, tiếng đã trộn, clip, video. Không vào git. |

## Bốn bước của một tập

Chi tiết cho người (và trợ lý) làm tập nằm ở `references/quy-trinh-tap.md`. Tóm tắt:

0. **Mở tập.** `node scripts/new-episode.mjs <mã> <slug> "<tên tập>"` tạo `episodes/<mã>-<slug>/`, `src/tap/<mã>/` và đăng ký tập. Mã tập gồm hai chữ và số, ví dụ `wi001`.
1. **Duyệt kịch bản.** Viết lời và `bang-canh.md` (chỉ dùng hình có trong `references/danh-muc.md`), chạy `npm run duyet -- <mã>`, người dùng duyệt `out/<mã>/duyet.md`.
2. **Dựng cảnh.** `npm run khung-canh -- <mã> <chương>` sinh khung mã cảnh; điền theo `references/viet-canh.md`; `npm run kiem -- <mã>` soát và chụp bảng xem nhịp.
3. **Ghép giọng.** `node scripts/soat-kich-ban.mjs <mã> --chot` rồi `node scripts/gen-voice.mjs <mã> --da-duoc-dong-y` (lệnh từ chối chạy thật khi thiếu cờ này). **Lệnh gen giọng và `scripts/mau-giong.mjs` là hai lệnh duy nhất trong kho gọi dịch vụ tính tiền.**
4. **Xuất video.** `npm run tap -- <mã>`, chỉnh các mốc giây bị nhắc, `npm run xuat -- <mã>`. Video nằm ở `out/<mã>/chuong-N.mp4`.

`node scripts/status.mjs <mã>` in ra bước tiếp theo; không kèm mã thì liệt kê mọi tập.

## Các lệnh khác

- `npm run tap -- <mã> --giong-tam` đọc kịch bản bằng giọng máy, trộn tiếng động rồi xuất hình; không tốn tiền. Dùng để xem hình trước khi có giọng thật.
- `npm run xuat -- <mã>` chỉ xuất lại những cảnh đã đổi rồi nối thành chương, dùng mốc câu và tiếng đang có.
- `npm run xem-nhip -- <mã> <cảnh>` chụp mỗi nhịp một ảnh, ghép thành bảng trong `out/<mã>/nhip/` và nhắc những chỗ hiện quá ngắn.
- `node scripts/soat-kich-ban.mjs <mã> --ghi` soát kịch bản bằng máy và ghi vào `soat.md`; `--chot` để chốt bản đã soát.
- `node scripts/gen-voice.mjs <mã> --dry-run` liệt kê chương sẽ gen giọng và số ký tự, không gọi dịch vụ. Giọng lấy từ `channel/giong.json`; kênh chưa chọn giọng thì lệnh cần `VOICE_ID` trong `.env` (xem `.env.example`) hoặc `voice.voiceId` trong `episode.json`.
- `npm run danh-muc` sinh lại `references/danh-muc.md` và `references/danh-muc/` sau khi thêm vai, bối cảnh hoặc đạo cụ.
- `npm run duyet-hinh` xuất mọi trang bảng duyệt vào `out/duyet-hinh/`; `-- BangCanh` chỉ xuất các bảng có tên bắt đầu như vậy. Xem riêng một nơi: `npx remotion still src/index.ts XemCanh out/duyet-hinh/x.png --props='{"ten":"pho","gio":"dem"}'`.
- `npm run studio` mở Remotion Studio: các bảng duyệt hình, và tập khai sau cùng nếu kho đã có tập.

## Tiếng động

Tiếng động nằm ở `public/sfx/<tên>/<tên>.mp3`; danh sách đang có ở `references/danh-muc.md`, nguồn và giấy phép từng tiếng ở `public/sfx/NGUON.md`.

- Tám tiếng chung (`ting`, `pop`, `whoosh`, `bup`, `keng`, `dung`, `sai`, `tich-tac`) do `npm run tao-sfx` tổng hợp bằng `ffmpeg`, không tải gì về.
- Tiếng nền của từng gói địa điểm đặt tên `nen-<gói>`; đây là bản thu thật, mỗi tệp thêm vào phải ghi nguồn và giấy phép.
- Trong lời kể viết mốc `[tên]` hoặc `[tên giây]` để phát đúng chỗ, chỉnh thêm trong `sfx-moc.json` của tập (cách khai ở đầu `scripts/tron-am.mjs`). `npm run duyet` báo lỗi nếu tập dùng một tiếng kho chưa có.
