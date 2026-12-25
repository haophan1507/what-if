<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# Danh mục hình và tiếng

Bảng cảnh chỉ được dùng tên trong tệp này. Thứ chưa có thì viết kèm dấu `+` ở đầu tên, và sẽ hiện ở mục "cần vẽ mới" khi duyệt.
Kho có hai lớp: **dùng chung** (ở cảnh nào cũng được) và **gói địa điểm** (đồ của một nơi). Chọn nơi trước, rồi lấy đồ trong gói ấy và trong lớp chung.
Gói chỉ để dễ tìm: đạo cụ của nơi này vẫn dùng được ở nơi khác. Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.

## Vai (14)

`ban`, `bac-si`, `sep`, `dong-nghiep`, `co-giao`, `ong-lao`, `ban-than`, `nguoi-la`, `ban-toc-dung`, `hoc-sinh-1`, `hoc-sinh-2`, `hoc-sinh-3`, `phuc-vu`, `ba-lao`

Kiểu áo (`ao`): `vest`, `aoThun`, `doNgu`, `blouse`, `soMi`, `tapDe`. Mỗi người trong truyện một vai riêng trong cả tập.

## Dùng chung

- Bối cảnh `tron`. Chân: tùy cảnh. Nền một màu, khai thêm mau.
- Tiếng: `bup`, `dung`, `keng`, `pop`, `sai`, `tich-tac`, `ting`, `whoosh`. Trong lời kể viết `[tên]` hoặc `[tên giây]`.

### ky-hieu

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `bien-cam` | `BienCam` | `chu1`, `chu2` | Gốc: chỗ nắm trên cán. Biển rộng 222, tâm biển ở y = -196; cán thò xuống dưới tay 44. | `do-ky-hieu.tsx` |
| `mui-ten` | `MuiTen` | `dai`, `mau`, `ve` | Gốc: đuôi mũi tên; mũi chỉ sang phải, dùng xoay để đổi hướng. dai: chiều dài cả mũi tên (mặc định 300), thân dày 28. ve: 0 (chưa vẽ) đến 1 (vẽ hết); thân dài dần ra, đầu nhọn đi theo. mau: màu mũi tên. | `do-ky-hieu.tsx` |
| `dau-hoi` | `DauHoi` | `mau`, `nay` | Gốc: tâm huy hiệu tròn, bán kính 110. mau: màu nền huy hiệu. nay: 0 (chưa hiện) đến 1 (hiện hẳn), giữa chừng dấu hỏi phóng to và nảy lên. | `do-ky-hieu.tsx` |
| `dau-tich` | `DauTich` | `kieu`, `ve` | Gốc: tâm huy hiệu tròn, bán kính 100. kieu: 'tich' là dấu tích trên nền ngọc, 'cheo' là dấu chéo trên nền đỏ. ve: 0 (chỉ có nền) đến 1 (nét trắng vẽ xong). | `do-ky-hieu.tsx` |

### so-lieu

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `to-lich` | `ToLich` | `ngay`, `chu` | Gốc: tâm tờ lịch. Rộng 256, cao 306. ngay: phần nguyên là số đang hiện, phần lẻ là độ lật sang ngày sau (chạy ngay từ 4 đến 11 thì lịch lật lần lượt bảy tờ). | `do-so-lieu.tsx` |
| `so-ky-luc` | `SoKyLuc` | `mo`, `khoa`, `chu1`, `chu2` | Gốc: giữa mép dưới của sổ khi đóng. Rộng 250, cao 300; mở ra thì bìa lật sang trái, tới x = -368. mo: 0 (đóng) đến 1 (mở hết). khoa: 0 đến 1, đai và ổ khóa trượt vào rồi càng khóa sập xuống; chỉ dùng khi mo = 0. | `do-so-lieu.tsx` |
| `ban-do` | `BanDo` | `ghim`, `kinh`, `vi`, `chu` | Gốc: tâm tấm bản đồ thế giới. Rộng 640, cao 400. kinh, vi: kinh độ (-180 đến 180) và vĩ độ (-60 đến 85) của chỗ cắm ghim. ghim: 0 (không có ghim) đến 1 (ghim đã rơi xuống và cắm); chu: nhãn hiện cạnh ghim khi đã cắm, bỏ trống thì không có nhãn. Chỉ có mức cả thế giới: hai nơi gần nhau sẽ trùng một chỗ. | `do-so-lieu.tsx` |
| `kim-do` | `KimDo` | `muc`, `giaTri`, `nhan1`, `nhan2` | Gốc: tâm mặt đồng hồ đo. Đường kính 320. muc: 0 đến 1, kim quay nửa vòng từ trái sang phải, qua vùng xanh, vàng rồi đỏ. giaTri: con số lớn dưới kim; nhan1, nhan2: dòng chữ nhỏ trên và dưới con số. Bỏ trống thì không hiện. | `do-so-lieu.tsx` |
| `bieu-do` | `BieuDo` | `muc`, `diem`, `chu`, `nhan`, `co` | Gốc: giữa trục ngang. Rộng 900, cao 470. muc: 0 đến 1, đường biểu đồ chạy từ trái sang phải; cờ mọc lên khi đường qua đỉnh cao nhất. diem: các điểm (u, cao) của đường, cả hai từ 0 đến 1, u tăng dần, điểm đầu u = 0 và điểm cuối u = 1; bỏ trống thì dùng đường đi lên có một đỉnh. nhan: tên trục ở góc trái trên; chu: chữ trên cờ. co: false, hoặc chu trống, thì không có cờ. | `do-so-lieu.tsx` |
| `thanh-tien-do` | `ThanhTienDo` | `so`, `tong`, `nhan`, `donVi` | Gốc: tâm thẻ. Rộng 900, cao 190. tong: số ô (1 đến 20). so: 0 đến tong, có phần lẻ thì ô đang tô mới đầy một phần. nhan: chữ bên trái; donVi: chữ sau con số bên phải ("3/10 NGÀY"). Bỏ trống thì không hiện. | `do-so-lieu.tsx` |

### thoi-gian

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `dong-ho-bao-thuc` | `DongHoBaoThuc` | `gio`, `rung`, `tayChan` | Gốc: giữa chân đồng hồ, trên mặt đặt. Cao 208, có tay chân thì cao 262. rung: 0 đến 1, độ rung chuông. tayChan: mọc tay chân, hai tay đẩy sang phải. | `do-thoi-gian.tsx` |
| `dong-ho-treo` | `DongHoTreo` | `gio` | Gốc: tâm mặt đồng hồ. Đường kính 264. gio: 0 đến 24, có phần lẻ. | `do-thoi-gian.tsx` |
| `dong-ho-cat` | `DongHoCat` | `day` | Gốc: giữa đáy, trên mặt đặt. Cao 300, rộng 172. day: 0 đến 1, phần cát đã rơi xuống bầu dưới. | `do-thoi-gian.tsx` |
| `dong-ho-bam-gio` | `DongHoBamGio` | `gio`, `bam`, `donVi` | Gốc: tâm mặt đồng hồ. Đường kính 320, núm bấm nhô tới y = -222. gio: số giờ đã trôi, hiện phần nguyên thành chữ ("17 GIỜ"); kim và cung đỏ quay một vòng mỗi 24 giờ. bam: 0 đến 1, núm đang bị ấn. donVi: chữ dưới con số, mặc định "GIỜ". | `do-thoi-gian.tsx` |

### co-the

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `nao` | `Nao` | `bat`, `camXuc`, `mat`, `daoDien` | Gốc: tâm bộ não. Rộng 312, cao khoảng 240 (từ -126 đến 116), đáy thân não ở y = 116. bat: 0 (tắt, xám) đến 1 (hoạt động, hồng). camXuc: 0 đến 1, vùng cảm xúc phát sáng. mat: có mặt. daoDien: đội mũ nồi, cầm loa (đặt trên Ghe kiểu 'daoDien': y của ghế = y của não + 266). | `do-co-the.tsx` |
| `ban-tay-lon` | `BanTayLon` | `mo`, `khe`, `da` | Gốc: điểm giữa hai đầu ngón đang kẹp. Bàn tay ở trên gốc, tay áo kéo lên tới y = -1500 để luôn ra khỏi mép trên khung. mo: 0 (kẹp, hai đầu ngón cách nhau 2 × khe) đến 1 (xòe). Đặt gốc ở ngang vai người (y = -389 tính từ chân) thì đầu nằm gọn giữa các ngón. | `do-co-the.tsx` |
| `dau-cat` | `DauCat` | `mi`, `da`, `toc`, `ao` | Gốc: giữa mép dưới cổ áo. Rộng 600, cao 750, mặt quay sang phải. mi: 0 (mở mắt) đến 1 (mí sụp kín). children vẽ trong ô cắt, theo tọa độ của đầu. | `do-co-the.tsx` |
| `luoi-that-nut` | `LuoiThatNut` | (không) | Gốc: đầu nhọn của bong bóng thoại (đặt cạnh miệng người nói), bong bóng ở phía trên bên phải. Rộng 400, cao 370. | `do-co-the.tsx` |

### minh-hoa

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `nui-lua` | `NuiLua` | `phun` | Gốc: giữa đáy khay, trên mặt bàn. Rộng 300, thân cao 200, bọt lên tới 330. phun: 0 đến 1. | `do-minh-hoa.tsx` |
| `den-roi` | `DenRoi` | `cao`, `rong`, `mo` | Gốc: tâm vệt sáng trên sàn. cao: từ sàn lên đèn; rong: bề rộng vệt sáng. mo: 0 đến 1, độ mở của luồng sáng. Vẽ trước người để người đứng trong luồng sáng. Dùng trên nền tối. | `do-minh-hoa.tsx` |
| `ao-choang` | `AoChoang` | `phan`, `bay` | Khăn trải giường khoác làm áo choàng. Gốc trùng gốc của Nguoi (giữa hai bàn chân): truyền cùng x, y, s. Vẽ hai lần: phan 'sau' trước Nguoi, phan 'truoc' (nút buộc ở cổ) sau Nguoi. bay: 0 (rủ thẳng) đến 1 (bay sang trái). | `do-minh-hoa.tsx` |
| `song-dang` | `SongDang` | `muc`, `mau` | Gốc: góc trái trên của khung hình (x = 0, y = 0). Vẽ dư DU mỗi phía. muc: 0 (sóng nằm dưới cả phần vẽ dư) đến 1 (phủ kín cả phần vẽ dư); mặt sóng ở khoảng y = 1400 - 1700 × muc. mau: một màu cho cả ba lớp sóng (lớp sau nhạt hơn); bỏ trống thì sóng tím xanh. | `do-minh-hoa.tsx` |
| `mat-troi` | `MatTroi` | `cao` | Gốc: điểm giữa trên đường chân trời; phần dưới đường này bị cắt. Đĩa rộng 280, cả tia rộng 480. cao: 0 (chưa ló) đến 1 (cả đĩa và tia đã lên khỏi chân trời). | `do-minh-hoa.tsx` |
| `canh-cua` | `CanhCua` | `mo`, `mau`, `trong` | Gốc: giữa ngưỡng cửa, trên mặt sàn. Khung rộng 316, cao 632; lòng cửa rộng 260, cao 600, lọt một người lớn. mo: 0 (đóng) đến 1 (cánh mở vào trong, bản lề bên trái). trong: màu phía sau cửa. children vẽ trong lòng cửa, sau cánh cửa, theo tọa độ của cửa (ví dụ <BongLa x={30} y={0} />). | `do-minh-hoa.tsx` |
| `anh-kho-chiu` | `AnhKhoChiu` | `xoe` | Gốc: tâm chồng ảnh. Mỗi ảnh 204×248. xoe: 0 (xếp chồng) đến 1 (xòe ngang, cả chồng rộng khoảng 600). | `do-minh-hoa.tsx` |
| `bong-la` | `BongLa` | `mau` | Gốc: giữa hai bàn chân, như Nguoi. Cao 556, rộng 190, không mặt mũi. | `do-minh-hoa.tsx` |

## Gói địa điểm

### nha (hien-dai)

- Bối cảnh `phong-ngu`. Chân: 1010; sau giường 1000. Chữ: tường trái, x 0–650, y 0–700.
- Bối cảnh `phong-khach`. Chân: 1010; sau sofa 1000. Chữ: tường giữa, x 560–1220, y 60–560.
- Mảnh che `GiuongSau` (sau lưng người, `src/hinh/canh/PhongNgu.tsx`). sauNguoi: <GiuongSau {...GIUONG} gio=… />. Đầu giường và gối, luôn đi cùng Chan.
- Mảnh che `Sofa` (đè lên người, `src/hinh/canh/PhongKhach.tsx`). che: <Sofa {...CHO_SOFA} gio=… />. Sofa nhìn từ phía trước; người đứng sau lưng ghế, sofa che thân dưới.
- Mảnh che `Chan` (đè lên người, `src/hinh/canh/PhongNgu.tsx`). che: <Chan {...GIUONG} gio=… />. Chăn và thành giường, che thân dưới.
- Tiếng nền: chưa có.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `goi` | `Goi` | `mat`, `nhin`, `gach` | Gốc: giữa mép dưới. Rộng 260, cao 172; kiểu 'doNo' đội mũ nên cao 244. mat: 'khong' là gối thường; 'buon' rơm rớm; 'doNo' là gối đội mũ, vẻ nghiêm. nhin: hướng mắt. gach: 0 đến 1, dấu gạch chéo đỏ. | `do-nha.tsx` |
| `cong-tac` | `CongTac` | `bat` | Gốc: tâm mặt công tắc. Rộng 150, cao 224. bat: 0 (tắt, cần gạt xuống) đến 1 (bật, cần gạt lên). | `do-nha.tsx` |
| `tu-lanh` | `TuLanh` | `mo` | Gốc: giữa đáy tủ, trên mặt sàn. Thân rộng 300, cao 620; cánh mở sang phải, tới x = 150 + 250 × mo. mo: 0 (đóng) đến 1 (mở hết, lộ ba ngăn kệ và ánh đèn trong tủ). | `do-nha.tsx` |
| `bong-bau-duc` | `BongBauDuc` | (không) | Gốc: tâm quả bóng. Dài 150, cao 92, nằm ngang; xoay để đổi hướng. | `do-nha.tsx` |
| `tivi` | `Tivi` | `bat`, `nhieu` | Gốc: giữa bốn chân, trên mặt sàn. Rộng 360, thân cao 306, cần ăng ten tới 392. bat: 0 (tắt) đến 1 (hình phủ kín màn), ở giữa là vệt sáng co lại. nhieu: 0 đến 1, độ đậm của sọc nhiễu. | `do-nha.tsx` |
| `ghe` | `Ghe` | `kieu`, `buoc`, `huytSao`, `chu` | Gốc: giữa các chân, trên mặt sàn. Kiểu 'go': rộng 176, cao 350, mặt ghế ở y = -160. Kiểu 'daoDien': rộng 250, cao 494, mặt ghế ở y = -170; lưng ghế cao để chữ lộ trên đầu bộ não. buoc: 0 đến 1, ghế nhấc chân nhích sang trái 60 đơn vị. huytSao: hiện mặt huýt sáo (chỉ kiểu 'go'). | `do-nha.tsx` |
| `chau-cay` | `ChauCay` | `lac` | Gốc: giữa đáy chậu, trên mặt sàn. Rộng khoảng 250, cao 330. lac: -1 đến 1, lá ngả sang trái hoặc phải, chậu nghiêng nhẹ theo. | `do-nha.tsx` |

### van-phong (hien-dai)

- Bối cảnh `van-phong`. Chân: 1010; sau bàn 1000. Chữ: tường trái, x 0–1080, y 0–530.
- Mảnh che `BanLam` (đè lên người, `src/hinh/canh/VanPhong.tsx`). che: <BanLam x={…} y={1016} gio=… />. Bàn làm việc; bối cảnh không vẽ sẵn.
- Tiếng nền: chưa có.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `may-tinh` | `MayTinh` | `bat` | Gốc: giữa đáy máy, trên mặt bàn. Máy tính xách tay mở, màn hình quay về người xem: rộng 320, cao 214. bat: 0 (màn hình tắt) đến 1 (sáng, có vài dòng nội dung không chữ). | `do-van-phong.tsx` |
| `tap-ho-so` | `TapHoSo` | `cao` | Gốc: giữa đáy chồng, trên mặt bàn. Mỗi tập rộng 280, dày 36. cao: số tập chồng lên nhau, 1 đến 6 (số lẻ thì làm tròn). | `do-van-phong.tsx` |

### truong-hoc (hien-dai)

- Bối cảnh `lop-hoc`. Chân: 1010. Chữ: tường giữa, x 620–1480, y 60–640. Vùng chữ cũng là chỗ treo bang-den.
- Tiếng nền: chưa có.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `bang-den` | `BangDen` | `chu` | Gốc: tâm mặt bảng. Rộng 800, cao 460 kể cả khung gỗ; máng phấn thò xuống dưới thêm 24. chu: chữ viết phấn giữa bảng, tự thu cỡ cho vừa bề ngang; bỏ trống thì bảng trơn. | `do-truong-hoc.tsx` |
| `ban-hoc` | `BanHoc` | (không) | Gốc: giữa bốn chân bàn, trên mặt sàn. Bàn học sinh nhìn ngang: rộng 330, mặt bàn ở y = -226, cao tới thắt lưng người lớn. Trên bàn có một cuốn vở và một cây bút; hộc bàn dưới mặt bàn. | `do-truong-hoc.tsx` |

### phong-kham (hien-dai)

- Bối cảnh `phong-kham`. Chân: 1010; sau quầy 1000. Chữ: tường trái, x 0–800, y 0–340.
- Mảnh che `Quay` (đè lên người, `src/hinh/canh/PhongKham.tsx`). che: <Quay {...CHO_QUAY} gio=… />. Quầy; vẽ lại đúng chỗ để che người đứng sau.
- Tiếng nền: chưa có.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `ong-nghe` | `OngNghe` | (không) | Gốc: tâm món đồ. Ống nghe đặt nằm: rộng 220, cao 300, hai tai nghe ở trên, mặt nghe tròn ở dưới bên phải. | `do-phong-kham.tsx` |
| `lo-thuoc` | `LoThuoc` | `chu` | Gốc: giữa đáy lọ, trên mặt bàn. Rộng 120, cao 190 kể cả nắp. chu: chữ trên nhãn, tự thu cỡ cho vừa; bỏ trống thì nhãn có dấu cộng và hai vạch. | `do-phong-kham.tsx` |

### pho (hien-dai)

- Bối cảnh `pho`. Chân: vỉa hè 866 với cỡ 1,2; lòng đường 1010 với cỡ 1,4. Chữ: trời giữa, x 480–1080, y 0–480.
- Tiếng nền: chưa có.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `bien-bao` | `BienBao` | `bongNguoi`, `chu` | Gốc: chân cột, trên mặt đất. Cao 470, rộng 164, dáng gần bằng một người. bongNguoi: 0 đến 1, bóng đổ trên đất (dài khoảng 400 về bên trái) đổi từ hình biển sang hình người đang vẫy tay. | `do-pho.tsx` |
| `xe-hoi` | `XeHoi` | `quang`, `thuoc`, `chu`, `mau` | Gốc: giữa hai bánh, trên mặt đường. Dài 630, cao 258, đầu xe quay sang phải. quang: quãng xe đã đi (đơn vị hình), chỉ để quay bánh. thuoc: chiều dài thước dây kéo ra sau đuôi xe (đơn vị hình), từ 240 trở lên thì hiện chu (số đo ghi trên thước), nếu có. | `do-pho.tsx` |
| `den-giao-thong` | `DenGiaoThong` | `den` | Gốc: chân cột, trên mặt đất. Cao 480, hộp đèn rộng 116. den: bóng đang sáng ('do', 'vang' hoặc 'xanh'); hai bóng kia tối. | `do-pho.tsx` |

### cong-vien (hien-dai)

- Bối cảnh `cong-vien`. Chân: lối đi 1010. Chữ: trời giữa, x 420–1420, y 40–440.
- Tiếng nền: chưa có.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `ghe-da` | `GheDa` | (không) | Gốc: giữa hai chân ghế, trên mặt đất. Ghế đá công viên nhìn từ trước: rộng 460, mặt ghế ở y = -132, lưng ghế cao tới y = -262. | `do-cong-vien.tsx` |
| `cay` | `Cay` | `lac` | Gốc: gốc cây, trên mặt đất. Cao 640, tán rộng 380. lac: -1 đến 1, tán nghiêng sang trái hay phải như bị gió đẩy. | `do-cong-vien.tsx` |

### quan-nuoc (hien-dai)

- Bối cảnh `quan-nuoc`. Chân: 1010; sau quầy 1000. Chữ: tường giữa, x 620–1260, y 190–640.
- Mảnh che `BanQuan` (đè lên người, `src/hinh/canh/QuanNuoc.tsx`). che: <BanQuan {...CHO_BAN_QUAN} gio=… />. Quầy pha chế; người đứng sau quầy, quầy che thân dưới.
- Tiếng nền: chưa có.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `coc-ca-phe` | `CocCaPhe` | `ben`, `hoi`, `chu` | Gốc: chỗ nắm ở quai. Thân cốc nằm bên phải tay (ben = 1) hoặc bên trái (ben = -1), rộng 118, cao 128; đáy ở y = 62. hoi: 0 đến 1, độ cao của hơi nóng. | `do-quan-nuoc.tsx` |
| `chuong` | `Chuong` | `rung`, `bit` | Gốc: giữa miệng chuông, trên mặt đặt. Chuông rộng 176, cao 172; hạt cà phê phía sau cao tới 268. rung: 0 đến 1, độ lắc. bit: 0 đến 1, hạt cà phê trồi lên và ôm hai tay bịt chuông, tiếng rung tắt dần theo. | `do-quan-nuoc.tsx` |
| `ly-nuoc` | `LyNuoc` | `muc` | Gốc: chỗ nắm, giữa thân ly. Rộng 92, cao 156, đáy ở y = 72. muc: 0 đến 1, mực nước. | `do-quan-nuoc.tsx` |
| `khoai` | `Khoai` | `kieu`, `can`, `chu` | kieu 'goi': gói khoai, gốc giữa đáy gói, rộng 190, cao 250. kieu 'mieng': một lát khoai, gốc ở chỗ nắm mép dưới, rộng 96, cao 84; can: 0 đến 1, độ sâu vết cắn. | `do-quan-nuoc.tsx` |

## Dáng tay, khuôn, đồ phụ

- Dáng tay: `buong`, `chong-hong`, `gio`, `chi`, `khoanh`, `om-dau`.
- Khuôn nhịp (`src/hoat-hinh/khuon.tsx`): `dungNoi`, `canMat`, `canVat`, `conSo`.
- Đồ phụ dùng chung (`src/hoat-hinh/phu.tsx`): `DEM`, `RONG`, `GanDau`, `HAI_MAT`, `MiMat`, `MiCua`, `dang`, `doiDang`, `Dv`, `CAN`, `SaoQuay`, `The`, `BongThoai`, `Phang`, `Khoi`.
