import test from 'node:test';
import assert from 'node:assert/strict';
import {docThamSo, docNhip, chonCanh, xepNhipMa} from '../lib/canh.mjs';
import {xepNhip} from '../../src/hoat-hinh/dien.ts';

const KHOANG = [1, 2, 4].map((id) => ({id, ten: 'c', ch: 1, tu: id * 30, den: id * 30 + 30}));

test('chọn cảnh theo khoảng và danh sách, giữ thứ tự của tập', () => {
  assert.deepEqual(chonCanh('1-2', KHOANG).map((k) => k.id), [1, 2]);
  assert.deepEqual(chonCanh('4,1', KHOANG).map((k) => k.id), [1, 4]);
});
test('chọn cảnh không có trong tập, hoặc viết sai, thì ném lỗi', () => {
  assert.throws(() => chonCanh('1-4', KHOANG), /3/);
  assert.throws(() => chonCanh('mot', KHOANG), /mot/);
  assert.throws(() => chonCanh('2-1', KHOANG), /2-1/);
});
test('tham số lạ thì ném lỗi', () => {
  assert.deepEqual(docThamSo(['wi001', '--canh=1-2', '--lai'], ['canh', 'lai']), {tu: ['wi001'], opt: {canh: '1-2', lai: ''}});
  assert.throws(() => docThamSo(['wi001', '--khong-phu-de'], ['canh', 'lai']), /khong-phu-de/);
});

const MA = `
const X = 1;
// @@canh 1
const N1 = [
  dungNoi({neo: 'Ba giờ', ten: 'mở', nguoi: {}}),
  // dungNoi({neo: 'Bỏ đi', ten: 'đã tắt'}),
  dungNoi({
    neo: 'Bây giờ#2', lech: -0.5,
    ten: 'hai',
  }),
];
// @@canh 2
dungNoi({neo: 'Sau', ten: 'ba'})
`;
test('đọc nhịp theo dấu @@canh, bỏ dòng đã tắt', () => {
  const k = docNhip([MA]);
  assert.deepEqual(k.get(1), [{neo: 'Ba giờ', lech: 0, ten: 'mở'}, {neo: 'Bây giờ#2', lech: -0.5, ten: 'hai'}]);
  assert.equal(k.get(2).length, 1);
});
test('nhịp viết khác lối thì ném lỗi, không lặng lẽ bỏ sót', () => {
  assert.throws(() => docNhip([`// @@canh 3\ndungNoi({ten: 'a', neo: 'b'})`]), /cảnh 3/i);
  assert.throws(() => docNhip([`// @@canh 3\nx`, `// @@canh 3\ny`]), /cảnh 3/i);
});
test('xếp nhịp: nhịp đầu ở khung 0 của cảnh, nhịp cuối kéo tới hết cảnh', () => {
  const cau = [['Ba giờ', 1], ['Bây giờ', 3], ['Bây giờ', 5]].map(([text, start], i) => ({ch: 1, i, text, start, end: start + 1}));
  const ds = xepNhipMa({id: 1, tu: 30, den: 210}, docNhip([MA]).get(1), cau, 30);
  assert.deepEqual(ds.map((n) => [n.tu, n.dai]), [[0, 105], [105, 75]]);
  // cùng kết quả với bộ chạy nhịp thật
  const that = xepNhip({cau, id: 1, i0: 0, tu: 30, dur: 180, fps: 30}, {nen: 'tron', y: 0, nguoi: {}}, docNhip([MA]).get(1));
  assert.deepEqual(ds.map((n) => [n.tu, n.dai]), that.map((d) => [d.tu, d.dur]));
});
