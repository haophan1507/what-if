// Chạy các lệnh thật trên một bản chép của kho trong thư mục tạm, không đụng tập thật và không gọi API.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const GOC = path.resolve(import.meta.dirname, '../..');
const NHAP = '## Lời kể\n\n1. Cậu thức ba ngày. [1]\n';
const NGUON = '## Nguồn\n\n1. Ross (1965)\n';
const TEP = {'script/ch01.tts.txt': 'Cậu thức ba ngày.\n', 'nhap-ch01.md': NHAP, 'nguon.md': NGUON, 'episode.json': '{"voice": {"voiceId": "thu"}, "chapters": [{"n": 1}]}'};

const khoTam = (t, tep = TEP) => {
  const goc = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'lenh-tap-')));
  t.after(() => fs.rmSync(goc, {recursive: true, force: true}));
  for (const f of ['scripts', 'channel']) fs.cpSync(path.join(GOC, f), path.join(goc, f), {recursive: true});
  const dir = path.join(goc, 'episodes/wi999-thu');
  if (tep) fs.mkdirSync(path.join(dir, 'script'), {recursive: true});
  for (const [ten, noiDung] of Object.entries(tep ?? {})) fs.writeFileSync(path.join(dir, ten), noiDung);
  const env = {...process.env, GENMAX_API_KEY: '', VOICE_ID: ''};
  const chay = (lenh, ...co) => spawnSync(process.execPath, [path.join(goc, `scripts/${lenh}.mjs`), ...co], {encoding: 'utf8', env});
  return {goc, dir, chay, soat: path.join(dir, 'soat.md')};
};
const sua = (f, ham) => fs.writeFileSync(f, ham(fs.readFileSync(f, 'utf8')));

test('soat-kich-ban: chưa có chữ nào trong script/ thì thoát mã 1, không ghi gì', (t) => {
  const k = khoTam(t, {...TEP, 'script/ch01.tts.txt': '\n'});
  const kq = k.chay('soat-kich-ban', 'wi999', '--ghi', '--chot');
  assert.equal(kq.status, 1);
  assert.match(kq.stderr, /chưa có lời kể/);
  assert.equal(fs.existsSync(k.soat), false);
});
test('soat-kich-ban --ghi giữ bảng Phát hiện, dòng Lớp đọc và mục đứng sau', (t) => {
  const k = khoTam(t);
  assert.equal(k.chay('soat-kich-ban', 'wi999', '--ghi').status, 0);
  const cu = fs.readFileSync(k.soat, 'utf8')
    .replace('chưa chạy', 'cả tập')
    .replace(/(\|---\|.*\n)/, '$1| S1 | Cao | Khác | ch01:1 | "Cậu thức." | thử | thử | mở |\n');
  // tiêu đề mục gõ kiểu NFD vẫn phải nhận ra, không nối thêm phần thứ hai
  fs.writeFileSync(k.soat, `${cu.replace('## Bảng của lớp máy', '## Bảng của lớp máy'.normalize('NFD'))}\n## Ghi chú\n\ngiữ lại\n`);
  fs.writeFileSync(path.join(k.dir, 'script/ch01.tts.txt'), 'Cậu thức bảy ngày.');
  assert.equal(k.chay('soat-kich-ban', 'wi999', '--ghi').status, 0);
  const md = fs.readFileSync(k.soat, 'utf8');
  assert.equal(md.split('## Phát hiện')[1].split('## Bảng')[0], cu.split('## Phát hiện')[1].split('## Bảng')[0]);
  assert.match(md, /^- Lớp đọc: cả tập$/m);
  assert.equal(md.match(/^## Bảng của lớp máy$/gm).length, 1);
  assert.match(md, /không khớp câu nào trong nhap-ch01\.md/);
  assert.match(md, /## Ghi chú\n\ngiữ lại/);
});
test('soat-kich-ban --chot từ chối khi lời kể còn chữ số', (t) => {
  const k = khoTam(t, {...TEP, 'script/ch01.tts.txt': 'Cậu thức 3 ngày.'});
  const kq = k.chay('soat-kich-ban', 'wi999', '--ghi', '--chot');
  assert.equal(kq.status, 1);
  assert.match(kq.stderr, /còn chữ số.*ch01:1/);
});
test('gen-voice từ chối tới khi soat.md đã đọc và đã chốt; sửa kịch bản thì từ chối lại', (t) => {
  const k = khoTam(t);
  const gen = () => k.chay('gen-voice', 'wi999');
  const tuChoi = (mau) => { const kq = gen(); assert.equal(kq.status, 1); assert.match(kq.stderr, mau); };
  tuChoi(/chưa có soat\.md/);
  k.chay('soat-kich-ban', 'wi999', '--ghi');
  sua(k.soat, (s) => s.replace('chưa chạy', 'cả tập'));
  tuChoi(/chưa chốt/);
  assert.equal(k.chay('soat-kich-ban', 'wi999', '--chot').status, 0);
  // qua cổng soát thì dừng ở bước kế tiếp: thiếu khóa, chưa gọi API
  tuChoi(/^Thiếu GENMAX_API_KEY/);
  sua(path.join(k.dir, 'script/ch01.tts.txt'), (s) => `${s}Hết.\n`);
  tuChoi(/kịch bản đã đổi/);
});
test('new-episode tạo đúng khuôn thư mục, không ghi đè tập đã có', (t) => {
  const k = khoTam(t, null);
  const tao = (...a) => k.chay('new-episode', ...a);
  assert.equal(tao('wi002', 'khong-uong-nuoc', 'Nếu bạn không uống nước').status, 0);
  const dir = path.join(k.goc, 'episodes/wi002-khong-uong-nuoc');
  assert.deepEqual(fs.readdirSync(dir, {recursive: true}).sort(), [
    'bang-canh.md', 'episode.json', 'nguon.md', 'nhap-ch01.md', 'script', 'script/ch01.tts.txt', 'sfx-moc.json',
  ]);
  const ep = JSON.parse(fs.readFileSync(path.join(dir, 'episode.json'), 'utf8'));
  assert.equal(ep.ma, 'wi002');
  assert.equal(ep.ten, 'Nếu bạn không uống nước');
  assert.equal(ep.soat, undefined);
  fs.writeFileSync(path.join(dir, 'nguon.md'), 'của tôi');
  const lai = tao('wi002', 'ten-khac', 'Khác');
  assert.equal(lai.status, 1);
  assert.match(lai.stderr, /wi002-khong-uong-nuoc/);
  assert.equal(fs.readFileSync(path.join(dir, 'nguon.md'), 'utf8'), 'của tôi');
  assert.equal(fs.readdirSync(path.join(k.goc, 'episodes')).length, 1);
  assert.equal(tao('wi003', '../ra-ngoai', 'X').status, 1);
  assert.equal(tao('wi003').status, 1);
});
test('status đọc từng cột từ file thật', (t) => {
  const k = khoTam(t);
  const cot = () => Object.fromEntries(k.chay('status', 'wi999').stdout.split('\n').map((l) => l.match(/^ {2}([✓◐○]) (.+?): /)).filter(Boolean).map((m) => [m[2], m[1]]));
  assert.deepEqual(cot(), {'kịch bản': '✓', 'soát': '○', 'giọng': '○', 'mốc câu': '○', 'trộn': '○', 'cảnh đã xuất': '○'});
  fs.mkdirSync(path.join(k.goc, 'public/wi999'), {recursive: true});
  fs.mkdirSync(path.join(k.goc, 'out/wi999/canh'), {recursive: true});
  fs.writeFileSync(path.join(k.goc, 'public/wi999/cau.json'), '{}');
  fs.writeFileSync(path.join(k.goc, 'out/wi999/canh/canh-01.mp4'), 'x');
  assert.equal(cot()['mốc câu'], '✓');
  assert.equal(cot()['cảnh đã xuất'], '◐');
  // kịch bản sửa sau khi tính mốc thì mốc câu đã cũ
  fs.utimesSync(path.join(k.dir, 'script/ch01.tts.txt'), new Date(), new Date(Date.now() + 60_000));
  assert.equal(cot()['mốc câu'], '◐');
  assert.match(k.chay('status').stdout, /wi999-thu/);
});

// Tập đã có mốc câu; tep: {tên file trong public/wi999: giây sửa file, tính từ giờ gốc}
const coMoc = (t, giong, tep) => {
  const k = khoTam(t);
  const pub = path.join(k.goc, 'public/wi999');
  fs.mkdirSync(pub, {recursive: true});
  fs.writeFileSync(path.join(pub, 'cau.json'), '[{"ch":1,"i":0,"text":"Cậu thức ba ngày.","start":0,"end":1}]');
  fs.utimesSync(path.join(pub, 'cau.json'), 1000, 1000);
  if (giong !== undefined) fs.writeFileSync(path.join(pub, 'giong.json'), JSON.stringify({giong}));
  for (const [f, giay] of Object.entries(tep)) { fs.writeFileSync(path.join(pub, f), 'x'); fs.utimesSync(path.join(pub, f), giay, giay); }
  return {...k, pub};
};
test('render-canh từ chối tron.wav cũ hơn cau.json; mới hơn thì qua chốt này', (t) => {
  const k = coMoc(t, 'giong-tam.wav', {'giong-tam.wav': 1000, 'tron.wav': 900});
  const cu = k.chay('render-canh', 'wi999');
  assert.equal(cu.status, 1);
  assert.match(cu.stderr, /tron\.wav cũ hơn cau\.json.*chạy tron-am/);
  fs.utimesSync(path.join(k.pub, 'tron.wav'), 1100, 1100);
  // bản chép không có node_modules nên dừng ở bước nạp Remotion, tức đã qua chốt tiếng
  assert.match(k.chay('render-canh', 'wi999').stderr, /@remotion\/renderer/);
});
test('tron-am và render-canh dùng giọng ghi ở giong.json, không lấy giong.wav cũ thay vào', (t) => {
  const k = coMoc(t, 'giong-tam.wav', {'giong.wav': 900});
  for (const lenh of ['tron-am', 'render-canh']) {
    const kq = k.chay(lenh, 'wi999');
    assert.equal(kq.status, 1, lenh);
    assert.match(kq.stderr, /đo từ public\/wi999\/giong-tam\.wav nhưng file này không còn/, lenh);
  }
  assert.equal(k.chay('tron-am', 'wi999', '--giong=wi999/giong.wav', '--liet-ke').status, 0);
  fs.rmSync(path.join(k.pub, 'giong.json'));
  assert.match(k.chay('tron-am', 'wi999').stderr, /Thiếu public\/wi999\/giong\.json/);
});
test('moc-cau ước theo số chữ thì ghi giong null, tron-am từ chối dù còn giong.wav', (t) => {
  const k = coMoc(t, 'giong.wav', {'giong.wav': 900});
  assert.equal(k.chay('moc-cau', 'wi999').status, 0);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(k.pub, 'giong.json'), 'utf8')), {giong: null});
  assert.match(k.chay('tron-am', 'wi999').stderr, /ước theo số chữ/);
});
test('tap: không có giọng thật thì từ chối và nêu hai lựa chọn; bước đầu lỗi thì không chạy bước sau', (t) => {
  const k = khoTam(t);
  const kq = k.chay('tap', 'wi999');
  assert.equal(kq.status, 1);
  assert.match(kq.stderr, /chương 1[^]*--giong-tam[^]*gen-voice/);
  assert.doesNotMatch(kq.stdout, /→/);
  fs.mkdirSync(path.join(k.dir, 'audio'));
  fs.writeFileSync(path.join(k.dir, 'audio/ch01.mp3'), 'không phải mp3');
  const hong = k.chay('tap', 'wi999');
  assert.equal(hong.status, 1);
  assert.match(hong.stderr, /Dừng ở bước moc-cau/);
  assert.deepEqual(hong.stdout.match(/→ \S+/g), ['→ moc-cau.mjs']);
});
