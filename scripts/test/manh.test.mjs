import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {ROOT} from '../lib/paths.mjs';
import {trai} from '../../src/hinh/canh/manh/rai.ts';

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
test('mây: không có t thì đứng yên, có t thì trôi, quấn vòng trong khoảng và tất định', () => {
  assert.equal(trai(300, 0, 8, -350, 2270), 300);
  assert.equal(trai(300, 10, 8, -350, 2270), 380);
  assert.equal(trai(2260, 5, 8, -350, 2270), -320);   // qua mép phải thì vào lại từ mép trái
  assert.equal(trai(300, 2620 / 8, 8, -350, 2270), 300);
  for (const t of [-500, 0, 33.3, 1e5]) {
    const x = trai(300, t, 8, -350, 2270);
    assert.ok(x >= -350 && x < 2270, `t = ${t}: ${x}`);
  }
});
test('Troi nhận t, DenTran nhận san', () => {
  const khai = (tep, ten) => fs.readFileSync(path.join(THU_MUC, tep), 'utf8').match(new RegExp(`export const ${ten}: React\\.FC<\\{(.*?)\\}>`, 's'))[1];
  assert.match(khai('troi.tsx', 'Troi'), /\bt\?: number/);
  assert.match(khai('den.tsx', 'DenTran'), /\bsan\?: number/);
});
