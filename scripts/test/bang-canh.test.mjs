import assert from 'node:assert/strict';
import {test} from 'node:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {docBangCanh, soatBangCanh, tachDoan} from '../lib/bang-canh.mjs';

const DM = {vai: ['ban', 'hoc-sinh-1'], boiCanh: [{ten: 'pho', gio: ['ngay', 'dem'], boCuc: ['thuong']}, {ten: 'phong-ngu', gio: ['ngay', 'dem'], boCuc: ['thuong']}], do: [{ten: 'to-lich'}, {ten: 'goi'}]};
const DAU = '| Câu | Khung | Bối cảnh | Vai | Đạo cụ | Chữ trên hình | Diễn tả |\n|---|---|---|---|---|---|---|\n';
const bang = (...dong) => `# Bảng cảnh\n\n## Chương 1\n\n### Cảnh 1: Phố đêm\n\n${DAU}${dong.join('\n')}\n`;
const D1 = '| 1 | dungNoi | pho dem | hoc-sinh-1 | - | 03:00 | Cậu học sinh vẫy biển báo |';
const D2 = '| 2–3 | canVat | - | - | to-lich | NGÀY 11 | Lịch lật |';
const soat = (text, soCau = {1: 3}) => soatBangCanh(docBangCanh(text), DM, soCau);

test('bảng cảnh: đọc từng dòng thành cảnh, câu, khung, bối cảnh, vai, đạo cụ', () => {
  const [c] = docBangCanh(bang(D1, D2));
  assert.equal(c.chuong, 1);
  assert.deepEqual(c.dong[0], {canh: 1, tenCanh: 'Phố đêm', cau: [1, 1], khung: 'dungNoi', boiCanh: 'pho', gio: 'dem', boCuc: null, thua: [], vai: ['hoc-sinh-1'], do: [],
    chu: '03:00', dienTa: 'Cậu học sinh vẫy biển báo', soDong: 9});
  assert.deepEqual(c.dong[1].cau, [2, 3]);
  assert.deepEqual([c.dong[1].boiCanh, c.dong[1].do], [null, ['to-lich']]);
});

test('bảng cảnh hợp lệ: không lỗi, không món cần vẽ', () => {
  assert.deepEqual(soat(bang(D1, D2)), {loi: [], canhBao: [], canVe: []});
});

test('bảng cảnh: một câu được chia thành hai dòng liền nhau là hợp lệ', () => {
  assert.deepEqual(soat(bang(D1, '| 1 | canMat | pho dem | hoc-sinh-1 | - | | Cận mặt |', D2)).loi, []);
});

test('bảng cảnh: tên lạ không có dấu + là lỗi nêu số dòng, và mọi lỗi được gom đủ', () => {
  const kq = soat(bang('| 1 | dungNoi | sa-mac | hoc-sinh-1, ong-vua | may-pha | | x |', D2));
  assert.equal(kq.loi.length, 3);
  assert.match(kq.loi[0], /dòng 9.*sa-mac/);
  assert.match(kq.loi[1], /dòng 9.*ong-vua/);
  assert.match(kq.loi[2], /dòng 9.*may-pha/);
});

test('bảng cảnh: tên có dấu + vào danh sách cần vẽ, không phải lỗi', () => {
  const kq = soat(bang('| 1 | dungNoi | +sa-mac | hoc-sinh-1, +ong-vua | +may-pha, +may-pha | | x |', D2));
  assert.deepEqual(kq.loi, []);
  assert.deepEqual(kq.canVe, ['bối cảnh sa-mac', 'vai ong-vua', 'đạo cụ may-pha']);
});

test('bảng cảnh: tên có dấu + mà danh mục đã có thì nhắc bỏ dấu', () => {
  assert.match(soat(bang(D1, '| 2–3 | canVat | - | - | +goi | | x |')).canhBao[0], /dòng 10.*goi.*đã có/);
});

test('bảng cảnh: câu bị bỏ sót, câu đi lùi, câu vượt số câu của chương đều là lỗi', () => {
  assert.match(soat(bang(D1, '| 3 | canVat | - | - | goi | | x |')).loi[0], /câu 2 .*không có dòng nào/);
  assert.match(soat(bang(D2.replace('2–3', '1–3'), D1)).loi[0], /dòng 10.*lùi/);
  assert.match(soat(bang(D1, D2), {1: 2}).loi[0], /dòng 10.*câu 3.*chỉ có 2 câu/);
  assert.match(soat(bang(D1), {1: 3}).loi[0], /câu 2, 3 .*không có dòng nào/);
});

test('bảng cảnh: khung lạ, thiếu bối cảnh, giờ lạ, cận mặt không có vai đều là lỗi', () => {
  assert.match(soat(bang('| 1 | toanCanh | pho | hoc-sinh-1 | - | | x |', D2)).loi[0], /dòng 9.*toanCanh/);
  assert.match(soat(bang('| 1 | dungNoi | - | hoc-sinh-1 | - | | x |', D2)).loi[0], /dòng 9.*bối cảnh/);
  assert.match(soat(bang('| 1 | dungNoi | pho toi | hoc-sinh-1 | - | | x |', D2)).loi[0], /dòng 9.*toi/);
  assert.match(soat(bang('| 1 | canMat | pho | - | - | | x |', D2)).loi[0], /dòng 9.*vai/);
});

test('bảng cảnh: dòng sai số cột và dòng đứng trước tiêu đề cảnh là lỗi', () => {
  assert.match(soat(bang('| 1 | dungNoi | pho | hoc-sinh-1 | x |', D2.replace('2–3', '1–3'))).loi[0], /dòng 9.*7 cột/);
  assert.match(soat(`## Chương 1\n\n${DAU}${D1}\n`, {1: 1}).loi[0], /dòng 5.*### Cảnh/);
});

test('bảng cảnh: ba dòng đứng nói liền nhau trong một cảnh thì cảnh báo', () => {
  const kq = soat(bang(D1, D1, D1, D2));
  assert.deepEqual(kq.loi, []);
  assert.match(kq.canhBao[0], /dòng 9–11.*ba/);
});

test('bảng cảnh: chương có lời mà bảng chưa có dòng nào thì báo rõ', () => {
  assert.match(soatBangCanh(docBangCanh('# Bảng cảnh\n\n## Chương 1\n'), DM, {1: 2}).loi[0], /chương 1.*chưa có dòng nào/);
  assert.match(soatBangCanh(docBangCanh('# Bảng cảnh\n'), DM, {1: 2}).loi[0], /chương 1.*chưa có dòng nào/);
});

test('tách đoạn và câu của một chương như lệnh lấy mốc', () => {
  assert.deepEqual(tachDoan('Một câu. Hai câu!\nBa câu?\n\nĐoạn hai.'), [['Một câu.', 'Hai câu!', 'Ba câu?'], ['Đoạn hai.']]);
});

// Tập mẫu tối thiểu, dựng trong thư mục tạm: ba câu, một cảnh, chỉ dùng tên có trong danh mục thật của kho.
test('bảng cảnh của một tập mẫu khớp danh mục thật và phủ đủ câu của chương', async (t) => {
  const {soatTap} = await import('../soat-bang-canh.mjs');
  const goc = fs.mkdtempSync(path.join(os.tmpdir(), 'tap-mau-'));
  t.after(() => fs.rmSync(goc, {recursive: true, force: true}));
  fs.cpSync(path.join(import.meta.dirname, '../../src'), path.join(goc, 'src'), {recursive: true});
  const dir = path.join(goc, 'episodes/wi999-tap-mau');
  fs.mkdirSync(path.join(dir, 'script'), {recursive: true});
  fs.writeFileSync(path.join(dir, 'episode.json'), '{"ma": "wi999", "chapters": [{"n": 1}, {"n": 2}]}');
  fs.writeFileSync(path.join(dir, 'script/ch01.tts.txt'), 'Ba giờ sáng, bạn vẫn thức. Mắt bạn nặng dần.\n\nĐồng hồ vẫn chạy.\n');
  fs.writeFileSync(path.join(dir, 'bang-canh.md'), `# Bảng cảnh\n\n## Chương 1\n\n### Cảnh 1: Phòng ngủ\n\n${DAU}${[
    '| 1 | dungNoi | phong-ngu dem | ban | dong-ho-bao-thuc | 03:00 | Bạn ngồi nhìn đồng hồ |',
    '| 2 | canMat | phong-ngu dem | ban | - | | Mí mắt sụp dần |',
    '| 3 | canVat | - | - | dong-ho-treo | | Kim đồng hồ quay |',
  ].join('\n')}\n`);
  const kq = soatTap('wi999', goc);
  assert.deepEqual(kq.loi, []);
  assert.deepEqual(kq.canVe, []);
  // chương 2 chưa có lời thì không tính
  assert.deepEqual(Object.keys(kq.cau), ['1']);
  assert.equal(kq.cau[1].length, 3);
  assert.equal(kq.bang[0].dong.length, 3);
  // mốc tiếng chưa có trong public/sfx thì thành lỗi ngay ở bước duyệt; tiếng đã có thì không
  const loi0 = fs.readFileSync(path.join(dir, 'script/ch01.tts.txt'), 'utf8');
  fs.mkdirSync(path.join(goc, 'public/sfx/ting'), {recursive: true});
  fs.writeFileSync(path.join(goc, 'public/sfx/ting/ting.mp3'), 'x');
  fs.writeFileSync(path.join(dir, 'script/ch01.tts.txt'), loi0.replace('Mắt bạn', '[ting] [tieng-la 0.5] Mắt bạn'));
  const loiTieng = soatTap('wi999', goc).loi;
  assert.equal(loiTieng.length, 1);
  assert.match(loiTieng[0], /tiếng "tieng-la" chưa có trong public\/sfx/);
  fs.writeFileSync(path.join(dir, 'script/ch01.tts.txt'), loi0);
  // sfx-moc.json hỏng thì thành một lỗi nêu tên tệp, không ném lỗi JSON trần
  fs.writeFileSync(path.join(dir, 'sfx-moc.json'), '{hỏng');
  assert.match(soatTap('wi999', goc).loi.join('\n'), /sfx-moc\.json/);
  fs.rmSync(path.join(dir, 'sfx-moc.json'));
  // tên của kho hình cũ không còn trong danh mục thì thành lỗi nêu đúng tên, không ném lỗi lạ
  const cu = path.join(dir, 'bang-canh.md'), goc0 = fs.readFileSync(cu, 'utf8');
  fs.appendFileSync(cu, '| 3 | dungNoi | bac-them | randy | ban-do-my, song-buon-ngu | | x |\n');
  const loiCu = soatTap('wi999', goc).loi.join('\n');
  for (const ten of ['bac-them', 'randy', 'ban-do-my', 'song-buon-ngu']) assert.match(loiCu, new RegExp(ten));
  fs.writeFileSync(cu, goc0);
  // tên không có trong danh mục thật thì thành lỗi
  fs.appendFileSync(path.join(dir, 'bang-canh.md'), '| 3 | canVat | - | - | may-khong-co | | x |\n');
  assert.match(soatTap('wi999', goc).loi.join('\n'), /may-khong-co/);
});

test('tách câu: mốc tiếng động trong lời không làm lệch số câu', () => {
  assert.deepEqual(tachDoan('Câu một. [ting 0.5] Câu hai.\n\n[bup] Câu ba.'), [['Câu một.', 'Câu hai.'], ['Câu ba.']]);
});

test('bảng cảnh: ô chữ ghi "-" là không có chữ, không phải chữ gạch ngang', () => {
  const [c] = docBangCanh('## Chương 1\n\n### Cảnh 1: Thử\n\n| Câu | Khung | Bối cảnh | Vai | Đạo cụ | Chữ trên hình | Diễn tả |\n|---|---|---|---|---|---|---|\n'
    + '| 1 | dungNoi | pho dem | ban | - | - | Đứng |\n| 2 | dungNoi | pho dem | ban | - | 03:00 | Đứng |\n| 3 | dungNoi | pho dem | ban | - | – | Đứng |\n');
  assert.deepEqual(c.dong.map((d) => d.chu), ['', '03:00', '']);
});

// Danh mục giả có đủ giờ và bố cục, không dựa vào dữ liệu địa điểm thật (sẽ còn đổi).
const DM_GIO = {vai: ['ban'], do: [], boiCanh: [
  {ten: 'pho', gio: ['ngay', 'dem', 'hoang-hon'], boCuc: ['thuong', 'rong'], chan: [{y: 866, s: 1.2}]},
  {ten: 'thang', gio: ['ngay', 'dem'], boCuc: ['thuong'], chan: [{y: 1010, s: 1.4}]},
]};
const motDong = (o) => docBangCanh(bang(`| 1 | dungNoi | ${o} | ban | - | | x |`));
const loiCua = (o) => soatBangCanh(motDong(o), DM_GIO, {1: 1}).loi;

test('bảng cảnh: giờ hoàng hôn và bố cục rộng đọc ra và không lỗi khi địa điểm có', () => {
  const [{dong: [d]}] = motDong('pho hoang-hon rong');
  assert.deepEqual([d.boiCanh, d.gio, d.boCuc, d.thua], ['pho', 'hoang-hon', 'rong', []]);
  assert.deepEqual(loiCua('pho hoang-hon rong'), []);
});

test('bảng cảnh: giờ hoặc bố cục địa điểm không có thì lỗi nêu dòng, tên và giá trị được phép', () => {
  const gio = loiCua('thang hoang-hon');
  assert.equal(gio.length, 1);
  assert.match(gio[0], /dòng \d+: "thang" không có giờ hoang-hon; có: ngay, dem/);
  const boCuc = loiCua('thang dem rong');
  assert.equal(boCuc.length, 1);
  assert.match(boCuc[0], /dòng 9: "thang" không có bố cục rong; có: thuong/);
  // đã có trong danh mục mà còn dấu + thì vẫn soát theo địa điểm
  assert.match(loiCua('+thang hoang-hon')[0], /"thang" không có giờ hoang-hon/);
});

test('bảng cảnh: từ thừa trong ô Bối cảnh và giờ lạ là lỗi, không bị bỏ qua', () => {
  const sai = loiCua('pho dem rongg');
  assert.equal(sai.length, 1);
  assert.match(sai[0], /dòng 9.*ô Bối cảnh.*"pho".*"rongg"/);
  const them = loiCua('pho dem rong them');
  assert.equal(them.length, 1);
  assert.match(them[0], /ô Bối cảnh.*"pho".*"them"/);
  const toi = loiCua('pho toi');
  assert.equal(toi.length, 1);
  assert.match(toi[0], /dòng 9: "pho".*giờ "toi" phải là ngay, dem hoặc hoang-hon/);
});

test('bảng cảnh: bảng cũ chỉ ghi pho hoặc pho dem vẫn chạy, bố cục để trống', () => {
  for (const [o, gio] of [['pho', null], ['pho dem', 'dem']]) {
    const [{dong: [d]}] = motDong(o);
    assert.deepEqual([d.gio, d.boCuc, d.thua], [gio, null, []]);
    assert.deepEqual(loiCua(o), []);
  }
});

test('bảng cảnh: bối cảnh xin vẽ mới chỉ soát giá trị giờ và từ thứ ba', () => {
  assert.deepEqual(loiCua('+ham-tau hoang-hon rong'), []);
  assert.match(loiCua('+ham-tau toi')[0], /"ham-tau".*giờ "toi"/);
  assert.match(loiCua('+ham-tau dem hep')[0], /ô Bối cảnh.*"ham-tau".*"hep"/);
});

test('bảng cảnh: các dòng cùng cảnh ghi bối cảnh, giờ hoặc bố cục khác dòng đầu là lỗi nêu hai dòng và hai giá trị', () => {
  const dong = (cau, o) => `| ${cau} | dungNoi | ${o} | ban | - | | x |`;
  const loi = (o1, o2) => soatBangCanh(docBangCanh(bang(dong(1, o1), dong(2, o2))), DM_GIO, {1: 2}).loi;
  const gio = loi('pho hoang-hon rong', 'pho ngay');
  assert.equal(gio.length, 1);
  assert.match(gio[0], /dòng 10: .*dòng 9/);
  assert.ok(gio[0].includes('"pho, giờ hoang-hon, bố cục rong"') && gio[0].includes('"pho, giờ ngay, bố cục thuong"'), gio[0]);
  assert.match(gio[0], /tách .*cảnh mới/);
  assert.equal(loi('pho', 'thang').length, 1);
  assert.equal(loi('pho dem rong', 'pho dem').length, 1);
});

test('bảng cảnh: giờ, bố cục mặc định viết ra hay bỏ trống là như nhau; ô trống và cảnh khác không bị so', () => {
  const dong = (cau, o) => `| ${cau} | ${o === '-' ? 'canVat' : 'dungNoi'} | ${o} | ${o === '-' ? '-' : 'ban'} | - | | x |`;
  const text = bang(dong(1, '-'), dong(2, 'pho'), dong(3, '-'), dong(4, 'pho ngay'), '', '### Cảnh 2: Khác', '', DAU.trim(), dong(5, 'thang dem'));
  assert.deepEqual(soatBangCanh(docBangCanh(text), DM_GIO, {1: 5}).loi, []);
});

test('bảng cảnh: quên giờ trước "rong" thì thông báo gợi ý cách viết', () => {
  const loi = loiCua('pho rong');
  assert.equal(loi.length, 1);
  assert.match(loi[0], /giờ "rong" phải là .*muốn bố cục rộng thì viết "pho <giờ> rong", ví dụ "pho ngay rong"/);
  assert.doesNotMatch(loiCua('pho toi')[0], /bố cục rộng/);
});
