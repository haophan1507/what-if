# Nguồn và giấy phép của tiếng động

Mỗi tiếng trong thư mục này phải có một dòng ở đây. Tiếng tải từ ngoài chỉ được thêm khi đã ghi rõ trang nguồn và giấy phép.

## Tiếng chung (tổng hợp)

Tạo bằng `npm run tao-sfx` theo công thức trong `scripts/lib/tieng.mjs`: sóng và nhiễu do `ffmpeg` sinh ra, không dùng bản thu nào nên không vướng giấy phép.
Tiếng có nhiễu khai `seed` cố định nên chạy lại ra đúng tệp cũ. Mức âm: đỉnh ở −3 dBFS, 48 kHz, stereo, mp3 192 kbps. Lệnh trộn hạ tiếng nhấn thêm 6 dB theo mặc định.

| Tên | Nghe ra sao | Dài | Dùng khi |
|---|---|---|---|
| `ting` | một nốt chuông cao, trong, ngân ngắn | 0,6 giây | chữ hoặc con số hiện ra |
| `pop` | tiếng "bốp" tròn, ngắn | 0,15 giây | một vật bật ra |
| `whoosh` | tiếng gió lướt, to dần rồi tắt | 0,5 giây | chuyển cảnh, vật trượt vào |
| `bup` | tiếng trầm, đục, như vật nặng đặt xuống | 0,3 giây | vật rơi, đóng dấu |
| `keng` | chuông kim loại gõ một tiếng, ngân dài | 1,2 giây | mốc quan trọng |
| `dung` | hai nốt đi lên, vui | 0,5 giây | đáp án đúng, việc xong |
| `sai` | tiếng rè trầm, cụt | 0,4 giây | đáp án sai, bị cấm |
| `tich-tac` | một cặp tích, tắc của đồng hồ | 1 giây, lặp được | thời gian trôi (khai trong `cues` để lặp tới câu chỉ định) |

## Tiếng nền của gói địa điểm

Chưa có. Tên dự kiến: `nen-nha`, `nen-van-phong`, `nen-truong-hoc`, `nen-phong-kham`, `nen-pho`, `nen-cong-vien`, `nen-quan-nuoc`.
