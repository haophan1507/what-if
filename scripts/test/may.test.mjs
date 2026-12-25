import test from 'node:test';
import assert from 'node:assert/strict';
import {khopKhung, kiemMay, lopTai, mayTai} from '../../src/hoat-hinh/may.ts';

const gan = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} khác ${b}`);

test('phóng 1 thì không dời, dù tâm ở đâu', () => {
  for (const [tx, ty] of [[960, 540], [0, 0], [1920, 1080], [400, 900]]) {
    const m = mayTai([[0, 1, tx, ty]], 0);
    gan(m.s, 1); gan(m.x, 0); gan(m.y, 0);
  }
});
test('phóng 2 vào mép phải: dời 480', () => {
  const m = mayTai([[0, 2, 1920, 540]], 0);
  gan(m.x, 480); gan(m.y, 0);
});
test('giữa hai mốc thì độ phóng nằm giữa', () => {
  const {s} = mayTai([[0, 1, 960, 540], [30, 1.2, 960, 540]], 15);
  assert.ok(s > 1 && s < 1.2, `s = ${s}`);
});
test('trước mốc đầu và sau mốc cuối giữ mốc gần nhất', () => {
  const moc = [[10, 1.1, 800, 500], [40, 1.3, 1200, 600]];
  assert.deepEqual(mayTai(moc, 0), mayTai(moc, 10));
  assert.deepEqual(mayTai(moc, 99), mayTai(moc, 40));
  gan(mayTai(moc, 0).s, 1.1); gan(mayTai(moc, 99).s, 1.3);
});
test('không có mốc thì báo lỗi', () => {
  assert.throws(() => mayTai([], 0), /mốc/);
});

test('lớp xa phóng ít và dời ít hơn lớp gần', () => {
  const m = {s: 1.4, x: 100, y: -40};
  assert.deepEqual(lopTai(m, 1), m);
  const xa = lopTai(m, 0.75);
  gan(xa.s, 1.3); gan(xa.x, 75); gan(xa.y, -30);
});
test('khopKhung: điểm máy nhìn vào rơi đúng giữa khung, tâm phóng đứng yên', () => {
  const m = mayTai([[0, 1.5, 400, 300]], 0);
  const k = khopKhung(m);
  gan(k.s * (960 + m.x) + k.dx, 960); gan(k.s * (540 + m.y) + k.dy, 540);
  gan(k.s * 400 + k.dx, 400); gan(k.s * 300 + k.dy, 300);
});

const NEN = 0.75;
test('kiemMay: mốc của ThuCanh và mọi cú phóng vào điểm trong khung đều lọt', () => {
  kiemMay([[0, 1, 960, 540], [90, 0.9, 400, 300]], [NEN, 1]);
  for (const s of [1, 1.2, 2, 5]) for (const [x, y] of [[0, 0], [1920, 1080], [960, 540]]) kiemMay([[0, s, x, y]], [NEN, 0.9, 1, 1.25]);
});
test('kiemMay: lùi quá xa thì báo khung, độ phóng và lớp', () => {
  kiemMay([[0, 0.83, 960, 540]], [NEN, 1]);
  assert.throws(() => kiemMay([[0, 1, 960, 540], [30, 0.82, 960, 540]], [NEN, 1]), /khung \d+.*lớp sâu 1\b/s);
  kiemMay([[0, 0.78, 960, 540]], [NEN]);
  assert.throws(() => kiemMay([[0, 0.76, 960, 540]], [NEN]), /lớp sâu 0.75/);
});
test('kiemMay: lia quá xa theo từng trục', () => {
  assert.throws(() => kiemMay([[0, 1.1, 6000, 540]], [1]), /ngang/);
  assert.throws(() => kiemMay([[0, 1.1, 960, 6000]], [1]), /dọc/);
});
test('kiemMay: hai mốc đều lọt nhưng giữa đường lộ mép thì vẫn báo', () => {
  const a = [0, 1.01, 20000, 540], b = [60, 2, 960, 540];
  kiemMay([a], [1]); kiemMay([b], [1]);
  assert.throws(() => kiemMay([a, b], [1]), /mép/);
});
