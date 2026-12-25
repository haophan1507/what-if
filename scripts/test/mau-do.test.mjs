import assert from 'node:assert/strict';
import {test} from 'node:test';
import {MAU_DO} from '../../src/hinh/do/mau-do.ts';
import {docDanhMuc} from '../lib/danh-muc.mjs';
import {ROOT} from '../lib/paths.mjs';

const dm = docDanhMuc(ROOT);

test('mau-do: đạo cụ nào cũng có trạng thái mẫu và không mẫu nào thừa', () => {
  assert.deepEqual(Object.keys(MAU_DO).sort(), dm.do.map((d) => d.ten).sort());
});

test('mau-do: mẫu nào cũng có nhãn, cỡ và ít nhất một món có x, y là số', () => {
  for (const [ten, {ten: nhan, s, mon}] of Object.entries(MAU_DO)) {
    assert.ok(nhan, `${ten}: thiếu nhãn`);
    assert.ok(s > 0, `${ten}: thiếu cỡ`);
    assert.ok(mon.length, `${ten}: không có món`);
    for (const m of mon) assert.ok(Number.isFinite(m.x) && Number.isFinite(m.y), `${ten}: món thiếu x, y`);
  }
});
