// Chụp hai ảnh mẫu 1920×1080 từ trang demo công khai, chỉ đọc, không gửi dữ liệu đi.
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

// capture=1: trang không tự chạy, không có thanh điều khiển, canvas đúng tỉ lệ 1:1.
const TRANG =
  'https://doorlessai.github.io/explainer-video/demos/infographics-flat-motion/index.html?aspect=16%3A9&capture=1';
const CANH = [
  { ten: 'bac-them', giay: 3.2 },
  { ten: 'lop-hoc', giay: 17.0 },
];
const thuMuc = fileURLToPath(new URL('../tham-khao/anh-mau/', import.meta.url));

await mkdir(thuMuc, { recursive: true });
const trinhDuyet = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const trang = await trinhDuyet.newPage({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
  });
  await trang.goto(TRANG, { waitUntil: 'load' });
  await trang.waitForFunction(() => window.READY === true);
  await trang.evaluate(() => document.fonts.ready);

  for (const { ten, giay } of CANH) {
    await trang.evaluate((t) => {
      window.seekTo(t);
      return new Promise((xong) => requestAnimationFrame(() => xong()));   // chờ vẽ xong một khung
    }, giay);
    const duongDan = `${thuMuc}${ten}.png`;
    await trang.locator('canvas').screenshot({ path: duongDan });
    console.log(`${ten}.png: giây ${giay}`);
  }
} finally {
  await trinhDuyet.close();
}
