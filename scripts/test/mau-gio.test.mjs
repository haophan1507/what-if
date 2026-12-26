// Script đo công thức màu theo giờ: thước đo, cách đọc bảng từ mã nguồn, cách đếm ghi đè.
import assert from 'node:assert/strict';
import test from 'node:test';
import {deltaE, demGhiDe, doBang, docBang, docMoc, HAI_GIO, PHAT_SANG} from '../lib/mau-gio.mjs';

const bang = docBang();
const moc = docMoc();

test('deltaE: trùng thì 0, đen trắng thì 100, đổi sắc nặng hơn đổi sáng', () => {
  assert.equal(deltaE('#97CED1', '#97CED1'), 0);
  assert.ok(Math.abs(deltaE('#000000', '#FFFFFF') - 100) < 0.01);
  // cỏ hoàng hôn ngả xanh: mắt thấy rõ
  assert.ok(deltaE('#D9B65C', '#CBB95E') > 3);
});
test('đọc được mọi bảng có trong mốc, và thứ phát sáng có tên thật', () => {
  const ten = bang.map((b) => b.ten);
  for (const t of Object.keys(moc)) assert.ok(ten.includes(t), t);
  for (const [t, ds] of Object.entries(PHAT_SANG)) for (const m of ds) assert.ok(m in bang.find((b) => b.ten === t).ngay, `${t} ${m}`);
});
test('màu đang vẽ trùng mốc đã duyệt', () => {
  for (const b of bang.filter((x) => moc[x.ten])) for (const g of HAI_GIO) for (const m of doBang(b, g, moc[b.ten])) {
    assert.equal(m.ve, 0, `${b.ten} ${g} ${m.ten}`);
  }
});
test('demGhiDe đếm bảng con theo từng màu', () => {
  const b = {ten: 'thu', ngay: {a: '#FFFFFF', ds: ['#FF0000', '#00FF00'], c: '#000000'}, de: {dem: {ds: ['#880000', '#008800']}}, anh: {}};
  assert.equal(demGhiDe(doBang(b, 'dem')), 2);
  assert.equal(demGhiDe(doBang(b, 'hoang-hon')), 0);
});
