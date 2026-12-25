import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chiaTrang} from '../../src/bang/chia-trang.ts';
import {chonTepXoa} from '../lib/duyet-hinh.mjs';

const g = (ten, ...muc) => ({ten, muc});

test('chiaTrang: giữ thứ tự nhóm, không tách nhóm vừa trang, bỏ nhóm rỗng', () => {
  assert.deepEqual(chiaTrang([g('a', 1, 2, 3), g('b', 4, 5), g('c'), g('d', 6)], 4),
    [[g('a', 1, 2, 3)], [g('b', 4, 5), g('d', 6)]]);
  assert.deepEqual(chiaTrang([], 4), []);
  assert.deepEqual(chiaTrang([g('c')], 4), []);
});

test('chiaTrang: nhóm dài hơn một trang thì cắt thành nhiều trang cùng tên', () => {
  assert.deepEqual(chiaTrang([g('a', 1, 2, 3, 4, 5)], 2), [[g('a', 1, 2)], [g('a', 3, 4)], [g('a', 5)]]);
});

test('chiaTrang: nhóm dài bắt đầu ở trang mới; nhóm sau vào chỗ còn lại của trang cuối', () => {
  assert.deepEqual(chiaTrang([g('a', 1), g('b', 2, 3, 4), g('c', 5)], 2),
    [[g('a', 1)], [g('b', 2, 3)], [g('b', 4), g('c', 5)]]);
});

test('chonTepXoa: chỉ chọn ảnh bảng duyệt cũ Bang*.png', () => {
  assert.deepEqual(chonTepXoa(['BangDo1.png', 'BangDoGhep.png', 'XemCanh.png', 'goc', 'BangCanh1.jpg', 'x-Bang.png']),
    ['BangDo1.png', 'BangDoGhep.png']);
});
