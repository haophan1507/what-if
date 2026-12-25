// node scripts/soat-bang-canh.mjs <mã>: soát bang-canh.md với danh mục hình và với số câu của từng chương.
// Thoát 1 khi có lỗi. Luôn in danh sách "cần vẽ mới" (các tên viết kèm dấu +).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {docBangCanh, soatBangCanh, tachDoan} from './lib/bang-canh.mjs';
import {docDanhMuc} from './lib/danh-muc.mjs';
import {duongTap, ROOT} from './lib/paths.mjs';

/** Đọc tập: các chương có lời, câu của từng chương, bảng cảnh và kết quả soát. */
export const soatTap = (ma, root = ROOT) => {
  const E = duongTap(ma, root);
  const ep = JSON.parse(fs.readFileSync(path.join(E.goc, 'episode.json'), 'utf8'));
  const cau = {};
  for (const {n} of ep.chapters) {
    const t = fs.existsSync(E.script(n)) ? fs.readFileSync(E.script(n), 'utf8') : '';
    if (t.trim()) cau[n] = tachDoan(t).flat();
  }
  const tep = path.join(E.goc, 'bang-canh.md');
  const bang = docBangCanh(fs.existsSync(tep) ? fs.readFileSync(tep, 'utf8') : '');
  const soCau = Object.fromEntries(Object.entries(cau).map(([n, c]) => [n, c.length]));
  return {E, ep, cau, bang, ...soatBangCanh(bang, docDanhMuc(root), soCau)};
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const kq = soatTap(process.argv[2]);
    const dong = kq.bang.reduce((a, c) => a + c.dong.length, 0);
    console.log(`bảng cảnh ${process.argv[2]}: ${dong} nhịp, ${kq.loi.length} lỗi, ${kq.canhBao.length} cảnh báo, ${kq.canVe.length} thứ cần vẽ mới`);
    for (const l of kq.loi) console.log(`  LỖI ${l}`);
    for (const l of kq.canhBao) console.log(`  chú ý ${l}`);
    for (const l of kq.canVe) console.log(`  cần vẽ mới: ${l}`);
    process.exit(kq.loi.length ? 1 : 0);
  } catch (e) { console.error(e.message); process.exit(1); }
}
