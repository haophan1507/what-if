import test from 'node:test';
import assert from 'node:assert/strict';
import {chopMat, moMieng, ramp, spring} from '../../src/hinh/dong.ts';

test('chopMat nhắm ở giữa chu kỳ, mở ở đầu', () => {
  assert.equal(chopMat(1.55, 0), 0.06);
  assert.equal(chopMat(0, 0), 1);
});
test('moMieng luôn trong 0..1 và bằng 0 khi sin(4.8t) = 0', () => {
  for (let t = 0; t < 5; t += 0.07) { const m = moMieng(t, 2); assert.ok(m >= 0 && m <= 1); }
  assert.ok(moMieng(0, 0) < 1e-9);
});
test('ramp kẹp hai đầu', () => {
  assert.equal(ramp(0, 1, 2), 0); assert.equal(ramp(5, 1, 2), 1); assert.equal(ramp(2, 1, 2), 0.5);
});
test('spring bằng 0 khi t <= 0 và về gần 1 sau 2 giây', () => {
  assert.equal(spring(-1), 0); assert.equal(spring(0), 0); assert.ok(Math.abs(spring(2) - 1) < 0.02);
});
