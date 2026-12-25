import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {docDanhMuc, docDo, tenHopLe, veDanhMuc} from '../lib/danh-muc.mjs';
import {ROOT} from '../lib/paths.mjs';

const dm = docDanhMuc(ROOT);

test('danh mục: đọc đủ vai, bối cảnh, đạo cụ từ mã', () => {
  assert.equal(dm.vai.length, 12);
  assert.ok(dm.vai.includes('hoc-sinh-1') && !dm.vai.includes('randy'));
  assert.deepEqual(dm.boiCanh.map((b) => b.ten), ['bac-them', 'lop-hoc', 'tron', 'phong-ngu', 'van-phong', 'pho', 'phong-kham']);
  assert.match(dm.boiCanh.find((b) => b.ten === 'pho').chan, /866/);
  assert.ok(dm.do.length >= 34);
  const kim = dm.do.find((d) => d.ten === 'kim-do');
  assert.equal(kim.thanhPhan, 'KimDo');
  assert.deepEqual(kim.thamSo, ['muc', 'giaTri', 'nhan1', 'nhan2']);
  assert.match(kim.goc, /tâm mặt đồng hồ đo/);
  assert.deepEqual(dm.do.find((d) => d.ten === 'thanh-tien-do').thamSo, ['so', 'tong', 'nhan', 'donVi']);
  assert.equal(kim.tep, 'src/hinh/do/do-so-lieu.tsx');
  assert.deepEqual(dm.dangTay, ['buong', 'chong-hong', 'gio', 'chi', 'khoanh', 'om-dau']);
  assert.deepEqual(dm.khuon, ['dungNoi', 'canMat', 'canVat', 'conSo']);
  assert.ok(dm.phu.includes('doiDang') && dm.phu.includes('Dv'));
});

test('danh mục: mảnh che người ghi rõ đặt trước hay sau người', () => {
  assert.deepEqual(dm.manh.map((m) => [m.ten, m.truocSau]), [['GiuongSau', 'sau'], ['Chan', 'truoc'], ['BanLam', 'truoc'], ['Quay', 'truoc']]);
});

test('danh mục: tên hợp lệ gồm vai, bối cảnh và đạo cụ', () => {
  const ten = tenHopLe(dm);
  for (const t of ['hoc-sinh-1', 'phong-ngu', 'to-lich', 'ban-do', 'song-dang']) assert.ok(ten.has(t), t);
  for (const t of ['ban-do-my', 'song-buon-ngu', 'randy']) assert.ok(!ten.has(t), t);
  assert.ok(!ten.has('may-pha-ca-phe'));
});

test('danh mục: đạo cụ thiếu dòng chú thích về gốc thì báo lỗi nêu tên', () => {
  const ds = "const DS = {\n  'mon-a': MonA,\n};";
  const co = "// Gốc: giữa đáy. Cao 10.\nexport const MonA: React.FC<DoProps & {muc?: number}> = ({x}) => null;";
  assert.deepEqual(docDo(ds, {'a.tsx': co}), [{ten: 'mon-a', thanhPhan: 'MonA', thamSo: ['muc'], goc: 'Gốc: giữa đáy. Cao 10.', tep: 'a.tsx'}]);
  assert.throws(() => docDo(ds, {'a.tsx': co.replace('// Gốc: giữa đáy. Cao 10.\n', '')}), /MonA.*Gốc/);
  assert.throws(() => docDo(ds, {'a.tsx': '// không có gì'}), /MonA/);
});

test('danh mục: tệp references/danh-muc.md khớp với mã và không quá 250 dòng', () => {
  const tep = path.join(ROOT, 'references/danh-muc.md');
  const moi = veDanhMuc(dm);
  assert.ok(moi.split('\n').length <= 250, `${moi.split('\n').length} dòng`);
  assert.equal(fs.existsSync(tep) ? fs.readFileSync(tep, 'utf8') : '', moi, 'Danh mục cũ so với mã: chạy "npm run danh-muc" rồi commit references/danh-muc.md');
});

test('kho hình không còn chữ của một câu chuyện cụ thể', () => {
  const CAM = ['không ngủ', 'buồn ngủ', 'nồng độ cồn', 'san diego', '1963', 'randy', 'nước mỹ'];
  const thuMuc = ['src/hinh', 'src/bang'];
  for (const d of thuMuc) for (const f of fs.readdirSync(path.join(ROOT, d), {recursive: true}).filter((x) => /\.tsx?$/.test(x))) {
    const text = fs.readFileSync(path.join(ROOT, d, f), 'utf8').toLowerCase();
    for (const c of CAM) assert.ok(!text.includes(c), `${d}/${f} còn chữ "${c}"`);
  }
});
