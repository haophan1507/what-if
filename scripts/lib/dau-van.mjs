// Dấu vân của một nhóm file: băm nội dung (không dùng giờ sửa file), để biết clip đã xuất còn khớp mã và mốc câu không.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {ROOT} from './paths.mjs';

// File ẩn (.DS_Store) bỏ qua. Đường dẫn không có thì statSync ném lỗi.
const lietKe = (p) => fs.statSync(p).isDirectory()
  ? fs.readdirSync(p).filter((f) => !f.startsWith('.')).flatMap((f) => lietKe(path.join(p, f)))
  : [p];

/** duongDan: file hoặc thư mục (lấy mọi file bên trong), thứ tự không ảnh hưởng. */
export const dauVan = (duongDan) => {
  const tep = [...new Set(duongDan.flatMap((p) => lietKe(path.resolve(p))))].sort();
  const h = createHash('sha256');
  for (const f of tep) {
    h.update(`${path.relative(ROOT, f)}\0${createHash('sha256').update(fs.readFileSync(f)).digest('hex')}\n`);
  }
  return h.digest('hex');
};
