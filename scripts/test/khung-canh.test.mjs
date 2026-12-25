import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {docBangCanh} from '../lib/bang-canh.mjs';
import {docDanhMuc} from '../lib/danh-muc.mjs';
import {sinhKhung, soVoiMa} from '../lib/khung-canh.mjs';
import {ROOT} from '../lib/paths.mjs';

const dm = docDanhMuc(ROOT);
const CAU = ['Ba giờ sáng, một cậu học sinh nhìn tấm biển báo.', 'Ba giờ sáng, một cậu học sinh khác vẫn ngủ.', 'Và cậu sẽ còn thức thêm một tuần.', "Cậu nói 'không sao' rồi đi."];
const BANG = `## Chương 2

### Cảnh 8: Phố đêm

| Câu | Khung | Bối cảnh | Vai | Đạo cụ | Chữ trên hình | Diễn tả |
|---|---|---|---|---|---|---|
| 1 | dungNoi | pho dem | hoc-sinh-1, ban-than | bien-bao | 03:00 | Cậu học sinh vẫy tay chào tấm biển báo trên phố |
| 2 | canMat | pho dem | hoc-sinh-1 | - | | Mắt thâm quầng |
| 3 | canVat | - | - | to-lich, +may-dem | NGÀY 11 | Lịch lật |
| 3 | conSo | - | - | - | 264 GIỜ; = 11 NGÀY | Con số |

### Cảnh 9: Trong phòng

| Câu | Khung | Bối cảnh | Vai | Đạo cụ | Chữ trên hình | Diễn tả |
|---|---|---|---|---|---|---|
| 4 | dungNoi | phong-ngu ngay | ban | - | | Bạn nói 'không sao' |
`;
const [ch] = docBangCanh(BANG);
const ma = sinhKhung(ch, CAU, {ma: 'wi777', chuong: 2, dm});

test('khung cảnh: mỗi dòng bảng thành một nhịp, neo khớp đúng một câu của chương', () => {
  const neo = [...ma.matchAll(/^  (?:dungNoi|canMat|canVat|conSo)\(\{neo: '((?:[^'\\]|\\.)*)'/gm)].map((m) => m[1].replaceAll("\\'", "'"));
  assert.equal(neo.length, 5);
  neo.forEach((n, i) => assert.equal(CAU.filter((c) => c.startsWith(n)).length, 1, `neo ${i + 1}: ${n}`));
  assert.equal(neo[0], 'Ba giờ sáng, một cậu học sinh nhìn');
  assert.equal(neo[1], 'Ba giờ sáng, một cậu học sinh khác');
});

test('khung cảnh: nhịp thứ hai của cùng một câu có lech, tên nhịp tối đa bốn từ', () => {
  assert.match(ma, /conSo\(\{neo: 'Và cậu sẽ còn', lech: \d+(\.\d)?, ten: 'con số', so: '264 GIỜ', nhan: '= 11 NGÀY'/);
  assert.match(ma, /ten: 'cậu học sinh vẫy'/);
});

test('khung cảnh: có dấu cảnh, dàn cảnh, dấu CHUA_DIEN, danh sách cảnh và nhập sẵn đạo cụ', () => {
  assert.match(ma, /\/\/ @@canh 8\nconst DAN8: DanCanh = \{nen: 'pho', gio: 'dem', y: 866, s: 1\.2,/);
  assert.match(ma, /hocSinh1: \{vai: 'hoc-sinh-1', x: \d+, nhin: 1\}, banThan: \{vai: 'ban-than', x: \d+, nhin: -1\}/);
  assert.match(ma, /const DAN9: DanCanh = \{nen: 'phong-ngu', y: 1010,/);
  assert.equal(ma.match(/\/\* CHUA_DIEN \*\//g).length, 4);
  assert.match(ma, /import \{BienBao\} from '..\/..\/hinh\/do\/do-pho';/);
  assert.match(ma, /import \{ToLich\} from '..\/..\/hinh\/do\/do-so-lieu';/);
  assert.match(ma, /cần vẽ mới: may-dem/);
  assert.match(ma, /export const CHUONG2: DinhNghiaCanh\[\] = \[\n  \{id: 8, ten: 'Phố đêm', neo: 'Ba giờ sáng, một cậu học sinh nhìn', C: Canh8\},\n  \{id: 9, ten: 'Trong phòng', neo: 'Cậu nói \\'không sao\\'', C: Canh9\},/);
});

test('khung cảnh: mã sinh ra qua được kiểm kiểu', () => {
  const thuMuc = path.join(ROOT, 'src/tap/_thu-khung');
  fs.mkdirSync(thuMuc, {recursive: true});
  try {
    fs.writeFileSync(path.join(thuMuc, 'chuong-2.tsx'), ma);
    execFileSync('npx', ['tsc', '--noEmit'], {cwd: ROOT, encoding: 'utf8', stdio: 'pipe'});
  } catch (e) {
    assert.fail(`tsc báo lỗi:\n${e.stdout ?? e.message}`);
  } finally {
    fs.rmSync(thuMuc, {recursive: true, force: true});
  }
});

test('khung cảnh: so với mã đã có, báo câu chưa có nhịp và neo không còn câu', () => {
  assert.deepEqual(soVoiMa(CAU, ma), {cauChuaCoNhip: [], neoMoCoi: []});
  const moi = [...CAU.slice(0, 2), 'Một câu mới thêm vào.', ...CAU.slice(3)];
  assert.deepEqual(soVoiMa(moi, ma), {cauChuaCoNhip: [3], neoMoCoi: ['Và cậu sẽ còn']});
});

test('khung cảnh: hai câu giống hệt nhau thì báo lỗi nêu câu', () => {
  assert.throws(() => sinhKhung(ch, ['Lặp lại.', 'Lặp lại.', 'Ba.', 'Bốn.'], {ma: 'wi777', chuong: 2, dm}), /câu 1.*giống hệt/);
});

test('khung cảnh: giờ, bố cục, chỗ đặt chân và cỡ người lấy theo dữ liệu địa điểm', () => {
  const gia = {vai: ['ban'], do: [], boiCanh: [
    {ten: 'pho', gio: ['ngay', 'dem', 'hoang-hon'], boCuc: ['thuong', 'rong'], chan: [{y: 866, s: 1.2}]},
    {ten: 'thang', gio: ['ngay', 'dem'], boCuc: ['thuong'], chan: [{y: 1010, s: 1.4}]},
  ]};
  const sinh = (o) => {
    const [c] = docBangCanh(`## Chương 1\n\n### Cảnh 1: Thử\n\n| 1 | dungNoi | ${o} | ban | - | | Đứng |\n`);
    return sinhKhung(c, ['Một câu.'], {ma: 'wi777', chuong: 1, dm: gia}).match(/const DAN1: DanCanh = .*/)[0];
  };
  const pho = sinh('pho hoang-hon rong');
  for (const doan of ["gio: 'hoang-hon'", "boCuc: 'rong'", 'y: 866', 's: 1.2']) assert.ok(pho.includes(doan), `thiếu ${doan}: ${pho}`);
  for (const o of ['thang', 'thang ngay']) {
    const thang = sinh(o);
    assert.match(thang, /\{nen: 'thang', y: 1010, nguoi:/);
    assert.doesNotMatch(thang, /gio:|boCuc:|\bs: /);
  }
});

test('khung cảnh: bố cục rộng có đúng một người thì đứng ở mauRong của địa điểm', () => {
  const noi = (ten, them) => ({ten, gio: ['ngay'], boCuc: ['thuong', 'rong'], chan: [{y: 1010, s: 1.4}], ...them});
  const gia = {vai: ['ban', 'me'], do: [], boiCanh: [noi('co', {mauRong: {x: 560}}), noi('khong')]};
  const x = (o, vai = 'ban') => {
    const [c] = docBangCanh(`## Chương 1\n\n### Cảnh 1: Thử\n\n| 1 | dungNoi | ${o} | ${vai} | - | | Đứng |\n`);
    return [...sinhKhung(c, ['Một câu.'], {ma: 'wi777', chuong: 1, dm: gia}).match(/const DAN1: DanCanh = .*/)[0].matchAll(/x: (\d+)/g)].map((m) => Number(m[1]));
  };
  assert.deepEqual(x('co ngay rong'), [560]);
  assert.deepEqual(x('co ngay'), [960]);
  assert.deepEqual(x('khong ngay rong'), [960]);
  assert.deepEqual(x('co ngay rong', 'ban, me'), [520, 1400]);
});
