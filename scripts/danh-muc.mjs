// npm run danh-muc: sinh lại references/danh-muc.md từ mã. Chạy sau khi thêm vai, bối cảnh hoặc đạo cụ.
import fs from 'node:fs';
import path from 'node:path';
import {docDanhMuc, veDanhMuc} from './lib/danh-muc.mjs';
import {tiengCoSan} from './lib/tieng.mjs';
import {ROOT} from './lib/paths.mjs';

try {
  const dm = docDanhMuc(ROOT, tiengCoSan(ROOT));
  fs.writeFileSync(path.join(ROOT, 'references/danh-muc.md'), veDanhMuc(dm));
  console.log(`đã ghi references/danh-muc.md: ${dm.vai.length} vai, ${dm.boiCanh.length} bối cảnh, ${dm.do.length} đạo cụ, ${dm.tieng.length} tiếng`);
} catch (e) { console.error(e.message); process.exit(1); }
