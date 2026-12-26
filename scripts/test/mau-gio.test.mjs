// Màu theo giờ của các bối cảnh: ghi đè phải là ngoại lệ, người và chữ phải tách khỏi tường, đêm phải là đêm.
import assert from 'node:assert/strict';
import test from 'node:test';
import {mauChuCua} from '../../src/hinh/canh/dia-diem.ts';
import {CAC_GIO} from '../../src/hinh/canh/gio.ts';
import {MAU} from '../../src/hinh/mau.ts';
import {DOAN} from '../../src/hinh/nguoi/vai.ts';
import {deltaE, docBang, ghiDeCua, HAI_GIO, mauLuc, PHAT_SANG, tongMau} from '../lib/mau-gio.mjs';

const bang = docBang();
// Nơi trong nhà: tường là nền của người và chữ. Phố và công viên có nền là trời, chọn tay trong manh/troi.tsx.
const TUONG = {'phong-ngu': 'PhongNgu', 'phong-khach': 'PhongKhach', 'van-phong': 'VanPhong', 'lop-hoc': 'LopHoc',
  'phong-kham': 'phong-kham-do', 'quan-nuoc': 'QuanNuoc'};
const mauNoi = (ten, gio) => mauLuc(bang.find((b) => b.ten === `${TUONG[ten]}.tsx:NGAY`), gio);
const doChoi = (m) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(m.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const tuongPhan = (a, b) => { const [x, y] = [doChoi(a), doChoi(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test('deltaE: trùng thì 0, đen trắng thì 100', () => {
  assert.equal(deltaE('#97CED1', '#97CED1'), 0);
  assert.ok(Math.abs(deltaE('#000000', '#FFFFFF') - 100) < 0.01);
});
test('đọc đủ tám nơi và các mảnh; thứ phát sáng có tên thật', () => {
  assert.ok(bang.length >= 13, `${bang.length} bảng`);
  for (const [t, ds] of Object.entries(PHAT_SANG)) for (const m of ds) assert.ok(m in bang.find((b) => b.ten === t).ngay, `${t} ${m}`);
});
test('ghi đè là ngoại lệ: mỗi bảng mỗi giờ tối đa 3 màu ngoài thứ phát sáng, cả kho không vượt mức đã đạt', () => {
  let tong = 0;
  for (const b of bang) for (const g of HAI_GIO) {
    const de = ghiDeCua(b, g);
    tong += tongMau(de);
    const ngoai = de.filter((m) => !m.phatSang);
    assert.ok(tongMau(ngoai) <= 3, `${b.ten} ${g} ghi đè ${ngoai.map((m) => m.ten).join(', ')}: chỉnh ánh thay vì chọn tay từng màu`);
  }
  assert.ok(tong <= 22, `ghi đè ${tong} màu`);
});
// Hai mảng nằm sát nhau trong hình: [bảng, màu, bảng, màu]. Cùng một ánh dễ làm chúng nhập vào nhau ở giờ tối.
const SAT_NHAU = [
  ['VanPhong.tsx:NGAY', 'matBan', 'VanPhong.tsx:NGAY', 'nepVach'],       // mặt bàn trước nẹp vách
  ['LopHoc.tsx:NGAY', 'o', 'LopHoc.tsx:NGAY', 'nha'],                     // ô cửa trên tường nhà ngoài sân
  ['LopHoc.tsx:NGAY', 'de', 'LopHoc.tsx:NGAY', 'tuong'],                  // giá địa cầu trước tường
  ['CongVien.tsx:NGAY', 'co', 'manh/do-nen.tsx:BUI', 'la'],               // bụi cây trên cỏ
  ['CongVien.tsx:NGAY', 'co', 'manh/do-nen.tsx:BUI', 'laSang'],
  ['phong-kham-do.tsx:NGAY', 'bien', 'phong-kham-do.tsx:NGAY', 'thap'],   // chữ thập trên mặt biển
];
const mauBang = (ten, gio) => {
  const b = bang.find((x) => x.ten === ten);
  assert.ok(b, `không có bảng ${ten}`);
  return mauLuc(b, gio);
};
test('hai mảng sát nhau không nhập vào nhau ban đêm', () => {
  for (const [ta, ma, tb, mb] of SAT_NHAU) {
    const [a, b] = [mauBang(ta, 'dem')[ma], mauBang(tb, 'dem')[mb]];
    assert.ok(deltaE(a, b) >= 8, `${ta} ${ma} ${a}, ${tb} ${mb} ${b}: ΔE ${deltaE(a, b).toFixed(1)}`);
  }
});
test('đêm: ô cửa tắt đèn tối hơn tường nhà, mặt biển phòng khám sáng hơn tủ', () => {
  const [lop, kham] = [mauBang('LopHoc.tsx:NGAY', 'dem'), mauBang('phong-kham-do.tsx:NGAY', 'dem')];
  assert.ok(doChoi(lop.o) < 0.7 * doChoi(lop.nha), `${lop.o} trên ${lop.nha}`);
  assert.ok(doChoi(kham.bien) > 1.5 * doChoi(kham.tu), `${kham.bien} cạnh ${kham.tu}`);
});
test('chữ theo mauChu đọc được trên tường ở mọi giờ', () => {
  for (const ten of Object.keys(TUONG)) for (const g of CAC_GIO) {
    const tp = tuongPhan(mauNoi(ten, g).tuong, MAU[mauChuCua(ten, g)]);
    assert.ok(tp >= 4.5, `${ten} ${g}: ${tp.toFixed(1)}`);
  }
});
test('áo của vai dẫn chuyện không chìm vào tường ở giờ nào', () => {
  for (const ten of Object.keys(TUONG)) for (const g of CAC_GIO) {
    const d = deltaE(mauNoi(ten, g).tuong, DOAN.ban.ao);
    assert.ok(d >= 15, `${ten} ${g}: ΔE ${d.toFixed(1)}`);
  }
});
test('tường đêm tối hẳn: dưới 35% độ chói ban ngày', () => {
  for (const ten of Object.keys(TUONG)) {
    const [d, n] = ['dem', 'ngay'].map((g) => doChoi(mauNoi(ten, g).tuong));
    assert.ok(d < 0.35 * n && d < 0.2, `${ten}: ${d.toFixed(2)} so với ${n.toFixed(2)}`);
  }
});
