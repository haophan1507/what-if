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
