// npm run kiem -- <mã> [--khong-anh] [--canh=8-12]: mọi phép kiểm tự động của một tập trước khi xuất video.
// Thứ tự: kiểm kiểu, bài thử, bảng cảnh, mã cảnh (nhịp chưa điền, câu chưa có nhịp), hình thật (có tệp, có nguồn), bố cục (chỗ cắt nhảy nhẹ, chữ mất ở chỗ nối,
// ba nhịp cùng khung, nhịp và chữ quá ngắn), rồi chụp bảng xem nhịp hai lượt cho từng cảnh. Thoát 1 khi có lỗi; cảnh báo chỉ in ra.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {canhBaoNhip, docThamSo, moTap} from './lib/canh.mjs';
import {docNguonHinh, kiemHinhThat, tepTrongMa} from './lib/hinh-that.mjs';
import {kiemBoCuc, kiemMa} from './lib/kiem.mjs';
import {GL_MAC_DINH} from './lib/may.mjs';
import {ROOT} from './lib/paths.mjs';
import {soatTap} from './soat-bang-canh.mjs';

const loi = [], canhBao = [];
const chay = (ten, lenh, args) => {
  const kq = spawnSync(lenh, args, {cwd: ROOT, encoding: 'utf8'});
  if (kq.status !== 0) loi.push(`${ten} hỏng:\n${(kq.stdout + kq.stderr).trim().split('\n').slice(-25).join('\n')}`);
  return kq;
};
let ma, opt;
try {
  ({tu: [ma], opt} = docThamSo(process.argv.slice(2), ['khong-anh', 'canh']));
  if (!ma) throw new Error('Cách dùng: npm run kiem -- <mã> [--khong-anh] [--canh=8-12]');
  chay('kiểm kiểu (tsc)', 'npx', ['tsc', '--noEmit']);
  chay('bài thử (npm test)', 'npm', ['test']);

  const tap = soatTap(ma);
  loi.push(...tap.loi.map((l) => `bảng cảnh: ${l}`));
  canhBao.push(...tap.canhBao.map((l) => `bảng cảnh: ${l}`));
  const thuMuc = path.join(ROOT, 'src/tap', ma);
  const cacTep = Object.fromEntries((fs.existsSync(thuMuc) ? fs.readdirSync(thuMuc) : []).filter((t) => /^chuong-\d+\.tsx$/.test(t))
    .map((t) => [t, fs.readFileSync(path.join(thuMuc, t), 'utf8')]));
  const chuong = Object.fromEntries(Object.entries(tap.cau).map(([n, cau]) =>
    [n, {cau, dauDong: [...new Set((tap.bang.find((b) => b.chuong === Number(n))?.dong ?? []).map((d) => d.cau[0]))]}]));
  loi.push(...kiemMa(cacTep, chuong));
  // Hình thật: mọi tệp mã cảnh dùng phải có trong public/ và có nguồn trong hinh-that.md của tập.
  const tepNguon = path.join(tap.E.goc, 'hinh-that.md');
  loi.push(...kiemHinhThat({
    tepDung: tepTrongMa(Object.values(cacTep).join('\n')),
    nguon: docNguonHinh(fs.existsSync(tepNguon) ? fs.readFileSync(tepNguon, 'utf8') : ''),
    coTep: (t) => fs.existsSync(path.join(ROOT, 'public', t)),
  }));

  let khoang = null;
  if (!loi.some((l) => l.startsWith('kiểm kiểu'))) {
    try {
      const mo = await moTap(ma, {gl: GL_MAC_DINH});
      khoang = mo.khoang;
      const bc = kiemBoCuc(khoang);
      loi.push(...bc.loi);
      canhBao.push(...bc.canhBao, ...canhBaoNhip(khoang, mo.fps));
    } catch (e) { loi.push(`không mở được tập để kiểm bố cục: ${e.message}`); }
  }
  if (khoang && !('khong-anh' in opt) && !loi.some((l) => /không đọc được nhịp/.test(l))) {
    const chuoi = opt.canh || `${khoang[0].id}-${khoang.at(-1).id}`;
    const kq = chay('bảng xem nhịp', 'node', ['scripts/xem-nhip.mjs', ma, chuoi, '--hai-luot']);
    if (kq.status === 0) console.log(kq.stdout.trim().split('\n').filter((d) => d.startsWith('cảnh ')).join('\n'));
  }
} catch (e) { loi.push(e.message); }

console.log(`\n== kiểm ${ma ?? ''}: ${loi.length} lỗi, ${canhBao.length} cảnh báo ==`);
for (const l of loi) console.log(`LỖI  ${l}`);
for (const l of canhBao) console.log(`chú ý  ${l}`);
if (!loi.length) console.log('Không có lỗi. Mở mỗi cảnh một ảnh ở out/<mã>/nhip/ và đối chiếu các lỗi ở mục 9 của references/viet-canh.md.');
process.exit(loi.length ? 1 : 0);
