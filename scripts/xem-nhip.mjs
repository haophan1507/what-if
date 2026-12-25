// node scripts/xem-nhip.mjs <mã> <1-7|1,3> [--tai=0.5 | --hai-luot]
// --hai-luot: mỗi nhịp hai ô cạnh nhau, chụp ở 35% và 90% của nhịp, để thấy cả lúc đang chuyển động và lúc đã yên.
// Bảng xem nhịp: mỗi nhịp một ảnh tĩnh, chụp ở giữa nhịp (--tai=0.5), ghép thành out/<mã>/nhip/canh-NN.png, mỗi cảnh một bảng.
// Mỗi ô ghi số nhịp, giây bắt đầu tính từ đầu audio, độ dài, tên nhịp; dòng dưới là neo.
// Cuối cùng in danh sách nhịp ngắn hơn 1,5 giây và chữ hiện dưới 1 giây; chỉ nhắc, không dừng.
// Số nhịp, khung, tên và neo đều lấy từ xepNhip của bộ chạy (props.khoang của HoatHinh), không dò trong mã.
import fs from 'node:fs';
import path from 'node:path';
import {openBrowser, renderStill} from '@remotion/renderer';
import sharp from 'sharp';
import {canhBaoNhip, chonCanh, docThamSo, inCanhBao, moTap} from './lib/canh.mjs';
import {GL_MAC_DINH} from './lib/may.mjs';
import {ROOT} from './lib/paths.mjs';

const NHAN = 64;
const LUONG = 4;
// cắt theo số chữ, vừa bề ngang một ô
const cat = (s, toiDa) => (s.length > toiDa ? `${s.slice(0, toiDa - 1).trimEnd()}…` : s);
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const chay = async () => {
  const {tu: [ma, chuoi], opt} = docThamSo(process.argv.slice(2), ['tai', 'hai-luot']);
  if (!ma || !chuoi) throw new Error('Cách dùng: node scripts/xem-nhip.mjs <mã> <1-7|1,3> [--tai=0.5 | --hai-luot]');
  const hai = 'hai-luot' in opt;
  const COT = hai ? 2 : 3, W = hai ? 480 : 640, H = (W * 9) / 16;
  const tai = Number(opt.tai || 0.5);
  const moc = hai ? [0.35, 0.9] : [tai];
  if (!(tai >= 0 && tai <= 1)) throw new Error('--tai cần số từ 0 đến 1');
  const chromiumOptions = {gl: GL_MAC_DINH};
  const {serveUrl, khoang, fps, chon} = await moTap(ma, chromiumOptions);

  // soát nhịp của mọi cảnh trước khi chụp, để lỗi khai báo hiện ra ngay
  const viec = chonCanh(chuoi, khoang).map((k) => {
    if (typeof k.nhip === 'string') throw new Error(k.nhip);
    if (!k.nhip.length) throw new Error(`Cảnh ${k.id}: không có nhịp nào`);
    return {k, ds: k.nhip.map((n, i) => ({...n, so: i + 1}))};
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
          const anh = [];
          for (const m of moc) {
            const frame = n.tu + Math.min(n.dai - 1, Math.floor(n.dai * m));
            try {
              anh.push((await renderStill({serveUrl, composition: comp, inputProps, frame, scale: W / comp.width, imageFormat: 'png',
                puppeteerInstance: browser, chromiumOptions, timeoutInMilliseconds: 120000})).buffer);
            } catch (e) { throw new Error(`Cảnh ${k.id}, nhịp ${n.so} (${n.ten}) chụp lỗi: ${e.message}`); }
          }
          const chu = cat(`#${n.so} · ${((k.tu + n.tu) / fps).toFixed(1)}s · dài ${(n.dai / fps).toFixed(1)}s · ${n.ten}`, 56);
          const nhan = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${NHAN}"><text x="10" y="27" font-size="21" fill="#FFFAE3" font-family="Be Vietnam Pro, Arial, sans-serif">${xml(chu)}</text><text x="10" y="53" font-size="18" fill="#97CED1" font-family="Be Vietnam Pro, Arial, sans-serif">${xml(cat(`neo: ${n.neo}`, 64))}</text></svg>`);
          const left = ((n.so - 1) % COT) * W * moc.length, top = Math.floor((n.so - 1) / COT) * (H + NHAN);
          o.push({input: nhan, left, top}, ...anh.map((input, j) => ({input, left: left + j * W, top: top + NHAN})));
        }
      }));
      const file = path.join(ra, `canh-${String(k.id).padStart(2, '0')}.png`);
      await sharp({create: {width: Math.min(COT, ds.length) * W * moc.length, height: Math.ceil(ds.length / COT) * (H + NHAN), channels: 3, background: '#0D0C2B'}})
        .composite(o).png().toFile(file);
      console.log(`cảnh ${k.id} (${k.ten}): ${ds.length} nhịp, ${path.relative(ROOT, file)}`);
    }
  } finally { await browser.close({silent: true}); }
  inCanhBao(canhBaoNhip(viec.map(({k}) => k), fps));
};

try { await chay(); } catch (e) { console.error(`\n${e.message}`); process.exit(1); }
