# Kho hình và tiếng động hai lớp: chung và địa điểm

Ngày: 2026-12-25. Trạng thái: đã duyệt.

## Ý định

Kho hình hiện có được vẽ trong lúc làm một tập về chuyện thức trắng, nên nó nghiêng về giấc ngủ và còn mang tên nhân vật của tập đó.
Người dùng muốn kho trung tính và đa dạng hơn, để các video sau (chủ đề chưa biết) chọn hình có sẵn thay vì vẽ mới.
Người dùng gợi ý chia theo nơi chốn (`van-phong`, `truong-hoc`, `cong-vien`, `quan-nuoc`…) và giao cách chia cụ thể cho người làm.

## Mục tiêu

1. Không còn tên, chữ hay tham số nào trong kho hình gắn với một câu chuyện cụ thể.
2. Người viết bảng cảnh mở `references/danh-muc.md` là thấy ngay: phần dùng ở đâu cũng được, và phần thuộc từng nơi.
3. Mỗi nơi phổ biến có đủ đồ để dựng một cảnh mà không phải vẽ thêm: bối cảnh, vài đạo cụ, tiếng nền.
4. Kho có lại tiếng động, mỗi tiếng ghi rõ nguồn và giấy phép.
5. Thêm một nơi mới về sau là thêm một gói, không sửa phần còn lại.

## Ngoài phạm vi

- Dáng người mới (đi, ngồi, nằm) và mọi thay đổi ở khung người.
- Bối cảnh thiên nhiên rộng, vũ trụ, phòng thí nghiệm: để tới khi có chủ đề cần.
- Luồng làm tập (bốn bước) và bộ máy dựng cảnh, trừ phần sinh danh mục và phần soát tên tiếng động nêu dưới đây.

## Điều không được xảy ra

- Xóa nét vẽ đang có. Món nào gắn chuyện cũ thì đổi tên hoặc mở tham số, không vẽ lại từ đầu trừ bản đồ và lớp học.
- Gói địa điểm thành hàng rào: đạo cụ của nơi này vẫn dùng được ở nơi khác. Nhóm chỉ để dễ tìm.
- Vi phạm ràng buộc trong `CLAUDE.md`: không nét viền, bảng màu và bóng như đã định, chữ tiếng Việt có dấu, không `Math.random()`,
  vai mới không trùng trọn bộ với vai của mẫu, không lấy gì từ kênh The Infographics Show hay kho `linh-di`.
- Tải tệp tiếng về khi người dùng chưa duyệt đúng tệp đó.

## Các cách đã cân nhắc

1. **Giữ cách chia theo loại như hiện nay.** Không tốn công, nhưng không cho thấy món nào hợp nơi nào và kho thiếu gì.
2. **Chia hẳn theo địa điểm.** Dễ chọn, nhưng ký hiệu, số liệu, đồng hồ, bộ não, tiếng nhấn không thuộc nơi nào và sẽ bị xếp gượng.
3. **Hai lớp: chung và địa điểm.** Người dùng giao quyền chọn; người làm chọn cách này vì nó giữ ý chia theo nơi của người dùng
   mà phần trung tính vẫn có chỗ riêng.

## Thiết kế

### Hai lớp

**Lớp chung** dùng ở bất kỳ cảnh nào:

| Nhóm | Đang có | Thêm mới đợt này |
|---|---|---|
| Bối cảnh | `tron` | (không) |
| `ky-hieu` | `bien-cam` | `mui-ten`, `dau-hoi`, `dau-tich` (kiểu tích hoặc chéo) |
| `so-lieu` | `to-lich`, `so-ky-luc`, `ban-do` (đổi từ `ban-do-my`), `kim-do`, `bieu-do`, `thanh-tien-do` | (không) |
| `thoi-gian` | `dong-ho-bao-thuc`, `dong-ho-treo`, `dong-ho-cat`, `dong-ho-bam-gio` | (không) |
| `co-the` | `nao`, `dau-cat`, `luoi-that-nut`, `ban-tay-lon` | (không) |
| `minh-hoa` | `song-dang` (đổi từ `song-buon-ngu`), `mat-troi`, `canh-cua`, `bong-la`, `anh-kho-chiu`, `den-roi`, `ao-choang`, `nui-lua` | (không) |

**Gói địa điểm**, mỗi gói gồm bối cảnh (ngày và đêm), mảnh che người, đạo cụ, tiếng nền:

| Gói | Bối cảnh | Mảnh che | Đạo cụ đang có | Đạo cụ thêm đợt này |
|---|---|---|---|---|
| `nha` | `phong-ngu`, **`phong-khach`** (mới) | `GiuongSau`, `Chan`, **`Sofa`** (mới) | `goi`, `cong-tac`, `tivi`, `ghe`, `chau-cay`, `tu-lanh`, `bong-bau-duc` | (không) |
| `van-phong` | `van-phong` | `BanLam` | (chưa có) | `may-tinh`, `tap-ho-so` |
| `truong-hoc` | `lop-hoc` | (không) | (chưa có) | `bang-den`, `ban-hoc` |
| `phong-kham` | `phong-kham` | `Quay` | (chưa có) | `ong-nghe`, `lo-thuoc` |
| `pho` | `pho` | (không) | `bien-bao`, `xe-hoi` | `den-giao-thong` |
| `cong-vien` | **`cong-vien`** (mới) | (không) | (chưa có) | `ghe-da`, `cay` |
| `quan-nuoc` | **`quan-nuoc`** (mới) | **`BanQuan`** (mới) | `coc-ca-phe`, `ly-nuoc`, `khoai`, `chuong` | (không) |

Tổng phần vẽ mới: 3 bối cảnh và 1 bối cảnh vẽ lại (`lop-hoc`), 2 mảnh che, 12 đạo cụ, 2 vai.

Người trong kho chỉ có dáng đứng. Vì vậy `Sofa` và `BanQuan` vẽ để che thân dưới của người **đứng phía sau** (như bàn làm việc và quầy đang có),
còn `ghe-da` là đồ trang trí. Chưa có cảnh người ngồi sofa hay ngồi quán.

**Hai bối cảnh chuyển từ mẫu** (`lop-hoc`, `bac-them`) hiện chỉ có ban ngày, và `lop-hoc` mới là tường với sàn trơn.
`lop-hoc` được vẽ lại thành lớp học của kênh, có ngày và đêm. `bac-them` không đăng (xem "Đã chốt với người dùng").

`Bang`, `Phieu`, `Xu` trong `src/hinh/do/` là đồ chuyển từ mẫu, không nằm trong danh mục: giữ nguyên, không xếp nhóm.

### Thời đại

Mỗi gói địa điểm thuộc một thời đại: `hien-dai`, `co`, hoặc `tuong-lai`. Cả bảy gói của đợt này là `hien-dai`.
Gói cổ (ví dụ `lang-co`, `cung-dinh`) và gói tương lai (ví dụ `thanh-pho-tuong-lai`, `tau-vu-tru`) thêm sau, khi có tập cần, theo đúng khuôn một gói:
bối cảnh, mảnh che, đạo cụ, tiếng nền. Lớp chung không thuộc thời đại nào.
Vai là chỗ tốn nhất khi mở thời đại mới: kiểu áo và kiểu tóc hiện chỉ có đồ hiện đại, nên mỗi thời đại cần thêm kiểu riêng trong sổ vai.
Đợt này chỉ chừa chỗ: danh mục ghi thời đại của từng gói, không vẽ gì cho hai thời đại kia.

### Trung tính hóa cái đang có

Luật (người làm quyết, theo lời "trung tính nhất có thể" của người dùng): **mặc định phải trung tính.** Mọi chữ hiện trên hình là tham số,
và giá trị mặc định không gợi một câu chuyện nào. Biến thể kể chuyện của một món (gối đội mũ thu nợ, não và ghế đạo diễn, hạt cà phê bịt chuông,
thước dây sau xe) được giữ làm tùy chọn, mặc định tắt, chú thích tả đúng hình chứ không tả chuyện cũ.
Kho chưa có tập nào dùng các món này, nên không cần giữ hình y như cũ.

- `thanh-tien-do`: nhãn, đơn vị và tổng số ô đều là tham số (hiện đang viết cứng "KHÔNG NGỦ", "11 NGÀY").
- `bieu-do`: đường cong nhận danh sách điểm; chữ và nhãn không còn mặc định "GIỜ THỨ 26", "CƠN BUỒN NGỦ".
- `kim-do`: bỏ mặc định "0,05%", "TƯƠNG ĐƯƠNG", "NỒNG ĐỘ CỒN"; chú thích chỉ tả đồng hồ đo có kim và hai nhãn.
- `dong-ho-bam-gio`: đơn vị ("GIỜ") là tham số.
- Nhãn trong các bảng duyệt (`src/bang/`) đổi theo tên mới.
- Vai `randy`, `ban-hoc-1`, `ban-hoc-2` đổi tên thành `hoc-sinh-1`, `hoc-sinh-2`, `hoc-sinh-3`; màu, tóc, áo giữ nguyên. Bỏ chú thích về năm 1963.
- `ban-toc-dung` giữ tên, chú thích sửa thành "bạn lúc bơ phờ".
- `ban-do-my` thành `ban-do`: bản đồ thế giới dạng mảng phẳng do người làm tự giản lược (không chép dữ liệu ngoài), ghim nhận kinh độ, vĩ độ và nhãn.
  Chỉ có mức cả thế giới, chưa phóng vào một nước: đủ để chỉ "ở đâu trên trái đất", không đủ để phân biệt hai thành phố gần nhau.
- `song-buon-ngu` thành `song-dang`, màu là tham số.
- Vai thêm mới: `phuc-vu` (người phục vụ quán) và `ba-lao`. Được thêm kiểu áo (tạp dề) và kiểu tóc (tóc bạc nữ) vào sổ vai;
  tỉ lệ và khớp của khung người không đổi. Kho sẽ có 14 vai, nên dòng "Tám vai của kênh" trong `CLAUDE.md` sửa thành "Các vai của kênh".
- Ví dụ trong test và tài liệu đang dùng tên `randy` đổi theo tên mới.

### Cách kho ghi nhận nhóm

- Mỗi đạo cụ thuộc đúng một nhóm, và nhóm là tên tệp: `src/hinh/do/do-<nhóm>.tsx`. Các tệp đang có được sắp lại theo bảng trên
  (ví dụ `do-dong-ho.tsx` thành `do-thoi-gian.tsx`, `do-an-uong.tsx` thành `do-quan-nuoc.tsx`).
- Bối cảnh khai gói ngay trong `src/hinh/canh/ds-canh.tsx`, cùng chỗ với chú thích "Chân: …" mà lệnh danh mục đang đọc.
- `npm run danh-muc` sinh `references/danh-muc.md` theo đúng hai lớp: phần "Dùng chung" rồi từng gói địa điểm, mỗi gói liệt kê
  bối cảnh, mảnh che, đạo cụ và tiếng của nó. Tên vẫn là nguồn duy nhất cho lệnh soát bảng cảnh; cách soát không đổi.
- Sổ tay `references/quy-trinh-tap.md` và `references/viet-canh.md` cập nhật một đoạn ngắn: chọn nơi trước, rồi chọn đồ trong gói và trong lớp chung.

### Tiếng động

Tệp vẫn nằm phẳng ở `public/sfx/<tên>/<tên>.mp3` như lệnh trộn đang đọc. Thêm `public/sfx/NGUON.md` ghi từng tiếng: nhóm, cách tạo hoặc nguồn, giấy phép.

- **Tiếng chung, tổng hợp bằng `ffmpeg`** bởi một lệnh mới `scripts/tao-sfx.mjs` (chạy lại ra đúng tệp cũ, không cần tải, không vướng giấy phép):
  chất lượng ở mức tiếng giao diện đơn giản; tiếng nào nghe chưa đạt thì thay bằng bản thu sau.

  | Tên | Nghe ra sao | Dài | Dùng khi |
  |---|---|---|---|
  | `ting` | một nốt chuông cao, trong, ngân ngắn | 0,6 giây | chữ hoặc con số hiện ra |
  | `pop` | tiếng "bốp" tròn, ngắn | 0,15 giây | một vật bật ra |
  | `whoosh` | tiếng gió lướt, to dần rồi tắt | 0,5 giây | chuyển cảnh, vật trượt vào |
  | `bup` | tiếng trầm, đục, như vật nặng đặt xuống | 0,3 giây | vật rơi, đóng dấu |
  | `keng` | chuông kim loại gõ một tiếng, ngân dài | 1,2 giây | mốc quan trọng |
  | `dung` | hai nốt đi lên, vui | 0,5 giây | đáp án đúng, việc xong |
  | `sai` | tiếng rè trầm, cụt | 0,4 giây | đáp án sai, bị cấm |
  | `tich-tac` | một cặp tích, tắc của đồng hồ | 1 giây, lặp được | thời gian trôi (làm nền, lặp tới câu chỉ định) |
- **Tiếng nền địa điểm, cần bản thu thật**: mỗi gói một tiếng, tên là `nen-<gói>`: `nen-nha`, `nen-van-phong`, `nen-truong-hoc`, `nen-phong-kham`, `nen-pho`, `nen-cong-vien`, `nen-quan-nuoc`.
  Người làm tìm ứng viên giấy phép CC0, đưa người dùng danh sách (tên tệp, nguồn, dung lượng) và chỉ tải những tệp được duyệt.
  Chưa duyệt thì gói vẫn dùng được, chỉ chưa có tiếng nền.
- Danh mục có thêm mục tiếng động, đọc từ `public/sfx/`; tiếng `nen-<gói>` hiện trong gói ấy, còn lại là tiếng chung.
- `npm run duyet` (bước 1) báo **lỗi** khi lời kể có mốc `[tên]` hoặc `sfx-moc.json` khai một tiếng mà kho chưa có, thay vì để tới bước trộn mới dừng.
  Tiếng được chỉ đường dẫn riêng bằng `file` trong `sfx-moc.json` thì không tính.
- Tệp mp3 tổng hợp được đưa vào git; `tao-sfx.mjs` là công thức để làm lại, không có test so từng byte.

## Thứ tự làm

0. Commit phần dọn dẹp tập cũ đang nằm trong cây làm việc, làm mốc xuất phát.
1. Sắp lại nhóm, đổi tên, mở tham số, sinh danh mục hai lớp. Không có hình mới ngoài `ban-do`. Test và typecheck phải qua; các test đang đếm số vai, bối cảnh, mảnh che và tên tệp đạo cụ sửa theo.
2. Tiếng chung bằng `ffmpeg`, `NGUON.md`, mục tiếng trong danh mục, soát mốc tiếng ở bước duyệt.
3. Vẽ mới theo gói, mỗi gói một lượt: bối cảnh và mảnh che trước, đạo cụ sau. Mỗi món xem trên bảng duyệt (`BangCanh`, `BangDo`) trước khi nhận.
4. Tiếng nền: đưa danh sách ứng viên cho người dùng duyệt.

Người dùng xem hình ở cuối bước 3 theo từng gói, qua ảnh bảng duyệt.

## Để người làm tự quyết

- Dáng vẽ cụ thể của từng bối cảnh và đạo cụ mới, trong khuôn khổ `STYLE.md` của mẫu và bảng màu của kênh.
- Cách khai gói trong `ds-canh.tsx` và cách lệnh danh mục đọc nó.
- Mức âm chuẩn hóa của tiếng tổng hợp, miễn là thống nhất và ghi trong `NGUON.md`.
- Số trang của bảng duyệt đạo cụ khi số món tăng.

## Đã chốt với người dùng

- Bản thiết kế được duyệt ngày 2026-12-25.
- `bac-them` (chuyển nguyên từ mẫu) **không đăng**: ra khỏi danh mục và khỏi gói `pho`, chỉ còn trong bảng duyệt nội bộ; `CLAUDE.md` ghi ràng buộc này.
