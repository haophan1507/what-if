import assert from 'node:assert/strict';
import {test} from 'node:test';
import {keHoachMau, mauCau} from '../lib/mau-giong.mjs';

test('mẫu giọng: lấy ba câu đầu của chương, bỏ mốc hiệu ứng', () => {
  assert.equal(mauCau('Câu một. Câu hai!\n\n[ting 0.5] Câu ba? Câu bốn.'), 'Câu một. Câu hai! Câu ba?');
  assert.equal(mauCau('Chỉ một câu.'), 'Chỉ một câu.');
});

test('mẫu giọng: kế hoạch nêu số ký tự và số credit ước tính cho từng giọng', () => {
  assert.deepEqual(keHoachMau(['a', 'b'], 'Mười ký tự', 2), {kyTu: 10, moiGiong: 20, tong: 40, ungVien: ['a', 'b']});
  assert.deepEqual(keHoachMau(['a'], 'Mười ký tự', null), {kyTu: 10, moiGiong: null, tong: null, ungVien: ['a']});
  assert.throws(() => keHoachMau([], 'x', 1), /ít nhất một mã giọng/);
  assert.throws(() => keHoachMau(['a', 'a'], 'x', 1), /trùng/);
});
