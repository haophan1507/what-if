import test from 'node:test';
import assert from 'node:assert/strict';
import {bangTheoGio, CAC_GIO, theoGio} from '../../src/hinh/canh/gio.ts';

const MAU_DAU = ['#97CED1', '#CADB73', '#F5F3E7', '#D9A947', '#2DC9B3', '#FFFAE3'];
const rgb = (m) => [1, 3, 5].map((i) => parseInt(m.slice(i, i + 2), 16));
const doSang = (m) => { const [r, g, b] = rgb(m); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const doMinusLam = (m) => { const [r, , b] = rgb(m); return r - b; };

test('CAC_GIO đi theo thứ tự trong ngày', () => {
  assert.deepEqual(CAC_GIO, ['ngay', 'hoang-hon', 'dem']);
});
test('theoGio ban ngày giữ màu, trả chữ hoa', () => {
  assert.equal(theoGio('#97CED1', 'ngay'), '#97CED1');
  assert.equal(theoGio('#97ced1', 'ngay'), '#97CED1');
});
test('đêm tối hẳn và ngả xanh', () => {
  for (const m of MAU_DAU) {
    const d = theoGio(m, 'dem');
    assert.match(d, /^#[0-9A-F]{6}$/);
    assert.ok(doSang(d) < 0.6 * doSang(m), `${m} → ${d}`);
    const [r, , b] = rgb(d);
    assert.ok(b >= r, `${m} → ${d}`);
  }
});
test('hoàng hôn vẫn sáng và ấm hơn ban ngày', () => {
  for (const m of MAU_DAU) {
    const h = theoGio(m, 'hoang-hon');
    assert.match(h, /^#[0-9A-F]{6}$/);
    const ti = doSang(h) / doSang(m);
    assert.ok(ti >= 0.7 && ti <= 1.05, `${m} → ${h}: ${ti}`);
    assert.ok(doMinusLam(h) > doMinusLam(m), `${m} → ${h}`);
  }
});
test('ba giờ khác nhau, hai màu khác nhau không nhập một vào ban đêm', () => {
  for (const m of MAU_DAU) assert.equal(new Set(CAC_GIO.map((g) => theoGio(m, g))).size, 3, m);
  assert.equal(new Set(MAU_DAU.map((m) => theoGio(m, 'dem'))).size, MAU_DAU.length);
});
test('giữ nguyên độ trong', () => {
  for (const g of CAC_GIO) assert.match(theoGio('#0D0C2B24', g), /^#[0-9A-F]{6}24$/);
  assert.match(theoGio('#ffffff8a', 'dem'), /8A$/);
});
test('chuỗi không phải màu thì ném lỗi nêu chuỗi đó', () => {
  assert.throws(() => theoGio('xanh', 'dem'), /xanh/);
  assert.throws(() => theoGio('xanh', 'ngay'), /xanh/);
  for (const sai of ['#FFF', '#FFFFFFF', '97CED1', '#GGGGGG']) assert.throws(() => theoGio(sai, 'dem'), new RegExp(sai));
});
test('bangTheoGio đổi từng màu rồi ghi đè', () => {
  const ngay = {a: '#FFFFFF', ds: ['#FF0000', '#00FF00']};
  const dem = bangTheoGio(ngay, 'dem', {dem: {a: '#FFCE44'}});
  assert.equal(dem.a, '#FFCE44');
  assert.deepEqual(dem.ds, [theoGio('#FF0000', 'dem'), theoGio('#00FF00', 'dem')]);
  assert.deepEqual(bangTheoGio(ngay, 'ngay', {dem: {a: '#FFCE44'}}), ngay);
  assert.equal(bangTheoGio(ngay, 'hoang-hon', {dem: {a: '#FFCE44'}}).a, theoGio('#FFFFFF', 'hoang-hon'));
  assert.deepEqual(ngay, {a: '#FFFFFF', ds: ['#FF0000', '#00FF00']});
});
