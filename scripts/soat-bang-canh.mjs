// node scripts/soat-bang-canh.mjs <mã>: soát bang-canh.md với danh mục hình và với số câu của từng chương.
// Thoát 1 khi có lỗi. Luôn in danh sách "cần vẽ mới" (các tên viết kèm dấu +).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {docBangCanh, soatBangCanh, tachDoan} from './lib/bang-canh.mjs';
import {docDanhMuc} from './lib/danh-muc.mjs';
import {duongTap, ROOT} from './lib/paths.mjs';
import {tiengCoSan, tiengThieu} from './lib/tieng.mjs';

/** Đọc tập: các chương có lời, câu của từng chương, bảng cảnh và kết quả soát. */
export const soatTap = (ma, root = ROOT) => {
  const E = duongTap(ma, root);
  const ep = JSON.parse(fs.readFileSync(path.join(E.goc, 'episode.json'), 'utf8'));
  const cau = {}, kichBan = [];
  for (const {n} of ep.chapters) {
    const t = fs.existsSync(E.script(n)) ? fs.readFileSync(E.script(n), 'utf8') : '';
    if (t.trim()) { cau[n] = tachDoan(t).flat(); kichBan.push(t); }
  }
  const tep = path.join(E.goc, 'bang-canh.md');
  const bang = docBangCanh(fs.existsSync(tep) ? fs.readFileSync(tep, 'utf8') : '');
  const soCau = Object.fromEntries(Object.entries(cau).map(([n, c]) => [n, c.length]));
  const kq = soatBangCanh(bang, docDanhMuc(root), soCau);
  // Tiếng dùng trong lời kể hoặc sfx-moc.json mà kho chưa có: báo ngay ở đây, không để tới bước trộn mới dừng.
  const tepKhai = path.join(E.goc, 'sfx-moc.json');
  let khai = {};
  if (fs.existsSync(tepKhai)) {
    try { khai = JSON.parse(fs.readFileSync(tepKhai, 'utf8')); } catch (e) { kq.loi.push(`sfx-moc.json không đọc được: ${e.message}`); }
  }
  const thieu = tiengThieu({kichBan, khai, coSan: tiengCoSan(root)});
  kq.loi.push(...thieu.map((ten) => `tiếng "${ten}" chưa có trong public/sfx/ (xem mục tiếng trong references/danh-muc.md)`));
  return {E, ep, cau, bang, ...kq};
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
