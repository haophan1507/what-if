#!/usr/bin/env node
// Lớp máy của bước soát kịch bản trước giọng đọc (references/soat-truoc-giong.md). Không sửa kịch bản.
// Cách dùng:  node scripts/soat-kich-ban.mjs wi001 [--ghi] [--chot]
//   không cờ: in các bảng (chữ số còn sót, câu có con số chưa đủ nguồn, con số, từ rủi ro, đoạn mở đầu)
//   --ghi:    tạo soat.md, hoặc thay phần "Bảng của lớp máy"; không đụng bảng Phát hiện
//   --chot:   ghi vân tay kịch bản hiện tại và ngày soát vào soat.md; từ chối khi lời kể còn chữ số
// Luật và danh sách từ nằm ở channel/soat.json. Số nguồn [n] đọc từ nhap-chNN.md, đối chiếu với nguon.md.

import fs from 'node:fs';
import path from 'node:path';
import {ROOT, duongTap} from './lib/paths.mjs';
import {tepSoat, vanTayTap} from './lib/cho-gen.mjs';
import {bangSo, timTuRuiRo, chuSoConSot, soatNguon, docSoat, CHUA_CHOT} from './lib/soat.mjs';

const MUC_MAY = '## Bảng của lớp máy';

// Thay phần "Bảng của lớp máy" trong soat.md, hoặc nối vào cuối nếu chưa có. Phần khác giữ nguyên.
const ghepBangMay = (md, phanMay) => {
  const dau = md.search(new RegExp(`^${MUC_MAY}[ \\t\\r]*$`, 'm'));
  if (dau < 0) return `${md.trimEnd()}\n\n${phanMay}`;
  const sau = md.slice(dau + MUC_MAY.length).search(/^## /m);
  const duoi = sau < 0 ? '' : `\n${md.slice(dau + MUC_MAY.length + sau)}`;
  return md.slice(0, dau) + phanMay + duoi;
};

// Ghi vân tay và ngày soát vào hai dòng đầu file. Thiếu một trong hai thì báo lỗi, không ghi nửa vời.
const chotSoat = (md, vt, ngay) => {
  const dongVanTay = new RegExp(`^([ \\t]*- Vân tay kịch bản:[ \\t]*)(?:[0-9a-f]{16}|${CHUA_CHOT})`, 'm');
  const dongNgay = /^([ \t]*- Ngày soát:).*?(\r?)$/m;
  if (!dongVanTay.test(md)) throw new Error('không thay được dòng "Vân tay kịch bản"');
  if (!dongNgay.test(md)) throw new Error('thiếu dòng "Ngày soát"');
  return md.replace(dongVanTay, `$1${vt}`).replace(dongNgay, `$1 ${ngay}$2`);
};

const doc = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null);
const o = (v) => String(v).replace(/\|/g, '\\|');
const bang = (cot, hang) =>
  hang.length
    ? [cot, cot.map(() => '---'), ...hang].map((h) => `| ${h.map(o).join(' | ')} |`).join('\n')
    : 'Không tìm thấy dòng nào.';
const cho = (e) => `${e.f.replace('.tts.txt', '')}:${e.dong}`;

const bangChuSo = (ds) =>
  `### Chữ số còn trong lời kể\n\n${bang(['Chỗ', 'Chữ số', 'Câu'], ds.map((e) => [cho(e), e.chu, e.cau]))}`;

const bangNguon = ({tong, thieu}) =>
  `### Câu có con số chưa đủ nguồn\n\n${tong} câu có con số, ${tong - thieu.length} câu đủ nguồn, ${thieu.length} câu cần xem.\n\n` +
  bang(['Chỗ', 'Cụm số', 'Vấn đề', 'Câu'], thieu.map((e) => [cho(e), e.cum, e.vanDe, e.cau]));

const bangCacSo = (chuong, donVi) => {
  const thuTu = (d) => donVi.indexOf(d);
  // sort giữ nguyên thứ tự chương và dòng trong cùng một đơn vị
  const hang = bangSo(chuong, donVi)
    .sort((a, b) => thuTu(a.donVi) - thuTu(b.donVi))
    .map((e) => [e.donVi, e.cum, cho(e), e.cau]);
  return `### Con số\n\n${bang(['Đơn vị', 'Cụm số', 'Chỗ', 'Câu'], hang)}`;
};

const bangRuiRo = (chuong, tu) => {
  const ds = timTuRuiRo(chuong, tu);
  const dem = chuong.map(({f}) => `${f.replace('.tts.txt', '')}: ${ds.filter((e) => e.f === f).length}`).join(', ');
  const hang = ds.map((e) => [cho(e), e.tu, e.moDau ? 'có' : '', e.cau]);
  return `### Từ rủi ro\n\nSố lần theo file: ${dem}.\n\n${bang(['Chỗ', 'Từ', 'Trong 150 chữ đầu', 'Câu'], hang)}`;
};

const main = (args) => {
  const la = args.filter((a) => a.startsWith('--') && a !== '--ghi' && a !== '--chot');
  if (la.length) throw new Error(`Không hiểu cờ ${la.join(', ')} (chỉ có --ghi và --chot)`);
  const ghi = args.includes('--ghi');
  const chot = args.includes('--chot');
  const ma = args.find((a) => !a.startsWith('--'));
  const E = duongTap(ma);
  const thuMuc = path.dirname(E.script(1));

  const chuong = tepSoat(thuMuc);
  const rong = chuong.filter((c) => !c.text.trim()).map((c) => c.f);
  if (!chuong.length || rong.length) throw new Error(`${ma}: chưa có lời kể trong script/${rong.join(', ')}, chưa soát được`);

  const {luat, tuRuiRo, donVi} = JSON.parse(fs.readFileSync(path.join(ROOT, 'channel/soat.json'), 'utf8'));
  const chuSo = luat.khongChuSoTrongTts ? chuSoConSot(chuong) : [];
  const nhap = Object.fromEntries(chuong.map(({f}) => [f, doc(path.join(E.goc, `nhap-${f.replace('.tts.txt', '.md')}`))]));
  const moDau = chuong[0].text.trim().split(/\s+/).slice(0, 150).join(' ');

  const cacBang = [
    luat.khongChuSoTrongTts && bangChuSo(chuSo),
    luat.cauCoSoPhaiCoNguon && bangNguon(soatNguon(chuong, nhap, doc(path.join(E.goc, 'nguon.md')), donVi)),
    bangCacSo(chuong, donVi),
    bangRuiRo(chuong, tuRuiRo),
    `### Mở đầu\n\n150 chữ mở đầu chương 1:\n\n> ${moDau}`,
  ].filter(Boolean).join('\n\n');

  if (!ghi && !chot) return console.log(`\n== ${path.basename(E.goc)}: ${chuong.length} chương ==\n\n${cacBang}`);

  const file = path.join(E.goc, 'soat.md');
  const noi = path.relative(ROOT, file);
  const homNay = new Date().toLocaleDateString('sv'); // yyyy-mm-dd theo giờ máy
  const vt = vanTayTap(thuMuc);
  let md = doc(file)?.normalize('NFC') ?? null;

  if (ghi) {
    const phanMay = `${MUC_MAY}\n\n${cacBang}\n`;
    md = md === null ? `# Soát trước giọng: ${ma}

- Ngày soát: ${homNay}
- Vân tay kịch bản: ${CHUA_CHOT}
- Lớp đọc: chưa chạy

## Phát hiện

| Mã | Mức | Loại | Chỗ | Câu gốc | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|---|---|

${phanMay}` : ghepBangMay(md, phanMay);
  }

  if (chot) {
    if (md === null) throw new Error(`Chưa có ${noi}, chạy với --ghi trước`);
    if (chuSo.length) throw new Error(`Chưa chốt được ${noi}: lời kể còn chữ số ở ${chuSo.map(cho).join(', ')} (normalize-vi --fix)`);
    const soat = docSoat(md);
    if (!soat.hopLe) throw new Error(`Chưa chốt được ${noi}: ${soat.loi}`);
    try {
      md = chotSoat(md, vt, homNay);
    } catch (e) {
      throw new Error(`Chưa chốt được ${noi}: ${e.message}`);
    }
  }

  fs.writeFileSync(file, md);
  if (ghi) console.log(`Đã ghi bảng của lớp máy vào ${noi}`);
  if (chot) console.log(`Đã chốt ${noi}: vân tay ${vt}, ngày ${homNay}`);
};

try {
  main(process.argv.slice(2));
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
