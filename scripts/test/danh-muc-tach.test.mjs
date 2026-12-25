// Cách in mục lục và trang chi tiết, thử bằng dữ liệu giả để không phụ thuộc số giờ, bố cục đang có của địa điểm thật.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {test} from 'node:test';
import {DIA_DIEM, mauChuCua} from '../../src/hinh/canh/dia-diem.ts';
import {ghiDanhMuc, soatDsCanh, veDanhMuc} from '../lib/danh-muc.mjs';

const noi = (ten, goi, them = {}) => ({
  ten, goi, gio: ['ngay', 'dem'], boCuc: ['thuong'], chan: [{y: 1010, s: 1.4}], chanTa: '1010',
  chu: {thuong: {x: [10, 20], y: [30, 40], ta: 'tường trái'}}, ...them,
});
const gia = (boiCanh, them = {}) => ({
  vai: ['vai-a'], ao: ['aoThun'], nhomChung: ['nhom-a', 'nhom-rong'],
  goi: [{ten: 'goi-a', thoiDai: 'hien-dai'}, {ten: 'goi-rong', thoiDai: 'co-dai'}],
  boiCanh, manh: [], tieng: [], dangTay: ['buong'], khuon: ['dungNoi'], phu: ['Dv'],
  do: [{ten: 'mon-a', thanhPhan: 'MonA', thamSo: ['muc'], goc: 'Gốc: giữa đáy | cao 10.', tep: 'src/hinh/do/do-nhom-a.tsx', nhom: 'nhom-a'}],
  ...them,
});
const dong = (md, ten) => md.split('\n').find((d) => d.startsWith(`| \`${ten}\` |`));

test('mục lục viết gọn giờ và bố cục của từng địa điểm', () => {
  const md = veDanhMuc(gia([
    noi('du', 'goi-a', {gio: ['dem', 'ngay', 'hoang-hon'], boCuc: ['thuong', 'rong']}),
    noi('hai', 'goi-a'),
    noi('mot', 'goi-a', {gio: ['dem'], boCuc: ['rong']}),
    noi('ba-thuong', 'goi-a', {gio: ['ngay', 'hoang-hon', 'dem']}),
  ]))['danh-muc.md'];
  assert.match(md, /^- Địa điểm: `du` \(3 giờ, có rong\), `hai` \(ngay, dem\), `mot` \(dem, chỉ rong\), `ba-thuong` \(3 giờ\)\.$/m);
});

test('trang chi tiết in mọi giờ, mọi bố cục, vùng chữ từng bố cục và màu chữ theo giờ', () => {
  const md = veDanhMuc(gia([
    noi('du', 'goi-a', {
      gio: ['ngay', 'hoang-hon', 'dem'], boCuc: ['thuong', 'rong'], mauChu: {'hoang-hon': 'trang', dem: 'muc'},
      chan: [{y: 866, s: 1.2, ta: 'vỉa hè'}, {y: 1010, s: 1.4}], ghiChu: 'Ghi | chú.',
      chu: {thuong: {x: [10, 20], y: [30, 40], ta: 'tường trái'}, rong: {x: [0, 1920], y: [0, 300], ta: 'cả trời'}},
    }),
    noi('mot', 'goi-a', {gio: ['dem'], boCuc: ['rong'], chu: {rong: {x: [1, 2], y: [3, 4], ta: 'trời'}}}),
  ]))['danh-muc/goi-a.md'];
  assert.equal(dong(md, 'du'), '| `du` | `ngay`, `hoang-hon`, `dem` | `thuong`, `rong` | vỉa hè 866, cỡ 1,2; 1010, cỡ 1,4 '
    + '| thuong: tường trái, x 10–20, y 30–40; rong: cả trời, x 0–1920, y 0–300 | ngay: muc; hoang-hon: trang; dem: muc | Ghi \\| chú. |');
  assert.equal(dong(md, 'mot'), '| `mot` | `dem` | `rong` | 1010, cỡ 1,4 | rong: trời, x 1–2, y 3–4 | dem: trang |  |');
});

test('màu chữ mặc định trong trang chi tiết trùng với mauChuCua', () => {
  const md = veDanhMuc(gia(Object.entries(DIA_DIEM).map(([ten, d]) => noi(ten, 'goi-a', {...d, goi: 'goi-a'}))))['danh-muc/goi-a.md'];
  for (const [ten, {gio}] of Object.entries(DIA_DIEM)) {
    for (const g of gio) assert.match(dong(md, ten), new RegExp(`${g}: ${mauChuCua(ten, g)}[; ]`), `${ten} ${g}`);
  }
});

test('mảnh che, đạo cụ nằm ở trang chi tiết; nhóm và gói trống thì không có trang', () => {
  const kq = veDanhMuc(gia([noi('du', 'goi-a')], {manh: [{ten: 'Ban', truocSau: 'sau', cach: 'sauNguoi: <Ban />.', tep: 'src/hinh/canh/A.tsx', goi: 'goi-a'}]}));
  assert.deepEqual(Object.keys(kq), ['danh-muc.md', 'danh-muc/nhom-a.md', 'danh-muc/goi-a.md']);
  assert.match(kq['danh-muc/goi-a.md'], /^- `Ban` \(sau lưng người, `src\/hinh\/canh\/A\.tsx`\)\. sauNguoi: <Ban \/>\.$/m);
  assert.ok(kq['danh-muc/nhom-a.md'].includes('| `mon-a` | `MonA` | `muc` | Gốc: giữa đáy \\| cao 10. | `do-nhom-a.tsx` |'));
  const mucLuc = kq['danh-muc.md'];
  assert.match(mucLuc, /^- nhom-a \(`danh-muc\/nhom-a\.md`\): `mon-a`\.$/m);
  assert.match(mucLuc, /^- nhom-rong: chưa có đạo cụ\.$/m);
  assert.match(mucLuc, /^- Mảnh che: `Ban`\.$/m);
  assert.doesNotMatch(mucLuc, /goi-rong\.md|MonA|sauNguoi/);
});

test('ghi danh mục: ghi mọi tệp và xóa trang .md không còn trong kết quả', () => {
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'ghi-danh-muc-'));
  try {
    const thuMuc = path.join(tam, 'references/danh-muc');
    fs.mkdirSync(thuMuc, {recursive: true});
    for (const t of ['goi-cu.md', 'khac.txt']) fs.writeFileSync(path.join(thuMuc, t), 'x');
    ghiDanhMuc(tam, {'danh-muc.md': 'mục lục', 'danh-muc/nha.md': 'nhà'});
    assert.equal(fs.readFileSync(path.join(tam, 'references/danh-muc.md'), 'utf8'), 'mục lục');
    assert.deepEqual(fs.readdirSync(thuMuc).sort(), ['khac.txt', 'nha.md']);
    fs.rmSync(path.join(tam, 'references'), {recursive: true});
    ghiDanhMuc(tam, {'danh-muc.md': 'a', 'danh-muc/nha.md': 'b'});
    assert.equal(fs.readFileSync(path.join(thuMuc, 'nha.md'), 'utf8'), 'b');
  } finally { fs.rmSync(tam, {recursive: true, force: true}); }
});

test('bảng DS và DIA_DIEM lệch nhau thì ném lỗi nêu tên nơi và bên thiếu', () => {
  soatDsCanh(['a', 'b'], ['b', 'a']);
  assert.throws(() => soatDsCanh(['a'], ['a', 'b']), /"b".*thiếu trong bảng DS .*ds-canh\.tsx/);
  assert.throws(() => soatDsCanh(['a', 'c'], ['a']), /"c".*thiếu trong DIA_DIEM .*dia-diem\.ts/);
});

test('mục lục nói bố cục rộng không có mảnh che; trang chi tiết in chỗ đứng gợi ý của bố cục rộng', () => {
  const chu = {thuong: {x: [1, 2], y: [3, 4], ta: 'tường'}, rong: {x: [1, 2], y: [3, 4], ta: 'tường'}};
  const kq = veDanhMuc(gia([
    noi('co', 'goi-a', {boCuc: ['thuong', 'rong'], chu, mauRong: {x: 560}}),
    noi('khong', 'goi-a', {boCuc: ['thuong', 'rong'], chu}),
  ]));
  assert.match(kq['danh-muc.md'], /Bố cục `rong` không dùng mảnh che, người đứng tự do ở chỗ trống\./);
  assert.match(kq['danh-muc/goi-a.md'], /^Bố cục `rong`, chỗ đứng gợi ý: `co` x 560\.$/m);
  assert.doesNotMatch(veDanhMuc(gia([noi('khong', 'goi-a')]))['danh-muc/goi-a.md'], /chỗ đứng gợi ý/);
});
