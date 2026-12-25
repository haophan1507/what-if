import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {canhBaoNhip, docThamSo, chonCanh, dongGoiOnDinh, soatMaCanh, tenPhan} from '../lib/canh.mjs';

const KHOANG = [1, 2, 4].map((id) => ({id, ten: 'c', ch: 1, tu: id * 30, den: id * 30 + 30}));

test('chọn cảnh theo khoảng và danh sách, giữ thứ tự của tập', () => {
  assert.deepEqual(chonCanh('1-2', KHOANG).map((k) => k.id), [1, 2]);
  assert.deepEqual(chonCanh('4,1', KHOANG).map((k) => k.id), [1, 4]);
});
test('chọn cảnh không có trong tập, hoặc viết sai, thì ném lỗi', () => {
  assert.throws(() => chonCanh('1-4', KHOANG), /3/);
  assert.throws(() => chonCanh('mot', KHOANG), /mot/);
  assert.throws(() => chonCanh('2-1', KHOANG), /2-1/);
});
test('tham số lạ thì ném lỗi', () => {
  assert.deepEqual(docThamSo(['wi001', '--canh=1-2', '--lai'], ['canh', 'lai']), {tu: ['wi001'], opt: {canh: '1-2', lai: ''}});
  assert.throws(() => docThamSo(['wi001', '--khong-phu-de'], ['canh', 'lai']), /khong-phu-de/);
});

test('tên phần chương: một cảnh, liền nhau, rời', () => {
  const [a, b, c] = KHOANG;
  assert.equal(tenPhan([b], KHOANG), '2');
  assert.equal(tenPhan([a, b, c], KHOANG), '1-4');
  assert.equal(tenPhan([a, c], KHOANG), '1+4');
});

test('mã đổi giữa lúc đóng gói thì đóng gói lại trên thư mục trống', async (t) => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dong-goi-'));
  t.after(() => fs.rmSync(outDir, {recursive: true, force: true}));
  // như bundle() của Remotion: tạo thư mục nếu chưa có rồi đặt liên kết public/, đã có thì EEXIST
  let lan = 0;
  const goi = async () => { fs.mkdirSync(outDir, {recursive: true}); fs.symlinkSync(os.tmpdir(), path.join(outDir, 'public')); return ++lan; };
  const van = ['a', 'b', 'b', 'b'];
  assert.deepEqual(await dongGoiOnDinh(outDir, () => van.shift(), goi), {van: 'b', kq: 2});
  let dem = 0;
  await assert.rejects(dongGoiOnDinh(outDir, () => dem++, goi), /sửa liên tục/);
});

test('canhBaoNhip nêu nhịp dưới 1,5 giây và chữ hiện dưới 1 giây; đúng ngưỡng thì thôi', () => {
  const khoang = [
    {id: 1, tu: 0, den: 90, nhip: [{ten: 'đủ', tu: 0, dai: 45, chu: [{chu: 'VỪA', dai: 30}]}, {ten: 'ngắn', tu: 45, dai: 44, chu: []}]},
    {id: 7, tu: 90, den: 180, nhip: [{ten: 'chữ', tu: 30, dai: 60, chu: [{chu: 'VỤT', dai: 29}, {chu: 'MẤT', dai: 0}]}]},
    {id: 8, tu: 180, den: 200, nhip: 'Cảnh 8: không đọc được nhịp'},
  ];
  const ds = canhBaoNhip(khoang, 30);
  assert.equal(ds.length, 4);
  assert.match(ds[0], /cảnh 1, nhịp 2 "ngắn" \(1,5s\): nhịp dài 1,47 giây/);
  assert.match(ds[1], /cảnh 7, nhịp 1 "chữ" \(4,0s\): "VỤT" chỉ hiện 0,97 giây/);
  assert.match(ds[2], /"MẤT" không kịp hiện/);
  assert.match(ds[3], /Cảnh 8/);
});
test('tập chưa có src/tap/<mã> thì báo cách làm, không ném ENOENT', () => {
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'ma-canh-'));
  try {
    assert.throws(() => soatMaCanh('wi998', tam), /wi998 chưa có cảnh.*src\/tap\/wi998/);
    fs.mkdirSync(path.join(tam, 'src/tap/wi998'), {recursive: true});
    assert.doesNotThrow(() => soatMaCanh('wi998', tam));
  } finally { fs.rmSync(tam, {recursive: true, force: true}); }
});
test('canhBaoNhip: chữ nối từ nhịp trước sang (hiện sẵn từ khung 0) được tính cả phần đã hiện ở nhịp trước', () => {
  const nhip = (chu2) => [{id: 1, tu: 0, den: 150, nhip: [
    {ten: 'a', tu: 0, dai: 60, chu: [{chu: '03:00', tu: 5, den: 60, dai: 55}]},
    {ten: 'b', tu: 60, dai: 90, chu: [chu2]},
  ]}];
  assert.deepEqual(canhBaoNhip(nhip({chu: '03:00', tu: 0, den: 27, dai: 27}), 30), []);
  assert.equal(canhBaoNhip(nhip({chu: 'KHÁC', tu: 0, den: 27, dai: 27}), 30).length, 1);
  assert.equal(canhBaoNhip(nhip({chu: '03:00', tu: 3, den: 27, dai: 24}), 30).length, 1);
});
