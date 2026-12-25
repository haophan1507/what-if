// Tình trạng soát của một tập, dùng chung cho chốt chặn ở gen-voice và cột "soát" của status.
// Luật cho gen hay không nằm ở duocGenGiong (lib/soat.mjs); file này chỉ đọc đĩa rồi gọi luật đó.

import fs from 'node:fs';
import path from 'node:path';
import {boMoc} from './moc-am.mjs';
import {vanTay, docSoat, duocGenGiong} from './soat.mjs';

// Mọi chNN.tts.txt của tập theo thứ tự, dạng {f, text} mà lib/soat.mjs nhận: đúng những file gen-voice đọc.
export const tepSoat = (thuMuc) =>
  (fs.existsSync(thuMuc) ? fs.readdirSync(thuMuc) : [])
    .filter((f) => /^ch\d+\.tts\.txt$/.test(f)).sort()
    .map((f) => ({f, text: fs.readFileSync(path.join(thuMuc, f), 'utf8')}));

// Vân tay của kịch bản, dùng chung cho lệnh soát và chốt chặn. Chỉ tính chữ giọng đọc: mốc hiệu ứng [tên giây]
// được bỏ như gen-voice bỏ, khoảng trắng gộp làm một, nên thêm hay dời mốc khi dựng không bắt soát lại.
export const vanTayTap = (thuMuc) =>
  vanTay(tepSoat(thuMuc).map(({f, text}) => ({f, text: boMoc(text).replace(/\s+/g, ' ')})));

// E là kết quả của duongTap; epJson là nội dung episode.json hoặc null.
// Trả {duoc, lyDo, ghiChu}. "soat": "mien" trong episode.json là miễn soát.
export const tinhTrangSoat = (E, epJson) => {
  if (epJson?.soat === 'mien') return {duoc: true, lyDo: 'được miễn soát', ghiChu: 'soát: miễn'};
  const file = path.join(E.goc, 'soat.md');
  let md = null;
  try {
    if (fs.existsSync(file)) md = fs.readFileSync(file, 'utf8');
  } catch {
    const lyDo = 'không đọc được soat.md';
    return {duoc: false, lyDo, ghiChu: `soát: ${lyDo}`};
  }
  const soat = md === null ? null : docSoat(md);
  const {duoc, lyDo} = duocGenGiong(soat, vanTayTap(path.dirname(E.script(1))));
  if (duoc) return {duoc, lyDo, ghiChu: 'soát: sạch'};
  // Số mục Cao mở chỉ nêu khi đó đúng là lý do từ chối.
  const soMo = lyDo.startsWith('còn ') ? soat.muc.filter((m) => m.muc === 'Cao' && m.trangThai === 'mở').length : 0;
  return {duoc, lyDo, ghiChu: soMo ? `soát: còn ${soMo} mục Cao mở` : `soát: ${lyDo}`};
};
