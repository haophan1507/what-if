// node scripts/do-mau-gio.mjs   kể ánh và các màu ghi đè của từng nơi, từng giờ (đọc từ mã bối cảnh).
import {docBang, ghiDeCua, HAI_GIO, tongMau} from './lib/mau-gio.mjs';

const bang = docBang();
let ghiDe = 0, tong = 0;
for (const gio of HAI_GIO) {
  console.log(gio);
  for (const b of bang) {
    const de = ghiDeCua(b, gio);
    const n = Object.values(b.ngay).flat().length;
    ghiDe += tongMau(de); tong += n;
    console.log(`  ${b.ten.padEnd(26)} ánh ${(b.anh[gio] ?? 'chung').padEnd(7)}  ${String(n).padStart(2)} màu, ghi đè ${tongMau(de)}`
      + (de.length ? `: ${de.map((m) => m.ten + (m.phatSang ? ' (phát sáng)' : '')).join(', ')}` : ''));
  }
}
console.log(`Tất cả: ghi đè ${ghiDe} trên ${tong} màu (${Math.round((100 * ghiDe) / tong)}%)`);
