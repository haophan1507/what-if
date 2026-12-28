---
name: lam-tap
description: Dùng khi người dùng muốn làm một tập hoặc một chương mới của kênh Ngủ Mơ (kho what-if), hoặc làm tiếp một tập đang dở (viết kịch bản, dựng cảnh, ghép giọng, xuất video).
---

# Làm một tập của kênh Ngủ Mơ

1. Chạy `node scripts/status.mjs <mã>` (không có mã thì `node scripts/status.mjs` để thấy mọi tập). Dòng "Bước tiếp theo" cho biết đang ở đâu.
2. Đọc `references/quy-trinh-tap.md` và làm đúng bước đó. Mỗi bước nêu rõ được đọc tệp nào; đừng đọc thêm.
3. Dừng hỏi người dùng ở cuối bước 1 (duyệt `out/<mã>/duyet.md`), cuối bước 4 (xem video), và nếu chương có hình thật thì ở đầu bước 2 (duyệt danh sách tệp trước khi tải).

Không gọi trợ lý con, không nhờ trợ lý khác soát, không gọi GenMax khi người dùng chưa đồng ý tiền giọng cho đúng lần gọi đó.
