import test from 'node:test';
import assert from 'node:assert/strict';
import {docThamSo, chonCanh, tenPhan} from '../lib/canh.mjs';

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

test('tên phần chương: một cảnh, liền nhau, rời', () => {
  const [a, b, c] = KHOANG;
  assert.equal(tenPhan([b], KHOANG), '2');
  assert.equal(tenPhan([a, b, c], KHOANG), '1-4');
  assert.equal(tenPhan([a, c], KHOANG), '1+4');
});
