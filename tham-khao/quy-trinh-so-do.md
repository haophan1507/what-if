# Số đo quy trình mới: chương 2 của wi001

Lập ngày 2026-12-25. Chương 2 ("ngày ba đến ngày năm") được dựng bằng đúng quy trình trong `references/quy-trinh-tap.md`:
một trợ lý, làm trong phiên, không trợ lý con, không lượt soát riêng.

## Kết quả

| | Chương 1 (cách cũ, cổng 2) | Chương 2 (quy trình mới) |
|---|---|---|
| Độ dài | 196 giây, 45 câu, 65 nhịp, 7 cảnh | 149 giây, 38 câu, 38 nhịp, 7 cảnh |
| Đạo cụ vẽ mới | 34 món (cả kho) | 2 món (tủ lạnh, bóng bầu dục) |
| Mã cảnh | 673 dòng | 322 dòng |
| Lượt trợ lý | 8 trợ lý con cho đạo cụ và cảnh, cộng các lượt soát | 1 (chính phiên làm việc), cộng 1 lượt soát cuối cho cả nhánh quy trình (khoảng 231 nghìn token, 22 lượt gọi công cụ) |
| Lệnh đã chạy để dựng | không ghi riêng; cả phần lặp lại khoảng 150 lượt gọi công cụ | 12 lệnh |
| Ảnh phải xem | 3 bảng đo cộng ảnh khung lẻ (không ghi số) | 11 ảnh (7 bảng nhịp ở vòng đầu, 4 ở vòng hai) |
| Vòng sửa hình | 1 vòng sửa và soát lại cho mỗi việc, rồi 2 đợt sửa theo góp ý người xem | 2 vòng (10 chỗ, rồi 2 chỗ) |
| Token | ít nhất 1,5 triệu (số các trợ lý con tự báo) | ước chừng 60 đến 80 nghìn nội dung mới (xem dưới) |

**Về con số token của chương 2:** tôi không có đồng hồ đo token theo từng đoạn của phiên, nên đây là ước lượng từ kích thước tệp, không phải
số đo: tài liệu phải đọc khoảng 37 KB (sổ tay viết cảnh, danh mục, khung mã), mã viết ra khoảng 20 KB, và 11 ảnh. Con số này chưa tính phần
ngữ cảnh của phiên được đọc lại ở mỗi lượt; trong một phiên mới, mỏng, phần đó nhỏ, còn trong phiên dài như phiên lập ra quy trình này thì lớn.
Hai cột cũng không cùng cách đếm (cột trái là tổng các trợ lý con tự báo), nên chỉ nên đọc là "giảm cỡ mười lần trở lên", đừng đọc là tỉ số chính xác.

## Cái gì làm giảm

1. **Khung mã sinh sẵn từ bảng cảnh.** 38 nhịp có sẵn neo, tên, khuôn, đạo cụ và chữ; trợ lý chỉ chỉnh vị trí, thời điểm, dáng. Mã qua kiểm kiểu ngay lần đầu.
2. **Sổ tay và danh mục thay cho việc đọc mã bộ máy.** Hai tệp, khoảng 23 KB, thay cho việc mở hàng chục tệp nguồn.
3. **Một lệnh `kiem` thay cho lượt soát của trợ lý khác**, và bảng nhịp hai ô thay cho ảnh khung lẻ.
4. **Bảng cảnh chỉ dùng hình có sẵn**: 2 món vẽ mới thay vì vẽ theo từng ý nảy ra.

## Quy trình còn hở ở đâu (đã vá trong lần này)

- Sổ tay chưa nói cách vẽ đạo cụ mới và chưa có chữ ký của `The`, `BongThoai`, `Phang`, `GanDau`: phải mở mã ba lần. Đã thêm mục 8b vào `references/viet-canh.md`.
- Vai của "bạn" đổi giữa tập (từ 07:00 thứ Ba là `ban-toc-dung`), và điều này chỉ nằm trong một dòng chú thích của mã chương 1. Trợ lý dựng đã đổi nhầm sang `ban`; lượt soát cuối mới bắt được. Chưa vá bằng máy: cần một bảng "người trong truyện là vai nào, từ lúc nào" của từng tập.
- Mười chỗ sửa ở vòng đầu đều là chữ hoặc đồ đè lên mặt, tay, mặt trăng. Sổ tay giờ có toạ độ chữ cho cận mặt, vị trí đèn và trăng của phố, và hai lỗi mới ở mục 9.
- Lệnh `so-khung` lấy mẫu theo tỉ lệ độ dài phim nên báo oan khi phim dài thêm 0,13 giây. Đã sửa: bản lưu ghi lại mốc giây.
- Bài thử danh mục đếm cứng 34 đạo cụ nên vỡ khi thêm món mới. Đã nới.

## Chưa đo được

- **Độ mượt của chuyển động và tiếng**: chỉ người xem video mới đánh giá được. Các nhịp có chuyển động riêng cần để ý ở chương 2:
  tủ lạnh mở và tay ôm đầu (giây 8 đến 12), lịch lật (15 và 101), bóng biển báo đổi dạng (27 đến 31), đèn rọi mở (38),
  tín hiệu trượt vào não và bóng lạ lọt qua cửa (52 đến 60), cửa hé lộ bóng người (86 đến 89), cây mọc quanh Randy (104 đến 110),
  não nổi trên sóng (110 đến 113), não đi qua cửa ở nhịp cuối (142 đến 149).
- **Giọng thật**: chương 2 dùng giọng tạm. Bước 3 và phần chỉnh mốc giây sau giọng thật của bước 4 chưa chạy lần nào.
- **Quy trình trong một phiên mới hoàn toàn** bằng mô hình bậc giữa: lần đo này do chính phiên đã viết ra bộ máy thực hiện, nên có lợi thế biết sẵn.
- **Chương 1 sau khi thêm chương 2**: 5.493 trên 5.871 khung trùng tuyệt đối với bản đã duyệt. 378 khung khác nằm ở bốn đoạn; ba đoạn đầu
  (giây 12,6 đến 15,7; 87,5 đến 90,0; 96,5 đến 98,9) khác dưới mức mắt thấy và tôi chưa tìm ra nguyên nhân; đoạn cuối (191,9 đến 195,7) khác thấy được
  vì nhịp cuối nay kéo tới câu đầu chương 2 nên máy quay trôi chậm hơn.
