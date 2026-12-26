// node scripts/do-mau-gio.mjs   đo công thức màu theo giờ với màu chọn tay, từng nơi và từng giờ.
// "suy" là ΔE (OKLab × 100) giữa màu thuần công thức và màu chọn tay, "vẽ" là giữa màu đang vẽ và màu chọn tay.
// Mốc màu chọn tay: scripts/test/moc-mau-gio.json; nơi chưa có mốc thì so với chính màu nó đang vẽ.
import {demGhiDe, doBang, docBang, docMoc, HAI_GIO, NGUONG} from './lib/mau-gio.mjs';

const so = (x) => x.toFixed(1).replace('.', ',');
const moc = docMoc();
const bang = docBang();
let ghiDe = 0, tong = 0;
console.log(`Ngưỡng đủ gần: ΔE ≤ ${NGUONG}\n`);
for (const gio of HAI_GIO) {
  let gioDe = 0, gioTong = 0;
  console.log(gio);
  for (const b of bang) {
    const muc = doBang(b, gio, moc[b.ten]);
    const n = muc.reduce((s, m) => s + m.so, 0), de = demGhiDe(muc);
    gioDe += de; gioTong += n;
    const lech = [...muc].sort((x, y) => y.suy - x.suy);
    console.log(`  ${b.ten.padEnd(26)} ánh ${(b.anh[gio] ?? 'chung').padEnd(7)}  ${String(n).padStart(2)} màu, ghi đè ${String(de).padStart(2)}`
      + `  suy tb ${so(muc.reduce((s, m) => s + m.suy, 0) / muc.length).padStart(4)} max ${so(lech[0].suy).padStart(4)}`
      + `  vẽ max ${so(Math.max(...muc.map((m) => m.ve)))}  lệch nhất: ${lech.slice(0, 4).map((m) => `${m.ten} ${so(m.suy)}`).join(', ')}`);
    const thua = muc.filter((m) => m.ghiDe && !m.phatSang && m.suy <= NGUONG);
    if (thua.length) console.log(`    ghi đè thừa, bỏ được: ${thua.map((m) => m.ten).join(', ')}`);
  }
  console.log(`  cộng: ghi đè ${gioDe} trên ${gioTong} màu\n`);
  ghiDe += gioDe; tong += gioTong;
}
console.log(`Tất cả: ghi đè ${ghiDe} trên ${tong} màu (${Math.round((100 * ghiDe) / tong)}%)`);
