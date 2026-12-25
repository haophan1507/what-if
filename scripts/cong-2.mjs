// Gom gói cổng 2 vào out/cong-2/: chương thử, bảng số đo, bảng bối cảnh, ba bảng đạo cụ, bảng xem nhịp và 20 khung cách đều.
// Chạy sau `npm run tap -- wi001 --giong-tam` và `npm run xem-nhip -- wi001 1-7`. Không gọi dịch vụ giọng.
import {execFileSync} from 'node:child_process';
import {copyFile, mkdir, rm, stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const goc = fileURLToPath(new URL('../', import.meta.url));
const ra = `${goc}out/cong-2/`;
const video = `${goc}out/wi001/chuong-1.mp4`;
const soDo = `${goc}tham-khao/cong-2-so-do.md`;   // bản gốc nằm trong git, sửa ở đó
const nhip = [1, 2, 3, 4, 5, 6, 7].map((k) => `canh-0${k}.png`);
const BANG = [
  ['BangCanh', 'bang-canh.png'],
  ['BangDo1', 'bang-do-1.png'],
  ['BangDo2', 'bang-do-2.png'],
  ['BangDo3', 'bang-do-3.png'],
];
const SO_KHUNG = 20;

const chay = (lenh, thamSo) => execFileSync(lenh, thamSo, {cwd: goc, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit']});

// Soát đủ đầu vào trước khi xóa gói cũ.
const thieu = [];
for (const f of [video, soDo, ...nhip.map((n) => `${goc}out/wi001/nhip/${n}`)]) {
  await stat(f).catch(() => thieu.push(f.slice(goc.length)));
}
if (thieu.length) {
  console.error(`Thiếu đầu vào:\n  ${thieu.join('\n  ')}\nChạy npm run tap -- wi001 --giong-tam và npm run xem-nhip -- wi001 1-7 trước.`);
  process.exit(1);
}

await rm(ra, {recursive: true, force: true});
await mkdir(`${ra}nhip`, {recursive: true});
await mkdir(`${ra}khung`, {recursive: true});
await copyFile(video, `${ra}chuong-1.mp4`);
await copyFile(soDo, `${ra}so-do.md`);
for (const n of nhip) await copyFile(`${goc}out/wi001/nhip/${n}`, `${ra}nhip/${n}`);
for (const [id, ten] of BANG) chay('npx', ['remotion', 'still', 'src/index.ts', id, `${ra}${ten}`, '--frame=20']);

// 20 khung cách đều, mỗi khung ở giữa một phần hai mươi của video; tên file ghi giây.
const dai = Number(chay('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]));
if (!(dai > 0)) throw new Error(`Không đọc được độ dài của ${video}`);
for (let i = 0; i < SO_KHUNG; i++) {
  const giay = (i + 0.5) * dai / SO_KHUNG;
  const ten = `khung-${String(i + 1).padStart(2, '0')}-${giay.toFixed(1).padStart(5, '0')}s.png`;
  chay('ffmpeg', ['-v', 'error', '-ss', giay.toFixed(3), '-i', video, '-frames:v', '1', '-vf', 'scale=960:540', `${ra}khung/${ten}`]);
}
console.log('Gói cổng 2 ở out/cong-2/');
