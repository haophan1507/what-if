# Viết cảnh

Đọc tệp này, mục lục `references/danh-muc.md` và trang `references/danh-muc/<gói hoặc nhóm>.md` của các gói, nhóm mà chương dùng là đủ để điền cảnh. Không cần mở mã bộ máy (`src/hoat-hinh/`) hay các tập cũ.

## 1. Một cảnh trông thế nào

```tsx
import {BienBao} from '../../hinh/do/do-pho';
import {ToLich} from '../../hinh/do/do-so-lieu';
import {MAU} from '../../hinh/mau';
import {canMat, canVat, conSo, dungNoi} from '../../hoat-hinh/khuon';
import {CanhNhip, type DanCanh, type Nhip} from '../../hoat-hinh/nhip';
import {DEM, MiCua} from '../../hoat-hinh/phu';

// @@canh 1
const DAN1: DanCanh = {nen: 'pho', gio: 'dem', y: 866, s: 1.2, nguoi: {ban: {vai: 'ban', x: 520, nhin: 1}}};
const NHIP1: Nhip[] = [
  dungNoi({neo: 'Ba giờ sáng', ten: 'chào biển báo', phong: [1, 1.06], tam: [960, 540],
    nguoi: {ban: {tayP: 'gio', cuoi: true}},
    them: [
      {loai: 'chu', chu: '03:00', tu: 0.15, x: 740, y: 160, co: 100},
      {loai: 'vat', lop: 'sau', C: <BienBao x={1130} y={870} s={1.2} />},
    ]}),
  canMat({neo: 'Bạn chẳng bị ai', ten: 'mắt thâm quầng', ai: 'ban',
    them: [{loai: 'vat', C: (n) => MiCua(n, 'ban', n.gt([[0, 0.3], [1.2, 0.75]]))}]}),
  canVat({neo: 'Và bạn sẽ còn chờ', ten: 'lịch lật', nen: DEM,
    vat: (n) => <ToLich x={960} y={550} s={2.5} t={n.tCanh} ngay={n.gt([[0.25, 1], [2.6, 3]])} />}),
  conSo({neo: 'Và bạn sẽ còn chờ', lech: 2.75, ten: '72 giờ', so: '72 GIỜ', nhan: '= 3 NGÀY LIỀN'}),
];
export const Canh1: React.FC = () => <CanhNhip dan={DAN1} nhip={NHIP1} />;
```

- Thành phần cảnh phải trả về đúng một `<CanhNhip/>`, không bọc gì thêm.
- Giữ dấu `// @@canh N` trước mỗi cảnh và để `neo: '…', ten: '…'` đứng đầu mỗi lời gọi khuôn: các lệnh đọc theo lối này.
- Khai cảnh trong `src/tap/<mã>/index.ts`: `{id, ten, neo, C}`; `neo` của cảnh trùng câu với neo của nhịp đầu.
- Lệnh `npm run khung-canh` sinh sẵn tất cả những thứ trên; việc của bạn là thay các nhịp mang dấu `CHUA_DIEN`.

## 2. Dàn cảnh (`DanCanh`)

| Mục | Ý nghĩa |
|---|---|
| `nen`, `gio` | tên bối cảnh trong danh mục; `'ngay'` (mặc định), `'hoang-hon'` hoặc `'dem'` |
| `boCuc` | `'thuong'` (mặc định) hoặc `'rong'`; chỉ dùng giờ và bố cục mà địa điểm có trong danh mục |
| `y`, `s` | mặt đất và cỡ người mặc định (`s` bỏ trống là 1,4) |
| `nguoi` | `{tên: {vai, x, y?, s?, ao?, nhin?, nuaNguoi?}}` |
| `sauNguoi`, `che` | đồ vẽ ngay sau lưng người và đồ đè lên người (xem mục 7) |

## 3. Bốn khuôn

| Khuôn | Dùng khi | Tham số riêng |
|---|---|---|
| `dungNoi` | khung rộng, người trong bối cảnh | `phong: [đầu, cuối]`, `tam: [x, y]`, `tamDen: [x, y]` |
| `canMat` | cận mặt một người của dàn cảnh | `ai: 'tên'`; mặc định đứng máy ở 2,6 |
| `canVat` | một món đồ hoặc hình minh họa trên nền một màu | `nen` (mã màu, mặc định kem), `vat`, `phong` mặc định `[1, 1]`, `tamDen` |
| `conSo` | con số chiếm cả khung | `so`, `nhan`, `mau` (phải đậm, chữ trắng) |

Giờ và bố cục không phải tham số của khuôn: khai ở dàn cảnh (mục 2), mọi nhịp `dungNoi` và `canMat` dùng chung. Với `boCuc: 'rong'` không dùng mảnh che (mục 7).

Mọi khuôn nhận `neo`, `ten`, `lech`, `them`, `doi`. `dungNoi` và `canMat` nhận thêm `nguoi`. `canVat` không có lớp người: muốn có người thì đặt `<Dv …/>` trong `vat` (mục 6).

## 4. Thời gian

- `neo`: mấy chữ đầu của câu; nhịp bắt đầu lúc câu đó bắt đầu. Hai câu cùng mở đầu thì thêm `#2`. `lech`: lùi vào trong câu bấy nhiêu giây (không dùng ở nhịp đầu cảnh).
- Thời điểm bên trong nhịp (`Tg`): số giây từ đầu nhịp, hoặc `'neo câu'` (lúc câu bắt đầu), `['neo câu', 0.5]`, `{e: 'neo câu'}` (lúc câu kết thúc).
- Trong hàm vẽ `(n) => …`: `n.gt([[Tg, giá trị], …])` cho số chạy mềm giữa các mốc; `n.tCanh` là giây của cảnh, truyền vào `t` của đạo cụ và của `Dv`; `n.khung / n.fps` là giây của nhịp.
- Neo vào câu thuộc cảnh sau là lỗi. Muốn kéo tới hết câu cuối: `{e: 'câu cuối'}`.

## 5. Máy quay

- **Mặc định là đứng máy.** Khung tĩnh, nhân vật và đồ vật cử động, như cách dàn cảnh của phim hoạt hình. Máy chỉ đi ở nhịp có lý do, và cả chương chỉ nên có vài nhịp như vậy (đừng để hai nhịp liền nhau cùng đi máy):
  - đẩy vào hoặc lùi ra: `phong: [1.8, 2.6]` (lúc nhân vật vỡ lẽ, câu chốt);
  - lướt ngang, lướt dọc: `tam` và `tamDen` khác nhau, cùng với `phong` từ 1,3 trở lên để có chỗ lướt (giới thiệu một nơi, soi dọc một vật dài);
  - mốc viết tay `may: [[khung, phóng, tâm x, tâm y], …]` cho đường đi khác.
- Nhịp không khai `phong`, `tam` **giữ nguyên khung của nhịp trước**. Đây là cách nối hai nhịp liền mạch.
- Khai `phong` hoặc `tam` là **cắt** sang khung mới. Cắt thì phải khác hẳn: độ gần lệch từ 0,3 trở lên, hoặc đổi khuôn. Lệch chút ít (1,06 sang 1,08, tâm lệch vài chục điểm) trông như hình bị giật.
- Muốn nối liền mà vẫn đẩy máy: khai `phong` bắt đầu đúng số kết thúc của nhịp trước và giữ nguyên `tam`, ví dụ nhịp trước `[1, 1]` thì nhịp sau `[1, 1.15]`.
- Về lại toàn cảnh sau một khung chặt: ghi rõ `phong: [1, 1]`.
- `tam` là điểm của cảnh muốn đưa vào giữa. Ở độ gần nhỏ, `tam` bị kẹp để không lộ mép nền; với `canVat` cứ đặt đồ quanh (960, 540).
- Không để ba nhịp liền nhau cùng khuôn và cùng độ gần.

## 6. Người

- Người không đi, không ngồi, không nằm, không quay lưng. Đổi chỗ thì cắt cảnh; "ngồi" thì dùng `nuaNguoi` sau bàn hoặc giường.
- Trong `nguoi: {tên: {…}}` của nhịp: `noi`, `cuoi` (`true` hoặc các khoảng `[Tg, Tg][]`), `may: 'thuong' | 'lo' | 'gian'`, `nhin: 1 | -1`, `ngaDau`, `nghieng` (radian, 0,1 là nhẹ), `an` (ẩn).
- Tay: `tay: 'buong' | 'chong-hong' | 'gio' | 'chi' | 'khoanh' | 'om-dau'` cho cả hai tay; `tayT`, `tayP` (trái, phải màn hình) cho từng tay, nhận tên dáng hoặc các mốc `[Tg, x, y][]` tính từ tâm đầu; `dangTay: 'nam' | 'xoe' | 'chi'`.
- Cầm đồ: `doCam: <Đồ />` (gốc ở cổ tay), `tayCam: 'T' | 'P'`. Giơ đồ lên: `tayP: 'gio', dangTay: 'nam'`.
- Mang sang nhịp sau: `x`, `doCam`, `tayCam`, `nhin` và mọi thứ trong `doi`. Còn lại trở về mặc định của dàn cảnh; dáng chuyển mềm trong 0,3 giây đầu nhịp.
- `Dv` (trong `src/hoat-hinh/phu.tsx`): người đứng ngoài dàn cảnh, cho `canVat`. `<Dv vai="ban" ao="doNgu" x={960} y={1010} t={n.tCanh} nhin={1} trai="buong" phai="gio" mi={0.4} tham />`. `mi` 0 tới 1 là mí sụp, `tham` là quầng thâm. Cận mặt dựng tay: `{...CAN}` (cỡ 3,64, y 2229).
- Đổi dáng tay giữa nhịp: `{...doiDang(n, 'buong', 'om-dau', 1.0, 0.55)}` (từ giây 1,0, trong 0,55 giây, vào chậm ra chậm). Không đổi tên dáng bằng điều kiện `t > …`: tay sẽ nhảy.
- Mí mắt cho người của dàn cảnh: `{loai: 'vat', C: (n) => MiCua(n, 'tên', 0.5)}` trong `them`.
- Miệng: mặc định khép. `noi` làm miệng mở theo từng tiếng của câu kể đang đọc (ngậm ở dấu phẩy và quãng lặng), nên chỉ khai cho đúng đoạn nhân vật nói: câu kể có lời thoại ở cuối thì khai khoảng, ví dụ `noi: [[2.2, 9]]`. Người kể đang kể về nhân vật thì không khai `noi`. Ngáp, há hốc: `mieng: [[Tg, độ mở 0..1], …]`.
- Lông mày đứng yên theo `may`; không có rung tự động.
- Tay đi từ dáng này sang dáng khác bằng cách quay quanh vai và khuỷu (hai đốt giữ độ dài), kể cả giữa các mốc của `tayT`, `tayP`. Mốc nên là những dáng tay với tới được; cổ tay cách vai quá 178 đơn vị thì tay bị kéo dài.
- Tay chạm mặt (dụi mắt, che miệng): hai mắt ở hoành độ `HAI_MAT` nhân 0,82 và nhân `nhin`, tung độ 3, trong hệ người; đặt cổ tay đúng đó thì nắm tay che kín mắt. `MiCua(n, tên, mi, tham, [mắt])` chỉ vẽ mí cho mắt không bị tay che, vì mí vẽ đè lên tay.

## 7. Bối cảnh và chân người

| Bối cảnh | Chân người (y) | Mảnh che người | Vùng trống cho chữ |
|---|---|---|---|
| `phong-ngu` | 1010 | `sauNguoi: <GiuongSau {...GIUONG} gio=… />`, `che: <Chan {...GIUONG} gio=… />` | tường trái, x 0–650 |
| `phong-khach` | 1010 | `che: <Sofa {...CHO_SOFA} gio=… />` | tường giữa, x 560–1220, y 60–560 (phần trên đầu người đứng sau sofa) |
| `van-phong` | 1010 | `che: <BanLam x={…} y={1016} gio=… />` | tường trái, x 0–1080, y 0–530 |
| `pho` | vỉa hè 866 với `s: 1.2`; lòng đường 1010 với `s: 1.4` | không có | trời giữa, x 480–1080, y 0–480 |
| `phong-kham` | 1010 | `che: <Quay {...CHO_QUAY} gio=… />` | tường trái, x 0–800, y 0–340 |
| `lop-hoc` | 1010 | không có | tường giữa, x 620–1480, y 60–640; cũng là chỗ treo `bang-den` |
| `cong-vien` | lối đi 1010 | không có | trời giữa, x 420–1420, y 40–440 |
| `quan-nuoc` | 1010 | `che: <BanQuan {...CHO_BAN_QUAN} gio=… />` | tường giữa, x 620–1260, y 190–640 (phần trên đầu người đứng sau quầy) |
| `Phang` (trong `canVat`) | 1010 | không có | cả tường |

- Bảng này chép từ trang của từng gói trong `references/danh-muc/`; hai bên lệch nhau thì danh mục đúng. Mảnh che nào cũng nhận `gio` (`'ngay'`, `'hoang-hon'`, `'dem'`), phải cùng `gio` với cảnh.
- Bố cục `rong` (`boCuc: 'rong'` ở dàn cảnh) không dùng mảnh che: bỏ cả `sauNguoi` và `che` của bối cảnh. Cột vùng trống ở bảng trên là của bố cục `thuong`; vùng chữ của `rong` tra ở `references/danh-muc/<gói>.md`.
- Người đứng sau giường, sofa, bàn, quầy: `y: 1000`, để bóng giày không thò ra dưới chân đồ. Giường luôn cần cả `GiuongSau` lẫn `Chan`, cùng `gio` với cảnh.
- Trang phục và giờ phải khớp nhau giữa các nhịp liền kề: đang đêm, mặc đồ ngủ thì nhịp sau không thể là ban ngày, áo sơ mi, nếu lời không nói thời gian đã trôi.

## 8. Lớp phụ `them`

```tsx
{loai: 'chu', chu: '3 GIỜ SÁNG', tu: 0.4, den: 2.5, x: 330, y: 300, co: 100, mau: MAU.vang}   // chữ trên màn hình, (x, y) là tâm dòng
{loai: 'nhan', nhan: 'ĐÃ THỨC', giaTri: '4 ĐÊM', tu: 0.1}                                      // thẻ góc trái trên
{loai: 'thuoc', nhan: 'TỈNH TÁO', phanTram: [[0, 90], [2, 35]]}                                // thẻ thước đo góc phải trên
{loai: 'vat', lop: 'sau', tu: 0.7, C: (n) => <DongHoTreo x={420} y={360} s={1.4} t={n.tCanh} />} // đồ trong cảnh, 'sau' hoặc 'truoc' người
```

- `chu` không chịu máy quay, bật lên trong 0,2 giây từ `tu`. `x` phải trong khoảng 96 tới 1824. Bỏ `mau` thì tự chọn mực hoặc trắng theo nền.
- `tu: -1`: chữ đã có sẵn từ đầu nhịp, không bật lại. Dùng khi chữ của nhịp trước còn phải ở lại qua chỗ nối.
- Chữ không tự tránh mặt người: đặt vào vùng trống của bối cảnh và xem ảnh.
- Chữ phải hiện ít nhất 1,5 giây; con số quan trọng cỡ từ 100 trở lên.

## 8b. Đồ phụ và đạo cụ mới

Đồ phụ trong `src/hoat-hinh/phu.tsx` (toạ độ theo khung 1920×1080):

- `<The x y w h? chu co nen? mau? s? />`: thẻ chữ, (x, y) là tâm. Bật lên bằng `s={n.gt([[0.2, 0], [0.5, 1]])}`.
- `<BongThoai x y dx dy w h? chu={['DÒNG 1', 'DÒNG 2']} co t />`: (x, y) là **đầu nhọn**, đặt cạnh miệng; thân bong bóng lệch khỏi đầu nhọn `(dx, dy)`. `t` là giây kể từ lúc hiện.
- `<Phang tuong san />`: tường và sàn hai màu cho `canVat` có người đứng (chân người ở y 1010).
- `GanDau`: vẽ thứ gắn theo đầu một người, `<GanDau vai x y s t nhin>…</GanDau>` với đúng `x, y, s` của người đó; dải băng trán là `<Hop x={-50} y={-34} w={100} h={12} />`.
- Chữ ở nhịp `canMat`: đặt bên phải mặt, quanh x 1500, y 300; câu dài thì tách hai dòng.
- Bối cảnh `pho` đã có sẵn một cột đèn đường, ban đêm thêm mặt trăng: đừng vẽ thêm đèn, đừng đặt chữ lên trăng. Bố cục `thuong`: đầu đèn quanh x 1180, y 85, trăng quanh x 940, y 150 (trong vùng chữ). Bố cục `rong`: đầu đèn quanh x 1460, y 85, trăng quanh x 877, y 606 (dưới vùng chữ, giữa hai tòa nhà xa).

Vẽ đạo cụ mới (mỗi món là khoản tốn nhất, nên giữ thật đơn giản):

```tsx
// Gốc: giữa đáy tủ, trên mặt sàn. Thân rộng 300, cao 620. mo: 0 (đóng) đến 1 (mở hết).
export const TuLanh: React.FC<DoProps & {mo?: number}> = ({x, y, s, xoay, mo = 0}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={0} y={2} rx={190} ry={16} mau={BONG} />
    <Hop x={-150} y={-620} w={300} h={620} mau="#C9D6D4" r={22} />
  </Nhom>
);
```

- Viết vào tệp `src/hinh/do/do-<nhóm>.tsx`, với `<nhóm>` là một nhóm chung hoặc một gói địa điểm trong `src/hinh/goi.ts` (tên tệp chính là nhóm của món trong danh mục; tên lạ thì lệnh danh mục báo lỗi). Chữ hiện trên món là tham số, mặc định không gợi một câu chuyện nào; hình cơ bản là `Hop` (x, y là góc trái trên), `Oval` (tâm), `Nhom`, `Chu` từ `../co-so` và `../chu`; màu từ `MAU`, bóng `BONG`, vệt sáng `SANG`. Không nét viền.
- Dòng chú thích `// Gốc: …` ngay trên là bắt buộc: danh mục đọc từ đó.
- Thêm tên vào bảng `DS` trong `src/hinh/do/ds-do.tsx`, chạy `npm run danh-muc`, rồi bỏ dấu `+` trong bảng cảnh.

## 8c. Hình thật

Ảnh hoặc clip quay thật, dùng cho khoảng 15 đến 20% số nhịp của một chương; phần còn lại vẫn là hình phẳng.
Tệp ở `public/<mã>/hinh-that/<tên>` (không vào git), trong mã viết `'<mã>/hinh-that/<tên>'`. Mỗi tệp một dòng nguồn trong `hinh-that.md` của tập; `npm run kiem` báo lỗi khi thiếu tệp, thiếu dòng nguồn, hoặc dòng nguồn thiếu trang gốc hay giấy phép.

```tsx
import {HinhThat} from '../../hinh/hinh-that';
import {hinhThatKin} from '../../hoat-hinh/phu';

// Trong mặt kính của đồ vật (phần lớn hình thật nên ở dạng này): MayTinh và Tivi nhận `man`.
canVat({neo: '…', ten: 'màn hình', vat: (n) => <MayTinh x={960} y={760} s={2.4} man={{tep: 'wi999/hinh-that/sao.jpg'}} />}),
canVat({neo: '…', ten: 'tivi', vat: (n) => <Tivi x={960} y={860} s={2} man={{tep: 'wi999/hinh-that/pho.mp4', giay: 2 + n.khung / n.fps}} />}),
// Kín khung (vài điểm nhấn mỗi chương): nền mực, chữ của nhịp đè lên được.
canVat({neo: '…', ten: 'phố sáng', nen: MAU.muc, vat: hinhThatKin('wi999/hinh-that/pho.mp4', {tu: 2, doPhu: 0.35}),
  them: [{loai: 'chu', chu: 'BUỔI SÁNG', tu: 0.3, x: 960, y: 540, co: 140}]}),
// Một ô bất kỳ trong cảnh (khung ảnh, tờ báo, ô chia ba): (x, y) là góc trái trên.
{loai: 'vat', C: (n) => <HinhThat tep="wi999/hinh-that/sach.jpg" x={120} y={200} w={520} h={680} r={24} />}
```

- Hình luôn phủ kín ô và bị cắt cho vừa: chọn ảnh có chủ thể ở giữa.
- Clip không tự chạy: `giay` là giây trong clip, do cảnh truyền vào (`n.khung / n.fps` là giây từ đầu nhịp). `hinhThatKin` tự tính, `tu` là giây bắt đầu. Clip ngắn hơn nhịp thì đứng ở khung cuối. Clip luôn tắt tiếng.
- `doPhu` (0 đến 1) phủ một lớp màu `phu` (mặc định mực) lên hình: dùng khoảng 0,3 đến 0,5 khi có chữ trắng đè lên, hoặc để hình bớt chói so với hình phẳng.
- Chữ trên nhịp kín khung nền mực tự là màu trắng.
- Không lấy ảnh có logo, giao diện sản phẩm thật hay mặt người nổi tiếng làm trọng tâm.

## 9. Các lỗi đã gặp

1. **Chỗ cắt nhảy nhẹ.** Hai nhịp cùng bối cảnh, khung gần giống nhau mà lệch chút ít. Nối liền theo mục 5, hoặc cắt khác hẳn.
2. **Chữ biến mất đúng chỗ nối.** Hai nhịp nối liền mà chữ của nhịp trước tắt ngay ở mốc nối. Lặp lại chữ ở nhịp sau với `tu: -1` và `den` khoảng 0,9.
3. **Tay nhảy dáng.** Đổi tên dáng giữa nhịp bằng điều kiện. Dùng `doiDang` hoặc các mốc `[Tg, x, y]`.
4. **Một vai đóng nhiều người.** Mỗi người trong truyện một vai riêng trong cả tập; hết vai thì báo ở mục "cần vẽ mới", đừng dùng lại.
5. **Trang phục, giờ trong ngày không khớp** giữa hai nhịp liền nhau (mục 7).
6. **Chữ hiện quá ngắn** hoặc bật lên ở cuối nhịp nên chưa kịp to. Đặt `tu` trong nửa đầu nhịp.
7. **Ba nhịp liền cùng khung.** Xen một cận mặt, cận vật hoặc màn con số.
8. **Nắm tay cùng màu da che mặt.** Tay đưa lên mặt phải nhỏ, chỉ che một mắt, mũi và miệng để trống.
9. **Người đứng sát chân tường ở phố** trông như người khổng lồ. Vỉa hè dùng y 866 và cỡ 1,2.
10. **Bong bóng thoại, chữ hoặc đồ cầm tay che mặt.** Bong bóng đặt lệch hẳn sang bên (`dx` từ 250 trở lên); đồ mở to (sổ, biển) cầm bằng dáng `chi`, đừng dùng `gio`.
11. **Đồ trong lòng cửa bị cánh cửa che.** `CanhCua` mở dưới 0,8 thì cánh che gần hết lòng cửa.
12. **Đạo cụ tự lật ra ngoài khung của nó** (tờ lịch lật quá gáy, che tiêu đề). Chuyển động bên trong một món đồ phải nằm trong hình bao của món đó; xem hai mốc 35% và 90% của nhịp.

## 10. Trước khi báo xong

`npm run kiem -- <mã>` phải không còn lỗi; mỗi cảnh báo hoặc được sửa, hoặc có một dòng lý do. Mở mỗi cảnh một ảnh ở `out/<mã>/nhip/` và đối chiếu với các lỗi ở mục 9. Ảnh tĩnh không cho thấy độ mượt: nhịp nào có chuyển động riêng (lật, rung, trượt) thì ghi tên ra để người xem video để ý.
