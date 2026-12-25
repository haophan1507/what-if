// npm run khung-canh -- <mã> <chương>: sinh src/tap/<mã>/chuong-N.tsx từ bang-canh.md.
// Tệp đã có thì KHÔNG ghi đè: chỉ so lời hiện tại với mã, báo câu chưa có nhịp và neo không còn câu (thoát 1 nếu lệch).
import fs from 'node:fs';
import path from 'node:path';
import {docDanhMuc} from './lib/danh-muc.mjs';
import {sinhKhung, soVoiMa} from './lib/khung-canh.mjs';
import {ROOT} from './lib/paths.mjs';
import {soatTap} from './soat-bang-canh.mjs';

const [ma, so] = process.argv.slice(2);
const chuong = Number(so);
try {
  if (!ma || !Number.isInteger(chuong) || chuong < 1) throw new Error('Cách dùng: npm run khung-canh -- <mã> <chương>');
  const kq = soatTap(ma);
  const cau = kq.cau[chuong];
  if (!cau) throw new Error(`Chương ${chuong} của ${ma} chưa có lời (script/ch${String(chuong).padStart(2, '0')}.tts.txt trống hoặc chưa khai trong episode.json)`);
  const tep = path.join(ROOT, 'src/tap', ma, `chuong-${chuong}.tsx`), ten = path.relative(ROOT, tep);
  if (fs.existsSync(tep)) {
    const {cauChuaCoNhip, neoMoCoi} = soVoiMa(cau, fs.readFileSync(tep, 'utf8'));
    for (const i of cauChuaCoNhip) console.log(`  câu ${i} chưa có nhịp: ${cau[i - 1]}`);
    for (const n of neoMoCoi) console.log(`  neo không còn câu nào: "${n}"`);
    console.log(`${ten} đã có, không ghi đè: ${cauChuaCoNhip.length} câu chưa có nhịp, ${neoMoCoi.length} neo không còn câu`);
    process.exit(cauChuaCoNhip.length || neoMoCoi.length ? 1 : 0);
  }
  if (kq.loi.length) throw new Error(`Bảng cảnh còn ${kq.loi.length} lỗi, chạy "node scripts/soat-bang-canh.mjs ${ma}" và sửa trước:\n  ${kq.loi.join('\n  ')}`);
  const ch = kq.bang.find((b) => b.chuong === chuong);
  fs.mkdirSync(path.dirname(tep), {recursive: true});
  fs.writeFileSync(tep, sinhKhung(ch, cau, {ma, chuong, dm: docDanhMuc(ROOT)}));
  console.log(`đã ghi ${ten}: ${ch.dong.length} nhịp. Thêm vào src/tap/${ma}/index.ts: import {CHUONG${chuong}} from './chuong-${chuong}'; rồi nối ...CHUONG${chuong} vào danh sách canh.`);
  if (kq.canVe.length) console.log(`cần vẽ mới trước khi điền cảnh: ${kq.canVe.join('; ')}`);
} catch (e) { console.error(e.message); process.exit(1); }
