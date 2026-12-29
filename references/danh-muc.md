<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->
# Danh mục hình và tiếng

Bảng cảnh chỉ được dùng tên trong mục lục này. Thứ chưa có thì viết kèm dấu `+` ở đầu tên, và sẽ hiện ở mục "cần vẽ mới" khi duyệt.
Viết bảng cảnh chỉ cần đọc tệp này. Dựng cảnh thì đọc thêm trang chi tiết (`references/danh-muc/<tên>.md`) của các gói và nhóm mà chương dùng.
Kho có hai lớp: **dùng chung** (ở cảnh nào cũng được) và **gói địa điểm** (đồ của một nơi). Chọn nơi trước, rồi lấy đồ trong gói ấy và trong lớp chung.
Gói chỉ để dễ tìm: đạo cụ của nơi này vẫn dùng được ở nơi khác.
Bố cục `rong` không dùng mảnh che, người đứng tự do ở chỗ trống.
Sau tên địa điểm là giờ và bố cục có: "3 giờ" là `ngay`, `hoang-hon`, `dem`; nơi nào cũng có bố cục `thuong` trừ khi ghi "chỉ rong".

## Vai (14)

`ban`, `bac-si`, `sep`, `dong-nghiep`, `co-giao`, `ong-lao`, `ban-than`, `nguoi-la`, `ban-toc-dung`, `hoc-sinh-1`, `hoc-sinh-2`, `hoc-sinh-3`, `phuc-vu`, `ba-lao`

Kiểu áo (`ao`): `vest`, `aoThun`, `doNgu`, `blouse`, `soMi`, `tapDe`. Mỗi người trong truyện một vai riêng trong cả tập.

## Dùng chung

- Bối cảnh `tron` (ngay). Chân: tùy cảnh. Nền một màu theo mau (khai thêm mau), không đổi theo giờ: muốn tối thì khai màu tối.
- Tiếng: `bup`, `dung`, `keng`, `pop`, `sai`, `tich-tac`, `ting`, `whoosh`. Trong lời kể viết `[tên]` hoặc `[tên giây]`.
- ky-hieu (`danh-muc/ky-hieu.md`): `bien-cam`, `mui-ten`, `dau-hoi`, `dau-tich`, `vuong-mien`.
- so-lieu (`danh-muc/so-lieu.md`): `to-lich`, `so-ky-luc`, `ban-do`, `kim-do`, `bieu-do`, `thanh-tien-do`.
- thoi-gian (`danh-muc/thoi-gian.md`): `dong-ho-bao-thuc`, `dong-ho-treo`, `dong-ho-cat`, `dong-ho-bam-gio`.
- co-the (`danh-muc/co-the.md`): `nao`, `ban-tay-lon`, `dau-cat`, `luoi-that-nut`.
- minh-hoa (`danh-muc/minh-hoa.md`): `nui-lua`, `den-roi`, `ao-choang`, `song-dang`, `mat-troi`, `canh-cua`, `anh-kho-chiu`, `bong-la`, `con-trau`, `may-cay`.

## Gói địa điểm

### nha (hien-dai)

Chi tiết: `danh-muc/nha.md`.

- Địa điểm: `phong-ngu` (3 giờ, có rong), `phong-khach` (3 giờ, có rong).
- Mảnh che: `GiuongSau`, `Sofa`, `Chan`.
- Đạo cụ: `goi`, `cong-tac`, `tu-lanh`, `bong-bau-duc`, `tivi`, `ghe`, `chau-cay`.
- Tiếng nền: chưa có.

### van-phong (hien-dai)

Chi tiết: `danh-muc/van-phong.md`.

- Địa điểm: `van-phong` (3 giờ, có rong).
- Mảnh che: `BanLam`.
- Đạo cụ: `may-ghi-am`, `may-tinh`, `dien-thoai`, `may-in`, `tap-ho-so`.
- Tiếng nền: chưa có.

### truong-hoc (hien-dai)

Chi tiết: `danh-muc/truong-hoc.md`.

- Địa điểm: `lop-hoc` (3 giờ, có rong).
- Đạo cụ: `bang-den`, `ban-hoc`, `cuon-sach`.
- Tiếng nền: chưa có.

### phong-kham (hien-dai)

Chi tiết: `danh-muc/phong-kham.md`.

- Địa điểm: `phong-kham` (3 giờ, có rong).
- Mảnh che: `Quay`.
- Đạo cụ: `ong-nghe`, `lo-thuoc`.
- Tiếng nền: chưa có.

### pho (hien-dai)

Chi tiết: `danh-muc/pho.md`.

- Địa điểm: `pho` (3 giờ, có rong).
- Đạo cụ: `bien-bao`, `xe-hoi`, `to-bao`, `den-giao-thong`.
- Tiếng nền: chưa có.

### cong-vien (hien-dai)

Chi tiết: `danh-muc/cong-vien.md`.

- Địa điểm: `cong-vien` (3 giờ, có rong).
- Đạo cụ: `ghe-da`, `cay`.
- Tiếng nền: chưa có.

### quan-nuoc (hien-dai)

Chi tiết: `danh-muc/quan-nuoc.md`.

- Địa điểm: `quan-nuoc` (3 giờ, có rong).
- Mảnh che: `BanQuan`.
- Đạo cụ: `coc-ca-phe`, `chuong`, `ly-nuoc`, `khoai`.
- Tiếng nền: chưa có.

## Dáng tay, khuôn, đồ phụ

- Dáng tay: `buong`, `chong-hong`, `gio`, `chi`, `khoanh`, `om-dau`.
- Khuôn nhịp (`src/hoat-hinh/khuon.tsx`): `dungNoi`, `canMat`, `canVat`, `conSo`.
- Đồ phụ dùng chung (`src/hoat-hinh/phu.tsx`): `DEM`, `RONG`, `GanDau`, `HAI_MAT`, `MiMat`, `MiCua`, `dang`, `doiDang`, `Dv`, `CAN`, `SaoQuay`, `The`, `BongThoai`, `Phang`, `Khoi`, `hinhThatKin`.
