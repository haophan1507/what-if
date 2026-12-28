import test from 'node:test';
import assert from 'node:assert/strict';
import {
  chuHien, DANG_TAY, dangNoi, dauCuoiMay, dienTay, khungTai, mauChuTren, mocGiua, moTheoCau, nhinTai, rongChu, tamMay, tronTay, tuTheTai, xepNhip, xTai, yChu,
} from '../../src/hoat-hinh/dien.ts';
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
test('có ben: tay đi giữa hai mốc mà hai đốt giữ độ dài, hai đầu đúng mốc', () => {
  const dai = (t, ben) => [Math.hypot(t.khuyu[0] - 51 * ben, t.khuyu[1] - 105), Math.hypot(t.x - t.khuyu[0], t.y - t.khuyu[1])];
  for (const ben of [1, -1]) {
    const a = {x: 78 * ben, y: 274, khuyu: [90 * ben, 188]}, b = {x: 68 * ben, y: -28, khuyu: [126 * ben, 56]};
    const [a1, a2] = dai(a, ben), [b1, b2] = dai(b, ben);
    for (let k = 0; k <= 1.001; k += 0.1) {
      const [d1, d2] = dai(tronTay(a, b, k, ben), ben);
      assert.ok(d1 >= Math.min(a1, b1) - 1e-6 && d1 <= Math.max(a1, b1) + 1e-6, `đốt trên ${d1}`);
      assert.ok(d2 >= Math.min(a2, b2) - 1e-6 && d2 <= Math.max(a2, b2) + 1e-6, `đốt dưới ${d2}`);
    }
    const g = tronTay(a, b, 0.5, ben);
    assert.ok(Math.abs(g.x) > 78, 'giữa đường tay vung ra ngoài thân chứ không đi xuyên qua ngực');
  }
  const d = [[0, 78, 274], [1, 68, -28]];
  gan(dienTay(d, 0, at, 1).x, 78); gan(dienTay(d, 30, at, 1).y, -28);
});
test('moTheoCau: mỗi tiếng một lần mở, ngậm ở dấu phẩy và ngoài câu', () => {
  const cau = [{ch: 1, i: 0, text: 'Ba, mẹ đi.', start: 1, end: 4.7}];
  assert.equal(moTheoCau(cau, 0.5), 0);
  assert.equal(moTheoCau(cau, 5), 0);
  assert.ok(moTheoCau(cau, 1.5) > 0.9);            // giữa tiếng "Ba,"
  gan(moTheoCau(cau, 2.35), 0);                    // quãng ngậm sau dấu phẩy
  assert.ok(moTheoCau(cau, 3.2) > 0.9);            // giữa tiếng "mẹ"
  const di = moTheoCau(cau, 4.2);                  // "đi": tiếng hẹp, mở ít hơn
  assert.ok(di > 0.4 && di < 0.6);
  for (let t = 0; t < 6; t += 0.01) { const m = moTheoCau(cau, t); assert.ok(m >= 0 && m <= 1); }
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

test('đứng yên một tâm trong cú phóng: điểm nhắm ở giữa khung suốt đường', () => {
  for (const x of [600, 960, 1500]) for (let p = 0; p <= 1; p += 0.1) {
    const m = mayTai([tamMay([2.6, 2.75], [x, 400], [x, 400], p, true)], 0);
    gan(m.x, x - 960); gan(m.y, -140);
  }
});
test('người đứng sát mép: cận mặt vẫn trong giới hạn và mặt còn trong khung', () => {
  for (const x of [80, 1840]) for (let p = 0; p <= 1; p += 0.1) {
    const moc = tamMay([2.6, 2.75], [x, 380], [x, 380], p, true);
    kiemMay([moc], [0.75, 0.9, 1, 1.25]);
    const m = mayTai([moc], 0), man = 960 + m.s * (x - 960 - m.x);
    assert.ok(man > 300 && man < 1620, `mặt ở ${man}`);
  }
});
test('chữ: bề rộng tối đa không vượt lề an toàn, kể cả khi khai rộng hơn', () => {
  assert.equal(rongChu(960), 1728);
  assert.equal(rongChu(960, 600), 600);
  assert.equal(rongChu(300, 900), 408);
  assert.equal(rongChu(1700), 248);
  assert.throws(() => rongChu(40), /lề/);
});
test('nhịp trước không có người thì không chuyển dáng ở đầu nhịp', () => {
  const ds = xepNhip(C, DAN, [N('Câu một', {vang: true}), N('Câu hai', {nguoi: {a: {tay: 'om-dau'}}})]);
  assert.equal(tuTheTai(C, ds, 1, 'a', 0).tayP.y, DANG_TAY['om-dau'].P.y);
});

// Câu một 0–2, câu hai 3–5, câu ba 6–8 (giây)
test('noi: true chỉ mấp máy khi có câu kể, nghỉ ở quãng lặng', () => {
  const [d] = xepNhip(C, DAN, [N('Câu một')]);
  assert.deepEqual([0, 59, 60, 89, 90].map((f) => dangNoi(C, d, true, f)), [true, true, false, false, true]);
  assert.equal(dangNoi(C, d, [['Câu hai', 'Câu ba']], 60), false);
  assert.equal(dangNoi(C, d, undefined, 0), false);
});
test('{e, lech}: tính từ lúc câu kết thúc, theo khung của nhịp', () => {
  const ds = xepNhip(C, DAN, [N('Câu một'), N('Câu hai')]);
  assert.deepEqual([khungTai(C, ds[1], {e: 'Câu hai'}), khungTai(C, ds[1], {e: 'Câu hai', lech: 0.5})], [60, 75]);
});
test('hai nhịp cùng một câu, nhịp sau lệch', () => {
  const ds = xepNhip(C, DAN, [N('Câu một'), N('Câu hai'), N('Câu hai', {lech: 1})]);
  assert.deepEqual(ds.map((d) => [d.i0, d.tu, d.dur]), [[0, 0, 90], [1, 90, 30], [1, 120, 120]]);
});
test('chuyển dáng ra khỏi nhịp có mốc tay: bắt đầu từ mốc cuối', () => {
  const ds = xepNhip(C, DAN, [N('Câu một', {nguoi: {a: {tayP: [[0, 70, 200], [1, 150, 60]]}}}), N('Câu hai')]);
  const {x, y} = tuTheTai(C, ds, 1, 'a', 0).tayP;
  assert.deepEqual([x, y], [150, 60]);
});
test('đi ngang qua người khác: hướng nhìn đổi nhưng tay giơ không đổi bên giữa nhịp', () => {
  const dan = {...DAN, nguoi: {a: {vai: 'ban', x: 500}, b: {vai: 'bac-si', x: 900}}};
  const ds = xepNhip(C, dan, [N('Câu một', {nguoi: {a: {tay: 'chi', x: [[0, 500], [3, 1300]]}}})]);
  assert.deepEqual([nhinTai(C, ds[0], 'a', 0), nhinTai(C, ds[0], 'a', 200)], [1, -1]);
  for (let f = 0; f < 240; f++) assert.equal(tuTheTai(C, ds, 0, 'a', f).tayP.x, DANG_TAY.chi.P.x);
});
test('mọi neo trong nhịp được soát ngay khi xếp', () => {
  const sai = [['sai neo', 0], {e: 'Câu một'}];
  for (const them of [
    {nguoi: {a: {noi: [sai]}}}, {nguoi: {a: {cuoi: [sai]}}},
    {nguoi: {a: {tayT: [['sai neo', 0, 0]]}}}, {nguoi: {a: {tayP: [['sai neo', 0, 0]]}}},
    {them: [{loai: 'chu', tu: 'sai neo'}]}, {them: [{loai: 'nhan', den: 'sai neo'}]},
    {them: [{loai: 'thuoc', phanTram: [['sai neo', 1]]}]},
  ]) assert.throws(() => xepNhip(C, DAN, [N('Câu một'), N('Câu hai', them)]), /Cảnh 4, nhịp "nhip Câu hai".*sai neo/);
  const dan = {...DAN, nguoi: {...DAN.nguoi, a: {...DAN.nguoi.a, noi: [sai]}}};
  assert.throws(() => xepNhip(C, dan, [N('Câu một')]), /Cảnh 4.*sai neo/);
});
test('nhịp đầu phải mở ở câu mở cảnh và không có lech', () => {
  assert.throws(() => xepNhip(C, DAN, [N('Câu hai')]), /Cảnh 4, nhịp "nhip Câu hai".*câu mở cảnh/);
  assert.throws(() => xepNhip(C, DAN, [N('Câu một', {lech: 0.5})]), /Cảnh 4.*lech/);
});
test('máy mặc định đứng yên và nối liền qua chỗ cắt; khai phong hoặc tam thì cắt', () => {
  const md = {may: {}};
  const giua = () => [700, 600];
  const ds = xepNhip(C, DAN, [N('Câu một', md), N('Câu hai', md), N('Câu ba', md)]);
  const m = [0, 1, 2].map((k) => dauCuoiMay(ds, k, giua));
  assert.deepEqual(m.map(([a, b]) => [a.s, b.s]), [[1, 1], [1, 1], [1, 1]]);
  assert.deepEqual([m[1][0], m[2][0]], [m[0][1], m[1][1]]);
  const cat = xepNhip(C, DAN, [N('Câu một', md), N('Câu hai', {may: {phong: [1.2, 1.3]}}), N('Câu ba', {vang: true}), N('Câu ba', {lech: 1, ...md})]);
  assert.equal(dauCuoiMay(cat, 1, giua)[0].s, 1.2);
  assert.equal(dauCuoiMay(cat, 3, giua)[0].s, 1);   // sau nhịp không người thì mở khung mới
});

test('nhịp mặc định sau khung chặt: giữ nguyên độ phóng và chỗ nhắm, đứng máy', () => {
  const giua = () => [700, 600];
  const sau = (may) => dauCuoiMay(xepNhip(C, DAN, [N('Câu một', {may}), N('Câu hai', {may: {}})]), 1, giua);
  for (const [may, s] of [[{phong: [1, 1.4]}, 1.4], [{phong: [1.4, 1.4]}, 1.4], [{phong: [2, 2.2], tam: [1200, 400]}, 2.2]]) {
    const [a, b] = sau(may);
    gan(a.s, s); gan(b.s, s); gan(b.x, a.x); gan(b.y, a.y);
  }
});
test('tamDen: máy lướt từ tam tới tamDen, giữ độ phóng', () => {
  const ds = xepNhip(C, DAN, [N('Câu một', {may: {phong: [1.4, 1.4], tam: [700, 540], tamDen: [1200, 540]}})]);
  const [a, b] = dauCuoiMay(ds, 0, () => [960, 540]);
  gan(a.s, 1.4); gan(b.s, 1.4); gan(a.x, -260); gan(b.x, 240);
  for (let p = 0; p <= 1; p += 0.05) kiemMay([mocGiua(a, b, p)], [0.75, 0.9, 1, 1.25]);
});
test('nhịp mặc định sau khung nhắm sát mép: vẫn trong giới hạn bối cảnh', () => {
  const ds = xepNhip(C, DAN, [N('Câu một', {may: {phong: [1.1, 1.1], tam: [0, 0]}}), N('Câu hai', {may: {}})]);
  const [a, b] = dauCuoiMay(ds, 1, () => [960, 540]);
  gan(b.x, a.x); gan(b.s, a.s);
  for (let p = 0; p <= 1; p += 0.05) kiemMay([mocGiua(a, b, p)], [0.75, 0.9, 1, 1.25]);
});
test('chữ không chạm mép trên, dưới; ở giữa thì giữ nguyên', () => {
  assert.equal(yChu(540, 100), 540);
  assert.ok(yChu(10, 100) >= 60 && yChu(1075, 100) <= 1030);
});
test('chữ đặt ngoài lề ngang bị báo khi xếp, nêu cảnh và nhịp', () => {
  assert.throws(() => xepNhip(C, DAN, [N('Câu một', {them: [{loai: 'chu', chu: 'A', tu: 0, x: 40, y: 200, co: 50}]})]),
    /Cảnh 4, nhịp "nhip Câu một".*lề/);
});
test('cận mặt người lạ hoặc đang ẩn thì báo khi xếp', () => {
  assert.throws(() => xepNhip(C, DAN, [N('Câu một', {may: {mat: 'z'}})]), /Cảnh 4, nhịp "nhip Câu một".*"z"/);
  assert.throws(() => xepNhip(C, DAN, [N('Câu một', {may: {mat: 'a'}, doi: {a: {an: true}}})]), /Cảnh 4.*"a".*ẩn/);
});
test('neo vào câu bắt đầu từ lúc hết cảnh trở đi thì báo lỗi', () => {
  const ngan = {...C, dur: 180};   // cảnh hết đúng lúc câu ba bắt đầu
  assert.throws(() => xepNhip(ngan, DAN, [N('Câu một', {nguoi: {a: {noi: [[0, 'Câu ba']]}}})]), /Cảnh 4.*"Câu ba".*hết cảnh/);
  assert.throws(() => xepNhip(ngan, DAN, [N('Câu một'), N('Câu ba')]), /Cảnh 4, nhịp "nhip Câu ba".*hết cảnh/);
  assert.doesNotThrow(() => xepNhip(ngan, DAN, [N('Câu một', {nguoi: {a: {noi: [[0, {e: 'Câu hai'}]]}}})]));
});
test('màu chữ theo độ sáng của nền', () => {
  assert.equal(mauChuTren('#FFFAE3'), mauChuTren('#2DC9B3'));
  assert.equal(mauChuTren('#fff'), mauChuTren('#FFFFFF'));
  assert.equal(mauChuTren('#AD3131'), '#FFFFFF');
  assert.equal(mauChuTren('#0D0C2B'), '#FFFFFF');
});

test('chuHien: số khung chữ và nhãn thật sự hiện, cắt theo hai đầu nhịp', () => {
  const chu = (o) => ({loai: 'chu', chu: 'A', x: 960, y: 500, co: 90, ...o});
  const ds = xepNhip(C, DAN, [N('Câu một', {them: [
    chu({}), chu({tu: 2.5}), chu({tu: -1, den: 0.5}), chu({tu: 4}), chu({tu: 'Câu một', den: {e: 'Câu một'}}),
    {loai: 'nhan', nhan: 'THỨ HAI', giaTri: '07:00', tu: 1}, {loai: 'vat', C: null, tu: 2.9},
  ]}), N('Câu hai')]);
  assert.deepEqual(chuHien(C, ds[0]).map((x) => x.dai), [90, 15, 15, 0, 60, 60]);
  assert.equal(chuHien(C, ds[0])[5].chu, 'THỨ HAI 07:00');
  assert.deepEqual(chuHien(C, ds[1]), []);
});
