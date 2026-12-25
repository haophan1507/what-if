// node scripts/duyet-hinh.mjs [tiền tố…]   xuất khung 45 của mọi bảng duyệt khớp vào out/duyet-hinh/<id>.png
// Không tiền tố thì xóa các ảnh Bang*.png cũ trong out/duyet-hinh/ trước khi xuất (số trang đổi theo dữ liệu).
// node scripts/duyet-hinh.mjs --goc        xuất XemCanh của mọi bối cảnh (trừ tron), ngày và đêm, không người,
//                                          vào out/duyet-hinh/goc/<tên>-<giờ>.png
// node scripts/duyet-hinh.mjs --so-sanh    chụp lại (bố cục thuong) tám nơi cũ, đòi đủ 16 ảnh mốc trong tham-khao/goc-truoc-kho-rong/,
//                                          rồi ghép cũ cạnh mới thành out/duyet-hinh/so-sanh-<tên>.png (trên ngày, dưới đêm)
import fs from 'node:fs';
import path from 'node:path';
import {getCompositions, openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import sharp from 'sharp';
import {docThamSo, dongGoi, thuMucBundle} from './lib/canh.mjs';
import {docDanhMuc} from './lib/danh-muc.mjs';
import {chonComp, chonTepXoa, NOI_CU, oSoSanh, tepMocThieu} from './lib/duyet-hinh.mjs';
import {GL_MAC_DINH} from './lib/may.mjs';
import {ROOT} from './lib/paths.mjs';

const KHUNG = 45;
const MOC = path.join(ROOT, 'tham-khao/goc-truoc-kho-rong');

const ghepSoSanh = async (ten, ra) => {
  const lop = await Promise.all(oSoSanh(ten).map(async ({tep, trai, tren}) => {
    const [ban, anh] = tep.split('/');
    const nguon = path.join(ban === 'goc' ? MOC : path.join(ra, ban), `${anh}.png`);
    return {input: await sharp(nguon).resize(960, 540).toBuffer(), left: trai, top: tren};
  }));
  const dich = path.join(ra, `so-sanh-${ten}.png`);
  await sharp({create: {width: 1920, height: 1080, channels: 3, background: '#000000'}}).composite(lop).png().toFile(dich);
  console.log(`đã ghi ${path.relative(ROOT, dich)}`);
};

const chay = async () => {
  const {tu, opt} = docThamSo(process.argv.slice(2), ['goc', 'so-sanh']);
  const goc = 'goc' in opt, soSanh = 'so-sanh' in opt;
  if (goc && soSanh) throw new Error('Chỉ chọn một trong --goc và --so-sanh');
  if ((goc || soSanh) && tu.length) throw new Error(`--${goc ? 'goc' : 'so-sanh'} xuất mọi bối cảnh, không nhận tiền tố`);

  // --so-sanh: mỗi nơi cũ là một ảnh ghép; đủ ảnh mốc mới đóng gói
  const noiMoc = soSanh ? NOI_CU : [];
  if (soSanh) {
    const thieu = tepMocThieu(fs.existsSync(MOC) ? fs.readdirSync(MOC) : []);
    if (thieu.length) throw new Error(`Thiếu ${thieu.length} ảnh mốc trong ${path.relative(ROOT, MOC)}/: ${thieu.join(', ')}`);
  }

  const chromiumOptions = {gl: GL_MAC_DINH};
  const serveUrl = await dongGoi(thuMucBundle());

  const ra = path.join(ROOT, 'out/duyet-hinh', goc ? 'goc' : '');
  const browser = await openBrowser('chrome', {chromiumOptions});
  const chung = {serveUrl, puppeteerInstance: browser, chromiumOptions, timeoutInMilliseconds: 120000};
  try {
    let viec; // [{ten, comp, inputProps}]
    if (goc || soSanh) {
      const canh = soSanh ? noiMoc : docDanhMuc(ROOT).boiCanh.map((b) => b.ten).filter((t) => t !== 'tron');
      viec = [];
      for (const ten of canh) {
        for (const gio of ['ngay', 'dem']) {
          const inputProps = {ten, gio, boCuc: 'thuong', nguoi: false};
          viec.push({ten: `${soSanh ? 'moi/' : ''}${ten}-${gio}`, inputProps, comp: await selectComposition({...chung, id: 'XemCanh', inputProps})});
        }
      }
    } else {
      const ds = await getCompositions(serveUrl, chung);
      const ids = chonComp(ds.map((c) => c.id), tu);
      if (!ids.length) throw new Error(`Không bảng duyệt nào khớp: ${tu.join(', ')}. Đang có: ${chonComp(ds.map((c) => c.id), []).join(', ')}`);
      viec = ids.map((id) => ({ten: id, inputProps: {}, comp: ds.find((c) => c.id === id)}));
    }
    fs.mkdirSync(soSanh ? path.join(ra, 'moi') : ra, {recursive: true});
    if (!goc && !soSanh && !tu.length) {
      const tepCu = fs.readdirSync(ra, {withFileTypes: true}).filter((d) => d.isFile()).map((d) => d.name);
      for (const t of chonTepXoa(tepCu)) fs.rmSync(path.join(ra, t));
    }
    for (const {ten, comp, inputProps} of viec) {
      const tep = path.join(ra, `${ten}.png`);
      await renderStill({...chung, composition: comp, inputProps, frame: KHUNG, output: tep, imageFormat: 'png', overwrite: true})
        .catch((e) => { throw new Error(`${ten} chụp lỗi: ${e.message}`); });
      console.log(`đã ghi ${path.relative(ROOT, tep)}`);
    }
    for (const ten of noiMoc) await ghepSoSanh(ten, ra);
  } finally { await browser.close({silent: true}); }
};

try { await chay(); } catch (e) { console.error(`\n${e.message}`); process.exit(1); }
