#!/usr/bin/env node
// Tình trạng của tập, tính từ file thật: kịch bản, soát, giọng, mốc câu, trộn, cảnh đã xuất.
// Dùng: node scripts/status.mjs wi001   |   node scripts/status.mjs   (mọi tập, mỗi tập một dòng)
// ✓ xong, ◐ dở hoặc đã cũ hơn file nguồn, ○ chưa có. Chỉ kiểm cái đo được; nghe và duyệt vẫn do người quyết.
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, ID_RE, duongTap} from './lib/paths.mjs';
import {tepSoat, tinhTrangSoat} from './lib/cho-gen.mjs';
import {NEN, vanTap} from './lib/canh.mjs';
import {docGiong} from './lib/giong.mjs';
import {buocTiep} from './lib/buoc.mjs';
import {soatTap} from './soat-bang-canh.mjs';

const mtime = (f) => { try { return fs.statSync(f).mtimeMs; } catch { return 0; } };
const ls = (dir, re) => { try { return fs.readdirSync(dir).filter((f) => re.test(f)).sort(); } catch { return []; } };
const demChu = (s) => (s.match(/[\p{L}\p{N}]+/gu) ?? []).length;

const tinhTrang = (ma) => {
  const E = duongTap(ma);
  const ep = JSON.parse(fs.readFileSync(path.join(E.goc, 'episode.json'), 'utf8'));
  const cot = [];
  const them = (ten, muc, ghiChu) => cot.push({ten, muc, ghiChu});
  // Một file sinh ra so với các file nguồn của nó.
  const sinhRa = (ten, file, nguon, chuaCo) => {
    const cu = nguon.filter((f) => mtime(f) > mtime(file)).map((f) => path.basename(f));
    if (!mtime(file)) them(ten, '○', chuaCo);
    else them(ten, cu.length ? '◐' : '✓', cu.length ? `cũ hơn ${cu.join(', ')}` : path.relative(ROOT, file));
  };

  const chuong = tepSoat(path.dirname(E.script(1))).filter((c) => c.text.trim());
  const so = chuong.map((c) => Number(c.f.match(/\d+/)[0]));
  const can = Math.max(ep.chapters?.length ?? 0, 1);
  them('kịch bản', !so.length ? '○' : so.length < can ? '◐' : '✓',
    `${so.length}/${can} chương, ${chuong.reduce((a, c) => a + demChu(c.text), 0)} chữ`);

  const {duoc, ghiChu} = tinhTrangSoat(E, ep);
  them('soát', duoc ? '✓' : mtime(path.join(E.goc, 'soat.md')) ? '◐' : '○', ghiChu.replace(/^soát: /, ''));

  const moi = so.filter((n) => mtime(E.audio(n)) >= mtime(E.script(n))).length;
  const tam = docGiong(E) === 'giong-tam.wav' ? ', đang dùng giọng tạm' : '';
  them('giọng', !moi ? '○' : moi < so.length ? '◐' : '✓', `${moi}/${so.length} chương có mp3 mới nhất${tam}`);

  const giongThat = so.map((n) => E.audio(n)).filter(mtime);
  sinhRa('mốc câu', E.cau, [...so.map((n) => E.script(n)), ...giongThat], 'chưa có cau.json (moc-cau)');
  const tron = path.join(E.public, 'tron.wav');
  sinhRa('trộn', tron, [E.cau, path.join(E.goc, 'sfx-moc.json')], 'chưa có tron.wav (tron-am)');

  // render-canh ghi out/<mã>/canh/canh-NN.mp4 rồi nối thành out/<mã>/chuong-N.mp4
  const out = path.join(ROOT, 'out', ma);
  const canh = ls(path.join(out, 'canh'), /^canh-\d+\.mp4$/);
  const ghep = so.filter((n) => mtime(path.join(out, `chuong-${n}.mp4`)));
  const moiNhat = Math.max(mtime(tron), ...canh.map((f) => mtime(path.join(out, 'canh', f))));
  const cu = ghep.filter((n) => mtime(path.join(out, `chuong-${n}.mp4`)) < moiNhat);
  // clip còn khớp khi phiếu canh-NN.json ghi đúng dấu vân hiện tại của cau.json và mã cảnh
  let van = null;
  try { van = vanTap(E, ma); } catch {} // thiếu cau.json hoặc src/tap/<mã>: không clip nào khớp
  const khop = (f) => {
    try {
      const p = JSON.parse(fs.readFileSync(path.join(out, 'canh', f.replace('.mp4', '.json')), 'utf8'));
      return van !== null && p.dauVan === van && JSON.stringify(p.nen) === JSON.stringify(NEN);
    } catch { return false; }
  };
  const lech = canh.filter((f) => !khop(f)).map((f) => Number(f.match(/\d+/)[0]));
  const xong = so.length && ghep.length === so.length && canh.length && !cu.length && !lech.length;
  them('cảnh đã xuất', !canh.length && !ghep.length ? '○' : xong ? '✓' : '◐',
    [`${canh.length} cảnh, ${ghep.length}/${so.length} chương đã nối`,
      lech.length && `cảnh ${lech.join(', ')} cũ hơn mã hoặc mốc câu`,
      cu.length && `chương ${cu.join(', ')} cũ hơn tron.wav hoặc clip cảnh`].filter(Boolean).join('; '));
  // Bước tiếp theo của quy trình bốn bước. Bản chép thiếu src/ (bài thử) thì bỏ qua dòng này.
  let buoc = null;
  try {
    const tap = soatTap(ma);
    const thuMuc = path.join(ROOT, 'src/tap', ma);
    const ma1 = (n) => { try { return fs.readFileSync(path.join(thuMuc, `chuong-${n}.tsx`), 'utf8'); } catch { return null; } };
    buoc = buocTiep({
      ma, coLoi: so.length > 0, soDongBang: tap.bang.reduce((a, c) => a + c.dong.length, 0), loiBang: tap.loi.length,
      thieuMa: so.filter((n) => ma1(n) === null),
      chuaDien: so.reduce((a, n) => a + ((ma1(n) ?? '').match(/\/\* CHUA_DIEN \*\//g) ?? []).length, 0),
      daChot: duoc, thieuGiong: so.filter((n) => mtime(E.audio(n)) < mtime(E.script(n))), daXuat: !!xong,
    });
  } catch (e) {
    buoc = `không tính được (${e.message.split('\n')[0]})`;
  }
  return {ten: path.basename(E.goc), cot, buoc};
};

try {
  const ma = process.argv[2];
  if (ma) {
    const {ten, cot, buoc} = tinhTrang(ma);
    console.log(`\n${ten}`);
    for (const c of cot) console.log(`  ${c.muc} ${c.ten}: ${c.ghiChu}`);
    if (buoc) console.log(`  Bước tiếp theo: ${buoc}`);
  } else {
    const cacMa = ls(path.join(ROOT, 'episodes'), /-/).map((d) => d.split('-')[0]).filter((m) => ID_RE.test(m));
    if (!cacMa.length) console.log('Chưa có tập nào trong episodes/');
    for (const {ten, cot} of [...new Set(cacMa)].map(tinhTrang)) console.log(`${ten}: ${cot.map((c) => `${c.muc} ${c.ten}`).join('  ')}`);
  }
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
