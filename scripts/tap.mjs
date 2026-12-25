// node scripts/tap.mjs <mã> [--giong-tam]
// Từ giọng tới video bằng một lệnh: moc-cau → tron-am → render-canh, bước nào lỗi thì dừng ở đó.
//   mặc định     dùng giọng thật episodes/<tập>/audio/chNN.mp3, phải có đủ mọi chương
//   --giong-tam  giọng macOS "Linh", miễn phí
// Lệnh này không bao giờ gọi dịch vụ giọng tính tiền; gen-voice do người chạy riêng.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {docThamSo, soatMaCanh} from './lib/canh.mjs';
import {tepSoat} from './lib/cho-gen.mjs';
import {boMoc} from './lib/moc-am.mjs';
import {duongTap, ROOT} from './lib/paths.mjs';

try {
  const {tu: [ma], opt} = docThamSo(process.argv.slice(2), ['giong-tam']);
  if (!ma) throw new Error('Cách dùng: npm run tap -- <mã> [--giong-tam]');
  const E = duongTap(ma), tam = 'giong-tam' in opt;
  // Soát trước khi đọc giọng: kịch bản có chữ, có giọng thật nếu cần, có cảnh để xuất.
  const tep = tepSoat(path.dirname(E.script(1)));
  const rong = tep.filter((c) => !boMoc(c.text)).map((c) => c.f);
  if (!tep.length) throw new Error(`Tập ${ma} chưa có kịch bản chNN.tts.txt`);
  if (rong.length) throw new Error(`Kịch bản còn trống: ${rong.join(', ')} trong ${path.relative(ROOT, path.dirname(E.script(1)))}/`);
  if (!tam) {
    const chuong = tep.map((c) => Number(c.f.match(/\d+/)[0]));
    const thieu = chuong.filter((ch) => !fs.existsSync(E.audio(ch)));
    if (thieu.length) {
      throw new Error(`Chưa có giọng thật của chương ${thieu.join(', ')} (${path.relative(ROOT, E.audio(thieu[0]))}). Chọn một trong hai:
  npm run tap -- ${ma} --giong-tam        dùng giọng máy, miễn phí
  node scripts/gen-voice.mjs ${ma}         gen giọng thật (tính tiền), xong chạy lại npm run tap -- ${ma}`);
    }
  }
  soatMaCanh(ma);
  const buoc = [
    ['moc-cau.mjs', ma, tam ? '--giong-tam' : '--giong-that'],
    ['tron-am.mjs', ma],
    ['render-canh.mjs', ma],
  ];
  for (const [lenh, ...ts] of buoc) {
    console.log(`\n→ ${lenh} ${ts.join(' ')}`);
    const r = spawnSync(process.execPath, [path.join(ROOT, 'scripts', lenh), ...ts], {cwd: ROOT, stdio: 'inherit'});
    if (r.status !== 0) throw new Error(`Dừng ở bước ${lenh} (${r.error?.message ?? r.signal ?? `mã thoát ${r.status}`})`);
  }
} catch (e) {
  console.error(`\n${e.message}`);
  process.exit(1);
}
