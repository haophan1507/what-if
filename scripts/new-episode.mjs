#!/usr/bin/env node
// Mở tập mới: tạo episodes/<mã>-<slug>/ (episode.json, script/ch01.tts.txt, nhap-ch01.md,
// nguon.md, bang-canh.md, hinh-that.md, sfx-moc.json), mở src/tap/<mã>/index.ts và đăng ký tập trong src/tap/index.ts.
// Mã đã có tập thì dừng, không ghi đè.
// Dùng: node scripts/new-episode.mjs wi002 khong-uong-nuoc-7-ngay "Nếu bạn không uống nước 7 ngày"
import fs from 'node:fs';
import path from 'node:path';
import {MAU_BANG_CANH} from './lib/bang-canh.mjs';
import {MAU_HINH_THAT} from './lib/hinh-that.mjs';
import {ROOT, ID_RE} from './lib/paths.mjs';

const dung = (loi) => { console.error(loi); process.exit(1); };
const [ma, slug, ten, ...thua] = process.argv.slice(2);
if (!ma || !slug || !ten?.trim() || thua.length) dung('Dùng: node scripts/new-episode.mjs <mã> <slug> "<tên tập>"');
if (!ID_RE.test(ma)) dung(`Cần mã tập dạng wi002, nhận được: ${ma}`);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) dung(`Slug chỉ gồm chữ thường không dấu, số và gạch nối, nhận được: ${slug}`);

const base = path.join(ROOT, 'episodes');
const daCo = (fs.existsSync(base) ? fs.readdirSync(base) : []).find((d) => d === ma || d.startsWith(`${ma}-`));
if (daCo) dung(`Đã có episodes/${daCo}, không ghi đè.`);

// Giọng mặc định của kênh, nếu đã chọn (channel/giong.json).
const tepGiong = path.join(ROOT, 'channel/giong.json');
const kenh = fs.existsSync(tepGiong) ? JSON.parse(fs.readFileSync(tepGiong, 'utf8')) : {};
// Trọn bộ của kênh: mã giọng chỉ chạy với đúng hãng và model của nó. tempo là của riêng tập (moc-cau).
const voice = {
  provider: kenh.provider ?? 'genmax', model: kenh.model ?? 'speech-2.8-hd', voiceId: kenh.voiceId ?? null,
  language: kenh.language ?? 'Vietnamese', speed: kenh.speed ?? 1.0, ...(kenh.stability != null && {stability: kenh.stability}), tempo: 1.0,
};

const episode = {
  ma,
  ten: ten.trim(),
  voice,
  chapters: [{n: 1, ten: ''}],
};
const tep = {
  'episode.json': `${JSON.stringify(episode, null, 2)}\n`,
  'sfx-moc.json': `${JSON.stringify({giongDb: 0, moc: {}, cues: []}, null, 2)}\n`,
  'script/ch01.tts.txt': '',
  'nhap-ch01.md': `# ${ten.trim()}: chương 1 (bản nháp để duyệt)

## Ý chính của chương

## Lời kể

<!-- Mỗi câu một dòng: "1. Câu kể. [1][3]". Câu có con số phải có [n]; [n] là số thứ tự trong nguon.md. -->
`,
  'nguon.md': `# Nguồn và điểm bỏ ngỏ

Số \`[n]\` sau mỗi câu nằm trong \`nhap-chNN.md\`, mục "Lời kể".

## Nguồn

## Điểm còn bỏ ngỏ
`,
  'bang-canh.md': MAU_BANG_CANH,
  'hinh-that.md': MAU_HINH_THAT,
};
const dir = path.join(base, `${ma}-${slug}`);
fs.mkdirSync(path.join(dir, 'script'), {recursive: true});
for (const [f, noiDung] of Object.entries(tep)) fs.writeFileSync(path.join(dir, f), noiDung, {flag: 'wx'});

// Thư mục cảnh và dòng đăng ký trong src/tap/index.ts, để các lệnh dựng nhận ra tập ngay.
const TEN = ma.toUpperCase();
const thuMucCanh = path.join(ROOT, 'src/tap', ma), ds = path.join(ROOT, 'src/tap/index.ts');
if (!fs.existsSync(thuMucCanh)) {
  fs.mkdirSync(thuMucCanh, {recursive: true});
  fs.writeFileSync(path.join(thuMucCanh, 'index.ts'), `import type {DinhNghiaCanh} from '../../hoat-hinh/cau';

// Mỗi chương xong thì nhập danh sách cảnh của nó và nối vào đây: canh: [...CHUONG1, ...CHUONG2]
export const ${TEN}: {canh: DinhNghiaCanh[]} = {canh: []};
`);
}
if (fs.existsSync(ds)) {
  const cu = fs.readFileSync(ds, 'utf8');
  if (!cu.includes(`{${TEN}}`)) {
    const moi = cu.replace(/((?:^import .*\n)+)/m, `$1import {${TEN}} from './${ma}';\n`)
      .replace(/(export const TAP[^=]*= \{)([^}]*)\}/, (_, dau, cu) => `${dau}${cu.trim() ? `${cu}, ` : ''}${ma}: ${TEN}}`);
    if (moi === cu || !moi.includes(`${ma}: ${TEN}`)) dung(`Đã mở tập nhưng không tự đăng ký được vào src/tap/index.ts; thêm tay: import {${TEN}} from './${ma}' và ${ma}: ${TEN} trong TAP.`);
    fs.writeFileSync(ds, moi);
  }
}
console.log(`Đã mở episodes/${ma}-${slug}/ và src/tap/${ma}/. Bước tiếp: references/quy-trinh-tap.md.`);
