# Ngủ Mơ đợt 2: hình thật trong bộ máy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cảnh của mọi tập đặt được ảnh và clip thật vào mặt kính của đồ vật hoặc kín khung, và các lệnh duyệt, kiểm biết về hình thật.

**Architecture:** Một thành phần `HinhThat` vẽ ảnh hoặc clip trong một ô chữ nhật của khung SVG (qua `foreignObject`), thời điểm của clip do cảnh truyền vào như mọi đạo cụ. Hình kín khung là một `vat` của khuôn `canVat` sẵn có, không thêm khuôn thứ năm (quyết định của người lập kế hoạch: tên bốn khuôn nằm cứng trong năm biểu thức ở các lệnh; bản thiết kế chỉ cần nhịp kín khung nhận `neo`, `ten`, `lech`, `them`, và `canVat` có đủ). Phần đọc bảng cảnh và danh sách nguồn là hàm thuần trong `scripts/lib/hinh-that.mjs`.

**Tech Stack:** Remotion 4.0.545 (`Img`, `OffthreadVideo`, `Freeze`), React 19, Node test.

**Spec:** `docs/superpowers/specs/2026-12-29-ngu-mo-tap-ai-va-hinh-that-design.md` (mục 3 và 5.3)

## Global Constraints

- Mọi ràng buộc trong `CLAUDE.md`. Không `Math.random()`, `Date.now()`, `useCurrentFrame` trong mã vẽ đạo cụ.
- Mặc định của đạo cụ không đổi: `MayTinh`, `Tivi` không truyền `man` thì vẽ y như trước.
- Không tên, chữ hay đường dẫn nào trong bộ máy, test, tài liệu gắn với tập `wi001`.
- Tệp hình thật: `public/<mã>/hinh-that/<tên>`; trong mã cảnh viết `'<mã>/hinh-that/<tên>'`. Danh sách nguồn: `episodes/<mã>-<slug>/hinh-that.md`.
- Clip luôn tắt tiếng.

## Review Focus

- Tệp có trong mã cảnh nhưng không có trên đĩa: `kiem` phải báo lỗi nêu tên tệp, không để Remotion hỏng giữa lúc xuất.
- Dòng nguồn thiếu trang gốc hoặc giấy phép: lỗi, nêu tên tệp.
- Tên tệp viết hoa đuôi (`.JPG`, `.MP4`): vẫn nhận đúng loại.
- Ô Diễn tả viết "Hình thật:" (hoa chữ đầu) hoặc có khoảng trắng trước: vẫn được tính là hình thật.
- Clip ngắn hơn nhịp: khung cuối đứng yên, không hỏng (hành vi của `OffthreadVideo`; ghi vào tài liệu, xem bằng mắt ở bước thử).

---

### Task 1: Hàm thuần về hình thật

**Files:**
- Create: `scripts/lib/hinh-that.mjs`
- Test: `scripts/test/hinh-that.test.mjs`

**Interfaces (Produces):**
- `laClip(tep: string): boolean` — đuôi `mp4|webm|mov`, không phân biệt hoa thường.
- `canHinhThat(bang): {chuong, soDong, cau: [a, b], moTa}[]` — các dòng của `docBangCanh` có ô Diễn tả bắt đầu bằng "hình thật:" (không phân biệt hoa thường, bỏ khoảng trắng đầu); `moTa` là phần sau dấu hai chấm.
- `tepTrongMa(text: string): string[]` — các chuỗi `'<mã>/hinh-that/<tên>.<đuôi ảnh hoặc clip>'` trong mã cảnh, không lặp.
- `docNguonHinh(md: string): Map<tên tệp, {trang, tacGia, giayPhep, ngay}>` — bảng `| Tệp | Trang gốc | Tác giả | Giấy phép | Ngày tải |`.
- `kiemHinhThat({tepDung: string[], nguon: Map, coTep: (tep) => boolean}): string[]` — lỗi: tệp không có trong `public/`; tệp không có dòng nguồn; dòng nguồn thiếu trang gốc hoặc giấy phép.
- `MAU_HINH_THAT: string` — nội dung `hinh-that.md` của tập mới.

- [ ] Viết test cho từng hàm (kể cả bốn dòng đầu của Review Focus), chạy thấy hỏng, viết hàm, chạy thấy qua.
- [ ] Commit.

### Task 2: Thành phần `HinhThat`, mặt kính và hình kín khung

**Files:**
- Create: `src/hinh/hinh-that.tsx`
- Modify: `src/hinh/do/do-van-phong.tsx` (`MayTinh`), `src/hinh/do/do-nha.tsx` (`Tivi`), `src/hoat-hinh/phu.tsx`

**Interfaces (Produces):**
- `HinhThat: FC<{tep: string; x: number; y: number; w: number; h: number; r?: number; giay?: number; phu?: string; doPhu?: number}>` — (x, y) góc trái trên; ảnh hoặc clip phủ kín ô, cắt cho vừa; `giay` là giây trong clip; `phu`, `doPhu` là lớp màu phủ (mặc định mực, 0).
- `type ManHinh = {tep: string; giay?: number}`; `MayTinh` và `Tivi` nhận `man?: ManHinh`.
- `hinhThatKin(tep: string, o?: {tu?: number; phu?: string; doPhu?: number}): Hinh` trong `phu.tsx` — dùng làm `vat` của `canVat`; clip chạy từ giây `tu` kể từ đầu nhịp.

- [ ] Viết ba phần trên; `npm run typecheck` và `npm test` qua (test `manh` và `mau-do` vẫn qua).
- [ ] Thử bằng mắt: tạo một ảnh và một clip giả bằng `sharp` và `ffmpeg` trong thư mục tạm của `public/`, xuất một khung của một cảnh thử có máy tính, tivi và hình kín khung, mở ảnh xem; xóa tệp thử.
- [ ] `npm run danh-muc`; commit.

### Task 3: Lệnh duyệt, lệnh kiểm, mẫu tập mới

**Files:**
- Modify: `scripts/duyet.mjs` (dòng "Hình thật" ở bảng đầu và mục "## Hình thật cần tìm"), `scripts/kiem.mjs` (gọi `kiemHinhThat`), `scripts/new-episode.mjs` (sinh `hinh-that.md`), `scripts/test/lenh-tap.test.mjs`
- Create: `episodes/wi001-ai-chua-tung-ton-tai/hinh-that.md`

- [ ] Sửa test `new-episode` để đòi `hinh-that.md`; thêm test `duyet` in mục hình thật khi bảng cảnh có dòng "hình thật:"; chạy thấy hỏng; sửa lệnh; chạy thấy qua.
- [ ] `npm run duyet -- wi001`: Expected: `out/wi001/duyet.md` có mục "Hình thật cần tìm" với 7 dòng.
- [ ] Commit.

### Task 4: Tài liệu

**Files:**
- Modify: `references/viet-canh.md` (mục mới "Hình thật"), `references/quy-trinh-tap.md` (bước 1: cách ghi; bước 2: duyệt danh sách trước khi tải), `CLAUDE.md` (một dòng ràng buộc về tệp và nguồn)

- [ ] Viết; `npm test` qua; commit.
