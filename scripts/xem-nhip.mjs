// node scripts/xem-nhip.mjs <mã> <1-7|1,3> [--tai=0.5]
// Bảng xem nhịp: mỗi nhịp một ảnh tĩnh, chụp ở giữa nhịp (--tai=0.5), ghép thành out/<mã>/nhip/canh-NN.png, mỗi cảnh một bảng.
// Mỗi ô ghi số nhịp, giây bắt đầu tính từ đầu audio, độ dài, tên nhịp.
// Nhịp đọc từ src/tap/<mã>/*.tsx: cảnh mở bằng dòng `// @@canh N`, nhịp viết `neo: '…', [lech: n,] ten: '…'` (lib/canh.mjs).
import fs from 'node:fs';
import path from 'node:path';
import {openBrowser, renderStill} from '@remotion/renderer';
import sharp from 'sharp';
import {chonCanh, docNhip, docThamSo, moTap, xepNhipMa} from './lib/canh.mjs';
import {GL_MAC_DINH} from './lib/may.mjs';
import {ROOT} from './lib/paths.mjs';

const COT = 3, W = 640, H = 360, NHAN = 40;
const LUONG = 4;

const chay = async () => {
  const {tu: [ma, chuoi], opt} = docThamSo(process.argv.slice(2), ['tai']);
  if (!ma || !chuoi) throw new Error('Cách dùng: node scripts/xem-nhip.mjs <mã> <1-7|1,3> [--tai=0.5]');
  const tai = Number(opt.tai || 0.5);
  if (!(tai >= 0 && tai <= 1)) throw new Error('--tai cần số từ 0 đến 1');
  const chromiumOptions = {gl: GL_MAC_DINH};
  const {serveUrl, cau, khoang, fps, chon} = await moTap(ma, chromiumOptions);

  // xếp nhịp của mọi cảnh trước khi chụp, để lỗi khai báo hiện ra ngay
  const thuMuc = path.join(ROOT, 'src', 'tap', ma);
  const nhip = docNhip(fs.readdirSync(thuMuc).filter((f) => f.endsWith('.tsx')).map((f) => fs.readFileSync(path.join(thuMuc, f), 'utf8')));
  const viec = chonCanh(chuoi, khoang).map((k) => {
    if (!nhip.get(k.id)?.length) throw new Error(`Cảnh ${k.id}: không thấy nhịp nào dưới dòng "// @@canh ${k.id}" trong src/tap/${ma}/`);
    return {k, ds: xepNhipMa(k, nhip.get(k.id), cau, fps)};
  });

  const ra = path.join(ROOT, 'out', ma, 'nhip');
  fs.mkdirSync(ra, {recursive: true});
  const browser = await openBrowser('chrome', {chromiumOptions});
  try {
    for (const {k, ds} of viec) {
      const {comp, inputProps} = await chon([k.id]);
      const o = [];
      const hang = [...ds];
      await Promise.all(Array.from({length: LUONG}, async () => {
        for (let n; (n = hang.shift());) {
          const frame = n.tu + Math.min(n.dai - 1, Math.floor(n.dai * tai));
          let anh;
          try {
            anh = (await renderStill({serveUrl, composition: comp, inputProps, frame, scale: W / comp.width, imageFormat: 'png',
              puppeteerInstance: browser, chromiumOptions, timeoutInMilliseconds: 120000})).buffer;
          } catch (e) { throw new Error(`Cảnh ${k.id}, nhịp ${n.so} (${n.ten}) chụp lỗi: ${e.message}`); }
          const chu = `#${n.so} · ${((k.tu + n.tu) / fps).toFixed(1)}s · dài ${(n.dai / fps).toFixed(1)}s · ${n.ten}`.replace(/&/g, '&amp;').replace(/</g, '&lt;');
          const nhan = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${NHAN}"><text x="10" y="27" font-size="21" fill="#FFFAE3" font-family="Be Vietnam Pro, Arial, sans-serif">${chu}</text></svg>`);
          const left = ((n.so - 1) % COT) * W, top = Math.floor((n.so - 1) / COT) * (H + NHAN);
          o.push({input: nhan, left, top}, {input: anh, left, top: top + NHAN});
        }
      }));
      const file = path.join(ra, `canh-${String(k.id).padStart(2, '0')}.png`);
      await sharp({create: {width: Math.min(COT, ds.length) * W, height: Math.ceil(ds.length / COT) * (H + NHAN), channels: 3, background: '#0D0C2B'}})
        .composite(o).png().toFile(file);
      console.log(`cảnh ${k.id} (${k.ten}): ${ds.length} nhịp, ${path.relative(ROOT, file)}`);
    }
  } finally { await browser.close({silent: true}); }
};

try { await chay(); } catch (e) { console.error(`\n${e.message}`); process.exit(1); }
