<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# so-lieu

## Đạo cụ

Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `to-lich` | `ToLich` | `ngay`, `chu` | Gốc: tâm tờ lịch. Rộng 256, cao 306. ngay: phần nguyên là số đang hiện, phần lẻ là độ lật sang ngày sau (chạy ngay từ 4 đến 11 thì lịch lật lần lượt bảy tờ). | `do-so-lieu.tsx` |
| `so-ky-luc` | `SoKyLuc` | `mo`, `khoa`, `chu1`, `chu2` | Gốc: giữa mép dưới của sổ khi đóng. Rộng 250, cao 300; mở ra thì bìa lật sang trái, tới x = -368. mo: 0 (đóng) đến 1 (mở hết). khoa: 0 đến 1, đai và ổ khóa trượt vào rồi càng khóa sập xuống; chỉ dùng khi mo = 0. | `do-so-lieu.tsx` |
| `ban-do` | `BanDo` | `ghim`, `kinh`, `vi`, `chu` | Gốc: tâm tấm bản đồ thế giới. Rộng 640, cao 400. kinh, vi: kinh độ (-180 đến 180) và vĩ độ (-60 đến 85) của chỗ cắm ghim. ghim: 0 (không có ghim) đến 1 (ghim đã rơi xuống và cắm); chu: nhãn hiện cạnh ghim khi đã cắm, bỏ trống thì không có nhãn. Chỉ có mức cả thế giới: hai nơi gần nhau sẽ trùng một chỗ. | `do-so-lieu.tsx` |
| `kim-do` | `KimDo` | `muc`, `giaTri`, `nhan1`, `nhan2` | Gốc: tâm mặt đồng hồ đo. Đường kính 320. muc: 0 đến 1, kim quay nửa vòng từ trái sang phải, qua vùng xanh, vàng rồi đỏ. giaTri: con số lớn dưới kim; nhan1, nhan2: dòng chữ nhỏ trên và dưới con số. Bỏ trống thì không hiện. | `do-so-lieu.tsx` |
| `bieu-do` | `BieuDo` | `muc`, `diem`, `chu`, `nhan`, `co` | Gốc: giữa trục ngang. Rộng 900, cao 470. muc: 0 đến 1, đường biểu đồ chạy từ trái sang phải; cờ mọc lên khi đường qua đỉnh cao nhất. diem: các điểm (u, cao) của đường, cả hai từ 0 đến 1, u tăng dần, điểm đầu u = 0 và điểm cuối u = 1; bỏ trống thì dùng đường đi lên có một đỉnh. nhan: tên trục ở góc trái trên; chu: chữ trên cờ. co: false, hoặc chu trống, thì không có cờ. | `do-so-lieu.tsx` |
| `thanh-tien-do` | `ThanhTienDo` | `so`, `tong`, `nhan`, `donVi` | Gốc: tâm thẻ. Rộng 900, cao 190. tong: số ô (1 đến 20). so: 0 đến tong, có phần lẻ thì ô đang tô mới đầy một phần. nhan: chữ bên trái; donVi: chữ sau con số bên phải ("3/10 NGÀY"). Bỏ trống thì không hiện. | `do-so-lieu.tsx` |
