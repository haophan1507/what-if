import test from 'node:test';
import assert from 'node:assert/strict';
import {ANH_CHUNG, bangTheoGio, CAC_GIO, theoGio} from '../../src/hinh/canh/gio.ts';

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
test('đêm tối hẳn và ngả xanh so với ban ngày', () => {
  for (const m of MAU_DAU) {
    const d = theoGio(m, 'dem');
    assert.match(d, /^#[0-9A-F]{6}$/);
    assert.ok(doSang(d) < 0.6 * doSang(m), `${m} → ${d}`);
    // Màu ấm thì bớt ấm; màu vốn đã lạnh (ngọc) chỉ cần còn lạnh, vì đêm làm mọi màu bớt rực.
    const [[r, , b], [rNgay, , bNgay]] = [rgb(d), rgb(m)];
    assert.ok(b > r || b / r > bNgay / rNgay, `${m} → ${d}`);
  }
  for (const xam of ['#FFFFFF', '#808080', '#202020']) {
    const [r, g, b] = rgb(theoGio(xam, 'dem'));
    assert.ok(b > r && b > g, xam);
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
test('ánh là màu của vật trắng ở giờ đó; không truyền thì dùng ánh chung', () => {
  for (const g of ['hoang-hon', 'dem']) {
    assert.equal(theoGio('#FFFFFF', g, '#8899AA'), '#8899AA');
    assert.equal(theoGio('#FFFFFF', g), ANH_CHUNG[g]);
    assert.equal(theoGio('#97CED1', g, ANH_CHUNG[g]), theoGio('#97CED1', g));
    assert.notEqual(theoGio('#97CED1', g, '#8899AA'), theoGio('#97CED1', g));
  }
  assert.equal(theoGio('#97CED1', 'ngay', '#8899AA'), '#97CED1');
  assert.match(theoGio('#0D0C2B24', 'dem', '#8899AA'), /^#[0-9A-F]{6}24$/);
});
test('ánh sai dạng thì ném lỗi nêu chuỗi đó', () => {
  assert.throws(() => theoGio('#97CED1', 'dem', 'cham'), /cham/);
  assert.throws(() => theoGio('#97CED1', 'dem', '#8899AA24'), /#8899AA24/);
});
test('giờ lạ thì ném lỗi nêu giờ đó', () => {
  assert.throws(() => theoGio('#97CED1', 'trua'), /trua/);
  assert.throws(() => theoGio('#97CED1', 'toString'), /toString/);
  assert.throws(() => bangTheoGio({a: '#97CED1'}, 'trua'), /trua/);
});
test('màu vàng ban đêm còn ấm: đỏ trội lục (không ô liu) và trội lam (không xám)', () => {
  for (const m of ['#D9A947', '#FFCE44', '#E3B565']) {
    const [r, g, b] = rgb(theoGio(m, 'dem'));
    assert.ok(r >= 1.15 * g && r >= 1.15 * b, `${m} → ${theoGio(m, 'dem')}`);
  }
});
test('cỏ ban đêm dưới ánh chung còn là cỏ: lục trội đỏ và lam', () => {
  const [r, g, b] = rgb(theoGio('#CADB73', 'dem'));
  assert.ok(g >= r + 15 && g >= b + 15, theoGio('#CADB73', 'dem'));
});
test('bangTheoGio nhận ánh theo giờ, giờ không khai thì dùng ánh chung, ghi đè vẫn thắng', () => {
  const ngay = {a: '#97CED1', b: '#FFFFFF', ds: ['#FF0000']};
  const anh = {dem: '#8899AA'};
  assert.deepEqual(bangTheoGio(ngay, 'dem', {dem: {b: '#FFCE44'}}, anh),
    {a: theoGio('#97CED1', 'dem', '#8899AA'), b: '#FFCE44', ds: [theoGio('#FF0000', 'dem', '#8899AA')]});
  assert.deepEqual(bangTheoGio(ngay, 'hoang-hon', undefined, anh), bangTheoGio(ngay, 'hoang-hon'));
  assert.deepEqual(bangTheoGio(ngay, 'ngay', undefined, anh), ngay);
});
