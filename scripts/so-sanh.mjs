// node scripts/so-sanh.mjs [thư mục ra]
// Dựng gói cổng 1 vào out/cong-1/ (hoặc thư mục khác, khi muốn so lại mà giữ gói đã duyệt): hai ảnh ghép với mẫu, bốn bảng duyệt, đoạn so mẫu 8 giây và bản ghi khác biệt.
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const goc = fileURLToPath(new URL('../', import.meta.url));
const ra = process.argv[2] ? `${resolve(process.argv[2])}/` : `${goc}out/cong-1/`;
const tam = `${goc}.tmp/so-sanh/`;

const RONG = 1920;
const CAO = 1080;
const DAI_NHAN = 60;   // dải nhãn trên đầu ảnh ghép

// Khung của SoMau ứng với giây đã chụp trong anh-mau.mjs:
// 96 = giây 3,2 của cảnh bậc thềm; 210 = giây 3,0 của cảnh lớp học (cảnh này bắt đầu ở khung 120).
const CANH = [
  { ten: 'bac-them', khung: 96 },
  { ten: 'lop-hoc', khung: 210 },
];
// Khung 20: cả mười hai vai đang mở mắt, cột "noi" của bảng nét mặt đang mở miệng.
const BANG = [
  { ten: 'bang-doan', id: 'BangDoan', khung: 20 },
  { ten: 'bang-ao', id: 'BangAo', khung: 20 },
  { ten: 'bang-mat', id: 'BangMat', khung: 20 },
  { ten: 'bang-chu', id: 'BangChu', khung: 60 },
];

const remotion = (...thamSo) =>
  execFileSync('npx', ['remotion', ...thamSo], { cwd: goc, stdio: ['ignore', 'inherit', 'inherit'] });
const chup = (id, khung, dich) => remotion('still', 'src/index.ts', id, dich, `--frame=${khung}`);

const nhan = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${RONG * 2}" height="${DAI_NHAN}">
  <g font-family="Arial, sans-serif" font-weight="700" font-size="36" fill="#FFFFFF" text-anchor="middle">
    <text x="${RONG / 2}" y="45">MẪU</text>
    <text x="${RONG * 1.5}" y="45">WHAT-IF</text>
  </g>
</svg>`);

await mkdir(ra, { recursive: true });
await mkdir(tam, { recursive: true });
try {
  for (const { ten, khung } of CANH) {
    const cuaTa = `${tam}${ten}.png`;
    chup('SoMau', khung, cuaTa);
    await sharp({ create: { width: RONG * 2, height: CAO + DAI_NHAN, channels: 3, background: '#0D0C2B' } })
      .composite([
        { input: nhan, left: 0, top: 0 },
        { input: `${goc}tham-khao/anh-mau/${ten}.png`, left: 0, top: DAI_NHAN },
        { input: cuaTa, left: RONG, top: DAI_NHAN },
      ])
      .png()
      .toFile(`${ra}so-sanh-${ten}.png`);
  }
  for (const { ten, id, khung } of BANG) chup(id, khung, `${ra}${ten}.png`);
  // Thiếu bt709 thì video không ghi ma trận màu, trình phát HD giải mã lệch màu. PNG để khung không bị nén JPEG trước.
  remotion('render', 'src/index.ts', 'SoMau', `${ra}so-mau.mp4`, '--color-space=bt709', '--image-format=png');
  // Bản gốc nằm trong git; sửa ở đó, không sửa bản trong out/.
  await copyFile(`${goc}tham-khao/cong-1-khac-biet.md`, `${ra}khac-biet.md`);
} finally {
  await rm(tam, { recursive: true, force: true });
}
