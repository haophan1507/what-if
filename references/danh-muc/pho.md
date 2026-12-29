<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# pho

## Địa điểm

| Địa điểm | Giờ | Bố cục | Chân người (y, cỡ) | Vùng chữ | Màu chữ | Ghi chú |
|---|---|---|---|---|---|---|
| `pho` | `ngay`, `hoang-hon`, `dem` | `thuong`, `rong` | vỉa hè 866, cỡ 1,2; lòng đường 1010, cỡ 1,4 | thuong: trời giữa, x 480–1080, y 0–480; rong: trời giữa, x 260–1370, y 0–530 | ngay: muc; hoang-hon: muc; dem: trang |  |

Bố cục `rong`, chỗ đứng gợi ý: `pho` x 560.

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `bien-bao` | `BienBao` | `bongNguoi`, `chu` | Gốc: chân cột, trên mặt đất. Cao 470, rộng 164, dáng gần bằng một người. bongNguoi: 0 đến 1, bóng đổ trên đất (dài khoảng 400 về bên trái) đổi từ hình biển sang hình người đang vẫy tay. | `do-pho.tsx` |
| `xe-hoi` | `XeHoi` | `quang`, `thuoc`, `chu`, `mau` | Gốc: giữa hai bánh, trên mặt đường. Dài 630, cao 258, đầu xe quay sang phải. quang: quãng xe đã đi (đơn vị hình), chỉ để quay bánh. thuoc: chiều dài thước dây kéo ra sau đuôi xe (đơn vị hình), từ 240 trở lên thì hiện chu (số đo ghi trên thước), nếu có. | `do-pho.tsx` |
| `to-bao` | `ToBao` | `chu` | Gốc: tâm tờ báo. Tờ báo giấy mở một mặt: rộng 420, cao 560. chu: dòng tên báo ở đầu trang, tự thu cỡ; bỏ trống thì là một dải xám. Thân bài là các vạch, không có chữ. | `do-pho.tsx` |
| `den-giao-thong` | `DenGiaoThong` | `den` | Gốc: chân cột, trên mặt đất. Cao 480, hộp đèn rộng 116. den: bóng đang sáng ('do', 'vang' hoặc 'xanh'); hai bóng kia tối. | `do-pho.tsx` |
