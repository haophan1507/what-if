#!/usr/bin/env node
// node scripts/tao-sfx.mjs [tên…]
// Tổng hợp các tiếng chung bằng ffmpeg theo công thức trong scripts/lib/tieng.mjs, ghi public/sfx/<tên>/<tên>.mp3
// (48 kHz, đỉnh âm đưa về DINH_DB). Không nêu tên thì tạo lại cả tám tiếng. Không tải gì từ mạng.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT} from './lib/paths.mjs';
import {CONG_THUC, DINH_DB} from './lib/tieng.mjs';

const dung = (loi) => { console.error(loi); process.exit(1); };
const ten = process.argv.slice(2);
const la = ten.filter((t) => !CONG_THUC[t]);
if (la.length) dung(`Không có công thức cho: ${la.join(', ')}. Các tiếng tổng hợp được: ${Object.keys(CONG_THUC).join(', ')}`);

const ffmpeg = (thamSo) => {
  const kq = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', ...thamSo], {encoding: 'utf8'});
  if (kq.error) dung(`Không chạy được ffmpeg (${kq.error.code ?? kq.error.message}). Cài bằng: brew install ffmpeg`);
  if (kq.status !== 0) dung(`ffmpeg lỗi:\n${kq.stderr.trim().split('\n').slice(-4).join('\n')}`);
  return kq.stderr;
};

for (const t of ten.length ? ten : Object.keys(CONG_THUC)) {
  const nguon = ['-f', 'lavfi', '-i', CONG_THUC[t].ffmpeg];
  // Lượt một đo đỉnh âm, lượt hai nâng hoặc hạ cho đỉnh về đúng DINH_DB.
  const dinh = Number(ffmpeg([...nguon, '-af', 'aformat=channel_layouts=stereo,volumedetect', '-f', 'null', '-']).match(/max_volume: (-?[\d.]+) dB/)?.[1]);
  if (!Number.isFinite(dinh)) dung(`Không đo được đỉnh âm của "${t}"`);
  const tep = path.join(ROOT, 'public/sfx', t, `${t}.mp3`);
  fs.mkdirSync(path.dirname(tep), {recursive: true});
  ffmpeg(['-y', ...nguon, '-af', `aformat=channel_layouts=stereo,volume=${(DINH_DB - dinh).toFixed(2)}dB`, '-ar', '48000', '-c:a', 'libmp3lame', '-b:a', '192k', tep]);
  console.log(`đã ghi public/sfx/${t}/${t}.mp3 (${CONG_THUC[t].dai} giây)`);
}
