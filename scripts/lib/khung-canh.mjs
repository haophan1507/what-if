// Sinh khung mã cảnh của một chương từ bảng cảnh: mọi nhịp đã neo đúng câu, đạo cụ và chữ đặt tạm giữa khung.
// Người viết cảnh chỉ còn thay các nhịp mang dấu CHUA_DIEN. Mọi hàm đều thuần.
import {WORDS_PER_MIN} from '../normalize-vi.mjs';

export const DAU_CHUA_DIEN = 'CHUA_DIEN';
const q = (s) => `'${s.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;
const tran = (t) => t.replace(/^\+/, '');
const khoa = (vai) => vai.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const tu = (s) => s.split(/\s+/).filter(Boolean);

/** Neo của từng câu: ít nhất bốn từ đầu, dài thêm cho tới khi chỉ khớp một câu của chương. */
export const neoCuaCau = (cau) => cau.map((c, i) => {
  const w = tu(c);
  for (let n = Math.min(4, w.length); n <= w.length; n++) {
    const neo = w.slice(0, n).join(' ');
    if (cau.filter((x) => x.startsWith(neo)).length === 1) return neo;
  }
  const j = cau.findIndex((x, k) => k !== i && x.startsWith(c));
  throw new Error(`câu ${i + 1} giống hệt hoặc là phần đầu của câu ${j + 1}; sửa lời cho khác nhau`);
});

/** Nội dung src/tap/<mã>/chuong-N.tsx cho một chương của bảng cảnh ({chuong, dong}); cau: các câu của chương đó. */
export const sinhKhung = (ch, cau, {ma, chuong, dm}) => {
  const neo = neoCuaCau(cau);
  const coVai = new Set(dm.vai), coNen = new Map(dm.boiCanh.map((b) => [b.ten, b])), coDo = new Map(dm.do.map((d) => [d.ten, d]));
  const dungDo = new Map(), dungKhuon = new Set();
  let coMau = false;
  const canh = [];
  for (const d of ch.dong) (canh.at(-1)?.id === d.canh ? canh.at(-1) : canh[canh.push({id: d.canh, ten: d.tenCanh, dong: []}) - 1]).dong.push(d);
  const soLan = new Map();
  for (const d of ch.dong) soLan.set(d.cau[0], (soLan.get(d.cau[0]) ?? 0) + 1);
  const daGap = new Map();

  const khoi = canh.map((c) => {
    const dau = c.dong.find((d) => d.boiCanh && coNen.has(d.boiCanh));
    const nen = dau?.boiCanh ?? 'tron', chan = coNen.get(nen).chan[0];
    const vai = [...new Set(c.dong.filter((d) => ['dungNoi', 'canMat'].includes(d.khung)).flatMap((d) => d.vai).filter((v) => coVai.has(v)))];
    const nguoi = vai.map((v, i) => {
      // Một người trong bố cục rộng đứng ở chỗ trống gợi ý của địa điểm, nếu có.
      const motMinh = (dau?.boCuc === 'rong' && coNen.get(nen).mauRong?.x) || 960;
      const x = vai.length === 1 ? motMinh : Math.round(520 + (i * 880) / (vai.length - 1));
      return `${khoa(v)}: {vai: ${q(v)}, x: ${x}, nhin: ${x <= 960 ? 1 : -1}}`;
    });
    // Chỉ ghi giá trị khác mặc định: giờ ngày, bố cục thường, cỡ người 1,4.
    const rieng = [
      dau?.gio && dau.gio !== 'ngay' ? ` gio: ${q(dau.gio)},` : '',
      dau?.boCuc ? ` boCuc: ${q(dau.boCuc)},` : '',
      ` y: ${chan.y},`,
      chan.s !== 1.4 ? ` s: ${chan.s},` : '',
    ].join('');
    const dan = `const DAN${c.id}: DanCanh = {nen: ${q(nen)},${rieng} nguoi: {${nguoi.join(', ')}}};`;
    const nhip = c.dong.map((d) => {
      const k = daGap.get(d.cau[0]) ?? 0, n = soLan.get(d.cau[0]);
      daGap.set(d.cau[0], k + 1);
      const giay = (tu(cau[d.cau[0] - 1]).length / WORDS_PER_MIN) * 60;
      const ten = tu(d.dienTa.toLowerCase().replace(/[.,;:!?]+$/, '')).slice(0, 4).join(' ') || `nhịp ${d.soDong}`;
      const dauNhip = `neo: ${q(neo[d.cau[0] - 1])},${k ? ` lech: ${+((giay * k) / n).toFixed(1)},` : ''} ten: ${q(ten)}`;
      const moi = [...d.vai, ...d.do, ...(d.boiCanh ? [d.boiCanh] : [])].filter((t) => t.startsWith('+') || !(coVai.has(t) || coDo.has(t) || coNen.has(t))).map(tran);
      const chu = d.chu.split(';').map((x) => x.trim()).filter(Boolean);
      const doCo = d.do.filter((t) => coDo.has(t)).map((t) => coDo.get(t));
      doCo.forEach((m) => dungDo.set(m.thanhPhan, m.tep));
      const mon = (m, x, y) => `<${m.thanhPhan} x={${x}} y={${y}} t={n.tCanh} />`;
      const themChu = chu.map((t, j) => `{loai: 'chu', chu: ${q(t)}, tu: 0.3, x: 960, y: ${180 + 130 * j}, co: 100}`);
      const them = (ds) => (ds.length ? `, them: [${ds.join(', ')}]` : '');
      const ai = d.vai.map(tran).find((v) => vai.includes(v));
      let khung = d.khung === 'canMat' && !ai ? 'canVat' : d.khung, goi;
      const dauCD = `/* ${DAU_CHUA_DIEN} */`;
      if (khung === 'dungNoi') {
        const vat = doCo.map((m, j) => `{loai: 'vat', lop: 'sau', C: (n) => ${mon(m, 1300 - 320 * j, chan.y)}}`);
        goi = `dungNoi({${dauNhip}, ${dauCD} nguoi: {}${them([...themChu, ...vat])}})`;
      } else if (khung === 'canMat') {
        goi = `canMat({${dauNhip}, ai: ${q(khoa(ai))}, ${dauCD} nguoi: {}${them(themChu)}})`;
      } else if (khung === 'conSo') {
        goi = chu.length ? `conSo({${dauNhip}, so: ${q(chu[0])}${chu[1] ? `, nhan: ${q(chu.slice(1).join(' '))}` : ''}})` : `conSo({${dauNhip}, ${dauCD} so: '?'})`;
      } else {
        khung = 'canVat';
        coMau = true;
        const vat = doCo.length ? `(n) => <>${doCo.map((m, j) => mon(m, Math.round(960 + (j - (doCo.length - 1) / 2) * 420), 620)).join('')}</>` : '<></>';
        goi = `canVat({${dauNhip}, nen: MAU.kem, ${dauCD} vat: ${vat}${them(themChu)}})`;
      }
      dungKhuon.add(khung);
      return `  // bảng dòng ${d.soDong}: ${d.dienTa}${moi.length ? ` · cần vẽ mới: ${moi.join(', ')}` : ''}\n  ${goi},`;
    });
    return `// @@canh ${c.id}\n${dan}\nconst NHIP${c.id}: Nhip[] = [\n${nhip.join('\n')}\n];\nexport const Canh${c.id}: React.FC = () => <CanhNhip dan={DAN${c.id}} nhip={NHIP${c.id}} />;`;
  });

  const theoTep = new Map();
  for (const [tp, tep] of dungDo) theoTep.set(tep, [...(theoTep.get(tep) ?? []), tp]);
  const nhap = [
    ...[...theoTep].sort().map(([tep, tp]) => `import {${tp.sort().join(', ')}} from '../../${tep.replace(/^src\//, '').replace(/\.tsx$/, '')}';`),
    ...(coMau ? ["import {MAU} from '../../hinh/mau';"] : []),
    "import type {DinhNghiaCanh} from '../../hoat-hinh/cau';",
    `import {${['canMat', 'canVat', 'conSo', 'dungNoi'].filter((x) => dungKhuon.has(x)).join(', ')}} from '../../hoat-hinh/khuon';`,
    "import {CanhNhip, type DanCanh, type Nhip} from '../../hoat-hinh/nhip';",
  ];
  const ds = canh.map((c) => `  {id: ${c.id}, ten: ${q(c.ten)}, neo: ${q(neo[c.dong[0].cau[0] - 1])}, C: Canh${c.id}},`);
  return [
    `// ${ma}, chương ${chuong}. Khung sinh từ bang-canh.md bằng "npm run khung-canh"; thay các nhịp mang dấu ${DAU_CHUA_DIEN}.`,
    '// Cách viết: references/viet-canh.md. Hình có sẵn: references/danh-muc.md.',
    ...nhap, '', khoi.join('\n\n'), '',
    `export const CHUONG${chuong}: DinhNghiaCanh[] = [\n${ds.join('\n')}\n];`, '',
  ].join('\n');
};

/** So lời hiện tại với mã cảnh đã có: câu nào chưa có nhịp neo vào, neo nào không còn câu. */
export const soVoiMa = (cau, maHienCo) => {
  const neo = [...new Set([...maHienCo.matchAll(/(?:dungNoi|canMat|canVat|conSo)\(\s*\{neo: '((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].replaceAll("\\'", "'").replace(/#\d+$/, '')))];
  return {
    cauChuaCoNhip: cau.map((c, i) => (neo.some((n) => c.startsWith(n)) ? 0 : i + 1)).filter(Boolean),
    neoMoCoi: neo.filter((n) => !cau.some((c) => c.startsWith(n))),
  };
};
