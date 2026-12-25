import test from 'node:test';
import assert from 'node:assert/strict';
import {DANG_TAY, dienTay, tamMay, tuTheTai, xepNhip, xTai} from '../../src/hoat-hinh/dien.ts';
import {kiemMay, mayTai} from '../../src/hoat-hinh/may.ts';

const gan = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} khác ${b}`);
const at = (t) => t * 30;

test('một điểm thì giữ nguyên ở mọi khung', () => {
  for (const f of [0, 15, 900]) assert.deepEqual(dienTay([[1, 70, 200]], f, at), {x: 70, y: 200});
});
test('hai điểm: giữa chừng nằm giữa, sau điểm cuối giữ điểm cuối', () => {
  const d = [[0, 0, 100], [1, 100, 200]];
  const g = dienTay(d, 15, at);
  assert.ok(g.x > 0 && g.x < 100 && g.y > 100 && g.y < 200);
  assert.deepEqual(dienTay(d, 30, at), {x: 100, y: 200});
  assert.deepEqual(dienTay(d, 500, at), {x: 100, y: 200});
});
test('điểm có khuỷu thì kết quả có khuỷu', () => {
  assert.deepEqual(dienTay([[0, 38, 224, -19, 178]], 10, at).khuyu, [-19, 178]);
  assert.ok(dienTay([[0, 38, 224, -19, 178], [1, 70, 200]], 15, at, 1).khuyu.every(Number.isFinite));
});

const CAU = [
  {ch: 1, i: 0, text: 'Câu một.', start: 0, end: 2},
  {ch: 1, i: 1, text: 'Câu hai.', start: 3, end: 5},
  {ch: 1, i: 2, text: 'Câu ba.', start: 6, end: 8},
];
const C = {cau: CAU, id: 4, i0: 0, tu: 0, dur: 240, fps: 30};
const DAN = {nen: 'tron', y: 1010, nguoi: {a: {vai: 'ban', x: 500, tay: 'chong-hong'}, b: {vai: 'bac-si', x: 1400}}};
const N = (neo, them = {}) => ({neo, ten: `nhip ${neo}`, may: [[0, 1, 960, 540]], C: () => null, ...them});

test('nhịp kéo tới nhịp sau, nhịp cuối tới hết cảnh', () => {
  const ds = xepNhip(C, DAN, [N('Câu một'), N('Câu hai', {lech: -0.5}), N('Câu ba')]);
  assert.deepEqual(ds.map((d) => [d.tu, d.dur]), [[0, 75], [75, 105], [180, 60]]);
});
test('neo không khớp: lỗi nêu neo, tên nhịp và số cảnh', () => {
  assert.throws(() => xepNhip(C, DAN, [N('Câu một'), N('câu không có')]),
    (e) => /Cảnh 4/.test(e.message) && /nhip câu không có/.test(e.message) && /bắt đầu bằng "câu không có"/.test(e.message));
});
test('neo trong chi tiết không khớp cũng nêu nhịp và cảnh', () => {
  assert.throws(() => xepNhip(C, DAN, [N('Câu một', {nguoi: {a: {x: [['sai neo', 3]]}}}), N('Câu hai')]),
    /Cảnh 4, nhịp "nhip Câu một".*sai neo/);
});
test('nói tới người không có trong dàn cảnh thì báo lỗi', () => {
  assert.throws(() => xepNhip(C, DAN, [N('Câu một', {doi: {z: {x: 1}}})]), /Cảnh 4.*"z"/);
  assert.throws(() => xepNhip(C, DAN, [N('Câu một', {nguoi: {z: {}}})]), /Cảnh 4.*"z"/);
});
test('vị trí, đồ cầm, hướng nhìn, doi mang sang; tay và nét mặt thì không', () => {
  const ds = xepNhip(C, DAN, [
    N('Câu một', {doi: {b: {an: true}}, nguoi: {a: {x: [[0, 500], ['Câu hai', 800]], doCam: 'cốc', nhin: -1, tay: 'gio', may: 'lo'}}}),
    N('Câu hai'), N('Câu ba', {nguoi: {a: {doCam: null}}}),
  ]);
  const {a, b} = ds[1].dan.nguoi;
  assert.deepEqual([a.x, a.doCam, a.nhin, a.tay, a.may, b.an], [800, 'cốc', -1, 'chong-hong', undefined, true]);
  assert.equal(xTai(C, ds[0], 'a', 0), 500);
});
test('tay chuyển mềm qua chỗ cắt: khung đầu là dáng cũ, sau 0,3 giây là dáng mới', () => {
  const ds = xepNhip(C, DAN, [N('Câu một'), N('Câu hai', {nguoi: {a: {tay: 'om-dau', ngaDau: 0.2}}})]);
  const cu = tuTheTai(C, ds, 0, 'a', ds[0].dur - 1), dau = tuTheTai(C, ds, 1, 'a', 0), moi = tuTheTai(C, ds, 1, 'a', 9);
  assert.deepEqual([dau.tayP.x, dau.tayP.y, dau.ngaDau], [cu.tayP.x, cu.tayP.y, 0]);
  const g = tuTheTai(C, ds, 1, 'a', 4);
  assert.ok(g.tayP.y < cu.tayP.y && g.tayP.y > moi.tayP.y);
  assert.deepEqual([moi.tayP.x, moi.tayP.y, moi.ngaDau], [DANG_TAY['om-dau'].P.x, DANG_TAY['om-dau'].P.y, 0.2]);
});
test('dáng một tay dùng tay phía đang nhìn', () => {
  const ds = xepNhip(C, DAN, [N('Câu một', {nguoi: {a: {tay: 'gio'}, b: {tay: 'gio'}}})]);
  const y = (ten, tay) => tuTheTai(C, ds, 0, ten, 0)[tay].y;
  assert.ok(y('a', 'tayP') < y('a', 'tayT'));   // a nhìn sang b, ở bên phải
  assert.ok(y('b', 'tayT') < y('b', 'tayP'));
});

test('tâm đặt tay: điểm quan tâm vào giữa khung khi còn trong giới hạn', () => {
  const m = mayTai([tamMay([1.5, 1.5], [1200, 600], [1200, 600], 0.5, true)], 0);
  gan(m.x, 240); gan(m.y, 60);
});
test('tâm quá giới hạn thì kẹp, không ném lỗi, ở mọi đoạn phóng', () => {
  for (const phong of [[1, 1.06], [1, 1], [0.9, 1.1], [1.02, 1.3], [1.5, 2]]) {
    for (const ro of [true, false]) for (let p = 0; p <= 1; p += 0.05) {
      kiemMay([tamMay(phong, [0, 0], [1920, 1080], p, ro)], [0.75, 0.9, 1, 1.25]);
    }
  }
});
