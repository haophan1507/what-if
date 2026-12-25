import test from 'node:test';
import assert from 'node:assert/strict';
import {tinhKhuyu} from '../../src/hinh/nguoi/khuyu.ts';

const gan = (a, b, e = 0.1) => assert.ok(Math.abs(a - b) < e, `${a} khác ${b}`);
test('tay buông mặc định, bên phải', () => {
  const r = tinhKhuyu(1, [71, 257]);
  gan(r.khuyu[0], 105.84); gan(r.khuyu[1], 175.10);
});
test('bên trái đối xứng với bên phải', () => {
  const p = tinhKhuyu(1, [71, 257]), t = tinhKhuyu(-1, [-71, 257]);
  gan(t.khuyu[0], -p.khuyu[0]); gan(t.khuyu[1], p.khuyu[1]);
});
test('cổ tay ngoài tầm với: tay duỗi thẳng, không NaN', () => {
  const r = tinhKhuyu(1, [51 + 400, 105]);
  assert.ok(r.khuyu.every(Number.isFinite) && Number.isFinite(r.goc));
  gan(r.khuyu[0], 251); gan(r.khuyu[1], 105);
});
test('tay bắt chéo ngực: khuỷu bật ra ngoài thân', () => {
  const r = tinhKhuyu(-1, [20, 150]);   // tay trái với sang phải
  assert.ok(r.khuyu[0] < -30, 'khuỷu phải nằm bên trái thân');
});
test('tay với ra ngoài: khuỷu gập xuống dưới đường vai tới cổ tay', () => {
  const r = tinhKhuyu(1, [150, 150]);
  gan(r.khuyu[0], 71.3, 0.5); gan(r.khuyu[1], 191.7, 0.5);
});
test('khuỷu đặt tay thì giữ nguyên', () => {
  assert.deepEqual(tinhKhuyu(1, [38, 224], [-19, 178]).khuyu, [-19, 178]);
});
test('góc cẳng tay: duỗi ngang là 0, buông thẳng xuống là π/2', () => {
  gan(tinhKhuyu(1, [451, 105]).goc, 0, 1e-9);
  gan(tinhKhuyu(1, [38, 224], [38, 178]).goc, Math.PI / 2, 1e-9);
});
