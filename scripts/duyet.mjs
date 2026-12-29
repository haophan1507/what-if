// npm run duyet -- <mã>: gom lời, bảng cảnh, số phút, tiền giọng ước tính và danh sách cần vẽ mới vào một trang
// out/<mã>/duyet.md để người dùng duyệt một lần trước khi dựng cảnh và trước khi tốn tiền giọng.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {WORDS_PER_MIN} from './normalize-vi.mjs';
import {canHinhThat} from './lib/hinh-that.mjs';
import {tepSoat} from './lib/cho-gen.mjs';
import {ROOT} from './lib/paths.mjs';
import {caiDatGiong, chuDoc, kyTuGui} from './lib/voice.mjs';
import {soatTap} from './soat-bang-canh.mjs';

const ma = process.argv[2];
let kq;
try { kq = soatTap(ma); } catch (e) { console.error(e.message); process.exit(1); }
const {E, ep, cau, bang} = kq;
const tu = (s) => s.split(/\s+/).filter(Boolean).length;
const tatCa = Object.values(cau).flat();
const soTu = tatCa.reduce((a, c) => a + tu(c), 0);
const tepGia = path.join(ROOT, 'channel/giong.json');
const gia = fs.existsSync(tepGia) ? JSON.parse(fs.readFileSync(tepGia, 'utf8')) : null;
// Tính tiền theo đúng chữ gen-voice sẽ gửi: thẻ giọng {tên} cũng bị tính khi model hiểu thẻ.
const {model} = caiDatGiong({tap: ep.voice ?? {}, kenh: gia ?? {}});
const soKyTu = tepSoat(path.dirname(E.script(1))).reduce((a, {text}) => a + kyTuGui(chuDoc(text, model)), 0);
const tien = gia?.creditMoiKyTu ? `khoảng ${Math.round(soKyTu * gia.creditMoiKyTu)} credit GenMax (${soKyTu} ký tự, giọng ${gia.voiceId ?? 'chưa chọn'})` : `chưa có đơn giá (${soKyTu} ký tự); xem channel/giong.json`;
const soat = spawnSync('node', [path.join(ROOT, 'scripts/soat-kich-ban.mjs'), ma], {encoding: 'utf8'});
const o = (s) => s.replaceAll('|', '\\|');
const hinhThat = canHinhThat(bang);
const soCau = (c) => (c[0] === c[1] ? `${c[0]}` : `${c[0]}–${c[1]}`);
const TEN_GIO = {ngay: 'ngày', dem: 'đêm', 'hoang-hon': 'hoàng hôn'};
const gioVaBoCuc = (d) => [d.gio && (TEN_GIO[d.gio] ?? d.gio), d.boCuc && 'bố cục rộng'].filter(Boolean).join(', ');

const ra = [
  `# Duyệt kịch bản: ${ep.ten} (${ma})`,
  '',
  '| | |',
  '|---|---|',
  `| Chương có lời | ${Object.keys(cau).join(', ') || 'chưa có'} |`,
  `| Số câu, số từ | ${tatCa.length} câu, ${soTu} từ |`,
  `| Thời lượng ước tính | ${(soTu / WORDS_PER_MIN).toFixed(1)} phút (${WORDS_PER_MIN} từ mỗi phút) |`,
  `| Tiền giọng ước tính | ${tien} |`,
  `| Số nhịp hình | ${bang.reduce((a, c) => a + c.dong.length, 0)} |`,
  `| Cần vẽ mới | ${kq.canVe.length ? kq.canVe.join('; ') : 'không có'} |`,
  `| Hình thật cần tìm | ${hinhThat.length ? `${hinhThat.length} nhịp` : 'không có'} |`,
  '',
  ...(kq.loi.length ? ['## Lỗi của bảng cảnh (phải sửa trước khi duyệt)', '', ...kq.loi.map((l) => `- ${l}`), ''] : []),
  ...(kq.canhBao.length ? ['## Chú ý của bảng cảnh', '', ...kq.canhBao.map((l) => `- ${l}`), ''] : []),
  ...(hinhThat.length ? [
    '## Hình thật cần tìm', '',
    'Ảnh hoặc clip quay thật. Trợ lý đưa đường dẫn từng tệp để duyệt trước khi tải; nguồn ghi ở hinh-that.md của tập.', '',
    '| Chương | Câu | Cần tìm |', '|---|---|---|',
    ...hinhThat.map((h) => `| ${h.chuong} | ${soCau(h.cau)} | ${o(h.moTa)} |`), '',
  ] : []),
  '## Soát lời (con số, nguồn, từ nhạy cảm)',
  '',
  '```',
  (soat.stdout + soat.stderr).trim() || '(lệnh soát không in gì)',
  '```',
  '',
];
for (const [n, cs] of Object.entries(cau)) {
  const ch = bang.find((b) => b.chuong === Number(n));
  ra.push(`## Chương ${n}: ${ep.chapters.find((c) => c.n === Number(n))?.ten ?? ''}`, '');
  let canh = null, daIn = 0;
  for (const d of ch?.dong ?? []) {
    if (d.canh !== canh) { canh = d.canh; ra.push(`### Cảnh ${d.canh}: ${d.tenCanh}`, '', '| Câu | Lời | Hình |', '|---|---|---|'); }
    const loi = [];
    for (let k = Math.max(d.cau[0], daIn + 1); k <= d.cau[1]; k++) if (cs[k - 1]) loi.push(cs[k - 1]);
    daIn = Math.max(daIn, d.cau[1]);
    const hinh = [d.dienTa, d.boiCanh ? `ở ${d.boiCanh}${gioVaBoCuc(d) ? ` (${gioVaBoCuc(d)})` : ''}` : '', d.do.length ? `đồ: ${d.do.join(', ')}` : '', d.chu ? `chữ: ${d.chu}` : ''].filter(Boolean).join(' · ');
    ra.push(`| ${d.cau[0] === d.cau[1] ? d.cau[0] : `${d.cau[0]}–${d.cau[1]}`} | ${o(loi.join(' ')) || '(tiếp câu trên)'} | ${o(hinh)} |`);
    if (ch.dong[ch.dong.indexOf(d) + 1]?.canh !== canh) ra.push('');
  }
  if (!ch?.dong.length) ra.push(...cs.map((c, i) => `${i + 1}. ${c}`), '');
}
ra.push('## Quyết định', '', '- [ ] Duyệt lời', '- [ ] Duyệt hình (kể cả các thứ cần vẽ mới)', '- [ ] Đồng ý tiền giọng', '');
const tep = path.join(ROOT, 'out', ma, 'duyet.md');
fs.mkdirSync(path.dirname(tep), {recursive: true});
fs.writeFileSync(tep, ra.join('\n'));
console.log(`đã ghi ${path.relative(ROOT, tep)}: ${tatCa.length} câu, ${soTu} từ, ${kq.loi.length} lỗi bảng cảnh, ${kq.canVe.length} thứ cần vẽ mới, ${hinhThat.length} nhịp hình thật`);
process.exit(kq.loi.length ? 1 : 0);
