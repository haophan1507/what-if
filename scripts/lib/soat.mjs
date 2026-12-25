// Lõi bước soát kịch bản trước giọng đọc. Mọi hàm đều thuần: không đọc ghi file.
// Danh sách từ, đơn vị đếm, bản nháp và danh sách nguồn do nơi gọi truyền vào.
// Chuong = {f: 'ch01.tts.txt', text: string}

import {createHash} from 'node:crypto';
import {MOC_SRC} from './moc-am.mjs';

const chuanHoa = (s) =>
  s.normalize('NFC').replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').replace(/\n+$/, '');
const thuong = (s) => s.normalize('NFC').toLowerCase();
const thoat = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const xep = (chuong) =>
  [...chuong].sort((a, b) => a.f.localeCompare(b.f)).map(({f, text}) => ({f, text: chuanHoa(text)}));

// Mẫu khớp nguyên chữ cho một trong các từ hay cụm từ, cụm dài được thử trước.
const nhomTu = (ds) =>
  ds.map((t) => thoat(thuong(t)).replace(/ +/g, '\\s+')).sort((a, b) => b.length - a.length).join('|');

// Các câu của một chương, kèm số dòng (từ 1) và vị trí đầu câu trong chương.
const cacCau = (text) => {
  const kq = [];
  let dau = 0;
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/\S.*?(?:[.!?…]+["”'’]?(?=\s|$)|$)/g))
      kq.push({dong: i + 1, cau: m[0], viTri: dau + m.index});
    dau += line.length + 1;
  });
  return kq;
};

export const vanTay = (chuong) => {
  const hash = createHash('sha256');
  for (const {f, text} of xep(chuong)) hash.update(`${f}\0${text}\0`);
  return hash.digest('hex').slice(0, 16);
};

const SO = 'một|hai|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín|mười|mươi|trăm|nghìn|ngàn|vạn|triệu|vài|mấy|nửa|chục|dăm';
// Những chữ chỉ là số khi nằm giữa hay cuối một số ghép ("ngày mốt" thì không phải).
// "không" chỉ tính khi đứng ngay trước "trăm" ("một nghìn không trăm năm mươi").
const SO_NOI = 'mốt|linh|lẻ|nhăm|tỷ|không\\s+trăm';

// Phần thập phân: "không phẩy không năm", "hai phẩy năm".
const PHAY = `phẩy(?:\\s+(?:không|${SO}|${SO_NOI}))+`;
const CUM_SO = `(?:không\\s+${PHAY}|${SO})(?:\\s+(?:${SO}|${SO_NOI}|${PHAY}))*`;

export const bangSo = (chuong, donVi) => {
  donVi = donVi.filter((d) => d.trim()); // chuỗi rỗng sẽ tạo một nhánh mẫu khớp mọi chỗ
  if (!donVi.length) return [];
  const goc = new Map(donVi.map((d) => [thuong(d), d]));
  const mau = new RegExp(
    `(?<![\\p{L}\\p{N}])${CUM_SO}\\s+(${nhomTu(donVi)})(?![\\p{L}\\p{N}])`,
    'giu',
  );
  return xep(chuong).flatMap(({f, text}) =>
    cacCau(text).flatMap(({dong, cau}) =>
      [...cau.matchAll(mau)].map((m) => ({donVi: goc.get(thuong(m[1]).replace(/\s+/g, ' ')), cum: m[0], f, dong, cau})),
    ),
  );
};

const demChu = (s) => s.split(/\s+/).filter((c) => /[\p{L}\p{N}]/u.test(c)).length;

export const timTuRuiRo = (chuong, tu, soChuMoDau = 150) => {
  tu = tu.filter((t) => t.trim());
  if (!tu.length) return [];
  const goc = new Map(tu.map((t) => [thuong(t), t]));
  const mau = new RegExp(`(?<![\\p{L}\\p{N}])(?:${nhomTu(tu)})(?![\\p{L}\\p{N}])`, 'giu');
  return xep(chuong).flatMap(({f, text}, i) =>
    cacCau(text).flatMap(({dong, cau, viTri}) =>
      [...cau.matchAll(mau)].map((m) => ({
        tu: goc.get(thuong(m[0]).replace(/\s+/g, ' ')),
        f,
        dong,
        cau,
        moDau: i === 0 && demChu(text.slice(0, viTri + m.index)) < soChuMoDau,
      })),
    ),
  );
};

// ---- Luật 1: không có chữ số trong lời kể ----
// Mốc hiệu ứng [tên giây] không đọc nên không tính; "[1]" không phải mốc mà là số nguồn sót lại.
const boMocAm = (s) => s.replace(new RegExp(MOC_SRC, 'g'), (m, ten) => (/[a-z]/.test(ten) ? ' ' : m));

export const chuSoConSot = (chuong) =>
  xep(chuong).flatMap(({f, text}) =>
    text.split('\n').flatMap((line, i) =>
      [...boMocAm(line).matchAll(/\S*\d\S*/g)].map((m) => ({f, dong: i + 1, chu: m[0], cau: line.trim()}))),
  );

// ---- Luật 2: câu có con số phải có số nguồn [n] trong bản nháp nhap-chNN.md, và [n] có trong nguon.md ----

// Các cụm số trong một câu: phân số, số kèm đơn vị, "ngày thứ ba", "gấp đôi", số ghép đứng một mình, chữ số.
// Bỏ số một chữ đứng lẻ ("cả hai"), thứ trong tuần ("ngày thứ Ba") và các cụm chỉ có nghĩa áng chừng ("một vài").
const cumSo = (cau, donVi) => {
  const dv = donVi.filter((d) => d.trim());
  const dvMau = dv.length ? nhomTu(dv) : '(?!)';
  const mau = new RegExp(
    `(?<![\\p{L}\\p{N}])(?:${CUM_SO}\\s+phần\\s+${CUM_SO}|${CUM_SO}\\s+(?:${dvMau})|(?:${dvMau})\\s+thứ\\s+${CUM_SO}` +
    `|gấp\\s+(?:đôi|${CUM_SO})|${CUM_SO})(?![\\p{L}\\p{N}])|\\d+(?:[.,]\\d+)*`,
    'giu',
  );
  return [...cau.matchAll(mau)].map((m) => m[0]).filter((c) =>
    /\d|\s/.test(c) && !/\sthứ\s+\p{Lu}/u.test(c) && !/^(?:(?:một|vài|mấy|dăm)\s*)+$/iu.test(c));
};

// So câu theo chữ, bỏ hoa thường và dấu câu, để sửa dấu câu không làm mất nguồn.
const khoaCau = (s) => (thuong(s).match(/[\p{L}\p{N}]+/gu) ?? []).join(' ');
// Các dòng của mục "## <ten>" trong một file markdown.
const mucMd = (md, ten) => {
  const dongs = chuanHoa(md).split('\n');
  const dau = dongs.indexOf(`## ${ten}`);
  if (dau < 0) return [];
  const sau = dongs.findIndex((l, i) => i > dau && /^#{1,2} /.test(l));
  return dongs.slice(dau + 1, sau < 0 ? undefined : sau);
};

// Bản nháp: mục "## Lời kể", mỗi dòng "<số>. Câu. [n][m]". Trả Map khóa câu -> các số nguồn.
export const docNhap = (md) => {
  const kq = new Map();
  for (const l of mucMd(md, 'Lời kể'))
    for (const [ca] of l.replace(/^\s*\d+\.\s+/, '').matchAll(/\S.*?(?:[.!?…]+["”'’]?(?:\s*\[\d+\])*(?=\s|$)|$)/g)) {
      const khoa = khoaCau(ca.replace(/\[\d+\]/g, ''));
      if (khoa) kq.set(khoa, [...(kq.get(khoa) ?? []), ...[...ca.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1]))]);
    }
  return kq;
};
// nguon.md: các số đầu dòng trong mục "## Nguồn".
export const docNguon = (md) =>
  new Set(md ? mucMd(md, 'Nguồn').flatMap((l) => l.match(/^(\d+)\.\s/)?.[1] ?? []).map(Number) : []);

// nhap: {'ch01.tts.txt': chữ của nhap-ch01.md hoặc null}. Trả {tong, thieu}: số câu có con số, và các câu chưa đủ nguồn.
export const soatNguon = (chuong, nhap, nguonMd, donVi) => {
  const nguon = docNguon(nguonMd);
  const co = xep(chuong).flatMap(({f, text}) => {
    const ten = `nhap-${f.replace('.tts.txt', '.md')}`;
    const ban = nhap[f] ? docNhap(nhap[f]) : null;
    return cacCau(text.split('\n').map(boMocAm).join('\n')).flatMap(({dong, cau}) => {
      const cum = cumSo(cau, donVi);
      if (!cum.length) return [];
      const so = ban?.get(khoaCau(cau.replace(/\[\d+\]/g, '')));
      const la = so?.filter((n) => !nguon.has(n)) ?? [];
      const vanDe = !ban ? `không có ${ten}`
        : !so ? `không khớp câu nào trong ${ten}`
        : !so.length ? `chưa có [n] trong ${ten}`
        : la.length ? `${la.map((n) => `[${n}]`).join(', ')} không có trong nguon.md`
        : '';
      return [{f, dong, cum: cum.join('; '), cau, vanDe}];
    });
  });
  return {tong: co.length, thieu: co.filter((x) => x.vanDe)};
};

// ---- soat.md ----
// soat.md mới tạo mang chữ này ở dòng vân tay; chỉ --chot mới thay bằng vân tay thật.
export const CHUA_CHOT = 'chưa chốt';

const COT = ['Mã', 'Mức', 'Loại', 'Chỗ', 'Câu gốc', 'Vấn đề', 'Cách sửa', 'Trạng thái'];

const oCuaDong = (dong) =>
  dong.startsWith('|') && dong.endsWith('|') && dong.length > 1
    ? dong.slice(1, -1).split(/(?<!\\)\|/).map((o) => o.trim())
    : null;

// Một dòng trông như một phát hiện: ô đầu là mã S<số> hoặc ô thứ hai là mức. Nhận cả dòng mất dấu |,
// chữ thường và chữ in đậm.
const giongPhatHien = (dong) => {
  if (!dong.includes('|')) return false;
  const [dau, hai] = dong.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((o) => o.replaceAll('*', '').trim());
  return /^s\d+$/i.test(dau) || /^(cao|vừa)$/i.test(hai ?? '');
};

// Đọc soat.md. Sai khuôn ở đâu cũng trả hopLe: false kèm lý do, không bỏ qua lặng lẽ.
export const docSoat = (md) => {
  const text = chuanHoa(md.replace(/^\uFEFF/, ''));
  const sai = (loi) => ({hopLe: false, loi, muc: []});
  const vt = text.match(/^[ \t]*- Vân tay kịch bản:(.*)$/m)?.[1].trim();
  if (vt === undefined) return sai('soat.md thiếu dòng "Vân tay kịch bản" (16 ký tự hex)');
  if (vt !== CHUA_CHOT && !/^[0-9a-f]{16}$/.test(vt)) return sai('soat.md: dòng "Vân tay kịch bản" sai khuôn (cần đúng 16 ký tự hex viết thường)');
  const lopDoc = text.match(/^[ \t]*- Lớp đọc:[ \t]*(\S.*)$/m)?.[1].trim();
  if (!lopDoc) return sai('soat.md thiếu dòng "Lớp đọc"');

  const saiBang = (ly) => sai(`soat.md: bảng Phát hiện sai khuôn, ${ly}`);
  const dongs = text.split('\n');
  const dau = dongs.indexOf('## Phát hiện');
  if (dau < 0) return saiBang('không thấy mục "## Phát hiện"');
  if (dongs.filter((l) => /^#{2,}\s*Phát hiện/.test(l)).length > 1) return saiBang('có hơn một mục "Phát hiện"');
  const sau = dongs.findIndex((l, i) => i > dau && l.startsWith('## '));
  const cuoiMuc = sau < 0 ? dongs.length : sau;
  const trongMuc = dongs.slice(dau + 1, cuoiMuc).map((l) => l.trim());
  // Phát hiện nằm lạc ngoài bảng sẽ không được đọc, nên phải từ chối cả file.
  const lac =
    [...dongs.slice(0, dau), ...dongs.slice(cuoiMuc)].find(giongPhatHien) ??
    trongMuc.find((l) => !l.includes('|') && /^\**s\d+(?!\d)/i.test(l));
  if (lac !== undefined) return saiBang(`dòng phát hiện nằm ngoài bảng: ${lac.trim()}`);
  const bang = trongMuc.filter((l) => l.includes('|'));

  const [tieuDe, gach, ...hang] = bang;
  if (oCuaDong(tieuDe ?? '')?.join('|') !== COT.join('|')) return saiBang(`dòng tiêu đề phải đủ các cột: ${COT.join(', ')}`);
  if (!oCuaDong(gach ?? '')?.every((o) => /^:?-+:?$/.test(o))) return saiBang('thiếu dòng gạch dưới tiêu đề');

  const muc = [];
  for (const l of hang) {
    const o = oCuaDong(l);
    if (o?.length !== COT.length) return saiBang(`dòng không đủ ${COT.length} cột: ${l}`);
    const [ma, mucDo] = o;
    const trangThai = o[7].match(/^(mở|đã sửa|bỏ qua(?=$|\s*[:,(]))/)?.[1];
    if (!ma) return saiBang(`dòng thiếu Mã: ${l}`);
    if (mucDo !== 'Cao' && mucDo !== 'Vừa') return saiBang(`mục ${ma} có Mức "${mucDo}", chỉ nhận Cao hoặc Vừa`);
    // Chỉ "bỏ qua" được ghi thêm lý do phía sau.
    if (!trangThai || (trangThai !== 'bỏ qua' && o[7] !== trangThai))
      return saiBang(`mục ${ma} có Trạng thái "${o[7]}", chỉ nhận mở, đã sửa hoặc bỏ qua`);
    muc.push({ma, muc: mucDo, trangThai});
  }
  return {hopLe: true, vanTay: vt, lopDoc, muc};
};

export const duocGenGiong = (soat, vanTayHienTai) => {
  const tuChoi = (lyDo) => ({duoc: false, lyDo});
  if (!soat) return tuChoi('chưa có soat.md');
  if (!soat.hopLe) return tuChoi(soat.loi);
  if (soat.vanTay === CHUA_CHOT) return tuChoi('soat.md chưa chốt (soat-kich-ban --chot)');
  if (soat.vanTay !== vanTayHienTai) return tuChoi('kịch bản đã đổi sau lần soát');
  // Bảng Phát hiện rỗng chỉ có nghĩa khi trợ lý đã đọc kịch bản.
  if (soat.lopDoc.trim().toLowerCase().startsWith('chưa chạy')) return tuChoi('lớp đọc chưa chạy');
  const mo = soat.muc.filter((m) => m.muc === 'Cao' && m.trangThai === 'mở');
  if (mo.length) return tuChoi(`còn ${mo.length} mục Cao chưa xử lý: ${mo.map((m) => m.ma).join(', ')}`);
  return {duoc: true, lyDo: 'đã soát'};
};
