<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# Danh mục hình

Bảng cảnh chỉ được dùng tên trong tệp này. Thứ chưa có thì viết kèm dấu `+` ở đầu tên, và sẽ hiện ở mục "cần vẽ mới" khi duyệt.

## Vai (12)

`ban`, `bac-si`, `sep`, `dong-nghiep`, `co-giao`, `ong-lao`, `ban-than`, `nguoi-la`, `ban-toc-dung`, `hoc-sinh-1`, `hoc-sinh-2`, `hoc-sinh-3`

Kiểu áo (`ao`): `vest`, `aoThun`, `doNgu`, `blouse`, `soMi`. Mỗi người trong truyện một vai riêng trong cả tập.

## Bối cảnh (7)

| Tên | Chân người và vùng trống cho chữ |
|---|---|
| `bac-them` | Chân: 1010. Chỉ ban ngày. Chuyển từ mẫu. |
| `lop-hoc` | Chân: 1010. Chỉ ban ngày. Chuyển từ mẫu. |
| `tron` | Chân: tùy cảnh. Nền một màu, khai thêm mau. |
| `phong-ngu` | Chân: 1010; sau giường 1000. Chữ: tường trái, x 0–650. |
| `van-phong` | Chân: 1010; sau bàn 1000. Chữ: tường trái, x 0–1080, y 0–530. |
| `pho` | Chân: vỉa hè 866 với cỡ 1,2; lòng đường 1010 với cỡ 1,4. Chữ: trời giữa, x 480–1080, y 0–480. |
| `phong-kham` | Chân: 1010; sau quầy 1000. Chữ: tường trái, x 0–800, y 0–340. |

## Mảnh che người

| Thành phần | Lớp | Cách đặt | Tệp |
|---|---|---|---|
| `GiuongSau` | sau lưng người | sauNguoi: <GiuongSau {...GIUONG} gio=… />. Đầu giường và gối, luôn đi cùng Chan. | `src/hinh/canh/PhongNgu.tsx` |
| `Chan` | đè lên người | che: <Chan {...GIUONG} gio=… />. Chăn và thành giường, che thân dưới. | `src/hinh/canh/PhongNgu.tsx` |
| `BanLam` | đè lên người | che: <BanLam x={…} y={1016} />. Bàn làm việc; bối cảnh không vẽ sẵn. | `src/hinh/canh/VanPhong.tsx` |
| `Quay` | đè lên người | che: <Quay {...CHO_QUAY} />. Quầy; vẽ lại đúng chỗ để che người đứng sau. | `src/hinh/canh/PhongKham.tsx` |

## Đạo cụ (36)

Mọi món nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng. Nhập thẳng thành phần từ tệp để được soát kiểu.

| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |
|---|---|---|---|---|
| `bien-bao` | `BienBao` | `bongNguoi`, `chu` | Gốc: chân cột, trên mặt đất. Cao 470, rộng 164, dáng gần bằng một người. bongNguoi: 0 đến 1, bóng đổ trên đất (dài khoảng 400 về bên trái) đổi từ hình biển sang hình người đang vẫy tay. | `do-pho.tsx` |
| `to-lich` | `ToLich` | `ngay`, `chu` | Gốc: tâm tờ lịch. Rộng 256, cao 306. ngay: phần nguyên là số đang hiện, phần lẻ là độ lật sang ngày sau (chạy ngay từ 4 đến 11 thì lịch lật lần lượt bảy tờ). | `do-so-lieu.tsx` |
| `bien-cam` | `BienCam` | `chu1`, `chu2` | Gốc: chỗ nắm trên cán. Biển rộng 222, tâm biển ở y = -196; cán thò xuống dưới tay 44. | `do-pho.tsx` |
| `so-ky-luc` | `SoKyLuc` | `mo`, `khoa`, `chu1`, `chu2` | Gốc: giữa mép dưới của sổ khi đóng. Rộng 250, cao 300; mở ra thì bìa lật sang trái, tới x = -368. mo: 0 (đóng) đến 1 (mở hết). khoa: 0 đến 1, đai và ổ khóa trượt vào rồi càng khóa sập xuống; chỉ dùng khi mo = 0. | `do-so-lieu.tsx` |
| `ban-do` | `BanDo` | `ghim`, `kinh`, `vi`, `chu` | Gốc: tâm tấm bản đồ thế giới. Rộng 640, cao 400. kinh, vi: kinh độ (-180 đến 180) và vĩ độ (-60 đến 85) của chỗ cắm ghim. ghim: 0 (không có ghim) đến 1 (ghim đã rơi xuống và cắm); chu: nhãn hiện cạnh ghim khi đã cắm, bỏ trống thì không có nhãn. Chỉ có mức cả thế giới: hai nơi gần nhau sẽ trùng một chỗ. | `do-so-lieu.tsx` |
| `nui-lua` | `NuiLua` | `phun` | Gốc: giữa đáy khay, trên mặt bàn. Rộng 300, thân cao 200, bọt lên tới 330. phun: 0 đến 1. | `do-khoa-hoc.tsx` |
| `goi` | `Goi` | `mat`, `nhin`, `gach` | Gốc: giữa mép dưới. Rộng 260, cao 172; kiểu 'doNo' đội mũ nên cao 244. mat: 'khong' là gối thường; 'buon' rơm rớm; 'doNo' là gối đội mũ, vẻ nghiêm. nhin: hướng mắt. gach: 0 đến 1, dấu gạch chéo đỏ. | `do-gia-dung.tsx` |
| `den-roi` | `DenRoi` | `cao`, `rong`, `mo` | Gốc: tâm vệt sáng trên sàn. cao: từ sàn lên đèn; rong: bề rộng vệt sáng. mo: 0 đến 1, độ mở của luồng sáng. Vẽ trước người để người đứng trong luồng sáng. Dùng trên nền tối. | `do-pho.tsx` |
| `dong-ho-bao-thuc` | `DongHoBaoThuc` | `gio`, `rung`, `tayChan` | Gốc: giữa chân đồng hồ, trên mặt đặt. Cao 208, có tay chân thì cao 262. rung: 0 đến 1, độ rung chuông. tayChan: mọc tay chân, hai tay đẩy sang phải. | `do-dong-ho.tsx` |
| `dong-ho-treo` | `DongHoTreo` | `gio` | Gốc: tâm mặt đồng hồ. Đường kính 264. gio: 0 đến 24, có phần lẻ. | `do-dong-ho.tsx` |
| `dong-ho-cat` | `DongHoCat` | `day` | Gốc: giữa đáy, trên mặt đặt. Cao 300, rộng 172. day: 0 đến 1, phần cát đã rơi xuống bầu dưới. | `do-dong-ho.tsx` |
| `coc-ca-phe` | `CocCaPhe` | `ben`, `hoi`, `chu` | Gốc: chỗ nắm ở quai. Thân cốc nằm bên phải tay (ben = 1) hoặc bên trái (ben = -1), rộng 118, cao 128; đáy ở y = 62. hoi: 0 đến 1, độ cao của hơi nóng. | `do-an-uong.tsx` |
| `chuong` | `Chuong` | `rung`, `bit` | Gốc: giữa miệng chuông, trên mặt đặt. Chuông rộng 176, cao 172; hạt cà phê phía sau cao tới 268. rung: 0 đến 1, độ lắc. bit: 0 đến 1, hạt cà phê trồi lên và ôm hai tay bịt chuông, tiếng rung tắt dần theo. | `do-an-uong.tsx` |
| `ly-nuoc` | `LyNuoc` | `muc` | Gốc: chỗ nắm, giữa thân ly. Rộng 92, cao 156, đáy ở y = 72. muc: 0 đến 1, mực nước. | `do-an-uong.tsx` |
| `kim-do` | `KimDo` | `muc`, `giaTri`, `nhan1`, `nhan2` | Gốc: tâm mặt đồng hồ đo. Đường kính 320. muc: 0 đến 1, kim quay nửa vòng từ trái sang phải, qua vùng xanh, vàng rồi đỏ. giaTri: con số lớn dưới kim; nhan1, nhan2: dòng chữ nhỏ trên và dưới con số. Bỏ trống thì không hiện. | `do-so-lieu.tsx` |
| `nao` | `Nao` | `bat`, `camXuc`, `mat`, `daoDien` | Gốc: tâm bộ não. Rộng 312, cao khoảng 240 (từ -126 đến 116), đáy thân não ở y = 116. bat: 0 (tắt, xám) đến 1 (hoạt động, hồng). camXuc: 0 đến 1, vùng cảm xúc phát sáng. mat: có mặt. daoDien: đội mũ nồi, cầm loa (đặt trên Ghe kiểu 'daoDien': y của ghế = y của não + 266). | `do-khoa-hoc.tsx` |
| `cong-tac` | `CongTac` | `bat` | Gốc: tâm mặt công tắc. Rộng 150, cao 224. bat: 0 (tắt, cần gạt xuống) đến 1 (bật, cần gạt lên). | `do-gia-dung.tsx` |
| `tu-lanh` | `TuLanh` | `mo` | Gốc: giữa đáy tủ, trên mặt sàn. Thân rộng 300, cao 620; cánh mở sang phải, tới x = 150 + 250 × mo. mo: 0 (đóng) đến 1 (mở hết, lộ ba ngăn kệ và ánh đèn trong tủ). | `do-gia-dung.tsx` |
| `bong-bau-duc` | `BongBauDuc` | (không) | Gốc: tâm quả bóng. Dài 150, cao 92, nằm ngang; xoay để đổi hướng. | `do-gia-dung.tsx` |
| `xe-hoi` | `XeHoi` | `quang`, `thuoc`, `chu`, `mau` | Gốc: giữa hai bánh, trên mặt đường. Dài 630, cao 258, đầu xe quay sang phải. quang: quãng xe đã đi (đơn vị hình), chỉ để quay bánh. thuoc: chiều dài thước dây kéo ra sau đuôi xe (đơn vị hình), từ 240 trở lên thì hiện chu (số đo ghi trên thước), nếu có. | `do-pho.tsx` |
| `bieu-do` | `BieuDo` | `muc`, `diem`, `chu`, `nhan`, `co` | Gốc: giữa trục ngang. Rộng 900, cao 470. muc: 0 đến 1, đường biểu đồ chạy từ trái sang phải; cờ mọc lên khi đường qua đỉnh cao nhất. diem: các điểm (u, cao) của đường, cả hai từ 0 đến 1, u tăng dần, điểm đầu u = 0 và điểm cuối u = 1; bỏ trống thì dùng đường đi lên có một đỉnh. nhan: tên trục ở góc trái trên; chu: chữ trên cờ. co: false, hoặc chu trống, thì không có cờ. | `do-so-lieu.tsx` |
| `ao-choang` | `AoChoang` | `phan`, `bay` | Khăn trải giường khoác làm áo choàng. Gốc trùng gốc của Nguoi (giữa hai bàn chân): truyền cùng x, y, s. Vẽ hai lần: phan 'sau' trước Nguoi, phan 'truoc' (nút buộc ở cổ) sau Nguoi. bay: 0 (rủ thẳng) đến 1 (bay sang trái). | `do-gia-dung.tsx` |
| `khoai` | `Khoai` | `kieu`, `can`, `chu` | kieu 'goi': gói khoai, gốc giữa đáy gói, rộng 190, cao 250. kieu 'mieng': một lát khoai, gốc ở chỗ nắm mép dưới, rộng 96, cao 84; can: 0 đến 1, độ sâu vết cắn. | `do-an-uong.tsx` |
| `tivi` | `Tivi` | `bat`, `nhieu` | Gốc: giữa bốn chân, trên mặt sàn. Rộng 360, thân cao 306, cần ăng ten tới 392. bat: 0 (tắt) đến 1 (hình phủ kín màn), ở giữa là vệt sáng co lại. nhieu: 0 đến 1, độ đậm của sọc nhiễu. | `do-gia-dung.tsx` |
| `ghe` | `Ghe` | `kieu`, `buoc`, `huytSao`, `chu` | Gốc: giữa các chân, trên mặt sàn. Kiểu 'go': rộng 176, cao 350, mặt ghế ở y = -160. Kiểu 'daoDien': rộng 250, cao 494, mặt ghế ở y = -170; lưng ghế cao để chữ lộ trên đầu bộ não. buoc: 0 đến 1, ghế nhấc chân nhích sang trái 60 đơn vị. huytSao: hiện mặt huýt sáo (chỉ kiểu 'go'). | `do-gia-dung.tsx` |
| `chau-cay` | `ChauCay` | `lac` | Gốc: giữa đáy chậu, trên mặt sàn. Rộng khoảng 250, cao 330. lac: -1 đến 1, lá ngả sang trái hoặc phải, chậu nghiêng nhẹ theo. | `do-gia-dung.tsx` |
| `thanh-tien-do` | `ThanhTienDo` | `so`, `tong`, `nhan`, `donVi` | Gốc: tâm thẻ. Rộng 900, cao 190. tong: số ô (1 đến 20). so: 0 đến tong, có phần lẻ thì ô đang tô mới đầy một phần. nhan: chữ bên trái; donVi: chữ sau con số bên phải ("3/10 NGÀY"). Bỏ trống thì không hiện. | `do-so-lieu.tsx` |
| `ban-tay-lon` | `BanTayLon` | `mo`, `khe`, `da` | Gốc: điểm giữa hai đầu ngón đang kẹp. Bàn tay ở trên gốc, tay áo kéo lên tới y = -1500 để luôn ra khỏi mép trên khung. mo: 0 (kẹp, hai đầu ngón cách nhau 2 × khe) đến 1 (xòe). Đặt gốc ở ngang vai người (y = -389 tính từ chân) thì đầu nằm gọn giữa các ngón. | `do-canh-lon.tsx` |
| `song-dang` | `SongDang` | `muc`, `mau` | Gốc: góc trái trên của khung hình (x = 0, y = 0). Vẽ dư DU mỗi phía. muc: 0 (sóng nằm dưới cả phần vẽ dư) đến 1 (phủ kín cả phần vẽ dư); mặt sóng ở khoảng y = 1400 - 1700 × muc. mau: một màu cho cả ba lớp sóng (lớp sau nhạt hơn); bỏ trống thì sóng tím xanh. | `do-canh-lon.tsx` |
| `mat-troi` | `MatTroi` | `cao` | Gốc: điểm giữa trên đường chân trời; phần dưới đường này bị cắt. Đĩa rộng 280, cả tia rộng 480. cao: 0 (chưa ló) đến 1 (cả đĩa và tia đã lên khỏi chân trời). | `do-canh-lon.tsx` |
| `canh-cua` | `CanhCua` | `mo`, `mau`, `trong` | Gốc: giữa ngưỡng cửa, trên mặt sàn. Khung rộng 316, cao 632; lòng cửa rộng 260, cao 600, lọt một người lớn. mo: 0 (đóng) đến 1 (cánh mở vào trong, bản lề bên trái). trong: màu phía sau cửa. children vẽ trong lòng cửa, sau cánh cửa, theo tọa độ của cửa (ví dụ <BongLa x={30} y={0} />). | `do-canh-lon.tsx` |
| `anh-kho-chiu` | `AnhKhoChiu` | `xoe` | Gốc: tâm chồng ảnh. Mỗi ảnh 204×248. xoe: 0 (xếp chồng) đến 1 (xòe ngang, cả chồng rộng khoảng 600). | `do-minh-hoa.tsx` |
| `bong-la` | `BongLa` | `mau` | Gốc: giữa hai bàn chân, như Nguoi. Cao 556, rộng 190, không mặt mũi. | `do-canh-lon.tsx` |
| `dau-cat` | `DauCat` | `mi`, `da`, `toc`, `ao` | Gốc: giữa mép dưới cổ áo. Rộng 600, cao 750, mặt quay sang phải. mi: 0 (mở mắt) đến 1 (mí sụp kín). children vẽ trong ô cắt, theo tọa độ của đầu. | `do-minh-hoa.tsx` |
| `dong-ho-bam-gio` | `DongHoBamGio` | `gio`, `bam`, `donVi` | Gốc: tâm mặt đồng hồ. Đường kính 320, núm bấm nhô tới y = -222. gio: số giờ đã trôi, hiện phần nguyên thành chữ ("17 GIỜ"); kim và cung đỏ quay một vòng mỗi 24 giờ. bam: 0 đến 1, núm đang bị ấn. donVi: chữ dưới con số, mặc định "GIỜ". | `do-dong-ho.tsx` |
| `luoi-that-nut` | `LuoiThatNut` | (không) | Gốc: đầu nhọn của bong bóng thoại (đặt cạnh miệng người nói), bong bóng ở phía trên bên phải. Rộng 400, cao 370. | `do-minh-hoa.tsx` |

## Dáng tay, khuôn, đồ phụ

- Dáng tay: `buong`, `chong-hong`, `gio`, `chi`, `khoanh`, `om-dau`.
- Khuôn nhịp (`src/hoat-hinh/khuon.tsx`): `dungNoi`, `canMat`, `canVat`, `conSo`.
- Đồ phụ dùng chung (`src/hoat-hinh/phu.tsx`): `DEM`, `RONG`, `GanDau`, `HAI_MAT`, `MiMat`, `MiCua`, `dang`, `doiDang`, `Dv`, `CAN`, `SaoQuay`, `The`, `BongThoai`, `Phang`, `Khoi`.
