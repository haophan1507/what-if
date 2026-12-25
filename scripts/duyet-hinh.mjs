// node scripts/duyet-hinh.mjs [tiền tố…]   xuất khung 45 của mọi bảng duyệt khớp vào out/duyet-hinh/<id>.png
// Không tiền tố thì xóa các ảnh Bang*.png cũ trong out/duyet-hinh/ trước khi xuất (số trang đổi theo dữ liệu).
// node scripts/duyet-hinh.mjs --goc        xuất XemCanh của mọi bối cảnh (trừ tron), ngày và đêm, không người,
//                                          vào out/duyet-hinh/goc/<tên>-<giờ>.png
import fs from 'node:fs';
import path from 'node:path';
import {getCompositions, openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import {docThamSo, dongGoi, thuMucBundle} from './lib/canh.mjs';
import {docDanhMuc} from './lib/danh-muc.mjs';
import {chonComp, chonTepXoa} from './lib/duyet-hinh.mjs';
import {GL_MAC_DINH} from './lib/may.mjs';
import {ROOT} from './lib/paths.mjs';

const KHUNG = 45;

const chay = async () => {
  const {tu, opt} = docThamSo(process.argv.slice(2), ['goc']);
  const goc = 'goc' in opt;
  if (goc && tu.length) throw new Error('--goc xuất mọi bối cảnh, không nhận tiền tố');

  const chromiumOptions = {gl: GL_MAC_DINH};
  const serveUrl = await dongGoi(thuMucBundle());

  const ra = path.join(ROOT, 'out/duyet-hinh', goc ? 'goc' : '');
  const browser = await openBrowser('chrome', {chromiumOptions});
  const chung = {serveUrl, puppeteerInstance: browser, chromiumOptions, timeoutInMilliseconds: 120000};
  try {
    let viec; // [{ten, comp, inputProps}]
    if (goc) {
      const canh = docDanhMuc(ROOT).boiCanh.map((b) => b.ten).filter((t) => t !== 'tron');
      viec = [];
      for (const ten of canh) {
        for (const gio of ['ngay', 'dem']) {
          const inputProps = {ten, gio, nguoi: false};
          viec.push({ten: `${ten}-${gio}`, inputProps, comp: await selectComposition({...chung, id: 'XemCanh', inputProps})});
        }
      }
    } else {
      const ds = await getCompositions(serveUrl, chung);
      const ids = chonComp(ds.map((c) => c.id), tu);
      if (!ids.length) throw new Error(`Không bảng duyệt nào khớp: ${tu.join(', ')}. Đang có: ${chonComp(ds.map((c) => c.id), []).join(', ')}`);
      viec = ids.map((id) => ({ten: id, inputProps: {}, comp: ds.find((c) => c.id === id)}));
    }
    fs.mkdirSync(ra, {recursive: true});
    if (!goc && !tu.length) {
      const tepCu = fs.readdirSync(ra, {withFileTypes: true}).filter((d) => d.isFile()).map((d) => d.name);
      for (const t of chonTepXoa(tepCu)) fs.rmSync(path.join(ra, t));
    }
    for (const {ten, comp, inputProps} of viec) {
      const tep = path.join(ra, `${ten}.png`);
      await renderStill({...chung, composition: comp, inputProps, frame: KHUNG, output: tep, imageFormat: 'png', overwrite: true})
        .catch((e) => { throw new Error(`${ten} chụp lỗi: ${e.message}`); });
      console.log(`đã ghi ${path.relative(ROOT, tep)}`);
    }
  } finally { await browser.close({silent: true}); }
};

try { await chay(); } catch (e) { console.error(`\n${e.message}`); process.exit(1); }
