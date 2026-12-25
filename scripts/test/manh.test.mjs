import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {ROOT} from '../lib/paths.mjs';

const THU_MUC = path.join(ROOT, 'src/hinh/canh/manh');
const TEN = ['Tuong', 'OpChan', 'San', 'Troi', 'ChanTroi', 'CuaSo', 'CuaRaVao', 'DenTran', 'DenCay', 'CotDen',
  'KeDo', 'KhungTranh', 'BangTreo', 'ChauCayNen', 'BuiCay'];
const doc = () => fs.readdirSync(THU_MUC).filter((t) => /\.tsx?$/.test(t))
  .map((ten) => ({ten, chu: fs.readFileSync(path.join(THU_MUC, ten), 'utf8')}));

test('mảnh ghép vẽ tĩnh: không ngẫu nhiên, không đồng hồ, không tự đọc khung', () => {
  const tep = doc();
  assert.ok(tep.length >= 6, `mới có ${tep.length} tệp`);
  for (const {ten, chu} of tep) {
    for (const cam of ['Math.random', 'Date.now', 'useCurrentFrame']) assert.ok(!chu.includes(cam), `${ten} có ${cam}`);
  }
});
test('bóng và vệt sáng dùng hằng BONG, SANG', () => {
  for (const {ten, chu} of doc()) assert.doesNotMatch(chu, /#0D0C2B24|#FFFFFF24/i, ten);
});
test('index.ts xuất đủ 15 mảnh, mỗi mảnh có mã thật ở tệp được trỏ tới', () => {
  const muc = fs.readFileSync(path.join(THU_MUC, 'index.ts'), 'utf8');
  const xuat = {};
  for (const [, ds, tep] of muc.matchAll(/export \{([^}]+)\} from '\.\/([^']+)'/g)) {
    for (const ten of ds.split(',').map((s) => s.trim()).filter(Boolean)) xuat[ten] = tep.replace(/\.tsx$/, '');
  }
  assert.deepEqual(Object.keys(xuat).sort(), [...TEN].sort());
  for (const [ten, tep] of Object.entries(xuat)) {
    const chu = fs.readFileSync(path.join(THU_MUC, `${tep}.tsx`), 'utf8');
    assert.match(chu, new RegExp(`export const ${ten}\\b`), `${tep}.tsx không khai ${ten}`);
  }
});
test('mỗi tệp mảnh không quá 300 dòng', () => {
  for (const {ten, chu} of doc()) assert.ok(chu.trimEnd().split('\n').length <= 300, ten);
});
