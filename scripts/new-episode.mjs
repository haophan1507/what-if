#!/usr/bin/env node
// Mở tập mới: tạo episodes/<mã>-<slug>/ đúng khuôn của wi001 (episode.json, script/ch01.tts.txt, nhap-ch01.md,
// nguon.md, bang-canh.md, sfx-moc.json). Mã đã có tập thì dừng, không ghi đè.
// Dùng: node scripts/new-episode.mjs wi002 khong-uong-nuoc-7-ngay "Nếu bạn không uống nước 7 ngày"
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, ID_RE} from './lib/paths.mjs';

const dung = (loi) => { console.error(loi); process.exit(1); };
const [ma, slug, ten, ...thua] = process.argv.slice(2);
if (!ma || !slug || !ten?.trim() || thua.length) dung('Dùng: node scripts/new-episode.mjs <mã> <slug> "<tên tập>"');
if (!ID_RE.test(ma)) dung(`Cần mã tập dạng wi002, nhận được: ${ma}`);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) dung(`Slug chỉ gồm chữ thường không dấu, số và gạch nối, nhận được: ${slug}`);

const base = path.join(ROOT, 'episodes');
const daCo = (fs.existsSync(base) ? fs.readdirSync(base) : []).find((d) => d === ma || d.startsWith(`${ma}-`));
if (daCo) dung(`Đã có episodes/${daCo}, không ghi đè.`);

const episode = {
  ma,
  ten: ten.trim(),
  voice: {provider: 'genmax', model: 'speech-2.8-hd', voiceId: null, language: 'Vietnamese', speed: 1.0, tempo: 1.0},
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
  'bang-canh.md': `# Bảng cảnh: chương 1

Số câu đếm từ 1 theo \`script/ch01.tts.txt\`; mỗi dòng của bảng là một đoạn trong file đó.

| Câu | Nhân vật làm gì | Số hoặc chữ trên hình |
|---|---|---|
`,
};
const dir = path.join(base, `${ma}-${slug}`);
fs.mkdirSync(path.join(dir, 'script'), {recursive: true});
for (const [f, noiDung] of Object.entries(tep)) fs.writeFileSync(path.join(dir, f), noiDung, {flag: 'wx'});
console.log(`Đã mở episodes/${ma}-${slug}/`);
