// Tám nơi vẽ bằng mảnh ghép, xét chung: đủ giờ và bố cục, mã tạm đã dọn, chỗ đứng và mảnh che theo bố cục.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import path from 'node:path';
import test from 'node:test';
import {buildSync} from 'esbuild';
import {DIA_DIEM} from '../../src/hinh/canh/dia-diem.ts';
import {docDanhMuc} from '../lib/danh-muc.mjs';
import {ROOT} from '../lib/paths.mjs';

const TAM_NOI = ['phong-ngu', 'phong-khach', 'van-phong', 'lop-hoc', 'phong-kham', 'quan-nuoc', 'pho', 'cong-vien'];
const CO_MANH_CHE = ['phong-ngu', 'phong-khach', 'van-phong', 'phong-kham', 'quan-nuoc'];

// cho-dung.tsx có JSX nên Node không nhập thẳng được: gói lại bằng esbuild (đi kèm @remotion/bundler) rồi chạy.
const napTsx = (tep) => {
  const {outputFiles} = buildSync({entryPoints: [path.join(ROOT, tep)], bundle: true, write: false, format: 'cjs',
    platform: 'node', packages: 'external', jsx: 'automatic', logLevel: 'silent'});
  const m = {exports: {}};
  new Function('module', 'exports', 'require', outputFiles[0].text)(m, m.exports, createRequire(import.meta.url));
  return m.exports;
};

test('không tệp nào trong src còn gioCu', () => {
  const con = fs.readdirSync(path.join(ROOT, 'src'), {recursive: true})
    .filter((tep) => /\.tsx?$/.test(tep) && fs.readFileSync(path.join(ROOT, 'src', tep), 'utf8').includes('gioCu'));
  assert.deepEqual(con, []);
});

test('danh mục: cả tám nơi có ba giờ, hai bố cục, vùng chữ cho từng bố cục', () => {
  const {boiCanh} = docDanhMuc(ROOT);
  for (const ten of TAM_NOI) {
    const b = boiCanh.find((c) => c.ten === ten);
    assert.ok(b, `thiếu ${ten}`);
    assert.equal(b.gio.length, 3, ten);
    assert.equal(b.boCuc.length, 2, ten);
    assert.ok(b.chu.thuong && b.chu.rong, ten);
  }
});

test('choCua: bố cục rộng không có mảnh che, người đứng ở chỗ mặc định, trong khung', () => {
  const {choCua} = napTsx('src/bang/cho-dung.tsx');
  for (const ten of TAM_NOI) {
    const {sau, truoc, nguoi} = choCua(ten, 'rong');
    const {chan, mau, mauRong} = DIA_DIEM[ten];
    assert.equal(sau, undefined, ten);
    assert.equal(truoc, undefined, ten);
    assert.equal(nguoi.y, chan[0].y, ten);
    assert.equal(nguoi.s, chan[0].s, ten);
    assert.equal(nguoi.x, mauRong?.x ?? mau.x, ten);
    assert.equal(nguoi.ao, mau.ao, ten);
    assert.ok(nguoi.x > 200 && nguoi.x < 1720, `${ten}: x ${nguoi.x}`);
  }
});

test('choCua: bố cục thường giữ mảnh che, người đứng sau mảnh che', () => {
  const {choCua} = napTsx('src/bang/cho-dung.tsx');
  for (const ten of TAM_NOI) {
    const {sau, truoc, nguoi} = choCua(ten, 'thuong');
    const {chan, mau} = DIA_DIEM[ten];
    const che = CO_MANH_CHE.includes(ten);
    assert.equal(typeof truoc, che ? 'function' : 'undefined', ten);
    assert.equal(typeof sau, ten === 'phong-ngu' ? 'function' : 'undefined', ten);
    assert.deepEqual([nguoi.x, nguoi.y], [mau.x, (che ? chan.at(-1) : chan[0]).y], ten);
  }
});
