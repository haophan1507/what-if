// node scripts/tap.mjs <mã> [--giong-tam]
// Từ giọng tới video bằng một lệnh: moc-cau → tron-am → render-canh, bước nào lỗi thì dừng ở đó.
//   mặc định     dùng giọng thật episodes/<tập>/audio/chNN.mp3, phải có đủ mọi chương
//   --giong-tam  giọng macOS "Linh", miễn phí
// Lệnh này không bao giờ gọi dịch vụ giọng tính tiền; gen-voice do người chạy riêng.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {docThamSo} from './lib/canh.mjs';
import {duongTap, ROOT} from './lib/paths.mjs';

try {
  const {tu: [ma], opt} = docThamSo(process.argv.slice(2), ['giong-tam']);
  if (!ma) throw new Error('Cách dùng: npm run tap -- <mã> [--giong-tam]');
  const E = duongTap(ma), tam = 'giong-tam' in opt;
  if (!tam) {
    const chuong = fs.readdirSync(path.dirname(E.script(1))).map((f) => f.match(/^ch(\d+)\.tts\.txt$/)).filter(Boolean).map((m) => Number(m[1]));
    const thieu = chuong.filter((ch) => !fs.existsSync(E.audio(ch)));
    if (!chuong.length) throw new Error(`Tập ${ma} chưa có kịch bản chNN.tts.txt`);
    if (thieu.length) {
      throw new Error(`Chưa có giọng thật của chương ${thieu.join(', ')} (${path.relative(ROOT, E.audio(thieu[0]))}). Chọn một trong hai:
  npm run tap -- ${ma} --giong-tam        dùng giọng máy, miễn phí
  node scripts/gen-voice.mjs ${ma}         gen giọng thật (tính tiền), xong chạy lại npm run tap -- ${ma}`);
    }
  }
  // chỉ rõ file giọng cho tron-am: mặc định của nó ưu tiên giong.wav, có thể là giọng khác với cau.json vừa ghi
  const buoc = [
    ['moc-cau.mjs', ma, tam ? '--giong-tam' : '--giong-that'],
    ['tron-am.mjs', ma, `--giong=${ma}/${tam ? 'giong-tam' : 'giong'}.wav`],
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
