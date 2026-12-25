import assert from 'node:assert/strict';
import {test} from 'node:test';
import {kiemBoCuc, kiemMa} from '../lib/kiem.mjs';

// Nhịp khung rộng dài 90 khung; may: {phong, tam} như khai trong mã (bỏ trống là mặc định).
const rong = (ten, may = {}, chu = []) => ({neo: ten, ten, tu: 0, dai: 90, vang: false, may, chu});
const vat = (ten) => ({neo: ten, ten, tu: 0, dai: 90, vang: true, may: {phong: [1, 1.08], tam: [960, 540]}, chu: []});
const canh = (...nhip) => [{id: 3, ten: 'thử', ch: 1, tu: 0, den: 900, nhip}];
const bao = (...nhip) => kiemBoCuc(canh(...nhip)).canhBao;

test('kiểm bố cục: chỗ cắt nhảy nhẹ giữa hai nhịp khung rộng thì cảnh báo, nêu cảnh và nhịp', () => {
  const kq = bao(rong('a', {phong: [1, 1.06], tam: [960, 540]}), rong('b', {phong: [1.08, 1.16], tam: [900, 560]}));
  assert.equal(kq.length, 1);
  assert.match(kq[0], /cảnh 3, nhịp 2 "b".*nhảy nhẹ.*1,06.*1,08/);
});

test('kiểm bố cục: máy nối liền đúng số, hoặc cắt khác hẳn, thì không cảnh báo', () => {
  assert.deepEqual(bao(rong('a', {phong: [1, 1.06], tam: [960, 540]}), rong('b', {phong: [1.06, 1.14], tam: [960, 540]})), []);
  assert.deepEqual(bao(rong('a', {phong: [1, 1.06], tam: [960, 540]}), rong('b', {phong: [1.4, 1.5], tam: [640, 450]})), []);
  assert.deepEqual(bao(rong('a', {phong: [1, 1.06], tam: [960, 540]}), rong('b', {phong: [1.06, 1.12], tam: [1500, 400]})), []);
  assert.deepEqual(bao(rong('a'), rong('b')), []);
});

test('kiểm bố cục: nhịp mặc định nối tiếp độ gần của nhịp trước khi tính chỗ cắt sau đó', () => {
  // a: 1 → 1,06; b mặc định lùi ra: 1,06 → 1,00 (như bộ máy); c khai 1,02, cả hai không khai tam: cùng chỗ nhắm, lệch 0,02.
  const kq = bao(rong('a'), rong('b'), rong('c', {phong: [1.02, 1.1]}));
  assert.match(kq[0], /nhịp 3 "c".*1,00.*1,02/);
});

test('kiểm bố cục: sau cận vật là khung mới, không tính là nhảy', () => {
  assert.deepEqual(bao(rong('a', {phong: [1, 1.06], tam: [960, 540]}), vat('v'), rong('b', {phong: [1.08, 1.16], tam: [900, 560]})), []);
});

test('kiểm bố cục: chữ còn hiện tới hết nhịp mà nhịp nối liền sau không có thì cảnh báo', () => {
  const chu = [{chu: '03:00', tu: 5, den: 90, dai: 85}];
  const kq = bao(rong('a', {phong: [1, 1.06], tam: [960, 540]}, chu), rong('b', {phong: [1.06, 1.14], tam: [960, 540]}));
  assert.match(kq[0], /cảnh 3, nhịp 2 "b".*"03:00".*biến mất/);
  const giu = [{chu: '03:00', tu: 0, den: 27, dai: 27}];
  assert.deepEqual(bao(rong('a', {phong: [1, 1.06], tam: [960, 540]}, chu), rong('b', {phong: [1.06, 1.14], tam: [960, 540]}, giu)), []);
  assert.deepEqual(bao(rong('a', {}, [{chu: 'X', tu: 5, den: 60, dai: 55}]), rong('b')), []);
  assert.deepEqual(bao(rong('a', {}, chu), rong('b', {phong: [1.5, 1.6], tam: [300, 300]})), []);
});

test('kiểm bố cục: ba nhịp khung rộng liền nhau cùng độ gần thì cảnh báo', () => {
  const kq = bao(rong('a', {phong: [1, 1.06], tam: [300, 500]}), rong('b', {phong: [1, 1.06], tam: [960, 500]}), rong('c', {phong: [1.05, 1.1], tam: [1600, 500]}));
  assert.match(kq.at(-1), /cảnh 3, nhịp 1–3.*ba nhịp/);
});

test('kiểm bố cục: cảnh không đọc được nhịp là lỗi', () => {
  assert.deepEqual(kiemBoCuc([{id: 4, ten: 'x', ch: 1, tu: 0, den: 90, nhip: 'Cảnh 4: không đọc được nhịp: neo sai'}]).loi, ['Cảnh 4: không đọc được nhịp: neo sai']);
});

const MA = `// @@canh 8
const NHIP8: Nhip[] = [
  dungNoi({neo: 'Ba giờ sáng', ten: 'mở đầu', nguoi: {}}),
  canVat({neo: 'Và cậu', ten: 'lịch lật', nen: MAU.kem, /* CHUA_DIEN */ vat: <></>}),
];
// @@canh 9
const NHIP9: Nhip[] = [
  dungNoi({neo: 'Cậu nói', ten: 'nói', /* CHUA_DIEN */ nguoi: {}}),
];`;

test('kiểm mã: nhịp còn dấu CHUA_DIEN là lỗi, nêu tệp, cảnh và tên nhịp', () => {
  assert.deepEqual(kiemMa({'chuong-2.tsx': MA}, {}), ['chuong-2.tsx, cảnh 8, nhịp "lịch lật": chưa điền hình (còn dấu CHUA_DIEN)', 'chuong-2.tsx, cảnh 9, nhịp "nói": chưa điền hình (còn dấu CHUA_DIEN)']);
});

test('kiểm mã: dòng của bảng cảnh mà câu đầu không có nhịp nào neo vào là lỗi', () => {
  const sach = MA.replaceAll('/* CHUA_DIEN */ ', '');
  const cau = ['Ba giờ sáng, một.', 'Giữa chừng.', 'Và cậu thức.', 'Cậu nói thế.', 'Câu mới.'];
  assert.deepEqual(kiemMa({'chuong-2.tsx': sach}, {2: {cau, dauDong: [1, 3, 4]}}), []);
  assert.deepEqual(kiemMa({'chuong-2.tsx': sach}, {2: {cau, dauDong: [1, 3, 4, 5]}}), ['chương 2: câu 5 ("Câu mới.") mở một dòng của bảng cảnh nhưng không nhịp nào neo vào']);
  assert.deepEqual(kiemMa({}, {2: {cau, dauDong: [1]}}), ['chương 2: có lời nhưng chưa có src/tap/…/chuong-2.tsx; chạy "npm run khung-canh"']);
});

test('kiểm mã: dấu CHUA_DIEN nằm ngoài lối viết quen (không có @@canh, lời gọi nhiều dòng) vẫn là lỗi', () => {
  const la = "const N = [\n  dungNoi({\n    neo: \"Ba giờ\", ten: 'x', /*CHUA_DIEN*/ nguoi: {}}),\n];\n";
  const kq = kiemMa({'chuong-3.tsx': la}, {});
  assert.equal(kq.length, 1);
  assert.match(kq[0], /chuong-3\.tsx.*dòng 3.*CHUA_DIEN/);
});

test('kiểm bố cục: một nhịp khai tam, nhịp kia để mặc định mà độ gần sát nhau thì vẫn cảnh báo', () => {
  const kq = bao(rong('a', {phong: [1, 1.06], tam: [960, 540]}), rong('b', {phong: [1.08, 1.16]}));
  assert.equal(kq.length, 1);
  assert.match(kq[0], /nhịp 2 "b".*nhảy nhẹ.*không so được tâm/);
  assert.equal(bao(rong('a', {phong: [1, 1.06], tam: [960, 540]}), rong('b', {phong: [1.5, 1.56]})).length, 0);
});
