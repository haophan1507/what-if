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
// Bản chép đã có mã cảnh của wi999, đủ cho các chốt chỉ đọc đĩa.
const themCanh = (k) => {
  for (const f of ['src/tap/wi999/index.ts', 'src/tap/index.ts', 'src/hoat-hinh/a.ts', 'src/hinh/a.ts', 'src/types.ts']) {
    fs.mkdirSync(path.dirname(path.join(k.goc, f)), {recursive: true});
    fs.writeFileSync(path.join(k.goc, f), 'x');
  }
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
  const gen = (...co) => k.chay('gen-voice', 'wi999', ...co);
  const tuChoi = (mau) => { const kq = gen(); assert.equal(kq.status, 1); assert.match(kq.stderr, mau); };
  tuChoi(/chưa có soat\.md/);
  // không có đường tắt, và lời từ chối không mách đường nào
  const tat = gen('--bo-qua-soat');
  assert.equal(tat.status, 1);
  assert.match(tat.stderr, /chưa có soat\.md/);
  assert.doesNotMatch(tat.stderr, /--bo-qua|mien|miễn/);
  k.chay('soat-kich-ban', 'wi999', '--ghi');
  sua(k.soat, (s) => s.replace('chưa chạy', 'cả tập'));
  tuChoi(/chưa chốt/);
  assert.equal(k.chay('soat-kich-ban', 'wi999', '--chot').status, 0);
  // qua cổng soát thì dừng ở bước kế tiếp: chưa có lời đồng ý tiền giọng của người dùng
  tuChoi(/--da-duoc-dong-y/);
  // có cờ đồng ý thì dừng ở bước sau nữa: thiếu khóa, chưa gọi API
  const coCo = gen('--da-duoc-dong-y');
  assert.equal(coCo.status, 1);
  assert.match(coCo.stderr, /^Thiếu GENMAX_API_KEY/);
  sua(path.join(k.dir, 'script/ch01.tts.txt'), (s) => `${s}Hết.\n`);
  tuChoi(/kịch bản đã đổi/);
});
test('new-episode tạo đúng khuôn thư mục, không ghi đè tập đã có', (t) => {
  const k = khoTam(t, null);
  const tao = (...a) => k.chay('new-episode', ...a);
  assert.equal(tao('wi002', 'khong-uong-nuoc', 'Nếu bạn không uống nước').status, 0);
  const dir = path.join(k.goc, 'episodes/wi002-khong-uong-nuoc');
  assert.deepEqual(fs.readdirSync(dir, {recursive: true}).sort(), [
    'bang-canh.md', 'episode.json', 'hinh-that.md', 'nguon.md', 'nhap-ch01.md', 'script', 'script/ch01.tts.txt', 'sfx-moc.json',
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
  themCanh(k);
  fs.writeFileSync(path.join(k.dir, 'audio/ch01.mp3'), 'không phải mp3');
  const hong = k.chay('tap', 'wi999');
  assert.equal(hong.status, 1);
  assert.match(hong.stderr, /Dừng ở bước moc-cau/);
  assert.deepEqual(hong.stdout.match(/→ \S+/g), ['→ moc-cau.mjs']);
});
test('moc-cau --giong-that từ chối giọng thu từ bản kịch bản khác, không ghi đè mốc câu', async (t) => {
  const {voiceHash, writeVoiceMeta} = await import('../lib/voice.mjs');
  const k = coMoc(t, 'giong-tam.wav', {'giong-tam.wav': 1000});
  const audio = path.join(k.dir, 'audio'), cau = path.join(k.pub, 'cau.json'), goc = fs.readFileSync(cau, 'utf8');
  fs.mkdirSync(audio);
  fs.writeFileSync(path.join(audio, 'ch01.mp3'), 'không phải mp3');
  const chay = () => k.chay('moc-cau', 'wi999', '--giong-that');
  const thieu = chay();
  assert.equal(thieu.status, 1);
  assert.match(thieu.stderr, /ch01\.mp3: không có trong voice-meta\.json/);
  const s = {provider: 'minimax', model: 'm', voice: 'thu', speed: 1, lang: 'Vietnamese'};
  writeVoiceMeta(audio, {'ch01.mp3': {hash: voiceHash('Cậu thức ba ngày.', s), ...s}});
  // chữ khớp (mốc hiệu ứng không tính): qua chốt, dừng ở ffmpeg vì mp3 giả
  fs.writeFileSync(path.join(k.dir, 'script/ch01.tts.txt'), '[ho-khan 1] Cậu thức ba ngày.\n');
  assert.doesNotMatch(chay().stderr, /bản kịch bản/);
  fs.writeFileSync(path.join(k.dir, 'script/ch01.tts.txt'), 'Cậu thức bốn ngày.\n');
  const cu = chay();
  assert.equal(cu.status, 1);
  assert.match(cu.stderr, /ch01\.mp3: giọng thu từ bản kịch bản cũ — chạy lại gen-voice/);
  assert.equal(fs.readFileSync(cau, 'utf8'), goc);
});
test('tap --giong-tam dừng trước bước giọng khi kịch bản trống hoặc chưa có cảnh', (t) => {
  const k = khoTam(t);
  const chua = k.chay('tap', 'wi999', '--giong-tam');
  assert.equal(chua.status, 1);
  assert.match(chua.stderr, /wi999 chưa có cảnh/);
  themCanh(k);
  fs.writeFileSync(path.join(k.dir, 'script/ch01.tts.txt'), ' \n');
  const trong = k.chay('tap', 'wi999', '--giong-tam');
  assert.equal(trong.status, 1);
  assert.match(trong.stderr, /Kịch bản còn trống: ch01\.tts\.txt/);
  assert.doesNotMatch(chua.stdout + trong.stdout, /→/);
});
test('tron-am không có ffmpeg thì nói rõ lý do', (t) => {
  const k = coMoc(t, 'giong-tam.wav', {'giong-tam.wav': 1000});
  const kq = spawnSync(process.execPath, [path.join(k.goc, 'scripts/tron-am.mjs'), 'wi999'], {encoding: 'utf8', env: {PATH: k.goc}});
  assert.equal(kq.status, 1);
  assert.match(kq.stderr, /ffmpeg không trộn được tiếng: .*ENOENT/);
});
test('status: clip khớp dấu vân thì ✓, mã cảnh đổi thì ◐; giọng tạm theo giong.json', async (t) => {
  const k = coMoc(t, 'giong-tam.wav', {'giong-tam.wav': 1000, 'tron.wav': 1100});
  themCanh(k);
  const {vanTap, NEN} = await import(path.join(k.goc, 'scripts/lib/canh.mjs'));
  const {duongTap} = await import(path.join(k.goc, 'scripts/lib/paths.mjs'));
  const out = path.join(k.goc, 'out/wi999');
  fs.mkdirSync(path.join(out, 'canh'), {recursive: true});
  fs.writeFileSync(path.join(out, 'canh/canh-01.mp4'), 'x');
  fs.writeFileSync(path.join(out, 'canh/canh-01.json'), JSON.stringify({dauVan: vanTap(duongTap('wi999'), 'wi999'), nen: NEN, tu: 0, den: 30}));
  fs.writeFileSync(path.join(out, 'chuong-1.mp4'), 'x');
  const xem = () => k.chay('status', 'wi999').stdout;
  assert.match(xem(), /✓ cảnh đã xuất/);
  assert.match(xem(), /đang dùng giọng tạm/);
  fs.writeFileSync(path.join(k.goc, 'src/tap/wi999/index.ts'), 'khác');
  assert.match(xem(), /◐ cảnh đã xuất: .*cảnh 1 cũ hơn mã hoặc mốc câu/);
  // còn file giong-tam.wav nhưng mốc câu đã đo từ giọng thật
  fs.writeFileSync(path.join(k.pub, 'giong.json'), '{"giong":"giong.wav"}');
  assert.doesNotMatch(xem(), /giọng tạm/);
});

test('new-episode tạo bảng cảnh mẫu soát được, lấy giọng của kênh, mở sẵn thư mục cảnh và đăng ký tập', (t) => {
  const k = khoTam(t, null);
  fs.mkdirSync(path.join(k.goc, 'src/tap'), {recursive: true});
  // Tệp đăng ký ở dạng chưa có tập nào: không chép tệp thật, vì kho thật có tập thì test không được đổi theo.
  fs.writeFileSync(path.join(k.goc, 'src/tap/index.ts'),
    "import type {DinhNghiaCanh} from '../hoat-hinh/cau';\n\nexport const TAP: Record<string, {canh: DinhNghiaCanh[]}> = {};\n");
  fs.writeFileSync(path.join(k.goc, 'channel/giong.json'), '{"voiceId": "giong-kenh", "creditMoiKyTu": 1}');
  assert.equal(k.chay('new-episode', 'wi002', 'khong-uong-nuoc', 'Nếu bạn không uống nước').status, 0);
  const dir = path.join(k.goc, 'episodes/wi002-khong-uong-nuoc');
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'episode.json'), 'utf8')).voice.voiceId, 'giong-kenh');
  const bang = fs.readFileSync(path.join(dir, 'bang-canh.md'), 'utf8');
  assert.match(bang, /\| Câu \| Khung \| Bối cảnh \| Vai \| Đạo cụ \| Chữ trên hình \| Diễn tả \|/);
  assert.match(bang, /^## Chương 1$/m);
  assert.match(fs.readFileSync(path.join(k.goc, 'src/tap/wi002/index.ts'), 'utf8'), /export const WI002: \{canh: DinhNghiaCanh\[\]\} = \{canh: \[\]\};/);
  const ds = fs.readFileSync(path.join(k.goc, 'src/tap/index.ts'), 'utf8');
  assert.match(ds, /import \{WI002\} from '\.\/wi002';/);
  assert.match(ds, /= \{wi002: WI002\};/);
  // tập thứ hai nối vào sau tập đã có
  assert.equal(k.chay('new-episode', 'wi003', 'tap-ba', 'Tập ba').status, 0);
  const ds2 = fs.readFileSync(path.join(k.goc, 'src/tap/index.ts'), 'utf8');
  assert.match(ds2, /import \{WI003\} from '\.\/wi003';/);
  assert.match(ds2, /= \{wi002: WI002, wi003: WI003\};/);
});

test('status nói rõ vì sao không tính được bước tiếp theo, không lặng im', (t) => {
  const k = khoTam(t);
  const kq = k.chay('status', 'wi999');
  assert.equal(kq.status, 0);
  assert.match(kq.stdout, /Bước tiếp theo: không tính được \(/);
});

test('duyet liệt kê các nhịp cần hình thật của bảng cảnh; không có thì ghi "không có"', (t) => {
  const bang = (dienTa) => `## Chương 1\n\n### Cảnh 1: Thử\n\n| Câu | Khung | Bối cảnh | Vai | Đạo cụ | Chữ trên hình | Diễn tả |\n|---|---|---|---|---|---|---|\n| 1 | canVat | - | - | - | - | ${dienTa} |\n`;
  const k = khoTam(t, {...TEP, 'bang-canh.md': bang('hình thật: toàn khung, clip mặt hồ buổi sớm')});
  for (const f of ['src/hinh', 'src/hoat-hinh', 'public/sfx']) fs.cpSync(path.join(GOC, f), path.join(k.goc, f), {recursive: true});
  const kq = k.chay('duyet', 'wi999');
  assert.equal(kq.status, 0, kq.stdout + kq.stderr);
  assert.match(kq.stdout, /1 nhịp hình thật/);
  const tep = path.join(k.goc, 'out/wi999/duyet.md');
  const trang = fs.readFileSync(tep, 'utf8');
  assert.match(trang, /\| Hình thật cần tìm \| 1 nhịp \|/);
  assert.match(trang, /## Hình thật cần tìm[\s\S]*\| 1 \| 1 \| toàn khung, clip mặt hồ buổi sớm \|/);
  fs.writeFileSync(path.join(k.dir, 'bang-canh.md'), bang('Tờ lịch lật'));
  assert.equal(k.chay('duyet', 'wi999').status, 0);
  const sau = fs.readFileSync(tep, 'utf8');
  assert.match(sau, /\| Hình thật cần tìm \| không có \|/);
  assert.doesNotMatch(sau, /## Hình thật cần tìm/);
});
