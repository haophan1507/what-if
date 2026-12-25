import test from 'node:test';
import assert from 'node:assert/strict';
import {chiaCanh, timCau} from '../../src/hoat-hinh/cau.ts';

const CAU = [
  {ch: 1, i: 0, text: 'Ba giờ sáng, một cậu học sinh.', start: 0, end: 2},
  {ch: 1, i: 1, text: 'Bây giờ, thử đặt bạn vào chỗ đó.', start: 2.5, end: 5},
  {ch: 1, i: 2, text: 'Bây giờ thì khác.', start: 5.5, end: 7},
];
test('tìm theo mấy chữ đầu, bỏ qua hoa thường và dấu câu', () => {
  assert.equal(timCau(CAU, 'ba giờ sáng một cậu'), 0);
});
test('"#2" lấy lần khớp thứ hai', () => {
  assert.equal(timCau(CAU, 'Bây giờ#2'), 2);
});
test('không khớp thì ném lỗi có nêu neo', () => {
  assert.throws(() => timCau(CAU, 'Không có câu này'), /Không có câu này/);
});
test('cảnh kéo từ neo của nó tới neo cảnh sau; cảnh cuối tới hết', () => {
  const k = chiaCanh(CAU, [
    {id: 1, ten: 'a', neo: 'Ba giờ sáng', C: () => null},
    {id: 2, ten: 'b', neo: 'Bây giờ, thử', C: () => null},
  ], 30);
  assert.deepEqual(k.map((x) => [x.id, x.tu, x.den]), [[1, 0, 75], [2, 75, 210]]);
});
test('cảnh cuối của một chương kéo tới câu đầu chương sau', () => {
  const k = chiaCanh(
    [...CAU, {ch: 2, i: 0, text: 'Chương hai.', start: 8, end: 9}],
    [{id: 1, ten: 'a', neo: 'Ba giờ sáng', C: () => null}], 30);
  assert.deepEqual(k.map((x) => [x.tu, x.den]), [[0, 240]]);
});
test('neo cảnh không khớp thì lỗi nêu số cảnh và neo', () => {
  assert.throws(() => chiaCanh(CAU, [{id: 7, ten: 'a', neo: 'Không có câu này', C: () => null}], 30),
    /Cảnh 7: .*Không có câu này/);
});
