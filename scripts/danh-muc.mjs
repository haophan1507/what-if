// npm run danh-muc: sinh lại mục lục references/danh-muc.md và các trang references/danh-muc/ từ mã. Chạy sau khi thêm vai, bối cảnh hoặc đạo cụ.
import {docDanhMuc, ghiDanhMuc, veDanhMuc} from './lib/danh-muc.mjs';
import {tiengCoSan} from './lib/tieng.mjs';
import {ROOT} from './lib/paths.mjs';

try {
  const dm = docDanhMuc(ROOT, tiengCoSan(ROOT));
  const kq = veDanhMuc(dm);
  ghiDanhMuc(ROOT, kq);
  console.log(`đã ghi references/danh-muc.md và ${Object.keys(kq).length - 1} trang trong references/danh-muc/: ${dm.vai.length} vai, ${dm.boiCanh.length} bối cảnh, ${dm.do.length} đạo cụ, ${dm.tieng.length} tiếng`);
} catch (e) { console.error(e.message); process.exit(1); }
