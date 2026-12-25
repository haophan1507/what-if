import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {dauVan} from '../lib/dau-van.mjs';

const thuMuc = (t) => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'dau-van-'));
  t.after(() => fs.rmSync(d, {recursive: true, force: true}));
  fs.mkdirSync(path.join(d, 'src/con'), {recursive: true});
  fs.writeFileSync(path.join(d, 'cau.json'), '[1]');
  fs.writeFileSync(path.join(d, 'src/a.ts'), 'aaa');
  fs.writeFileSync(path.join(d, 'src/con/b.ts'), 'bbb');
  return {d, cau: path.join(d, 'cau.json'), src: path.join(d, 'src')};
};

test('cùng nội dung cho cùng chuỗi, kể cả khi giờ sửa file đổi', (t) => {
  const {cau, src} = thuMuc(t);
  const truoc = dauVan([cau, src]);
  fs.utimesSync(path.join(src, 'a.ts'), 1, 1);
  assert.equal(dauVan([cau, src]), truoc);
});
test('đổi một byte cho chuỗi khác, kể cả trong thư mục con', (t) => {
  const {cau, src} = thuMuc(t);
  const truoc = dauVan([cau, src]);
  fs.writeFileSync(path.join(src, 'con/b.ts'), 'bbc');
  assert.notEqual(dauVan([cau, src]), truoc);
});
test('thứ tự đường dẫn không ảnh hưởng', (t) => {
  const {cau, src} = thuMuc(t);
  assert.equal(dauVan([src, cau]), dauVan([cau, src]));
});
test('thêm file thì chuỗi khác; file ẩn như .DS_Store thì không', (t) => {
  const {cau, src} = thuMuc(t);
  const truoc = dauVan([cau, src]);
  fs.writeFileSync(path.join(src, '.DS_Store'), 'x');
  assert.equal(dauVan([cau, src]), truoc);
  fs.writeFileSync(path.join(src, 'c.ts'), '');
  assert.notEqual(dauVan([cau, src]), truoc);
});
test('đường dẫn không có thì ném lỗi, không bỏ qua', (t) => {
  const {cau, d} = thuMuc(t);
  assert.throws(() => dauVan([cau, path.join(d, 'khong-co')]), /khong-co/);
});
