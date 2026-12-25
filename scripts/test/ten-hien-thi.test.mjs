import assert from 'node:assert/strict';
import {test} from 'node:test';
import {TEN_CANH, TEN_GOI, TEN_NHOM} from '../../src/bang/ten-hien-thi.ts';
import {docDanhMuc} from '../lib/danh-muc.mjs';
import {ROOT} from '../lib/paths.mjs';

const dm = docDanhMuc(ROOT);
const goi = dm.goi.map((g) => g.ten);

test('tên hiển thị: đủ mọi địa điểm, gói (kể cả chung) và nhóm đạo cụ, không thừa', () => {
  const xep = (ds) => [...ds].sort();
  assert.deepEqual(xep(Object.keys(TEN_CANH)), xep(dm.boiCanh.map((b) => b.ten)));
  assert.deepEqual(xep(Object.keys(TEN_GOI)), xep(['chung', ...goi]));
  assert.deepEqual(xep(Object.keys(TEN_NHOM)), xep([...dm.nhomChung, ...goi]));
});

test('tên hiển thị: không còn gạch nối, không trùng mã', () => {
  for (const [ma, ten] of [TEN_CANH, TEN_GOI, TEN_NHOM].flatMap((bang) => Object.entries(bang))) {
    assert.ok(ten.trim(), `${ma}: tên rỗng`);
    assert.doesNotMatch(ten, /-/, `${ma}: "${ten}" còn gạch nối`);
    assert.notEqual(ten.toLowerCase(), ma, `${ma}: tên trùng mã`);
  }
});
