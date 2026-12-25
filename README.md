# what-if

Kho dựng video kênh What If: video giải thích bằng hình phẳng, vẽ bằng mã SVG và dựng bằng Remotion (1920×1080, 30 khung mỗi giây).
Mỗi tập có kịch bản trong `episodes/`, cảnh trong `src/tap/`, và được xuất thành video bằng một lệnh.

## Cần có

- macOS có giọng tiếng Việt "Linh", dùng cho giọng tạm. Thiếu giọng này thì lệnh dừng và chỉ cách cài.
- Node 24.
- `ffmpeg` và `ffprobe` (cài bằng `brew install ffmpeg`).
- Mạng ở lần chạy đầu, để tải phông chữ và trình duyệt của Remotion.

## Dựng video từ đầu

```sh
npm ci
npm run tap -- wi001 --giong-tam
```

Lệnh thứ hai đọc kịch bản bằng giọng máy, trộn tiếng động rồi xuất hình; không tốn tiền. Video nằm ở `out/wi001/chuong-1.mp4`.

## Các lệnh khác

- `npm run xuat -- wi001` chỉ xuất lại những cảnh đã đổi rồi nối thành chương, dùng mốc câu và tiếng đang có.
- `npm run xem-nhip -- wi001 1-7` chụp mỗi nhịp một ảnh, ghép thành bảng trong `out/wi001/nhip/` và nhắc những chỗ hiện quá ngắn.
- `node scripts/status.mjs wi001` cho biết tập đang ở bước nào và phần nào đã cũ.
- `npm run cong-2` gom gói duyệt vào `out/cong-2/`, chạy sau `tap` và `xem-nhip`.
- `node scripts/soat-kich-ban.mjs wi001 --ghi` soát kịch bản bằng máy và ghi vào `soat.md`; `--chot` để chốt bản đã soát.
- `node scripts/gen-voice.mjs wi001 --dry-run` liệt kê chương sẽ gen giọng và số ký tự, không gọi dịch vụ. Lệnh cần `VOICE_ID` trong `.env` (xem `.env.example`) hoặc `voice.voiceId` trong `episode.json`.

## Bốn bước của một tập

Chi tiết cho người (và trợ lý) làm tập mới nằm ở `references/quy-trinh-tap.md`. Tóm tắt:

1. **Duyệt kịch bản.** Viết lời và `bang-canh.md` (chỉ dùng hình có trong `references/danh-muc.md`), chạy `npm run duyet -- <mã>`, người dùng duyệt `out/<mã>/duyet.md`. Tập mới mở bằng `node scripts/new-episode.mjs`.
2. **Dựng cảnh.** `npm run khung-canh -- <mã> <chương>` sinh khung mã cảnh; điền theo `references/viet-canh.md`; `npm run kiem -- <mã>` soát và chụp bảng xem nhịp.
3. **Ghép giọng.** `node scripts/soat-kich-ban.mjs <mã> --chot` rồi `node scripts/gen-voice.mjs <mã> --da-duoc-dong-y` (lệnh từ chối chạy thật khi thiếu cờ này). **Lệnh gen giọng và `scripts/mau-giong.mjs` là hai lệnh duy nhất trong kho gọi dịch vụ tính tiền.**
4. **Xuất video.** `npm run tap -- <mã>`, chỉnh các mốc giây bị nhắc, `npm run xuat -- <mã>`.

`node scripts/status.mjs <mã>` in ra bước tiếp theo. Thêm vai, bối cảnh hoặc đạo cụ thì chạy `npm run danh-muc` để sinh lại danh mục.
