// Bốn nơi vẽ lại bằng mảnh ghép: phòng khám, quán nước, phố, công viên.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {ROOT} from '../lib/paths.mjs';
import {DIA_DIEM} from '../../src/hinh/canh/dia-diem.ts';

// Số liệu trước khi vẽ lại: chân, chỗ đứng mẫu và vùng chữ bố cục thường không được đổi.
const NOI = {
  'phong-kham': {tep: 'PhongKham.tsx', goi: 'phong-kham', x: 1330, chan: [[1010, 1.4], [1000, 1.4]], chu: [0, 800, 0, 340], manhChe: ['Quay', 'CHO_QUAY']},
  'quan-nuoc': {tep: 'QuanNuoc.tsx', goi: 'quan-nuoc', x: 960, chan: [[1010, 1.4], [1000, 1.4]], chu: [620, 1260, 190, 640], manhChe: ['BanQuan', 'CHO_BAN_QUAN']},
  'pho': {tep: 'Pho.tsx', goi: 'pho', x: 760, chan: [[866, 1.2], [1010, 1.4]], chu: [480, 1080, 0, 480], manhChe: []},
  'cong-vien': {tep: 'CongVien.tsx', goi: 'cong-vien', x: 960, chan: [[1010, 1.4]], chu: [420, 1420, 40, 440], manhChe: []},
};

for (const [ten, cu] of Object.entries(NOI)) {
  const noi = DIA_DIEM[ten];
  const ma = fs.readFileSync(path.join(ROOT, 'src/hinh/canh', cu.tep), 'utf8');

  test(`${ten}: đủ ba giờ, hai bố cục`, () => {
    assert.deepEqual([...noi.gio].sort(), ['dem', 'hoang-hon', 'ngay']);
    assert.deepEqual([...noi.boCuc].sort(), ['rong', 'thuong']);
  });
  test(`${ten}: giữ gói, chân người và chỗ đứng`, () => {
    assert.equal(noi.goi, cu.goi);
    assert.equal(noi.mau.x, cu.x);
    assert.deepEqual(noi.chan.map(({y, s}) => [y, s]), cu.chan);
  });
  test(`${ten}: vùng chữ thường lệch tối đa 40, vùng chữ rộng ít nhất 1100 × 520 trong khung`, () => {
    const {thuong, rong} = noi.chu;
    [...thuong.x, ...thuong.y].forEach((so, i) => assert.ok(Math.abs(so - cu.chu[i]) <= 40, `${so} so với ${cu.chu[i]}`));
    assert.ok(rong, 'chưa khai vùng chữ rộng');
    assert.ok(rong.x[1] - rong.x[0] >= 1100 && rong.y[1] - rong.y[0] >= 520, JSON.stringify(rong));
    assert.ok(rong.x[0] >= 0 && rong.x[1] <= 1920 && rong.y[0] >= 0 && rong.y[1] <= 1080, JSON.stringify(rong));
    assert.ok(rong.ta);
  });
  test(`${ten}: ghép từ mảnh, đọc cả giờ lẫn bố cục, còn xuất mảnh che`, () => {
    assert.doesNotMatch(ma, /\bgioCu\b/);
    assert.match(ma, /from '\.\/manh'/);
    assert.match(ma, /boCuc === 'rong'/);
    assert.doesNotMatch(ma, /Math\.random|Date\.now|#0D0C2B24|#FFFFFF24/i);
    for (const xuat of cu.manhChe) assert.match(ma, new RegExp(`export const ${xuat}\\b`));
  });
}

test('pho: mây vẫn trôi theo t', () => {
  assert.match(fs.readFileSync(path.join(ROOT, 'src/hinh/canh/Pho.tsx'), 'utf8'), /<Troi [^>]*\bt=\{t\}/);
});

test('mỗi tệp bối cảnh, kể cả tệp đồ tách riêng, không quá 140 dòng', () => {
  for (const tep of [...Object.values(NOI).map((n) => n.tep), 'phong-kham-do.tsx']) {
    const dong = fs.readFileSync(path.join(ROOT, 'src/hinh/canh', tep), 'utf8').trimEnd().split('\n').length;
    assert.ok(dong <= 140, `${tep}: ${dong} dòng`);
  }
});
