#!/usr/bin/env node
// Công cụ hỗ trợ đọc soát lời kể. Không sửa file, chỉ in danh sách chỗ nghi ngờ để người đọc kiểm.
// Cách dùng:  node scripts/soat-doc.mjs wi001
// Báo: lỗi chính tả hình thức (hai dấu cách, từ lặp liền nhau, thiếu dấu cách sau dấu câu, câu bắt đầu chữ thường),
// câu trùng lặp, từ văn mẫu, và câu đầu, câu cuối từng chương để soát nhịp mở và kết.

import path from 'node:path';
import {duongTap} from './lib/paths.mjs';
import {tepSoat} from './lib/cho-gen.mjs';
import {boMoc} from './lib/moc-am.mjs';

const VAN_MAU = ['khoảnh khắc ấy', 'vô cùng vô cùng', 'không khỏi', 'chăm chú dõi theo', 'một cách', 'hết sức hết sức'];
const LAP_DUOC = ['rất', 'từng', 'đều', 'mãi', 'xa', 'ha', 'dần'];

let E, chuong;
try {
  E = duongTap(process.argv[2]);
  chuong = tepSoat(path.dirname(E.script(1))).filter((c) => c.text.trim());
  if (!chuong.length) throw new Error('Chưa có lời kể trong script/chNN.tts.txt');
} catch (e) { console.error(e.message); process.exit(1); }

const nghi = [];
const daGap = new Map();
for (const {f, text} of chuong) {
  text.split(/\r?\n/).forEach((goc, i) => {
    const note = (msg) => nghi.push(`  ${f}: dòng ${i + 1}: ${msg}`);
    if (/ {2,}/.test(goc)) note('hai dấu cách liền');
    const line = boMoc(goc); // mốc hiệu ứng [tên giây] không đọc
    const lap = line.match(/(?<!\p{L})(\p{L}+) \1(?!\p{L})/iu);
    if (lap && !LAP_DUOC.includes(lap[1].toLowerCase())) note(`từ lặp liền "${lap[0]}"`);
    if (/[,.;:!?]\p{L}/u.test(line)) note('thiếu dấu cách sau dấu câu');
    for (const cau of line.split(/(?<=[.!?])\s+/).map((c) => c.trim()).filter(Boolean)) {
      if (/^\p{Ll}/u.test(cau)) note(`câu bắt đầu chữ thường "${cau.slice(0, 30)}…"`);
      if (cau.split(/\s+/).length < 7) continue;
      const khoa = cau.toLowerCase();
      if (daGap.has(khoa)) note(`câu trùng với ${daGap.get(khoa)} "${cau.slice(0, 40)}…"`);
      else daGap.set(khoa, f);
    }
    for (const w of VAN_MAU) if (line.toLowerCase().includes(w)) note(`từ nặng mùi văn mẫu "${w}"`);
  });
}

console.log(`\n== ${path.basename(E.goc)}: ${chuong.length} chương ==`);
console.log(`\nChỗ nghi ngờ (${nghi.length}):`);
console.log(nghi.length ? nghi.join('\n') : '  (không có)');
console.log('\nCâu đầu và câu cuối từng chương (soát nhịp mở và kết):');
for (const {f, text} of chuong) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const cut = (s) => (s.length > 130 ? `${s.slice(0, 127)}…` : s);
  console.log(`  ${f}\n    đầu : ${cut(lines[0])}\n    cuối: ${cut(lines.at(-1))}`);
}
