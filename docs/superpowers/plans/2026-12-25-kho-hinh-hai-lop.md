# Kho hình và tiếng động hai lớp: kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Kho hình và tiếng động không còn dấu của tập cũ, chia thành lớp chung và bảy gói địa điểm thời hiện đại, mỗi gói đủ đồ để dựng một cảnh.

**Architecture:** Nhóm của đạo cụ là tên tệp `src/hinh/do/do-<nhóm>.tsx`; gói của bối cảnh khai trong chú thích cuối dòng ở `ds-canh.tsx`; danh sách nhóm chung, gói và thời đại nằm ở `src/hinh/goi.ts`. `scripts/lib/danh-muc.mjs` đọc ba chỗ đó cùng `public/sfx/` để sinh `references/danh-muc.md` theo hai lớp. Tiếng chung do `scripts/tao-sfx.mjs` tổng hợp bằng `ffmpeg`.

**Tech Stack:** Remotion 4.0.545, React 19, TypeScript 7, Node 24 (`node --test`), ffmpeg.

**Spec:** `docs/superpowers/specs/2026-12-25-kho-hinh-hai-lop-design.md`

## Global Constraints

- Không nét viền. Bóng `#0D0C2B24` (`BONG`), vệt sáng `#FFFFFF24` (`SANG`). Màu lấy từ `MAU` trong `src/hinh/mau.ts`; màu mới chỉ thêm khi bảng không có màu gần.
- Chữ trong hình là tiếng Việt có dấu, phông Be Vietnam Pro nét 800 hoặc 900 (thành phần `Chu`).
- Không `Math.random()`, không `Date.now()` trong mã vẽ.
- Không đổi tỉ lệ và khớp của khung người (cao 494, cạp quần 246, vai ở ±51, 105).
- Vai mới không trùng trọn bộ (tóc, da, áo, phụ kiện) với vai nào của mẫu. Không lấy gì từ kênh The Infographics Show hay kho `linh-di`.
- Mặc định của mọi đạo cụ phải trung tính: không chữ nào gợi một câu chuyện. Biến thể kể chuyện là tùy chọn, mặc định tắt.
- Mỗi đạo cụ có dòng `// Gốc: …` ngay trên `export const`; mỗi bối cảnh có chú thích `// Gói: <gói>. Chân: …` cuối dòng trong `DS`.
- `bac-them` không đăng: không có trong `DS` của `ds-canh.tsx`, không có trong danh mục.
- Không tải tệp tiếng nào khi người dùng chưa duyệt đúng tệp đó.
- Mỗi commit kết bằng `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`. Không đẩy lên đâu.
- Sau mỗi task: `npm test` và `npm run typecheck` phải qua.

## Cách xem hình (dùng ở mọi task có vẽ)

```sh
npx remotion still src/index.ts <BangCanh|BangDo1…|BangDoan> out/duyet-hinh/<tên>.png --frame=45
```

Mở ảnh, đối chiếu: không nét viền, không chữ tràn ô, người đứng đúng mặt sàn, mảnh che đè đúng thân dưới, bản đêm đủ tương phản. Tối đa hai vòng sửa mỗi món.

## Review Focus

1. Bảng cảnh của người dùng còn tên cũ (`randy`, `ban-do-my`, `song-buon-ngu`, `bac-them`): lệnh soát phải báo lỗi nêu đúng tên, không ném lỗi lạ. Test ở Task 2.
2. `public/sfx/` trống hoặc chưa tồn tại: `npm run danh-muc` và `npm run duyet` vẫn chạy, mục tiếng ghi "chưa có". Test ở Task 3.
3. `sfx-moc.json` chỉ tệp riêng bằng `file`, hoặc khai tiếng nền trong `cues`: không bị báo thiếu sai. Test ở Task 3.
4. Đạo cụ gọi không kèm tham số nào: vẽ được, không hiện chữ `undefined` hay ô trống vô nghĩa. Mỗi món sửa ở Task 1 có một ô "mặc định" trong bảng duyệt.
5. Bối cảnh có bản đêm mà chữ mặc định vẫn màu mực: `mauChuCua` trong `src/hoat-hinh/khuon.tsx` phải trả trắng cho mọi bối cảnh có đêm, kể cả `lop-hoc` mới. Soát ở Task 4 bằng ảnh.

---

### Task 0: Mốc xuất phát

- [ ] Commit toàn bộ phần dọn tập cũ đang trong cây làm việc cùng hai tệp trong `docs/superpowers/`.
  Thông điệp: `Gỡ tập wi001, hai cổng duyệt cũ và tiếng động của tập; kho chỉ còn luồng và kho hình`.

### Task 1: Trung tính hóa vai và đạo cụ đang có

**Files:** `src/hinh/nguoi/vai.ts`, `src/hinh/do/do-so-lieu.tsx`, `do-canh-lon.tsx`, `do-dong-ho.tsx`, `do-gia-dung.tsx`, `do-an-uong.tsx`, `do-khoa-hoc.tsx`, `do-pho.tsx`, `ds-do.tsx`, `src/bang/BangDo.tsx`, `src/bang/BangDoan.tsx` (nếu nêu tên vai), `scripts/test/*.test.mjs`, `scripts/lib/bang-canh.mjs`, `references/viet-canh.md`.

**Interfaces (Produces):**
- Vai: `hoc-sinh-1`, `hoc-sinh-2`, `hoc-sinh-3` thay `randy`, `ban-hoc-1`, `ban-hoc-2`.
- `ThanhTienDo: DoProps & {so?: number; tong?: number; nhan?: string; donVi?: string}`; mặc định `tong = 10`, `nhan = ''`, `donVi = ''`; dòng số hiện `<phần nguyên của so>/<tong> <donVi>`.
- `BieuDo: DoProps & {muc?: number; diem?: [number, number][]; chu?: string; nhan?: string; co?: boolean}`; `diem` là các điểm (x, y) từ 0 đến 1, mặc định một đường đi lên có một đỉnh; `chu = ''`, `nhan = ''`.
- `KimDo`: `giaTri`, `nhan1`, `nhan2` mặc định `''`.
- `DongHoBamGio`: thêm `donVi?: string`, mặc định `'GIỜ'`.
- `BanDo: DoProps & {ghim?: number; kinh?: number; vi?: number; chu?: string}` (tên danh mục `ban-do`): bản đồ thế giới mảng phẳng, rộng 640, cao 400, đường bao tự giản lược; ghim rơi xuống điểm (`kinh`, `vi`) theo phép chiếu thẳng (kinh độ −180…180 trải theo chiều rộng, vĩ độ 85…−60 theo chiều cao).
- `SongDang: DoProps & {muc?: number; mau?: string}` (tên danh mục `song-dang`), mặc định màu như hiện tại.

- [ ] **Bước 1: sửa test trước.** `danh-muc.test.mjs`: `dm.vai` có `hoc-sinh-1`, không có `randy`; `tenHopLe` có `hoc-sinh-1`, `ban-do`, `song-dang`, không có `ban-do-my`, `song-buon-ngu`; `thanh-tien-do` có tham số `['so', 'tong', 'nhan', 'donVi']`. Thêm test quét chữ: không tệp nào trong `src/hinh/` chứa một trong các chuỗi `KHÔNG NGỦ`, `BUỒN NGỦ`, `NỒNG ĐỘ CỒN`, `San Diego`, `1963`, `randy` (so không phân biệt hoa thường). Đổi `randy` thành `hoc-sinh-1` trong các chuỗi mẫu của `bang-canh.test.mjs`, `khung-canh.test.mjs`.
- [ ] **Bước 2:** `npm test`, thấy các test trên hỏng.
- [ ] **Bước 3:** sửa mã theo Interfaces. Chú thích `// Gốc:` của mỗi món tả hình, không tả chuyện cũ (gối kiểu `doNo` là "gối đội mũ, vẻ nghiêm"; chuông `bit` là "một hạt tròn trồi lên bịt chuông"; `ban-toc-dung` là "bạn lúc bơ phờ").
- [ ] **Bước 4:** `BangDo.tsx`: đổi nhãn ("Bản đồ", "Biểu đồ", "Sóng dâng"), mỗi món vừa sửa có một ô gọi không tham số.
- [ ] **Bước 5:** `npm run danh-muc`, `npm test`, `npm run typecheck`. Xuất `BangDo1`, `BangDo2`, `BangDo3`, `BangDoan` và xem.
- [ ] **Bước 6:** commit `Trung tính hóa vai và đạo cụ: tên, chữ mặc định, bản đồ thế giới`.

### Task 2: Nhóm, gói, thời đại và danh mục hai lớp

**Files:** tạo `src/hinh/goi.ts`; đổi tên và chia lại các `src/hinh/do/do-*.tsx`; sửa `ds-do.tsx`, `src/hinh/canh/ds-canh.tsx`, `src/hoat-hinh/khuon.tsx`, `src/bang/BangDo.tsx`, `scripts/lib/danh-muc.mjs`, `scripts/test/danh-muc.test.mjs`, `scripts/test/khung-canh.test.mjs`, `references/viet-canh.md`, `references/quy-trinh-tap.md`, `README.md`, `CLAUDE.md`.

**Interfaces (Produces):**
- `src/hinh/goi.ts`:
  ```ts
  export const NHOM_CHUNG = ['ky-hieu', 'so-lieu', 'thoi-gian', 'co-the', 'minh-hoa'] as const;
  export type ThoiDai = 'hien-dai' | 'co' | 'tuong-lai';
  export const GOI = {'nha': 'hien-dai', 'van-phong': 'hien-dai', 'truong-hoc': 'hien-dai', 'phong-kham': 'hien-dai',
    'pho': 'hien-dai', 'cong-vien': 'hien-dai', 'quan-nuoc': 'hien-dai'} as const satisfies Record<string, ThoiDai>;
  ```
- Tệp đạo cụ sau khi chia (đúng bảng trong spec): `do-ky-hieu.tsx` (BienCam), `do-so-lieu.tsx`, `do-thoi-gian.tsx`, `do-co-the.tsx` (Nao, DauCat, LuoiThatNut, BanTayLon), `do-minh-hoa.tsx` (SongDang, MatTroi, CanhCua, BongLa, AnhKhoChiu, DenRoi, AoChoang, NuiLua), `do-nha.tsx`, `do-quan-nuoc.tsx`, `do-pho.tsx` (BienBao, XeHoi). Các gói chưa có đạo cụ thì chưa có tệp.
- `ds-canh.tsx`: mỗi dòng `DS` kết bằng `// Gói: <gói>. Chân: …`; `tron` ghi `Gói: chung`; không còn `bac-them`.
- `docDanhMuc(goc)` trả thêm: `nhomChung: string[]`, `goi: {ten, thoiDai}[]`, `tieng: {ten, goi: string | null}[]` (Task 3 điền, Task này trả `[]`); mỗi `boiCanh` có `goi`, mỗi `do` có `nhom`, mỗi `manh` có `goi` (gói của bối cảnh nằm cùng tệp).
- `veDanhMuc(dm)`: `## Vai`, `## Dùng chung` (bối cảnh `tron`, rồi từng nhóm chung một bảng đạo cụ), `## Gói địa điểm` (mỗi gói một mục `### <gói> (<thời đại>)`: bối cảnh, mảnh che, đạo cụ, tiếng; phần trống ghi "chưa có"), `## Dáng tay, khuôn, đồ phụ`.

- [ ] **Bước 1: test trước** trong `danh-muc.test.mjs`:
  - `dm.boiCanh.map(b => [b.ten, b.goi])` bằng `[['lop-hoc','truong-hoc'], ['tron','chung'], ['phong-ngu','nha'], ['van-phong','van-phong'], ['pho','pho'], ['phong-kham','phong-kham']]`.
  - `dm.do.find(d => d.ten === 'kim-do').nhom === 'so-lieu'`; `coc-ca-phe` thuộc `quan-nuoc`; `nao` thuộc `co-the`.
  - Mọi `d.nhom` nằm trong `[...dm.nhomChung, ...dm.goi.map(g => g.ten)]`; đạo cụ ở tệp tên lạ thì `docDanhMuc` ném lỗi nêu tên tệp (test bằng thư mục tạm).
  - `dm.manh` của `Chan` có `goi: 'nha'`.
  - Văn bản danh mục có `## Dùng chung`, `### quan-nuoc (hien-dai)` và không có chuỗi `bac-them`.
  - Review Focus 1: `soatBangCanh` với dòng dùng `randy`, `ban-do-my`, `bac-them` trả lỗi nêu từng tên.
- [ ] **Bước 2:** `npm test`, thấy hỏng.
- [ ] **Bước 3:** làm theo Interfaces. `khuon.tsx`: `mauChuCua` bỏ `bac-them` (giữ ngoại lệ `lop-hoc` tới Task 4). `BangCanh.tsx` và `dang-ky-canh.tsx` giữ `BacThem` để xem nội bộ.
- [ ] **Bước 4:** `CLAUDE.md`: "Tám vai của kênh" thành "Các vai của kênh"; thêm ràng buộc "Bối cảnh `bac-them` chuyển nguyên từ mẫu, chỉ xem nội bộ, không đăng và không nằm trong danh mục"; bảng màu và các dòng khác giữ nguyên. Sổ tay: thêm đoạn "chọn nơi trước, rồi chọn đồ trong gói và trong lớp chung"; sửa đường dẫn nhập trong ví dụ của `viet-canh.md`. `README.md`: một câu về hai lớp và thời đại.
- [ ] **Bước 5:** `npm run danh-muc`, `npm test`, `npm run typecheck`, `npx remotion compositions src/index.ts`.
- [ ] **Bước 6:** commit `Chia kho hình thành lớp chung và gói địa điểm; bac-them ra khỏi danh mục`.

### Task 3: Tiếng chung và soát mốc tiếng

**Files:** tạo `scripts/tao-sfx.mjs`, `scripts/lib/tieng.mjs`, `scripts/test/tieng.test.mjs`, `public/sfx/NGUON.md`, `public/sfx/<tên>/<tên>.mp3` (8 tệp); sửa `scripts/lib/danh-muc.mjs`, `scripts/soat-bang-canh.mjs`, `package.json` (lệnh `tao-sfx`), `README.md`.

**Interfaces (Produces):**
- `scripts/lib/tieng.mjs`:
  - `export const CONG_THUC: Record<string, {ta: string; dai: number; lap?: true; ffmpeg: string[]}>` cho đúng 8 tên `ting`, `pop`, `whoosh`, `bup`, `keng`, `dung`, `sai`, `tich-tac`, độ dài như bảng trong spec; `ffmpeg` là tham số nguồn và bộ lọc `lavfi`.
  - `export const tiengCoSan = (root) => string[]`: tên các thư mục trong `public/sfx/` có tệp `<tên>/<tên>.mp3`; thư mục không tồn tại thì `[]`.
  - `export const tiengThieu = ({kichBan: string[], khai: object, coSan: string[]}) => string[]`: tên tiếng đứng trong mốc `[tên]` của lời kể hoặc trong `khai.cues[].am` mà không có trong `coSan`; mốc có `khai.moc[tên].file` và cue có `file` thì bỏ qua. Mỗi tên một lần, theo thứ tự gặp.
- `soatTap` (`scripts/soat-bang-canh.mjs`) nối vào `loi` mỗi tên thiếu một dòng: `tiếng "<tên>" chưa có trong public/sfx/ (xem mục tiếng trong references/danh-muc.md)`.
- `docDanhMuc`: `tieng` lấy từ `tiengCoSan`, `goi` là phần sau `nen-` nếu tên có dạng `nen-<gói>` và gói có trong `GOI`, còn lại `null`.
- `node scripts/tao-sfx.mjs [tên…]`: tạo lại các tiếng nêu tên (không nêu thì cả 8), mp3 48 kHz, chuẩn hóa về −16 LUFS; thiếu `ffmpeg` thì báo rõ và thoát mã 1.

- [ ] **Bước 1: test trước** (`tieng.test.mjs`): `Object.keys(CONG_THUC)` đúng 8 tên; `tich-tac` có `lap`; `tiengCoSan` trên thư mục tạm không có `public/` trả `[]` (Review Focus 2); `tiengThieu` với lời `'Câu một. [ting] Câu hai. [ho-khan 1.2] [ting]'`, `coSan: ['ting']` trả `['ho-khan']`; cùng lời với `khai.moc['ho-khan'].file` trả `[]`; `khai.cues = [{am: 'nen-pho'}, {am: 'gio', file: 'x/gio.mp3'}]` trả `['nen-pho']` (Review Focus 3). Thêm vào test tập mẫu của `bang-canh.test.mjs`: lời có `[tieng-la]` thì `soatTap(...).loi` có dòng nêu `tieng-la`. `danh-muc.test.mjs`: `veDanhMuc({...dm, tieng: []})` có chữ "chưa có" ở mục tiếng chung.
- [ ] **Bước 2:** `npm test`, thấy hỏng.
- [ ] **Bước 3:** viết `tieng.mjs`, `tao-sfx.mjs`, nối vào `soatTap` và danh mục.
- [ ] **Bước 4:** chạy `node scripts/tao-sfx.mjs`; với mỗi tệp, `ffprobe` cho độ dài lệch không quá 0,15 giây so với bảng. Viết `public/sfx/NGUON.md`: mỗi tiếng một dòng (nhóm, "tổng hợp bằng scripts/tao-sfx.mjs", không cần giấy phép), mức âm chuẩn.
- [ ] **Bước 5:** `npm run danh-muc`, `npm test`, `npm run typecheck`.
- [ ] **Bước 6:** commit `Thêm tám tiếng chung tổng hợp bằng ffmpeg và soát tên tiếng ở bước duyệt`.

### Task 4: Gói truong-hoc (vẽ lại lớp học)

**Files:** `src/hinh/canh/LopHoc.tsx`, `ds-canh.tsx`, tạo `src/hinh/do/do-truong-hoc.tsx`, `ds-do.tsx`, `src/hoat-hinh/khuon.tsx`, `src/hoat-hinh/ThuCanh.tsx`, `src/bang/BangCanh.tsx`, `BangDo.tsx`.

**Interfaces (Produces):** `LopHoc: FC<BoiCanhProps>` (có `gio`), chân người 1010, vùng trống cho chữ ghi trong chú thích; `BangDen: DoProps & {chu?: string}` (`bang-den`, bảng treo tường, `chu` mặc định `''`); `BanHoc: DoProps` (`ban-hoc`, bàn học sinh nhìn ngang).

- [ ] Vẽ lớp học của kênh: tường, sàn, cửa sổ thấy trời theo `gio`, bảng tin, không sao lại bố cục của mẫu. `mauChuCua` bỏ ngoại lệ `lop-hoc` (Review Focus 5).
- [ ] Thêm hai đạo cụ, ô trong `BangDo`, ô ngày và đêm trong `BangCanh` có người đứng.
- [ ] `npm run danh-muc`, test, typecheck, xuất và xem ảnh. Commit `Gói truong-hoc: lớp học ngày đêm, bảng đen, bàn học`.

### Task 5: Gói nha (phòng khách)

**Files:** tạo `src/hinh/canh/PhongKhach.tsx`; `ds-canh.tsx`, `BangCanh.tsx`.

**Interfaces (Produces):** `PhongKhach: FC<BoiCanhProps>` (`phong-khach`, gói `nha`); `Sofa: FC<{x: number; y: number}>` với chú thích `// Mảnh truoc: che: <Sofa x={…} y={1016} />. Sofa nhìn từ sau lưng ghế; người đứng phía sau.`; hằng `CHO_SOFA`.

- [ ] Vẽ, thêm ô ngày và đêm vào `BangCanh` (người đứng sau sofa), danh mục, test, typecheck, xem ảnh. Commit `Gói nha: thêm phòng khách và sofa che người`.

### Task 6: Gói cong-vien

**Files:** tạo `src/hinh/canh/CongVien.tsx`, `src/hinh/do/do-cong-vien.tsx`; `ds-canh.tsx`, `ds-do.tsx`, `BangCanh.tsx`, `BangDo.tsx`.

**Interfaces (Produces):** `CongVien: FC<BoiCanhProps>` (`cong-vien`: lối đi, bãi cỏ, hàng cây xa, trời theo `gio`; chân người ghi trong chú thích); `GheDa: DoProps` (`ghe-da`); `Cay: DoProps & {lac?: number}` (`cay`, `lac` từ −1 đến 1 như `chau-cay`).

- [ ] Vẽ, bảng duyệt, danh mục, test, typecheck, xem ảnh. Commit `Gói cong-vien: bối cảnh, ghế đá, cây`.

### Task 7: Gói quan-nuoc

**Files:** tạo `src/hinh/canh/QuanNuoc.tsx`; `ds-canh.tsx`, `BangCanh.tsx`.

**Interfaces (Produces):** `QuanNuoc: FC<BoiCanhProps>` (`quan-nuoc`: tường, kệ ly, bảng thực đơn không chữ thương hiệu, cửa kính theo `gio`); `BanQuan: FC<{x: number; y: number}>` mảnh `truoc` (quầy đứng, che thân dưới); hằng `CHO_BAN_QUAN`.

- [ ] Vẽ, bảng duyệt, danh mục, test, typecheck, xem ảnh. Commit `Gói quan-nuoc: bối cảnh và quầy`.

### Task 8: Đạo cụ ký hiệu và ba gói còn thiếu đồ

**Files:** `do-ky-hieu.tsx`, tạo `do-van-phong.tsx`, `do-phong-kham.tsx`; `do-pho.tsx`, `ds-do.tsx`, `BangDo.tsx` (thêm trang nếu quá 15 ô một trang; đăng ký ở `dang-ky-bang-do.tsx`).

**Interfaces (Produces):**
- `MuiTen: DoProps & {dai?: number; mau?: string; ve?: number}` (`mui-ten`; gốc ở đuôi, chỉ sang phải, `xoay` để đổi hướng; `ve` 0…1 là độ đã vẽ ra).
- `DauHoi: DoProps & {mau?: string; nay?: number}` (`dau-hoi`; `nay` 0…1 nảy lên khi hiện).
- `DauTich: DoProps & {kieu?: 'tich' | 'cheo'; ve?: number}` (`dau-tich`; tích màu ngọc, chéo màu đỏ).
- `MayTinh: DoProps & {bat?: number}` (`may-tinh`); `TapHoSo: DoProps & {cao?: number}` (`tap-ho-so`, `cao` là số tập chồng lên, 1 đến 6).
- `OngNghe: DoProps` (`ong-nghe`); `LoThuoc: DoProps & {chu?: string}` (`lo-thuoc`, `chu` mặc định `''`).
- `DenGiaoThong: DoProps & {den?: 'do' | 'vang' | 'xanh'}` (`den-giao-thong`, gốc ở chân cột).

- [ ] Vẽ, bảng duyệt (mỗi món có ô mặc định), danh mục, test, typecheck, xem ảnh. Commit `Thêm đạo cụ ký hiệu, văn phòng, phòng khám, phố`.

### Task 9: Hai vai mới

**Files:** `src/hinh/nguoi/vai.ts`, `Ao.tsx`, `Tay.tsx`, `Chan.tsx`, `Mat.tsx`, `src/bang/BangDoan.tsx`, `BangAo.tsx`, `scripts/test/danh-muc.test.mjs`.

**Interfaces (Produces):** `KieuAo` thêm `'tapDe'` (áo thun có tạp dề phủ trước ngực và bụng, tay ngắn như `aoThun`); `KieuToc` thêm `'buiBac'` (búi thấp, tóc bạc; mày cùng màu như `tocBac`); vai `phuc-vu` (`kieuAo: 'tapDe'`) và `ba-lao` (`kieuToc: 'buiBac'`, `nu: true`, `phuKien: 'kinh'`), `pha` 11 và 12.

- [ ] Test trước: `dm.vai.length === 14`, có `phuc-vu` và `ba-lao`; `dm.ao` có `tapDe`.
- [ ] Vẽ, thêm vào `BangDoan`, `BangAo`; danh mục, test, typecheck, xem ảnh. Commit `Thêm vai phuc-vu và ba-lao, kiểu áo tạp dề, tóc búi bạc`.

### Task 10: Tiếng nền và tổng kết

- [ ] Tìm ứng viên CC0 cho `nen-nha`, `nen-van-phong`, `nen-truong-hoc`, `nen-phong-kham`, `nen-pho`, `nen-cong-vien`, `nen-quan-nuoc`: mỗi tiếng một hoặc hai ứng viên, ghi tên tệp, trang nguồn, giấy phép, dung lượng. Ghi vào `docs/superpowers/specs/2026-12-25-tieng-nen-ung-vien.md`. **Không tải.**
- [ ] Chạy thử luồng trên một tập thử trong kho (mở tập, bảng cảnh dùng một bối cảnh mới, một đạo cụ mới, mốc `[ting]`, `npm run duyet`, `moc-cau --giong-tam`, `khung-canh`, typecheck), rồi dọn tập thử.
- [ ] `npm test`, `npm run typecheck`; xuất lại toàn bộ bảng duyệt vào `out/duyet-hinh/` cho người dùng xem.
- [ ] Đưa người dùng: ảnh bảng duyệt theo gói, tám tiếng chung để nghe, danh sách tiếng nền chờ duyệt.
