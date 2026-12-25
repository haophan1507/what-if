<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# thoi-gian

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `dong-ho-bao-thuc` | `DongHoBaoThuc` | `gio`, `rung`, `tayChan` | Gốc: giữa chân đồng hồ, trên mặt đặt. Cao 208, có tay chân thì cao 262. rung: 0 đến 1, độ rung chuông. tayChan: mọc tay chân, hai tay đẩy sang phải. | `do-thoi-gian.tsx` |
| `dong-ho-treo` | `DongHoTreo` | `gio` | Gốc: tâm mặt đồng hồ. Đường kính 264. gio: 0 đến 24, có phần lẻ. | `do-thoi-gian.tsx` |
| `dong-ho-cat` | `DongHoCat` | `day` | Gốc: giữa đáy, trên mặt đặt. Cao 300, rộng 172. day: 0 đến 1, phần cát đã rơi xuống bầu dưới. | `do-thoi-gian.tsx` |
| `dong-ho-bam-gio` | `DongHoBamGio` | `gio`, `bam`, `donVi` | Gốc: tâm mặt đồng hồ. Đường kính 320, núm bấm nhô tới y = -222. gio: số giờ đã trôi, hiện phần nguyên thành chữ ("17 GIỜ"); kim và cung đỏ quay một vòng mỗi 24 giờ. bam: 0 đến 1, núm đang bị ấn. donVi: chữ dưới con số, mặc định "GIỜ". | `do-thoi-gian.tsx` |
