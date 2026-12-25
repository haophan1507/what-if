// Đo riêng phần khác do SVG: chạy mã Canvas của mẫu (bản lưu trong tham-khao/) bằng đúng trình duyệt
// Remotion dùng để xuất hình, rồi so từng điểm ảnh với hình SVG ở những vùng hai bên vẽ cùng màu.
// Không cần mạng. Lệch là hiệu lớn nhất trong ba kênh màu, thang 0..255.
import { execFileSync } from 'node:child_process';
import { globSync } from 'node:fs';
import { mkdir, readFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const goc = fileURLToPath(new URL('../', import.meta.url));
const mau = `${goc}tham-khao/explainer-video/`;
const tam = `${goc}.tmp/so-svg/`;
const KHUNG = { width: 1920, height: 1080 };

// Vùng [x, y, rộng, cao], tránh nhân vật và chữ vì hai phần đó cố ý khác mẫu.
const CANH = [
  { ten: 'bậc thềm', giay: 3.2, khung: 96, vung: {
    'bụi cây trái': [0, 560, 150, 400],
    'cột và tường': [420, 0, 300, 200],
    'đèn và vòm cửa': [560, 0, 500, 170],
    'cột phải': [1060, 0, 260, 160],
    'bậc thềm và cỏ': [440, 700, 260, 300],
    'thẻ góc: bóng, lịch': [0, 70, 155, 135],
    'phiếu: vạch, con dấu': [572, 400, 76, 135],
    'giày và bóng chân': [115, 978, 300, 60],
  } },
  { ten: 'lớp học', giay: 17, khung: 210, vung: {
    'gạch đỏ mờ trên xu': [785, 290, 240, 340],
    'mũi tên và xu mới': [1030, 390, 290, 215],
    'góc bo của bảng': [1630, 115, 90, 90],
    'khay và bút': [860, 770, 400, 85],
    'học viên và ghế': [1430, 640, 460, 440],
  } },
];

// Chữ: cùng câu, cùng phông Arial, vẽ bằng Canvas và bằng SVG. [câu, x, y, cỡ, nét, góc nghiêng độ]
const CHU = [
  { ten: 'chữ thẳng', vung: [0, 0, 380, 300], dong: [['BOND PRICE', 20, 60, 52, 700, 0], ['$100', 20, 170, 83, 800, 0], ['$4 a year', 20, 260, 48, 600, 0]] },
  { ten: 'chữ nghiêng', vung: [380, 0, 420, 300], dong: [['$4', 420, 130, 79, 800, -4.5], ['PER YEAR', 420, 220, 20, 800, -4.5]] },
];

// Hai thứ bản lưu không kèm: lớp Vector2 của three (chỉ dùng để tính khuỷu tay) và thanh điều khiển.
const VECTOR2 = `export class Vector2 {
  constructor(x = 0, y = 0) { this.x = x; this.y = y; }
  clone() { return new Vector2(this.x, this.y); }
  sub(v) { this.x -= v.x; this.y -= v.y; return this; }
  negate() { this.x = -this.x; this.y = -this.y; return this; }
  normalize() { const l = Math.hypot(this.x, this.y) || 1; this.x /= l; this.y /= l; return this; }
  lerp(v, k) { this.x += (v.x - this.x) * k; this.y += (v.y - this.y) * k; return this; }
  addScaledVector(v, k) { this.x += v.x * k; this.y += v.y * k; return this; }
  lengthSq() { return this.x ** 2 + this.y ** 2; }
  distanceTo(v) { return Math.hypot(this.x - v.x, this.y - v.y); }
  angle() { return Math.atan2(this.y, this.x); }
}`;
const FILE = {
  '/index.html': ['text/html', () => readFile(`${mau}demo/index.html`, 'utf8')],
  '/core/runtime/stage.js': ['text/javascript', () => readFile(`${mau}runtime/stage.js`, 'utf8')],
  '/core/runtime/motion.js': ['text/javascript', () => readFile(`${mau}runtime/motion.js`, 'utf8')],
  '/core/runtime/player.js': ['text/javascript', () => 'export function mountPlayerHUD() {}'],
  '/node_modules/three/build/three.module.js': ['text/javascript', () => VECTOR2],
};

const diemAnh = async (anh) => {
  const { data, info } = await sharp(anh).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, rong: info.width };
};
function lech(a, b, [x, y, w, h]) {
  let max = 0;
  let nhieu = 0;
  for (let j = y; j < y + h; j++) {
    for (let i = x; i < x + w; i++) {
      const k = (j * a.rong + i) * 3;
      const d = Math.max(...[0, 1, 2].map((n) => Math.abs(a.data[k + n] - b.data[k + n])));
      max = Math.max(max, d);
      if (d > 40) nhieu++;
    }
  }
  return { max, nhieu, tong: w * h };
}
const inDong = (ten, { max, nhieu, tong }) =>
  console.log(`  ${ten.padEnd(24)} lệch lớn nhất ${String(max).padStart(3)}   điểm ảnh lệch trên 40: ${nhieu}/${tong}`);

execFileSync('npx', ['remotion', 'browser', 'ensure'], { cwd: goc, stdio: ['ignore', 'ignore', 'inherit'] });
const [trinhDuyetRemotion] = globSync('node_modules/.remotion/**/chrome-headless-shell', { cwd: goc, withFileTypes: true })
  .filter((f) => f.isFile()).map((f) => `${f.parentPath}/${f.name}`);
if (!trinhDuyetRemotion) throw new Error('Không tìm thấy trình duyệt của Remotion trong node_modules/.remotion');

await mkdir(tam, { recursive: true });
const trinhDuyet = await chromium.launch({ executablePath: trinhDuyetRemotion });
try {
  const trang = await trinhDuyet.newPage({ viewport: KHUNG, deviceScaleFactor: 1 });
  const loi = [];
  trang.on('pageerror', (e) => loi.push(e.message));
  await trang.route('**/*', async (yeuCau) => {
    const file = FILE[new URL(yeuCau.request().url()).pathname];
    if (!file) return yeuCau.fulfill({ status: 404, body: '' });
    return yeuCau.fulfill({ contentType: file[0], body: await file[1]() });
  });
  await trang.goto('http://localhost/index.html?aspect=16%3A9&capture=1');
  await trang.waitForFunction(() => window.READY === true).catch((e) => { throw new Error(loi.join('\n') || e.message); });

  for (const { ten, giay, khung, vung } of CANH) {
    await trang.evaluate((t) => {
      window.seekTo(t);
      return new Promise((xong) => requestAnimationFrame(() => xong()));
    }, giay);
    const canvas = await diemAnh(await trang.locator('canvas').screenshot());
    const anhSvg = `${tam}${khung}.png`;
    execFileSync('npx', ['remotion', 'still', 'src/index.ts', 'SoMau', anhSvg, `--frame=${khung}`],
      { cwd: goc, stdio: ['ignore', 'ignore', 'inherit'] });
    const svg = await diemAnh(anhSvg);
    console.log(`Cảnh ${ten}, giây ${giay}:`);
    for (const [tenVung, v] of Object.entries(vung)) inDong(tenVung, lech(canvas, svg, v));
  }
  if (loi.length) throw new Error(loi.join('\n'));

  const trangChu = await trinhDuyet.newPage({ viewport: { width: 800, height: 300 }, deviceScaleFactor: 1 });
  const dong = CHU.flatMap((c) => c.dong);
  await trangChu.setContent('<body style="margin:0"><canvas width="800" height="300" style="display:block"></canvas>');
  await trangChu.evaluate((ds) => {
    const but = document.querySelector('canvas').getContext('2d');
    but.fillStyle = '#0D0C2B';
    for (const [cau, x, y, co, net, goc] of ds) {
      but.save();
      but.translate(x, y);
      but.rotate((goc * Math.PI) / 180);
      but.font = `${net} ${co}px Arial`;
      but.fillText(cau, 0, 0);
      but.restore();
    }
  }, dong);
  const chuCanvas = await diemAnh(await trangChu.screenshot());
  await trangChu.setContent(`<body style="margin:0"><svg width="800" height="300" style="display:block">${dong.map(
    ([cau, x, y, co, net, goc]) => `<text transform="translate(${x} ${y}) rotate(${goc})" font-family="Arial" font-weight="${net}" font-size="${co}" fill="#0D0C2B">${cau}</text>`,
  ).join('')}</svg>`);
  const chuSvg = await diemAnh(await trangChu.screenshot());
  console.log('Chữ Arial, cùng câu:');
  for (const { ten, vung } of CHU) inDong(ten, lech(chuCanvas, chuSvg, vung));
} finally {
  await trinhDuyet.close();
  await rm(tam, { recursive: true, force: true });
}
