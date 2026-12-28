import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {mauChuCua} from '../../src/hinh/canh/dia-diem.ts';
import {docDanhMuc, docDo, tenHopLe, veDanhMuc} from '../lib/danh-muc.mjs';
import {ROOT} from '../lib/paths.mjs';
import {tiengCoSan} from '../lib/tieng.mjs';

const dm = docDanhMuc(ROOT, tiengCoSan(ROOT));

test('danh mục: đọc đủ vai, bối cảnh, đạo cụ từ mã', () => {
  assert.equal(dm.vai.length, 14);
  for (const v of ['phuc-vu', 'ba-lao']) assert.ok(dm.vai.includes(v), v);
  assert.ok(dm.ao.includes('tapDe'));
  assert.ok(dm.vai.includes('hoc-sinh-1') && !dm.vai.includes('randy'));
  assert.deepEqual(dm.boiCanh.map((b) => [b.ten, b.goi]), [['tron', 'chung'], ['phong-ngu', 'nha'], ['phong-khach', 'nha'], ['van-phong', 'van-phong'],
    ['lop-hoc', 'truong-hoc'], ['phong-kham', 'phong-kham'], ['pho', 'pho'], ['cong-vien', 'cong-vien'], ['quan-nuoc', 'quan-nuoc']]);
  const canh = (ten) => dm.boiCanh.find((b) => b.ten === ten);
  assert.deepEqual(canh('pho').chan, [{y: 866, s: 1.2, ta: 'vỉa hè'}, {y: 1010, s: 1.4, ta: 'lòng đường'}]);
  assert.deepEqual(canh('lop-hoc').chu.thuong, {x: [620, 1480], y: [60, 640], ta: 'tường giữa'});
  for (const b of dm.boiCanh) {
    assert.ok(b.gio.length && b.boCuc.length, `${b.ten}: thiếu gio hoặc boCuc`);
    if (b.ten !== 'tron') for (const bc of b.boCuc) assert.ok(b.chu[bc], `${b.ten}: thiếu vùng chữ cho bố cục ${bc}`);
  }
  assert.equal(canh('phong-ngu').chanTa, '1010; sau giường 1000');
  assert.equal(canh('pho').chanTa, 'vỉa hè 866 với cỡ 1,2; lòng đường 1010 với cỡ 1,4');
  assert.equal(canh('tron').chanTa, 'tùy cảnh');
  assert.ok(dm.do.length >= 34);
  const kim = dm.do.find((d) => d.ten === 'kim-do');
  assert.equal(kim.thanhPhan, 'KimDo');
  assert.deepEqual(kim.thamSo, ['muc', 'giaTri', 'nhan1', 'nhan2']);
  assert.match(kim.goc, /tâm mặt đồng hồ đo/);
  assert.deepEqual(dm.do.find((d) => d.ten === 'thanh-tien-do').thamSo, ['so', 'tong', 'nhan', 'donVi']);
  assert.equal(kim.tep, 'src/hinh/do/do-so-lieu.tsx');
  assert.equal(kim.nhom, 'so-lieu');
  assert.deepEqual(dm.dangTay, ['buong', 'chong-hong', 'gio', 'chi', 'khoanh', 'om-dau']);
  assert.deepEqual(dm.khuon, ['dungNoi', 'canMat', 'canVat', 'conSo']);
  assert.ok(dm.phu.includes('doiDang') && dm.phu.includes('Dv'));
});

test('danh mục: mảnh che người ghi rõ đặt trước hay sau người', () => {
  assert.deepEqual(dm.manh.map((m) => [m.ten, m.truocSau]), [['GiuongSau', 'sau'], ['Sofa', 'truoc'], ['Chan', 'truoc'], ['BanLam', 'truoc'], ['Quay', 'truoc'], ['BanQuan', 'truoc']]);
  assert.equal(dm.manh.find((m) => m.ten === 'Chan').goi, 'nha');
  assert.equal(dm.manh.find((m) => m.ten === 'Quay').goi, 'phong-kham');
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
  assert.deepEqual(docDo(ds, {'a.tsx': co}), [{ten: 'mon-a', thanhPhan: 'MonA', thamSo: ['muc'], goc: 'Gốc: giữa đáy. Cao 10.', tep: 'a.tsx', nhom: null}]);
  assert.throws(() => docDo(ds, {'a.tsx': co.replace('// Gốc: giữa đáy. Cao 10.\n', '')}), /MonA.*Gốc/);
  assert.throws(() => docDo(ds, {'a.tsx': '// không có gì'}), /MonA/);
});

test('danh mục: mỗi tệp sinh ra không quá 250 dòng', () => {
  for (const [ten, nd] of Object.entries(veDanhMuc(dm))) assert.ok(nd.split('\n').length <= 250, `${ten}: ${nd.split('\n').length} dòng`);
});

test('danh mục: mục lục chứa mọi tên vai, địa điểm, đạo cụ, tiếng và không chứa gốc tọa độ', () => {
  const mucLuc = veDanhMuc(dm)['danh-muc.md'];
  const ten = [...dm.vai, ...dm.boiCanh.map((b) => b.ten), ...dm.do.map((d) => d.ten), ...dm.tieng.map((t) => t.ten), ...dm.manh.map((m) => m.ten)];
  for (const t of ten) assert.ok(mucLuc.includes(`\`${t}\``), `mục lục thiếu ${t}`);
  assert.doesNotMatch(mucLuc, /Gốc:/);
});

test('danh mục: nhóm chung và gói nào có đạo cụ hay địa điểm thì có một tệp', () => {
  const mong = ['danh-muc.md', ...[...dm.nhomChung, ...dm.goi.map((g) => g.ten)]
    .filter((n) => dm.do.some((d) => d.nhom === n) || dm.boiCanh.some((b) => b.goi === n))
    .map((n) => `danh-muc/${n}.md`)];
  assert.deepEqual(Object.keys(veDanhMuc(dm)), mong);
});

test('danh mục: tệp trên đĩa khớp từng byte với mã, references/danh-muc/ không có tệp thừa', () => {
  const kq = veDanhMuc(dm);
  const nhac = 'Danh mục cũ so với mã: chạy "npm run danh-muc" rồi commit references/danh-muc.md và references/danh-muc/';
  for (const [ten, nd] of Object.entries(kq)) {
    const tep = path.join(ROOT, 'references', ten);
    assert.equal(fs.existsSync(tep) ? fs.readFileSync(tep, 'utf8') : '', nd, `${ten}: ${nhac}`);
  }
  const trenDia = fs.readdirSync(path.join(ROOT, 'references/danh-muc')).map((t) => `danh-muc/${t}`);
  assert.deepEqual(trenDia.filter((t) => !(t in kq)), [], nhac);
});

test('kho hình không còn chữ của một câu chuyện cụ thể', () => {
  const CAM = ['không ngủ', 'buồn ngủ', 'nồng độ cồn', 'san diego', '1963', 'randy', 'nước mỹ', 'thức trắng', 'kỷ lục thế giới', 'ngày thứ bảy', '168 giờ'];
  const thuMuc = ['src/hinh', 'src/bang'];
  for (const d of thuMuc) for (const f of fs.readdirSync(path.join(ROOT, d), {recursive: true}).filter((x) => /\.tsx?$/.test(x))) {
    const text = fs.readFileSync(path.join(ROOT, d, f), 'utf8').toLowerCase();
    for (const c of CAM) assert.ok(!text.includes(c), `${d}/${f} còn chữ "${c}"`);
  }
});

test('danh mục hai lớp: nhóm chung, gói địa điểm có thời đại, mỗi đạo cụ thuộc một nhóm', () => {
  assert.deepEqual(dm.nhomChung, ['ky-hieu', 'so-lieu', 'thoi-gian', 'co-the', 'minh-hoa']);
  assert.deepEqual(dm.goi.map((g) => g.ten), ['nha', 'van-phong', 'truong-hoc', 'phong-kham', 'pho', 'cong-vien', 'quan-nuoc']);
  assert.ok(dm.goi.every((g) => g.thoiDai === 'hien-dai'));
  const nhom = (ten) => dm.do.find((d) => d.ten === ten).nhom;
  assert.deepEqual(['kim-do', 'coc-ca-phe', 'nao', 'bien-cam', 'goi', 'xe-hoi', 'den-roi'].map(nhom),
    ['so-lieu', 'quan-nuoc', 'co-the', 'ky-hieu', 'nha', 'pho', 'minh-hoa']);
  const hopLe = new Set([...dm.nhomChung, ...dm.goi.map((g) => g.ten)]);
  for (const d of dm.do) assert.ok(hopLe.has(d.nhom), `${d.ten}: nhóm ${d.nhom}`);
  const md = veDanhMuc(dm)['danh-muc.md'];
  assert.match(md, /^## Dùng chung$/m);
  assert.match(md, /^### quan-nuoc \(hien-dai\)$/m);
  assert.doesNotMatch(md, /bac-them/);
  assert.match(veDanhMuc({...dm, tieng: []})['danh-muc.md'], /^- Tiếng: chưa có\./m);
  const coTieng = veDanhMuc(docDanhMuc(ROOT, ['ting', 'nen-pho', 'nen-la']))['danh-muc.md'];
  assert.match(coTieng, /^- Tiếng: `ting`, `nen-la`\./m);
  assert.match(coTieng, /^- Tiếng nền: `nen-pho`\.$/m);
  assert.ok(md.indexOf('### nha') < md.indexOf('`goi`'), 'đạo cụ của gói nằm dưới tiêu đề gói');
});

test('màu chữ của địa điểm lấy từ dữ liệu; tên lạ thì ném lỗi nêu tên', () => {
  assert.equal(mauChuCua('pho', 'ngay'), 'muc');
  assert.equal(mauChuCua('pho', 'hoang-hon'), 'muc');
  assert.equal(mauChuCua('pho', 'dem'), 'trang');
  assert.throws(() => mauChuCua('khong-co', 'ngay'), /khong-co/);
});

test('danh mục: tệp đạo cụ có tên không phải nhóm hay gói nào thì báo lỗi nêu tên tệp; địa điểm khai gói lạ cũng vậy', async () => {
  const os = await import('node:os');
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'danh-muc-'));
  try {
    fs.cpSync(path.join(ROOT, 'src'), path.join(tam, 'src'), {recursive: true});
    fs.renameSync(path.join(tam, 'src/hinh/do/do-pho.tsx'), path.join(tam, 'src/hinh/do/do-linh-tinh.tsx'));
    assert.throws(() => docDanhMuc(tam), /do-linh-tinh\.tsx/);
    fs.renameSync(path.join(tam, 'src/hinh/do/do-linh-tinh.tsx'), path.join(tam, 'src/hinh/do/do-pho.tsx'));
    // Bản chép riêng cho dia-diem.ts: require đã nhớ tệp đọc ở thư mục trên.
    const tam2 = path.join(tam, 'goi-la');
    fs.cpSync(path.join(ROOT, 'src'), path.join(tam2, 'src'), {recursive: true});
    const dd = path.join(tam2, 'src/hinh/canh/dia-diem.ts');
    const cu = fs.readFileSync(dd, 'utf8'), moi = cu.replace("goi: 'pho'", "goi: 'khong-co'");
    assert.notEqual(moi, cu);
    fs.writeFileSync(dd, moi);
    assert.throws(() => docDanhMuc(tam2), /pho.*khong-co/);
  } finally { fs.rmSync(tam, {recursive: true, force: true}); }
});

test('gói truong-hoc: lớp học có ngày và đêm, có bảng đen và bàn học', () => {
  const nhom = (ten) => dm.do.find((d) => d.ten === ten)?.nhom;
  assert.deepEqual(['bang-den', 'ban-hoc'].map(nhom), ['truong-hoc', 'truong-hoc']);
  assert.deepEqual(dm.do.find((d) => d.ten === 'bang-den').thamSo, ['chu']);
  assert.match(veDanhMuc(dm)['danh-muc/truong-hoc.md'], /^\| `lop-hoc` \|.*\| 1010, cỡ 1,4 \|/m);
  const doc = (tep) => fs.readFileSync(path.join(ROOT, tep), 'utf8');
  assert.doesNotMatch(doc('src/hinh/canh/ds-canh.tsx'), /Chỉ ban ngày|chỉ có ban ngày/);
  assert.doesNotMatch(doc('src/hoat-hinh/khuon.tsx'), /lop-hoc/);
  assert.match(doc('src/hinh/canh/LopHoc.tsx'), /dem:/);
  assert.doesNotMatch(doc('src/hinh/canh/LopHoc.tsx'), /chuyển từ|lesson\(\)/i);
});

test('gói nha, cong-vien, quan-nuoc: mỗi gói có bối cảnh riêng, mảnh che và đạo cụ đúng gói', () => {
  const goi = (ten) => dm.boiCanh.find((b) => b.ten === ten)?.goi;
  assert.deepEqual(['phong-khach', 'cong-vien', 'quan-nuoc'].map(goi), ['nha', 'cong-vien', 'quan-nuoc']);
  for (const [ten, trang] of [['phong-khach', 'nha'], ['cong-vien', 'cong-vien'], ['quan-nuoc', 'quan-nuoc']]) {
    assert.match(veDanhMuc(dm)[`danh-muc/${trang}.md`], new RegExp(`^\\| \`${ten}\` \\|.*thuong: `, 'm'), ten);
  }
  const manh = (ten) => dm.manh.find((m) => m.ten === ten);
  assert.deepEqual([manh('Sofa').goi, manh('Sofa').truocSau], ['nha', 'truoc']);
  assert.deepEqual([manh('BanQuan').goi, manh('BanQuan').truocSau], ['quan-nuoc', 'truoc']);
  const d = (ten) => dm.do.find((x) => x.ten === ten);
  assert.equal(d('ghe-da').nhom, 'cong-vien');
  assert.deepEqual([d('cay').nhom, d('cay').thamSo], ['cong-vien', ['lac']]);
  assert.ok(dm.goi.every((g) => dm.boiCanh.some((b) => b.goi === g.ten)), 'gói nào cũng có ít nhất một bối cảnh');
});

test('đạo cụ ký hiệu và đồ của văn phòng, phòng khám, phố: đúng nhóm, đúng tham số; gói nào cũng có đạo cụ', () => {
  const d = (ten) => dm.do.find((x) => x.ten === ten) ?? {};
  const mong = {
    'mui-ten': ['ky-hieu', ['dai', 'mau', 've']], 'dau-hoi': ['ky-hieu', ['mau', 'nay']], 'dau-tich': ['ky-hieu', ['kieu', 've']],
    'may-tinh': ['van-phong', ['bat', 'man']], 'tap-ho-so': ['van-phong', ['cao']],
    'ong-nghe': ['phong-kham', []], 'lo-thuoc': ['phong-kham', ['chu']], 'den-giao-thong': ['pho', ['den']],
  };
  for (const [ten, [nhom, thamSo]] of Object.entries(mong)) assert.deepEqual([d(ten).nhom, d(ten).thamSo], [nhom, thamSo], ten);
  for (const g of dm.goi) assert.ok(dm.do.some((x) => x.nhom === g.ten), `gói ${g.ten} chưa có đạo cụ`);
  for (const n of dm.nhomChung) assert.ok(dm.do.some((x) => x.nhom === n), `nhóm ${n} chưa có đạo cụ`);
  assert.doesNotMatch(Object.values(veDanhMuc(dm)).join('\n'), /Đạo cụ: chưa có|Chưa có đạo cụ|Địa điểm: chưa có/);
});

test('mảnh che có ngày và đêm thì cách dùng trong danh mục phải nêu gio; sổ tay viết cảnh nhắc đủ mọi bối cảnh', () => {
  for (const ten of ['Sofa', 'BanQuan', 'BanLam', 'Quay', 'GiuongSau', 'Chan']) assert.match(dm.manh.find((m) => m.ten === ten).cach, /gio=…/, ten);
  const soTay = fs.readFileSync(path.join(ROOT, 'references/viet-canh.md'), 'utf8');
  for (const b of dm.boiCanh.filter((x) => x.goi !== 'chung')) assert.ok(soTay.includes(`\`${b.ten}\``), `viet-canh.md thiếu ${b.ten}`);
});

test('kiểu giờ chỉ khai ở gio.ts: không tệp nào khác trong src còn khai kiểu hai giá trị', () => {
  const src = path.join(ROOT, 'src');
  const conLai = fs.readdirSync(src, {recursive: true})
    .filter((f) => /\.tsx?$/.test(f) && f !== path.join('hinh', 'canh', 'gio.ts'))
    .filter((f) => /'ngay'\s*\|\s*'dem'/.test(fs.readFileSync(path.join(src, f), 'utf8')));
  assert.deepEqual(conLai, []);
});
