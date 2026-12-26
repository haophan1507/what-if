# Bộ kho rộng: 50 tiếng, 50 vai, 200 phương án nền, 200 đạo cụ

Trạng thái: **đã duyệt ngày 26/12/2026** (bốn điểm ở mục 4.2, 4.5, 5 và 7 đã chốt ngày 26/12/2026). Nối tiếp `2026-12-25-kho-hinh-hai-lop-design.md` (kho hai lớp, đã xong và đã gộp vào `main`).

## 1. Ý định

Người dùng muốn một bộ hình và tiếng đủ rộng để phần lớn kịch bản sau này chỉ việc chọn thứ có sẵn; thiếu gì thì vẽ thêm theo tập. Tiêu chí đã chốt: **dễ tái sử dụng nhất**, nên nền được ghép từ mảnh dùng chung thay vì vẽ tay từng bức.

| Phần | Đang có | Đích |
|---|---|---|
| Tiếng | 8 | 50 |
| Vai | 14 | 50 |
| Đạo cụ | 48 | 200 |
| Phương án nền | 16 (8 địa điểm × ngày, đêm) | khoảng 200 (50 địa điểm × giờ × bố cục) |

Các con số là "khoảng": lệch vài đơn vị không sao; danh sách tên ở dưới là ứng viên, đổi được khi kịch bản thật đòi thứ khác.

## 2. Mục tiêu, ngoài phạm vi, điều phải tránh

**Mục tiêu**
1. Thêm một địa điểm mới tốn khoảng 30–60 dòng ghép, không phải 110–150 dòng vẽ tay.
2. Mọi địa điểm có đủ các giờ mà nó hợp lý có, và hình giữa các địa điểm đều tay (cùng kiểu cửa, cùng cách đổi màu theo giờ).
3. Người viết bảng cảnh tìm được thứ cần mà không phải đọc cả kho: một trang mục lục ngắn, mỗi gói một trang chi tiết.
4. Mọi món mới đều qua bảng duyệt và được người dùng xem theo lô.

**Ngoài phạm vi**
- Người ngồi, nằm, đi; góc máy phối cảnh; nền chuyển động phức tạp. Người vẫn chỉ đứng, nền vẫn phẳng nhìn thẳng.
- Nhạc nền.
- Làm tập thật.

**Phải tránh**
- Hai trăm bức nền na ná nhau: mỗi địa điểm phải có ít nhất hai chi tiết đặc trưng vẽ riêng, nhìn thu nhỏ vẫn nhận ra là đâu.
- Bất cứ chữ, tên, tham số mặc định nào gắn với một câu chuyện cụ thể (luật "mặc định trung tính" giữ nguyên).
- Tải tệp tiếng khi người dùng chưa duyệt đúng tệp đó.
- Mọi ràng buộc trong `CLAUDE.md` giữ nguyên hiệu lực (không nét viền ở nhân vật, bóng và vệt sáng 14%, phông Be Vietnam Pro, không `Math.random()`/`Date.now()`, không lấy gì từ kênh mẫu hay từ `linh-di`).

## 3. Các cách đã cân nhắc

| Cách | Nội dung | Được | Mất |
|---|---|---|---|
| **A. Ghép từ mảnh (đã chọn)** | 50 địa điểm ghép từ bộ mảnh chung; mỗi địa điểm nhân với giờ và bố cục | Tái sử dụng cao, đều tay, thêm mới rẻ, sửa một chỗ đẹp cả kho | Nét riêng từng nơi phải bù bằng chi tiết đặc trưng |
| B. 200 địa điểm vẽ riêng | Mỗi nơi một tệp vẽ tay | Mỗi nơi rất riêng | Khối lượng gấp khoảng bốn lần, khó giữ đều, phần lớn không bao giờ dùng |
| C. Chỉ vẽ theo kịch bản | Không làm trước gì | Không vẽ thừa | Tập nào cũng chậm; không đạt ý "một bộ khá rộng" |

Người dùng chọn A ngày 26/12/2026 sau khi hỏi "cách nào dễ tái sử dụng nhất".

## 4. Nền: địa điểm, giờ, bố cục

### 4.1 Cách đếm

Một **phương án nền** = địa điểm × giờ × bố cục.

- **Giờ:** `ngay`, `dem`, và giờ mới `hoang-hon`. Địa điểm kín, không thấy trời (9 nơi, đánh dấu ở bảng dưới) chỉ có hai trạng thái dùng chung tên `ngay` (đèn sáng) và `dem` (tối).
- **Bố cục:** `thuong` (đủ đồ nền) và `rong` (cùng nơi, bớt đồ, chừa một khoảng trống lớn cho chữ hoặc cho đạo cụ to). Chỉ 21 địa điểm hay dùng nhất có bố cục `rong`.

Tổng: 41 × 3 + 9 × 2 = 141 phương án bố cục thường, cộng 21 × 3 = 63 phương án bố cục rộng, là **204**.

Trong bảng cảnh, cột "Bối cảnh" viết `<tên> <giờ> [rong]`, ví dụ `pho dem`, `bep hoang-hon rong`. Lệnh duyệt báo lỗi nếu địa điểm không có giờ hay bố cục đó.

### 4.2 Năm mươi địa điểm

Dấu ● là tám nơi đang có; **đậm** là nơi có bố cục `rong`; (kín) là nơi chỉ có hai trạng thái sáng và tối.

| Gói | Thời đại | Địa điểm |
|---|---|---|
| `nha` | hiện đại | **phong-ngu** ●, **phong-khach** ●, **bep**, phong-tam, san-nha |
| `van-phong` | hiện đại | **van-phong** ●, **phong-hop**, thang-may (kín) |
| `truong-hoc` | hiện đại | **lop-hoc** ●, **san-truong**, thu-vien |
| `phong-kham` | hiện đại | **phong-kham** ●, **phong-benh**, phong-mo (kín) |
| `pho` | hiện đại | **pho** ●, **nga-tu**, tram-xe-buyt, **cho** |
| `cong-vien` | hiện đại | **cong-vien** ●, san-choi |
| `quan-nuoc` | hiện đại | **quan-nuoc** ●, **nha-hang** |
| `mua-sam` (mới) | hiện đại | **sieu-thi**, cua-hang |
| `di-lai` (mới) | hiện đại | **san-bay**, nha-ga, trong-xe, trong-may-bay |
| `thien-nhien` (mới) | hiện đại | **bai-bien**, **nui**, **rung**, dong-lua, sa-mac |
| `lam-viec` (mới) | hiện đại | **phong-thi-nghiem**, nha-may, cong-truong, nong-trai |
| `giai-tri` (mới) | hiện đại | san-van-dong, rap-phim (kín), san-khau (kín) |
| `dac-biet` (mới) | hiện đại | vu-tru (kín), day-bien (kín), trong-co-the (kín), toa-an |
| `lang-xua` (mới) | cổ | lang-co, dinh-lang, cho-xua |
| `mai-sau` (mới) | tương lai | thanh-pho-tuong-lai, tram-vu-tru (kín), phong-dieu-khien (kín) |

`tron` (nền một màu) vẫn thuộc lớp chung và không tính vào 50.

Người dùng chốt: thời cổ là **Việt Nam xưa** (làng, đình, chợ), và đợt này hai gói `lang-xua`, `mai-sau` **chỉ làm nền**. Vai và trang phục đúng thời đại làm khi có tập cần; cho tới lúc đó bảng duyệt của hai gói này để nền trống, không đặt người hiện đại vào.

### 4.3 Bộ mảnh ghép

Đặt ở `src/hinh/canh/manh/`. Mỗi mảnh là một thành phần nhận màu và kích thước, không biết mình đang ở địa điểm nào.

| Nhóm | Mảnh | Tham số chính |
|---|---|---|
| Vỏ phòng | `Tuong`, `OpChan` (ốp chân tường có nẹp), `San` | kiểu sàn: gỗ, gạch ô, thảm, bê tông, đất, cỏ, cát, đường nhựa |
| Trời | `Troi` | giờ quyết định màu, mặt trời hay trăng, sao, mây |
| Đường chân trời | `ChanTroi` | kiểu: dãy nhà, hàng cây, đồi, núi, biển, đồng bằng |
| Cửa | `CuaSo`, `CuaRaVao` | kiểu khung (chữ thập, kính lớn, rèm vải, rèm lá, tròn); thứ nhìn thấy bên ngoài lấy từ `Troi` và `ChanTroi` |
| Ánh sáng | `DenTran`, `DenCay`, `CotDen` | ban đêm tự có vệt sáng `#FFFFFF24` |
| Đồ nền dùng lại | `KeDo` (kệ có đồ), `KhungTranh`, `BangTreo`, `ChauCayNen`, `BuiCay` | danh sách màu đồ trên kệ |

Chi tiết đặc trưng của từng địa điểm (quầy thuốc, băng chuyền hành lý, kệ hàng siêu thị…) vẽ trong tệp của địa điểm đó.

### 4.4 Màu theo giờ

Hiện mỗi bối cảnh có hai bảng màu chọn tay. Với ba giờ và 50 địa điểm, chọn tay 150 bảng là không giữ đều được. Thay bằng:

- Mỗi địa điểm khai **bảng màu ban ngày** và **một ánh cho mỗi giờ** (hằng `ANH` ở đầu tệp): màu mà vật trắng ngả sang ở giờ đó. Không khai thì dùng ánh chung.
- `theoGio(mau, gio, anh?)` và `bangTheoGio(ngay, gio, de?, anh?)` trong `src/hinh/canh/gio.ts` nhân màu ngày với ánh; ban đêm màu bớt rực một chút, màu vàng và cam bớt lục, trước khi nhân. Hàm thuần túy, có test.
- Ghi đè chỉ dành cho thứ phát sáng (đèn, kính sáng, màn hình) và vài màu có ghi lý do cạnh màu, tối đa 3 màu mỗi bảng mỗi giờ. Khi tám nơi đầu chuyển sang cách này, số màu ghi đè giảm từ 317 trên 346 xuống 22 trên 352; test giữ mức đó. Xem bằng `node scripts/do-mau-gio.mjs`.
- Nơi ngoài trời có cỏ nên khai ánh đêm ngả lam lục, ví dụ `#5A7CB6` của công viên; dưới ánh chung cỏ chỉ còn hơi xanh. Mảnh chung trong `manh/` có ánh riêng, không theo ánh của nơi.
- Hai mảng nằm sát nhau dễ nhập vào nhau ban đêm; cặp nào từng dính thì khai trong `SAT_NHAU` của `scripts/test/mau-gio.test.mjs`.
- Trời và chân trời (`manh/troi.tsx`) vẫn chọn tay cho cả ba giờ.

Chữ trên nền: màu chữ là dữ liệu của địa điểm theo từng giờ (xem 4.7). Mặc định ngày và hoàng hôn chữ mực, đêm chữ trắng; nơi nền tối cả khi sáng đèn (`vu-tru`, `day-bien`) khai chữ trắng ở mọi giờ.

### 4.5 Tám bối cảnh đang có

Người dùng chốt: **vẽ lại theo mảnh chung rồi duyệt lại**, không giữ nguyên từng điểm ảnh. Tám nơi cũ dùng cùng kiểu cửa, đèn, kệ và cùng `theoGio` với 42 nơi mới, để cả kho đều tay. Giữ lại bố cục tổng thể, chân người, vùng chữ và mảnh che của từng nơi, để bảng cảnh viết theo danh mục cũ vẫn đúng.

Cách nghiệm thu: xuất ảnh cũ và ảnh mới của từng nơi (ngày, đêm) đặt cạnh nhau thành một bảng so sánh cho người dùng duyệt. Cần một composition xuất một địa điểm ở cỡ đầy đủ theo tham số (tên, giờ, bố cục), và phải chụp ảnh gốc trước khi vẽ lại.

`bac-them` không chuyển, không thêm giờ, vẫn chỉ xem nội bộ.

### 4.6 Mảnh che người

Giữ lối hiện tại: mảnh `sau` và `truoc` khai bằng chú thích `// Mảnh truoc: …` ngay trên `export const`, nhận `gio`. Địa điểm mới nào có người đứng sau quầy, bàn, lan can thì có mảnh che riêng. Bố cục `rong` không dùng mảnh che.

### 4.7 Dữ liệu của địa điểm

Hiện chân người, vùng chữ và gói nằm trong chú thích cuối dòng của `ds-canh.tsx`, còn chỗ đứng trong bảng duyệt viết tay ở `BangCanh.tsx`. Với 50 địa điểm, chuyển hết sang **một tệp dữ liệu thuần** (`.ts`, không JSX) mà cả mã vẽ, lệnh danh mục, lệnh duyệt, lệnh sinh khung cảnh và bảng duyệt cùng đọc. Mỗi địa điểm khai: gói, các giờ có, các bố cục có, chân người và cỡ người, vùng chữ cho từng bố cục, màu chữ theo giờ, chỗ đứng mẫu và mảnh che dùng ở bảng duyệt.

Bố cục đi suốt đường ống: cột "Bối cảnh" của bảng cảnh nhận từ thứ ba `rong` (hiện từ thứ ba bị bỏ qua không báo), rồi tới dàn cảnh và thành phần bối cảnh.

## 5. Vai: 50

Vai vẫn là một dòng khai trong `src/hinh/nguoi/vai.ts`. Việc thật là mở rộng bộ phận để 50 vai không trùng nhau.

**Bộ phận thêm**
- Kiểu tóc, thêm 8 (đang có 11): đầu đinh, bob ngang cằm, xoăn dài, trọc, tết hai bên, đuôi thấp, bạc ngắn, tóc che một bên trán.
- Kiểu áo, thêm 7 (đang có 6): áo khoác, áo dài, váy liền, áo bảo hộ phản quang, đồng phục có cầu vai, áo bếp, áo có mũ trùm.
- Phụ kiện, thêm 6 (đang có 5): mũ lưỡi trai, mũ bảo hộ, khẩu trang, khăn cổ, tai nghe, mũ nghề (bếp, phi công…). Một vai mang được tối đa hai phụ kiện (trường `phuKien` thành danh sách). Mũ thay phần tóc phía trên đầu, để các kiểu tóc nhô cao không thò qua mũ. Tai nghe, mũ bảo hộ dùng chung một hình cho cả phụ kiện lẫn đạo cụ rời.
- Váy liền và áo dài cần sửa phần chân (hiện luôn vẽ hai ống quần).
- **Ba cỡ người** (người dùng chốt): người lớn như hiện nay; `thieu-nien` cao khoảng 82%, dùng cho năm vai học sinh; `tre-em` cao khoảng 62% (cỡ 6–8 tuổi), dùng cho `em-trai`, `em-gai`. Hai cỡ nhỏ có đầu to hơn tương đối. Đây là phần mở rộng của khung người chung, không sửa tỉ lệ người lớn; `CLAUDE.md` sẽ thêm một dòng ghi tỉ lệ hai cỡ nhỏ sau khi người dùng duyệt hình. Việc kéo theo: đầu thu phóng riêng với thân; máy quay cận mặt, đạo cụ cầm tay và đạo cụ bám thân (`ao-choang`, `ban-tay-lon`) phải tính theo cỡ; cỡ `tre-em` không đứng sau quầy, bàn (mảnh che sẽ che gần hết).

**Năm mươi vai** (● là 14 vai đang có)

| Nhóm | Vai |
|---|---|
| Dẫn chuyện (4) | ban ●, ban-toc-dung ●, ban-nu, ban-than ● |
| Gia đình (8) | bo, me, ong-lao ●, ba-lao ●, anh-trai, chi-gai, em-trai (trẻ em), em-gai (trẻ em) |
| Học đường (7) | co-giao ●, thay-giao, hoc-sinh-1 ●, hoc-sinh-2 ●, hoc-sinh-3 ●, hoc-sinh-4 (nữ), hoc-sinh-5 (nữ); cả năm cỡ thiếu niên |
| Công sở (6) | sep ●, sep-nu, dong-nghiep ●, dong-nghiep-nu, thuc-tap-sinh, bao-ve |
| Y tế, khoa học (6) | bac-si ●, bac-si-nam, y-ta, duoc-si, nha-khoa-hoc, benh-nhan |
| Dịch vụ, lao động (10) | phuc-vu ●, dau-bep, thu-ngan, giao-hang, tai-xe, tho-xay, nong-dan, phi-cong, tiep-vien, lao-cong |
| Công quyền, truyền thông (4) | canh-sat, linh-cuu-hoa, phong-vien, chinh-khach |
| Người ngoài (5) | nguoi-la ●, nguoi-qua-duong, khach-du-lich, van-dong-vien, nghe-si |

Luật cũ giữ nguyên: không vai nào trùng trọn bộ (tóc, da, áo, phụ kiện) với một vai của mẫu; kế hoạch phải có một test đối chiếu việc này (lập bảng sáu vai của mẫu từ `tham-khao/explainer-video/demo/index.html`, vì tên kiểu tóc hai bên khác nhau). Đồng phục là kiểu chung chung, không mang phù hiệu, chữ hay màu của một lực lượng có thật.

## 6. Đạo cụ: 200

Thêm năm nhóm vào lớp chung: `phuong-tien`, `an-uong`, `tu-nhien`, `cong-nghe`, `tien-bac`. (Nhóm đạo cụ tên `tu-nhien` để không trùng với gói địa điểm `thien-nhien`.) Nhóm của món vẫn là tên tệp `do-<nhóm>.tsx`.

| Nhóm / gói | Đang có | Đích | Ứng viên thêm |
|---|---|---|---|
| `ky-hieu` | 4 | 14 | dấu chấm than, dấu cộng, dấu trừ, dấu bằng, dấu phần trăm, bong bóng nghĩ, ngôi sao, trái tim, tia sét, vòng tròn khoanh |
| `so-lieu` | 6 | 14 | biểu đồ cột, biểu đồ tròn, cái cân, thước kẻ, nhiệt kế, bảng xếp hạng, biểu đồ tháp tầng, thanh so sánh hai bên |
| `thoi-gian` | 4 | 8 | lịch tháng, đồng hồ số, dòng thời gian, mặt trăng theo tuần |
| `co-the` | 4 | 12 | tim, phổi, dạ dày, xương, mắt cắt lớp, răng, tế bào, giọt máu |
| `minh-hoa` | 8 | 12 | bóng đèn ý tưởng, kính lúp, đám mây mưa, ngọn lửa |
| `phuong-tien` (mới) | 0 | 12 | xe máy, xe buýt, xe đạp, xe tải, xe cứu thương, tàu hỏa, máy bay, tàu thủy, tên lửa, trực thăng, taxi, xe đẩy hàng |
| `an-uong` (mới) | 0 | 12 | tô phở, bánh mì, đĩa cơm, quả táo, chuối, chai nước, lon nước, bánh ngọt, pizza, rau củ, trứng, hộp sữa |
| `tu-nhien` (mới) | 0 | 12 | hoa, tảng đá, đám mây, cầu vồng, bông tuyết, giọt nước, cây xương rồng, hành tinh, trái đất, con mèo, con chó, con chim |
| `cong-nghe` (mới) | 0 | 12 | điện thoại, máy tính bảng, tai nghe, máy ảnh, robot, pin, ổ cắm, vệ tinh, màn hình lớn, tay cầm chơi game, loa, con chip |
| `tien-bac` (mới) | 0 | 8 | tờ tiền, đồng xu (đưa `Xu` đang có vào danh mục), ví, thẻ ngân hàng, két sắt, heo đất, hóa đơn, túi tiền |
| `nha` | 7 | 16 | giường, bàn ăn, nồi, chảo, bồn rửa, gương, máy giặt, quạt, đèn bàn |
| `van-phong` | 2 | 10 | máy in, ghế xoay, bảng trắng, điện thoại bàn, cốc bút, tủ hồ sơ, máy chiếu, thẻ nhân viên |
| `truong-hoc` | 2 | 10 | cặp sách, cuốn sách, quả địa cầu, bút chì, thước ê-ke, trống trường, kính hiển vi, bảng điểm |
| `phong-kham` | 2 | 10 | ống tiêm, vỉ thuốc, giường bệnh, máy đo nhịp tim, cáng, băng gạc, cân sức khỏe, bình truyền |
| `pho` | 3 | 10 | thùng rác công cộng, trụ nước, biển tên đường (không chữ), ghế chờ, quầy hàng rong, hàng rào, vạch sang đường |
| `cong-vien` | 2 | 6 | xích đu, cầu trượt, đài phun nước, bập bênh |
| `quan-nuoc` | 4 | 8 | khay, máy pha, thực đơn cầm tay, ly có ống hút |
| `mua-sam` (mới) | 0 | 4 | xe đẩy siêu thị, giỏ hàng, túi giấy, máy tính tiền |
| `di-lai` (mới) | 0 | 4 | vali, vé, hộ chiếu (không quốc huy), bảng giờ |
| `lam-viec` (mới) | 0 | 6 | ống nghiệm, bình tam giác, xẻng, cờ lê, bao tải, máy khoan |
| **Cộng** | **48** | **200** | |

Luật cho mọi món: gốc tọa độ ghi trong chú thích `// Gốc: …`; chữ trên món là tham số, mặc định trống hoặc trung tính; món có chuyển động thì nhận tham số 0…1 và `t`, không tự đọc khung hình; không vẽ nhãn hiệu, quốc kỳ, quốc huy, mặt người thật. Bản đồ và trái đất chỉ ở mức thế giới như `ban-do` hiện nay.

Ba món hiện có trái luật "chữ là tham số" sẽ sửa trong đợt này: `cong-tac` (chữ "BẬT", "TẮT" viết cứng), `so-ky-luc` (tên lệch với chữ mặc định, đổi tên thành `cuon-so`), chú thích của `to-lich`.

## 7. Tiếng: 50

**Tổng hợp bằng `ffmpeg`: 26** (8 đang có, thêm 18). Thêm vào `CONG_THUC` trong `scripts/lib/tieng.mjs`, tạo bằng `npm run tao-sfx`, tiếng có nhiễu phải khai `seed`.

| Nhóm | Tiếng thêm |
|---|---|
| Giao diện | `bip`, `bip-doi`, `click`, `tach` (màn trập), `bloop`, `lap-lanh` |
| Chuyển động | `vut-len`, `vut-xuong`, `gio-thoi` |
| Va chạm | `go-cua`, `no` |
| Cảnh báo | `bao-dong`, `coi-hu`, `re` (nhiễu điện) |
| Nhịp | `tim-dap`, `nhay-so` (đếm số lách tách), `rung-may` (điện thoại rung), `chuong-dien-thoai` |

Đổi cách chuẩn hóa: đưa mọi tiếng tổng hợp về cùng mức to trung bình rồi mới chặn đỉnh ở −3 dBFS, để các tiếng nghe to ngang nhau (hiện `sai` to hơn `ting` khoảng 7 dB). Đo bằng `mean_volume` của bộ lọc `volumedetect`, vì tiếng ngắn dưới nửa giây không đo được theo LUFS. Tám tiếng cũ tạo lại theo cách mới; người dùng nghe lại một lượt.

**Bản thu CC0: 24.** Không tệp nào được tải trước khi người dùng duyệt đúng tệp đó.

| Nhóm | Tiếng |
|---|---|
| Nền của gói cũ (7, đã có danh sách ứng viên) | `nen-nha`, `nen-van-phong`, `nen-truong-hoc`, `nen-phong-kham`, `nen-pho`, `nen-cong-vien`, `nen-quan-nuoc` |
| Nền mới (5) | `nen-mua`, `nen-bien`, `nen-rung`, `nen-dam-dong`, `nen-may-moc` |
| Tiếng đời (12) | `cua-mo`, `cua-dong`, `buoc-chan`, `vo-tay`, `cuoi` (đám đông cười), `o-a` (đám đông ồ lên), `giay-lat`, `rot-nuoc`, `go-phim`, `xe-chay-qua`, `sam`, `chuong-truong` |

Cách tải (người dùng chốt): Freesound phải đăng nhập mới tải được, nên việc tải làm qua **Claude in Chrome**, trong trình duyệt người dùng đã tự đăng nhập. Trợ lý không nhập mật khẩu, không tạo tài khoản; nếu chưa đăng nhập thì dừng và nhờ người dùng đăng nhập. Mỗi tệp vẫn phải được người dùng duyệt (tên tệp, nguồn, dung lượng) trước khi tải.

Cách duyệt: một tệp danh sách như `2026-12-25-tieng-nen-ung-vien.md`, mỗi tiếng một hoặc hai ứng viên có tên tệp, người đăng, giấy phép đã đọc trên trang, độ dài, dung lượng. Người dùng đánh dấu chọn; chỉ tệp được chọn mới tải. Tệp tải về đặt trong thư mục riêng, cắt 20–30 giây (nền) hoặc đúng một tiếng (tiếng đời), đưa về mp3 48 kHz, ghi vào `public/sfx/NGUON.md`.

Tiếng nền của tám gói mới (`mua-sam`, `di-lai`…) chưa làm trong đợt này; thêm khi có tập dùng.

## 8. Danh mục và công cụ

- **Tách danh mục.** `references/danh-muc.md` thành trang mục lục: vai theo nhóm, tên các gói kèm danh sách địa điểm, tên các nhóm đạo cụ kèm tên món (không kèm tham số), tên tiếng. Chi tiết (gốc tọa độ, tham số, chân người, vùng chữ, mảnh che) nằm ở `references/danh-muc/<nhóm hoặc gói>.md`. Mọi tệp vẫn sinh tự động và có test so với mã; giới hạn 250 dòng áp cho từng tệp.
- **Vai có nhóm.** Nhóm của vai khai trong `vai.ts` để danh mục và bảng duyệt chia theo nhóm.
- **Bảng duyệt tự chia trang.** `BangDo`, `BangCanh`, `BangDoan` đọc danh sách từ mã và tự chia trang theo gói; không còn danh sách ô viết tay cho từng món. Món cần xem nhiều trạng thái thì khai các trạng thái mẫu ngay cạnh món đó. Các ô ghép tay hiện có ("Cầm thử", áo choàng trên người, sóng ngập người) giữ lối viết tay, thành một trang riêng.
- **Một lệnh xuất hết.** `npm run duyet-hinh` xuất mọi trang bảng duyệt vào `out/duyet-hinh/`.
- **Lệnh sinh khung cảnh** đọc chân người và cỡ người từ dữ liệu địa điểm thay cho bảng viết cứng hiện nay (`CHAN` trong `scripts/lib/khung-canh.mjs`). Làm ở đợt 1.
- **Giờ thứ ba** đi qua mọi chỗ đang giả định `'ngay' | 'dem'`: kiểu dùng chung (khai một lần, các tệp khác nhập vào), bảng màu của tám bối cảnh cũ, mảnh che, dàn cảnh và khuôn nhịp, các nhánh `gio === 'dem'` trong lệnh duyệt, lệnh soát bảng cảnh và lệnh sinh khung cảnh, chữ hướng dẫn trong mẫu bảng cảnh và `references/viet-canh.md`.

## 9. Thứ tự làm và cách nghiệm thu

Bốn đợt, mỗi đợt một kế hoạch thi công riêng và một nhánh riêng, kết thúc bằng bảng duyệt cho người dùng xem.

| Đợt | Nội dung | Xong khi |
|---|---|---|
| 1. Nền móng | Giờ `hoang-hon`, bố cục `rong`, bộ mảnh ghép, `theoGio`, dữ liệu địa điểm, tách danh mục, bảng duyệt tự chia trang, vẽ lại tám bối cảnh cũ | Tám nơi cũ có ba giờ và bố cục rộng; người dùng duyệt bảng so sánh cũ và mới; test và typecheck qua |
| 2. Vai | Bộ phận mới, hai cỡ nhỏ, 36 vai | Bảng vai đủ 50, chia theo nhóm; không vai nào trùng vai của mẫu |
| 3. Đạo cụ và tiếng | 152 món theo lô 15–20 món; 18 tiếng tổng hợp; danh sách ứng viên bản thu, rồi tải những tệp được duyệt | Mỗi lô có bảng duyệt; tiếng nào cũng có dòng trong `NGUON.md` |
| 4. Địa điểm | 42 địa điểm mới theo lô theo gói, kèm mảnh che và bố cục rộng | Đủ 50 địa điểm, khoảng 204 phương án; mỗi nơi có ít nhất hai chi tiết đặc trưng |

Đợt 2 và 3 vẽ ở các tệp khác nhau nên làm song song được sau đợt 1; riêng các tệp sinh tự động (danh mục) và số đếm trong test thì sinh lại khi gộp, không sửa song song. Đợt 4 cần mảnh ghép của đợt 1.

Chạy thử cuối: một tập thử dùng một địa điểm mới ở giờ `hoang-hon` bố cục `rong`, một vai cỡ trẻ em, ba đạo cụ mới, hai tiếng mới; đi hết luồng tới bước sinh khung cảnh rồi dọn.

## 10. Để người thi công quyết

- Tên chính xác và tham số của từng mảnh ghép, từng món, từng kiểu tóc, kiểu áo.
- Công thức trộn màu trong `theoGio` (đã chốt, xem 4.4).
- Cách chia lô trong đợt 3 và đợt 4.
- Thay một ứng viên bằng món khác cùng nhóm khi món đó khó vẽ cho ra hồn trong lối hình phẳng; phải ghi lại.

## 11. Rủi ro

- **Nhạt.** Làm hàng loạt dễ ra hình không có nét. Chặn bằng luật hai chi tiết đặc trưng, bảng duyệt theo lô, và người dùng được trả lại cả lô.
- **Vẽ lại tám bối cảnh cũ ra hình kém hơn bản vẽ tay.** Chặn bằng bảng so sánh cũ và mới do người dùng duyệt; nơi nào không đạt thì sửa mảnh hoặc thêm chi tiết riêng cho tới khi đạt.
- **Hoàng hôn suy ra tự động không đẹp ở vài nơi.** Chỉnh ánh của nơi đó trước, rồi mới khai đè từng màu.
- **Bản thu CC0 có lời nói rõ hoặc nhạc.** Chỉ dùng đoạn đã nghe và cắt; người dùng là người duyệt cuối.
- **Khối lượng.** Khoảng 152 món, 42 địa điểm, 36 vai là nhiều lượt làm việc; chia đợt để mỗi đợt dùng được ngay, dừng giữa chừng kho vẫn nguyên vẹn.
