# Kho rộng, đợt 1: nền móng cho địa điểm ghép từ mảnh

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Kho có giờ `hoang-hon`, bố cục `rong`, một bộ mảnh ghép và dữ liệu địa điểm dùng chung; tám bối cảnh đang có được vẽ lại bằng mảnh ghép, đủ ba giờ và hai bố cục; danh mục tách theo gói; bảng duyệt tự chia trang.

**Architecture:** Mỗi địa điểm khai một lần trong tệp dữ liệu thuần `src/hinh/canh/dia-diem.ts`; mã vẽ, lệnh danh mục, lệnh duyệt, lệnh sinh khung cảnh và bảng duyệt cùng đọc tệp đó. Bối cảnh chỉ khai bảng màu ban ngày, hàm thuần `theoGio` suy ra đêm và hoàng hôn. Thành phần bối cảnh ghép từ mảnh trong `src/hinh/canh/manh/`, chỉ vẽ riêng chi tiết đặc trưng.

**Tech Stack:** Remotion 4.0.545, React 19, TypeScript 7, Node 24 (`node --test`, nhập thẳng tệp `.ts` không JSX), `sharp` 0.35 để ghép ảnh.

**Spec:** `docs/superpowers/specs/2026-12-26-kho-rong-design.md` (mục 4, 8 và hàng "1. Nền móng" của mục 9). Ba đợt sau có kế hoạch riêng.

**Ngoài phạm vi đợt này** (thuộc đợt 2–4): vai mới, ba cỡ người, nhóm vai trong danh mục, `BangDoan` tự chia trang; đạo cụ và tiếng mới, đổi cách chuẩn hóa tiếng, sửa `cong-tac`, `so-ky-luc`, `to-lich`; 42 địa điểm mới và tám gói mới.

## Global Constraints

- Nhánh `kho-rong`, không đẩy lên đâu. Mỗi commit kết bằng `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.
- Không thêm gói npm. `remotion` và `@remotion/*` giữ `4.0.545`.
- Không `Math.random()`, `Date.now()` trong mã vẽ. Mọi thứ theo `t` (giây) truyền vào.
- Bóng `#0D0C2B24`, vệt sáng `#FFFFFF24` (hằng `BONG`, `SANG`). Nhân vật không nét viền.
- Chữ trong hình: tiếng Việt có dấu, Be Vietnam Pro nét 800 hoặc 900, vẽ bằng thành phần `Chu`.
- Mặc định của mọi thứ phải trung tính: không chữ, tên hay tham số mặc định gắn với một câu chuyện.
- `bac-them` không vào dữ liệu địa điểm, không vào danh mục, không thêm giờ; chỉ ở bảng duyệt nội bộ.
- Không chép gì từ `tham-khao/explainer-video` ngoài thứ đã chuyển, không lấy gì từ kênh mẫu hay từ `linh-di`.
- Tệp dữ liệu và hàm thuần mà lệnh Node đọc (`dia-diem.ts`, `gio.ts`) không được có JSX và không nhập tệp `.tsx`; nhập tệp khác thì ghi cả đuôi `.ts`.
- Giữ nguyên với tám nơi cũ: tên, gói, chân người, cỡ người, tên và tham số của mảnh che (`GiuongSau`, `Chan`, `GIUONG`, `Sofa`, `CHO_SOFA`, `BanLam`, `Quay`, `CHO_QUAY`, `BanQuan`, `CHO_BAN_QUAN`), và vùng chữ của bố cục `thuong` (lệch tối đa 40 đơn vị mỗi cạnh).
- Mỗi task: `npm test` và `npm run typecheck` qua trước khi commit. Log dài ghi ra tệp trong workspace, chỉ đọc dòng tổng kết.

## Cách xem hình

```bash
npm run duyet-hinh                 # mọi trang bảng duyệt vào out/duyet-hinh/
npm run duyet-hinh -- BangCanh     # chỉ các composition có tên bắt đầu bằng chữ này
npx remotion still src/index.ts XemCanh out/duyet-hinh/x.png --props='{"ten":"pho","gio":"hoang-hon","boCuc":"rong"}'
```

Người thi công phải tự mở ảnh và nhìn trước khi coi một task có hình là xong: không chữ tràn, không mảnh lơ lửng, người đứng đúng mặt sàn, ba giờ phân biệt được ngay khi thu nhỏ.

## Review Focus

1. Bảng cảnh viết giờ hoặc bố cục mà địa điểm không có (`thang-may hoang-hon` về sau, hay `pho dem rong` khi `pho` chưa khai `rong`), hoặc từ thứ ba không phải `rong`: `npm run duyet` phải báo lỗi nêu dòng, tên địa điểm và các giá trị được phép; không được lặng lẽ bỏ qua như hiện nay.
2. Bảng cảnh cũ chỉ ghi `pho dem` hay `pho` (không giờ): vẫn chạy như trước, giờ mặc định `ngay`, bố cục mặc định `thuong`.
3. `theoGio` nhận màu có độ trong (`#RRGGBBAA`), màu viết thường, và chuỗi không phải màu: giữ nguyên độ trong; chuỗi lạ thì ném lỗi nêu chuỗi đó, không trả `NaN` vào thuộc tính SVG.
4. Chữ trên nền: mọi địa điểm ở mọi giờ và bố cục phải có màu chữ đọc được; `mauChuCua` lấy từ dữ liệu, không còn nhánh viết cứng theo tên bối cảnh.
5. Thêm một địa điểm vào `ds-canh.tsx` mà quên khai trong `dia-diem.ts` (hoặc ngược lại), hoặc khai một gói không có trong `goi.ts`: typecheck hoặc `npm run danh-muc` phải dừng với lỗi nêu tên, không sinh danh mục thiếu.

---

### Task 1: Lệnh xuất bảng duyệt, composition xem một địa điểm, ảnh gốc

**Files:**
- Create: `src/bang/XemCanh.tsx`, `scripts/duyet-hinh.mjs`, `scripts/lib/duyet-hinh.mjs`
- Modify: `src/bang/dang-ky-bang-canh.tsx`, `package.json` (`"duyet-hinh": "node scripts/duyet-hinh.mjs"`), `README.md`
- Test: `scripts/test/duyet-hinh.test.mjs`

**Interfaces:**
- Produces: composition `XemCanh` (1920×1080, 3 giây) với props `{ten: TenCanh; gio?: Gio; boCuc?: BoCuc; nguoi?: boolean}` (mặc định `pho`, `ngay`, `thuong`, `nguoi: true`; người là vai `ban` đứng ở chân người của nơi đó, kèm mảnh che nếu có). Ở task này `gio` còn là `'ngay' | 'dem'` và `boCuc` bị bỏ qua; Task 5 mở rộng.
- Produces: `chonComp(ids: string[], tienTo: string[]): string[]` trong `scripts/lib/duyet-hinh.mjs` (lọc id bắt đầu bằng `Bang`, bỏ id không khớp tiền tố nào khi có tiền tố; giữ thứ tự, không trùng).
- Produces: `node scripts/duyet-hinh.mjs [tiền tố…]` xuất khung 45 của từng composition khớp vào `out/duyet-hinh/<id>.png`; `node scripts/duyet-hinh.mjs --goc` xuất `XemCanh` của mọi bối cảnh trong danh mục trừ `tron` (tên lấy từ `docDanhMuc`) × (`ngay`, `dem`), không người, vào `out/duyet-hinh/goc/<tên>-<giờ>.png`. Dùng `bundle` một lần và `renderStill` như `scripts/xem-nhip.mjs:53`.

- [ ] **Step 1:** Viết test `chonComp`: `chonComp(['Trong','BangDo1','BangCanh2','HoatHinh'], [])` → `['BangDo1','BangCanh2']`; với `['BangCanh']` → `['BangCanh2']`; với `['Khong']` → `[]`.
- [ ] **Step 2:** `npm test` → hỏng vì chưa có tệp.
- [ ] **Step 3:** Viết `chonComp`, `XemCanh`, lệnh; đăng ký composition.
- [ ] **Step 4:** `npm test`, `npm run typecheck` qua. Chạy `npm run duyet-hinh -- BangCanh1`. Expected: in `đã ghi out/duyet-hinh/BangCanh1.png`, thoát 0.
- [ ] **Step 5:** Chạy `node scripts/duyet-hinh.mjs --goc`. Expected: 16 tệp trong `out/duyet-hinh/goc/`. Chép cả thư mục sang `tham-khao/goc-truoc-kho-rong/` và **commit thư mục này** (ảnh gốc là mốc so sánh của Task 7, 8, 11; `out/` bị git bỏ qua nên không giữ được). Ghi một tệp `tham-khao/goc-truoc-kho-rong/GHI-CHU.md` nói rõ là ảnh chụp tám bối cảnh trước khi vẽ lại, xóa được sau khi người dùng duyệt đợt 1.
- [ ] **Step 6:** Commit `Lệnh xuất bảng duyệt, composition xem một địa điểm, ảnh gốc tám bối cảnh`.

### Task 2: Kiểu giờ dùng chung và hàm màu theo giờ

**Files:**
- Create: `src/hinh/canh/gio.ts`
- Test: `scripts/test/gio.test.mjs`

**Interfaces (Produces):**
```ts
export type Gio = 'ngay' | 'dem' | 'hoang-hon';
export const CAC_GIO: readonly Gio[];                      // ['ngay', 'hoang-hon', 'dem']
export type BoCuc = 'thuong' | 'rong';
export function theoGio(mau: string, gio: Gio): string;    // '#RRGGBB' hoặc '#RRGGBBAA' → cùng dạng, chữ hoa
export function bangTheoGio<T extends Record<string, string | readonly string[]>>(
  ngay: T, gio: Gio, de?: Partial<Record<Gio, Partial<T>>>): T;   // áp theoGio cho từng màu, rồi ghi đè bằng de[gio]
```
Công thức trộn do người thi công chọn (spec mục 10), miễn qua các test dưới và nhìn đẹp ở Task 7.

- [ ] **Step 1:** Viết test:
  - `theoGio('#97CED1', 'ngay') === '#97CED1'`; `theoGio('#97ced1', 'ngay') === '#97CED1'`.
  - Với sáu màu của bảng màu khởi đầu (`#97CED1`, `#CADB73`, `#F5F3E7`, `#D9A947`, `#2DC9B3`, `#FFFAE3`): bản `dem` có độ sáng (0,2126R + 0,7152G + 0,0722B) nhỏ hơn 60% bản ngày và kênh lam ≥ kênh đỏ; bản `hoang-hon` có độ sáng trong khoảng 70%–105% bản ngày và hiệu (đỏ − lam) lớn hơn của bản ngày.
  - Ba bản của cùng một màu đôi một khác nhau; hai màu ngày khác nhau cho hai màu đêm khác nhau.
  - `theoGio('#0D0C2B24', 'dem')` kết thúc bằng `24`.
  - `assert.throws(() => theoGio('xanh', 'dem'), /xanh/)`; `theoGio('#FFF', 'dem')` cũng ném lỗi (chỉ nhận 6 hoặc 8 chữ số).
  - `bangTheoGio({a: '#FFFFFF', ds: ['#FF0000', '#00FF00']}, 'dem', {dem: {a: '#FFCE44'}})` → `a === '#FFCE44'`, `ds` là mảng hai màu đã đổi; với `gio: 'ngay'` trả đúng bảng vào.
- [ ] **Step 2:** `npm test` → hỏng.
- [ ] **Step 3:** Viết `gio.ts`.
- [ ] **Step 4:** `npm test`, `npm run typecheck` qua.
- [ ] **Step 5:** Commit `Kiểu giờ ba giá trị và hàm suy màu theo giờ`.

### Task 3: Dữ liệu địa điểm, danh mục đọc từ dữ liệu

**Files:**
- Create: `src/hinh/canh/dia-diem.ts`
- Modify: `src/hinh/canh/ds-canh.tsx`, `scripts/lib/danh-muc.mjs`, `src/hinh/goi.ts` (chỉ khi cần xuất thêm kiểu)
- Test: `scripts/test/danh-muc.test.mjs`

**Interfaces:**
- Consumes: `Gio`, `BoCuc` (Task 2); `GOI`, `TenGoi` trong `src/hinh/goi.ts`.
- Produces:
```ts
export type VungChu = {x: [number, number]; y: [number, number]; ta: string};   // ta: "tường trái", "trời giữa"…
export type ChoDung = {y: number; s: number; ta?: string};                        // ta: "vỉa hè", "sau quầy"…
export type DiaDiem = {
  goi: TenGoi | 'chung';
  gio: readonly Gio[];                       // các giờ có; nơi kín chỉ ['ngay', 'dem']
  boCuc: readonly BoCuc[];
  chan: readonly ChoDung[];                  // phần tử đầu là mặc định
  chu: Partial<Record<BoCuc, VungChu>>;      // phải có cho mọi bố cục đã khai
  mauChu?: Partial<Record<Gio, 'muc' | 'trang'>>;   // bỏ trống: ngay và hoang-hon là 'muc', dem là 'trang'
  mau: {x: number; ao?: string};             // chỗ người đứng ở bảng duyệt
  ghiChu?: string;
};
export const DIA_DIEM: Record<string, DiaDiem>;    // khóa là tên địa điểm; có cả 'tron'
export const mauChuCua: (ten: string, gio: Gio) => 'muc' | 'trang';
```
- `ds-canh.tsx`: `DS` thành `satisfies Record<keyof typeof DIA_DIEM, FC<BoiCanhProps>>`, bỏ chú thích cuối dòng; thiếu hoặc thừa một tên thì typecheck hỏng.
- `docDanhMuc(goc, tieng)`: đọc `src/hinh/canh/dia-diem.ts` dưới `goc` bằng `createRequire(import.meta.url)` (đã thử: Node 24 của kho `require` được tệp `.ts` thuần, kể cả `satisfies`). Mỗi phần tử `boiCanh` thành `{ten, goi, gio, boCuc, chan, chu, mauChu, ghiChu}`. Giữ trường chuỗi `chanTa` (ví dụ `"1010; sau quầy 1000"`) do danh mục tự ghép, để `veDanhMuc` in như cũ.
- Ở task này tám nơi cũ khai `gio: ['ngay', 'dem']`, `boCuc: ['thuong']` (đúng với hình hiện có); Task 7 và 8 mở rộng từng nơi.

- [ ] **Step 1:** Sửa test danh mục: `dm.boiCanh.find(pho).chan` deepEqual `[{y: 866, s: 1.2, ta: 'vỉa hè'}, {y: 1010, s: 1.4, ta: 'lòng đường'}]`; `dm.boiCanh.find(lop-hoc).chu.thuong` deepEqual `{x: [620, 1480], y: [60, 640], ta: 'tường giữa'}`; mọi `boiCanh` có `gio` và `boCuc` không rỗng và có `chu[b]` cho từng `b` trong `boCuc` (trừ `tron`). Thêm test Review Focus 5: chép `src` sang thư mục tạm, đổi `goi: 'pho'` thành `goi: 'khong-co'` trong `dia-diem.ts` → `docDanhMuc` ném lỗi khớp `/pho.*khong-co/`. Sửa các test cũ đang dựa vào chú thích `// Gói: …` cho khớp nguồn mới.
- [ ] **Step 2:** `npm test` → hỏng.
- [ ] **Step 3:** Viết `dia-diem.ts` (chuyển nguyên số liệu từ chú thích trong `ds-canh.tsx` và từ `CHO_*`, `GIUONG`), sửa `ds-canh.tsx`, `danh-muc.mjs`.
- [ ] **Step 4:** `npm run danh-muc`. Expected: `references/danh-muc.md` chỉ đổi cách trình bày dòng bối cảnh (nếu có); số vai, bối cảnh, đạo cụ, tiếng không đổi (14, 9, 48, 8). `npm test`, `npm run typecheck` qua.
- [ ] **Step 5:** Commit `Dữ liệu địa điểm thành một tệp, danh mục đọc từ đó`.

### Task 4: Bảng cảnh, lệnh duyệt, lệnh sinh khung cảnh hiểu giờ thứ ba và bố cục

**Files:**
- Modify: `scripts/lib/bang-canh.mjs`, `scripts/lib/khung-canh.mjs`, `scripts/duyet.mjs`
- Test: `scripts/test/bang-canh.test.mjs`, `scripts/test/khung-canh.test.mjs`

**Interfaces:**
- Consumes: `dm.boiCanh[].gio`, `.boCuc`, `.chan` (Task 3).
- Produces: mỗi dòng của `docBangCanh` có thêm `boCuc` (`'rong'` hoặc `null`) và `thua` (các từ thừa trong ô Bối cảnh, mảng). `soatBangCanh` báo lỗi theo Review Focus 1. `sinhKhung` ghi `gio` khi khác `ngay` và `boCuc: 'rong'` khi có, lấy `y` và `s` từ `chan[0]` của dữ liệu (xóa hằng `CHAN`); `s` chỉ ghi khi khác 1,4.

- [ ] **Step 1:** Viết test với một danh mục giả có `pho: {gio: ['ngay','dem','hoang-hon'], boCuc: ['thuong','rong'], chan: [{y: 866, s: 1.2}]}` và `thang: {gio: ['ngay','dem'], boCuc: ['thuong'], chan: [{y: 1010, s: 1.4}]}`:
  - `pho hoang-hon rong` → không lỗi; dòng đọc ra `{boiCanh: 'pho', gio: 'hoang-hon', boCuc: 'rong'}`.
  - `thang hoang-hon` → lỗi khớp `/dòng \d+: "thang" không có giờ hoang-hon; có: ngay, dem/`.
  - `thang dem rong` → lỗi khớp `/"thang" không có bố cục rong/`.
  - `pho dem rongg` và `pho dem rong them` → lỗi khớp `/ô Bối cảnh.*"rongg"/` và `/"them"/`.
  - `pho toi` → lỗi khớp `/giờ "toi" phải là ngay, dem hoặc hoang-hon/`.
  - `pho` và `pho dem` → không lỗi, `boCuc === null` (Review Focus 2).
  - `sinhKhung` với `pho hoang-hon rong` sinh chuỗi chứa `gio: 'hoang-hon'`, `boCuc: 'rong'`, `y: 866`, `s: 1.2`; với `thang` không chứa `gio:` và không chứa `s:`.
- [ ] **Step 2:** `npm test` → hỏng.
- [ ] **Step 3:** Sửa ba tệp. `duyet.mjs`: chữ mô tả giờ thành `ngày`, `đêm`, `hoàng hôn`, thêm `, bố cục rộng` khi có. Mẫu bảng cảnh (`MAU_BANG_CANH`): câu hướng dẫn thành "Bối cảnh kèm `ngay`, `dem` hoặc `hoang-hon`, thêm `rong` nếu cần khoảng trống lớn".
- [ ] **Step 4:** `npm test`, `npm run typecheck` qua.
- [ ] **Step 5:** Commit `Bảng cảnh và lệnh duyệt hiểu hoàng hôn và bố cục rộng`.

### Task 5: Giờ và bố cục đi suốt đường vẽ

**Files:**
- Modify: `src/hinh/canh/dai.tsx`, `src/hinh/canh/ds-canh.tsx`, `src/hoat-hinh/Canh.tsx`, `src/hoat-hinh/nhip.tsx`, `src/hoat-hinh/khuon.tsx`, `src/bang/XemCanh.tsx`, tám tệp bối cảnh (chỉ sửa kiểu), `references/viet-canh.md`
- Test: `scripts/test/gio.test.mjs` (thêm), `scripts/test/danh-muc.test.mjs` (thêm)

**Interfaces:**
- Consumes: `Gio`, `BoCuc` (Task 2); `mauChuCua` của `dia-diem.ts` (Task 3).
- Produces: `CanhProps = {t: number; gio?: Gio; boCuc?: BoCuc}` trong `dai.tsx`; `BoiCanhProps` thêm `boCuc?`; `DanCanh` và `Canh` nhận `gio?: Gio`, `boCuc?: BoCuc` và truyền xuống nền; mọi mảnh che nhận `gio?: Gio`. `khuon.tsx` bỏ hàm `mauChuCua` riêng, gọi hàm của `dia-diem.ts` rồi đổi `'muc' | 'trang'` thành `MAU.muc`, `MAU.trang` (với `tron` vẫn theo luật cũ dựa vào `mau`).
- Tám bối cảnh cũ chưa vẽ lại: nhận `hoang-hon` thì vẽ như `ngay`, nhận `rong` thì vẽ như `thuong`. Viết một hàm `gioCu(gio)` trong `dai.tsx` cho việc này và đánh dấu `// Tạm, xóa ở Task 8`.

- [ ] **Step 1:** Test: `mauChuCua('pho', 'dem') === 'trang'`, `mauChuCua('pho', 'hoang-hon') === 'muc'`, `mauChuCua('pho', 'ngay') === 'muc'`; tên không có ném lỗi nêu tên. Test quét văn bản: không tệp nào trong `src` (trừ `gio.ts`) còn chuỗi `'ngay' | 'dem'`.
- [ ] **Step 2:** `npm test` → hỏng.
- [ ] **Step 3:** Sửa các tệp; `XemCanh` nhận đủ `gio`, `boCuc`. Sửa `references/viet-canh.md` mục 3 và mục 7: thêm `hoang-hon`, `boCuc: 'rong'`, câu "bố cục `rong` không dùng mảnh che".
- [ ] **Step 4:** `npm test`, `npm run typecheck` qua. `npx remotion still … XemCanh … --props='{"ten":"pho","gio":"hoang-hon","boCuc":"rong"}'` thoát 0 (hình còn như ban ngày).
- [ ] **Step 5:** Commit `Giờ thứ ba và bố cục đi suốt từ dàn cảnh tới nền`.

### Task 6: Bộ mảnh ghép

**Files:**
- Create: `src/hinh/canh/manh/vo-phong.tsx` (`Tuong`, `OpChan`, `San`), `troi.tsx` (`Troi`, `ChanTroi`), `cua.tsx` (`CuaSo`, `CuaRaVao`), `den.tsx` (`DenTran`, `DenCay`, `CotDen`), `do-nen.tsx` (`KeDo`, `KhungTranh`, `BangTreo`, `ChauCayNen`, `BuiCay`), `index.ts`; `src/bang/BangManh.tsx`
- Modify: `src/bang/dang-ky-bang-canh.tsx`
- Test: `scripts/test/manh.test.mjs`

**Interfaces (Produces):** mọi mảnh nhận `gio: Gio` và màu đã qua `bangTheoGio` do địa điểm truyền vào (mảnh không tự chọn bảng màu của địa điểm), trừ `Troi` và `ChanTroi` có bảng màu trời riêng theo giờ.
```ts
Tuong: FC<{den: number; mau: string}>                      // phủ từ mép trên tới y = den, cả phần vẽ dư
OpChan: FC<{tu: number; den: number; mau: string; nep?: string; chan?: string}>
San: FC<{tu: number; mau: string; kieu?: 'tron' | 'go' | 'gach' | 'tham' | 'be-tong' | 'dat' | 'co' | 'cat' | 'duong'; van?: string}>
Troi: FC<{gio: Gio; den: number; may?: number; maTroi?: [number, number] | false}>   // may: số cụm mây; maTroi: tâm mặt trời hay trăng
ChanTroi: FC<{gio: Gio; y: number; kieu: 'nha' | 'cay' | 'doi' | 'nui' | 'bien' | 'dong'}>
CuaSo: FC<{x: number; y: number; w: number; h: number; gio: Gio; kieu?: 'chu-thap' | 'kinh-lon' | 'rem-vai' | 'rem-la' | 'tron';
  ngoai?: 'troi' | 'nha' | 'cay' | 'bien'; khung?: string; rem?: string}>
CuaRaVao: FC<{x: number; y: number; w?: number; h?: number; gio: Gio; kieu?: 'go' | 'kinh'; mau?: string}>     // y: mặt sàn
DenTran: FC<{x: number; gio: Gio; dai?: number; mau?: string}>
DenCay: FC<{x: number; y: number; gio: Gio; mau?: string}>
CotDen: FC<{x: number; y: number; gio: Gio; cao?: number}>
KeDo: FC<{x: number; y: number; w: number; tang?: number; gio: Gio; mau: string; do: readonly string[]; kieu?: 'sach' | 'hop' | 'ly'}>
KhungTranh: FC<{x: number; y: number; w: number; h: number; gio: Gio; kieu?: 'nui' | 'tron' | 'ke'}>
BangTreo: FC<{x: number; y: number; w: number; h: number; gio: Gio; kieu?: 'ban' | 'phan'}>    // bảng tin bằng bần, bảng phấn; không chữ
ChauCayNen: FC<{x: number; y: number; gio: Gio; s?: number}>
BuiCay: FC<{x: number; y: number; gio: Gio; hoa?: boolean; s?: number}>
```
Đèn (`DenTran`, `DenCay`, `CotDen`) có vệt sáng `SANG` khi `gio === 'dem'`, vệt nhạt hơn một nửa bề rộng khi `hoang-hon`, không vệt khi `ngay`. Ô cửa sổ nhìn ra nhà ban đêm có vài ô sáng vàng chọn bằng phép tính trên chỉ số (như `VanPhong.tsx` hiện làm), không ngẫu nhiên.

`BangManh` (composition `BangManh1…N`, tự chia trang): mỗi mảnh và mỗi `kieu` một ô, ba cột `ngay`, `hoang-hon`, `dem`.

- [ ] **Step 1:** Test quét văn bản thư mục `manh/`: không có `Math.random`, `Date.now`, `useCurrentFrame`; không có chuỗi `'#0D0C2B24'` hay `'#FFFFFF24'` viết thẳng (phải dùng `BONG`, `SANG`); `index.ts` xuất đủ 15 tên ở trên; mỗi tệp `.tsx` trong `manh/` dài không quá 300 dòng.
- [ ] **Step 2:** `npm test` → hỏng.
- [ ] **Step 3:** Vẽ các mảnh. Lấy dáng cửa, đèn, kệ từ tám bối cảnh hiện có làm điểm xuất phát (đều là hình của kênh), gộp thành tham số.
- [ ] **Step 4:** `npm test`, `npm run typecheck` qua. `npm run duyet-hinh -- BangManh`, mở từng ảnh và nhìn: ba giờ khác nhau rõ, đèn đêm có vệt sáng, không mảnh nào vỡ ở kích thước nhỏ nhất và lớn nhất mà bảng thử.
- [ ] **Step 5:** Commit `Bộ mảnh ghép bối cảnh: vỏ phòng, trời, cửa, đèn, đồ nền`.

### Task 7: Vẽ lại bốn nơi trong nhà

Nơi: `phong-ngu`, `phong-khach`, `van-phong`, `lop-hoc`.

**Files:**
- Modify: `src/hinh/canh/PhongNgu.tsx`, `PhongKhach.tsx`, `VanPhong.tsx`, `LopHoc.tsx`, `src/hinh/canh/dia-diem.ts`
- Test: `scripts/test/danh-muc.test.mjs`, `scripts/test/manh.test.mjs`

**Interfaces:**
- Consumes: mảnh ghép (Task 6), `bangTheoGio` (Task 2).
- Produces: bốn thành phần nhận đủ `gio` (ba giá trị) và `boCuc`; mỗi tệp chỉ khai một bảng màu ngày và phần `de` cho màu cần ghi đè; mảnh che trong tệp cũng dùng `bangTheoGio`. `dia-diem.ts`: bốn nơi này có `gio: CAC_GIO`, `boCuc: ['thuong', 'rong']`, `chu.rong` khai vùng rộng ít nhất 1100 × 520 đơn vị.
- Bố cục `rong`: cùng tường, sàn, một cửa sổ hoặc một chi tiết đặc trưng dồn về một bên; bỏ kệ, tranh, đèn cây ở phía còn lại.

- [ ] **Step 1:** Test: bốn nơi có ba giờ và hai bố cục trong `dm.boiCanh`; `chu.rong` đủ rộng (`x[1] − x[0] ≥ 1100`, `y[1] − y[0] ≥ 520`); bốn tệp không còn khóa `dem:` trong một bảng màu viết tay hai nhánh (quét: không có `const BANG = {\n  ngay:`), có nhập từ `./manh`; mỗi tệp không quá 140 dòng. Chân người, tên mảnh che và vùng chữ `thuong` không đổi quá 40 đơn vị so với giá trị ghi cứng trong test (lấy từ danh mục hiện tại).
- [ ] **Step 2:** `npm test` → hỏng.
- [ ] **Step 3:** Vẽ lại từng nơi. Mỗi nơi giữ ít nhất hai chi tiết đặc trưng vẽ riêng (giường và tủ đầu giường; sofa và thảm; dãy vách ngăn có màn hình; bảng tin và kệ sách).
- [ ] **Step 4:** Với từng nơi, xuất `XemCanh` sáu phương án (3 giờ × 2 bố cục) có người, mở ảnh `ngay` và `dem` bố cục `thuong` cạnh ảnh gốc trong `tham-khao/goc-truoc-kho-rong/`: bố cục tổng thể còn nhận ra, người đứng đúng sàn, mảnh che khớp nền ở cả ba giờ. `npm test`, `npm run typecheck` qua.
- [ ] **Step 5:** Commit `Vẽ lại phòng ngủ, phòng khách, văn phòng, lớp học bằng mảnh ghép; thêm hoàng hôn và bố cục rộng`.

### Task 8: Vẽ lại bốn nơi còn lại

Nơi: `phong-kham`, `quan-nuoc`, `pho`, `cong-vien`.

**Files:** `src/hinh/canh/PhongKham.tsx`, `QuanNuoc.tsx`, `Pho.tsx`, `CongVien.tsx`, `dia-diem.ts`, `dai.tsx` (xóa `gioCu`); cùng hai tệp test.

**Interfaces:** như Task 7. Hai nơi ngoài trời dùng `Troi`, `ChanTroi`, `CotDen`, `BuiCay`; `Pho.tsx` vẫn xuất `LA`, `LA_SANG` nếu còn tệp khác nhập (kiểm bằng typecheck), nếu không thì chuyển hai màu này về `manh/`. Chi tiết đặc trưng: tủ thuốc và cọc truyền; bảng thực đơn và kệ ly; hai mặt tiền nhà và mái hiên sọc; hồ nước và lối đi lát.

- [ ] **Step 1:** Mở rộng test của Task 7 cho bốn nơi này (với `pho`: giữ hai chỗ đứng 866 cỡ 1,2 và 1010 cỡ 1,4). Thêm test: không tệp nào trong `src` còn gọi `gioCu`; cả tám nơi có `gio.length === 3` và `boCuc.length === 2`.
- [ ] **Step 2:** `npm test` → hỏng.
- [ ] **Step 3:** Vẽ lại.
- [ ] **Step 4:** Xem ảnh như Task 7 Step 4. `npm test`, `npm run typecheck` qua.
- [ ] **Step 5:** Commit `Vẽ lại phòng khám, quán nước, phố, công viên bằng mảnh ghép`.

### Task 9: Bảng duyệt tự chia trang

**Files:**
- Create: `src/bang/chia-trang.ts`, `src/hinh/do/mau-do.ts` (trạng thái mẫu của từng đạo cụ)
- Modify: `src/bang/BangCanh.tsx`, `BangDo.tsx`, `dang-ky-bang-canh.tsx`, `dang-ky-bang-do.tsx`, `scripts/lib/duyet-hinh.mjs` (nếu cách đặt tên trang đổi)
- Test: `scripts/test/chia-trang.test.mjs`, `scripts/test/danh-muc.test.mjs`

**Interfaces (Produces):**
```ts
// src/bang/chia-trang.ts (thuần, không JSX)
export function chiaTrang<T>(nhom: readonly {ten: string; muc: readonly T[]}[], moiTrang: number): {ten: string; muc: T[]}[][];
// Giữ thứ tự nhóm; một nhóm không bị tách qua hai trang trừ khi tự nó dài hơn moiTrang; nhóm rỗng bị bỏ.
// src/hinh/do/mau-do.ts (thuần)
export const MAU_DO: Record<string, {s: number; nen?: string; mon: readonly ({x: number; y: number} & Record<string, unknown>)[]}>;
```
- `BangCanh<N>`: một trang cho mỗi gói có địa điểm (theo thứ tự `GOI`), mỗi địa điểm một hàng gồm `thuong` × ba giờ rồi `rong` × ba giờ (ô nhỏ hơn hiện nay, sáu cột); trang cuối là `bac-them` ghi nhãn "nội bộ, không đăng". Số trang lấy từ dữ liệu.
- `BangDo<N>`: nhóm theo nhóm của món (tên tệp `do-<nhóm>.tsx`, lấy qua một bảng `NHOM_DO` sinh trong `ds-do.tsx`), 15 ô một trang; `MAU_DO` chuyển nguyên từ mảng `TRANG` hiện có trong `BangDo.tsx`. Các ô ghép tay hiện có (áo choàng trên người, "Cầm thử", sóng ngập người, đầu cắt lớp có đồng hồ cát…) dồn vào composition `BangDoGhep`.
- `BangDoan` (bảng vai) chưa tự chia trang ở đợt này: 14 vai còn vừa một trang; việc đó thuộc đợt 2, khi vai có nhóm.
- Số composition đăng ký là động: `dang-ky-*.tsx` tính số trang rồi `map`.

- [ ] **Step 1:** Test `chiaTrang`: `[{ten:'a',muc:[1,2,3]},{ten:'b',muc:[4,5]},{ten:'c',muc:[]},{ten:'d',muc:[6]}]` với `moiTrang: 4` → `[[a:[1,2,3]], [b:[4,5], d:[6]]]`; một nhóm 5 món với `moiTrang: 2` → ba trang 2, 2, 1 cùng tên nhóm. Test danh mục: mọi tên trong `dm.do` có khóa trong `MAU_DO` và ngược lại; mọi `mon` có `x`, `y` là số.
- [ ] **Step 2:** `npm test` → hỏng.
- [ ] **Step 3:** Viết.
- [ ] **Step 4:** `npm test`, `npm run typecheck` qua. `npm run duyet-hinh`. Expected: có đủ `BangCanh1…`, `BangDo1…`, `BangDoGhep`, `BangManh1…`, `BangDoan`, `BangAo`, `BangMat`, `BangChu`; đếm ô đạo cụ trên các trang `BangDo` bằng 48. Mở từng ảnh `BangCanh` và `BangDo`: không ô nào trống hay tràn.
- [ ] **Step 5:** Commit `Bảng duyệt bối cảnh và đạo cụ tự chia trang theo gói và nhóm`.

### Task 10: Tách danh mục theo gói

**Files:**
- Modify: `scripts/lib/danh-muc.mjs`, `scripts/danh-muc.mjs`, `references/danh-muc.md`, `references/quy-trinh-tap.md`, `references/viet-canh.md`, `README.md`, `CLAUDE.md`, `.claude/skills/lam-tap/SKILL.md` (nếu có nhắc `danh-muc.md`)
- Create (sinh tự động): `references/danh-muc/<nhóm hoặc gói>.md`
- Test: `scripts/test/danh-muc.test.mjs`

**Interfaces (Produces):**
```js
export const veDanhMuc = (dm) => ({'danh-muc.md': '…', 'danh-muc/nha.md': '…', …});   // khóa: đường dẫn dưới references/
```
- `danh-muc.md` (mục lục): cách dùng; vai; lớp chung (bối cảnh `tron`, tên tiếng chung, mỗi nhóm một dòng liệt kê tên món); mỗi gói một mục gồm thời đại, tên địa điểm kèm giờ và bố cục có (viết gọn `3 giờ, có rong`), tên mảnh che, tên món, tên tiếng nền; cuối là dáng tay, khuôn, đồ phụ. Không có tham số hay gốc tọa độ.
- `danh-muc/<tên>.md`: bảng địa điểm (chân người, cỡ, vùng chữ từng bố cục, màu chữ theo giờ, ghi chú), mảnh che và cách dùng, bảng đạo cụ đầy đủ như hiện nay.
- `scripts/danh-muc.mjs` ghi mọi tệp và **xóa** tệp `.md` thừa trong `references/danh-muc/` không còn nằm trong kết quả.
- Sổ tay: bước viết bảng cảnh chỉ đọc mục lục; bước dựng cảnh đọc thêm trang của các gói và nhóm mà chương dùng.

- [ ] **Step 1:** Test: `veDanhMuc(dm)` trả đối tượng; mọi tệp không quá 250 dòng; mục lục chứa mọi tên vai, địa điểm, đạo cụ, tiếng và không chứa chuỗi `Gốc:`; mỗi nhóm chung và mỗi gói có đạo cụ hoặc địa điểm thì có một tệp; tệp trên đĩa khớp từng byte với kết quả sinh, và thư mục `references/danh-muc/` không có tệp thừa.
- [ ] **Step 2:** `npm test` → hỏng.
- [ ] **Step 3:** Viết; `npm run danh-muc`; sửa tài liệu. `CLAUDE.md`: dòng "Kho hình có hai lớp (xem `references/danh-muc.md`)…" thêm "mục lục ở `references/danh-muc.md`, chi tiết từng gói ở `references/danh-muc/`; địa điểm khai trong `src/hinh/canh/dia-diem.ts`, có ba giờ (`ngay`, `dem`, `hoang-hon`) và hai bố cục (`thuong`, `rong`)".
- [ ] **Step 4:** `npm test`, `npm run typecheck` qua. `grep -rn "danh-muc.md" README.md references CLAUDE.md .claude` : mọi chỗ nhắc đều đúng với cách đọc mới.
- [ ] **Step 5:** Commit `Tách danh mục thành mục lục và trang chi tiết theo gói`.

### Task 11: Bảng so sánh cũ và mới, chạy thử luồng

**Files:**
- Modify: `scripts/duyet-hinh.mjs`, `scripts/lib/duyet-hinh.mjs`
- Test: `scripts/test/duyet-hinh.test.mjs`

**Interfaces (Produces):** `node scripts/duyet-hinh.mjs --so-sanh` xuất `XemCanh` không người của tám nơi ở `ngay` và `dem`, ghép bằng `sharp` với ảnh cùng tên trong `tham-khao/goc-truoc-kho-rong/` thành `out/duyet-hinh/so-sanh-<tên>.png` (hàng trên: cũ ngày, mới ngày; hàng dưới: cũ đêm, mới đêm; mỗi ảnh rộng 960). Hàm thuần `oSoSanh(ten): {tep, trai, tren}[]` trả vị trí bốn ô, có test.

- [ ] **Step 1:** Test `oSoSanh('pho')`: bốn phần tử, `tep` lần lượt `goc/pho-ngay`, `moi/pho-ngay`, `goc/pho-dem`, `moi/pho-dem` (theo cách đặt tên của người thi công, cố định trong test), `trai` là 0 hoặc 960, `tren` là 0 hoặc 540.
- [ ] **Step 2:** `npm test` → hỏng. **Step 3:** Viết. **Step 4:** `npm test`, `npm run typecheck` qua; chạy `--so-sanh`. Expected: tám tệp `so-sanh-*.png`. Mở cả tám và nhìn.
- [ ] **Step 5:** Chạy thử luồng trên tập thử `wi999`: `node scripts/new-episode.mjs wi999 tap-thu "Tập thử"`; lời ba câu; bảng cảnh dùng `cong-vien hoang-hon rong`, `quan-nuoc dem` và một dòng `canVat`; `npm run duyet -- wi999` (Expected: `0 lỗi bảng cảnh`); `node scripts/moc-cau.mjs wi999 --giong-tam`; `npm run khung-canh -- wi999 1`; `npm run typecheck` (Expected: thoát 0; tệp sinh ra có `gio: 'hoang-hon'` và `boCuc: 'rong'`). Sửa một dòng thành `cong-vien toi` → `npm run duyet` báo 1 lỗi. Dọn: xóa `episodes/wi999-tap-thu`, `src/tap/wi999`, `public/wi999`, `out/wi999`, `git checkout -- src/tap/index.ts`; `git status --short` trống.
- [ ] **Step 6:** `npm run duyet-hinh` (xuất lại tất cả). Commit `Bảng so sánh bối cảnh cũ và mới`.

---

## Bàn giao cho người dùng (sau lượt soát cả nhánh)

- Tám ảnh `out/duyet-hinh/so-sanh-*.png` để duyệt việc vẽ lại; các trang `BangCanh` để duyệt hoàng hôn và bố cục rộng; `BangManh` để duyệt bộ mảnh.
- Nói rõ: nơi nào người thi công thấy bản mới kém bản cũ và vì sao; thư mục `tham-khao/goc-truoc-kho-rong/` xóa được sau khi duyệt.
- Chưa gộp vào `main` khi người dùng chưa duyệt hình.
