// Đọc danh mục hình thẳng từ mã, để hướng dẫn cho người viết kịch bản và viết cảnh không bao giờ cũ.
import fs from 'node:fs';
import path from 'node:path';

const doc = (goc, tep) => fs.readFileSync(path.join(goc, tep), 'utf8');
const khoiDS = (text) => (text.match(/const DS = \{([\s\S]*?)\n\}/)?.[1] ?? '').split('\n');
// Các dòng chú thích nằm liền ngay trên dòng thứ i.
const chuThichTren = (dong, i) => {
  const kq = [];
  for (let k = i - 1; k >= 0 && dong[k].startsWith('//'); k--) kq.unshift(dong[k].replace(/^\/\/\s?/, ''));
  return kq;
};
const tenThamSo = (kieu) => [...kieu.matchAll(/(\w+)\??:/g)].map((m) => m[1]).filter((t) => t !== 'children');

/** Đạo cụ: tên trong bảng DS, thành phần, tham số riêng và chú thích về gốc tọa độ. cacTep: {đường dẫn: nội dung}. */
export const docDo = (dsText, cacTep) =>
  khoiDS(dsText).map((d) => d.match(/^\s*'([a-z0-9-]+)':\s*(\w+)/)).filter(Boolean).map(([, ten, thanhPhan]) => {
    for (const [tep, text] of Object.entries(cacTep)) {
      const dong = text.split('\n');
      const i = dong.findIndex((d) => d.startsWith(`export const ${thanhPhan}: React.FC<`));
      if (i < 0) continue;
      const chuThich = chuThichTren(dong, i);
      if (!chuThich.some((c) => /gốc/i.test(c))) throw new Error(`${thanhPhan} (${tep}) thiếu dòng chú thích "// Gốc: …" ngay trên nó`);
      const kieu = dong[i].match(/React\.FC<(?:DoProps(?: & )?)?(\{.*?\})?>/)?.[1] ?? '';
      return {ten, thanhPhan, thamSo: tenThamSo(kieu), goc: chuThich.join(' '), tep};
    }
    throw new Error(`Không tìm thấy thành phần ${thanhPhan} của đạo cụ "${ten}" trong src/hinh/do/`);
  });

/** Toàn bộ danh mục của kho ở thư mục gốc `goc`. */
export const docDanhMuc = (goc) => {
  const thuMucDo = 'src/hinh/do';
  const tepDo = Object.fromEntries(fs.readdirSync(path.join(goc, thuMucDo)).filter((t) => t.endsWith('.tsx') && t !== 'ds-do.tsx').sort()
    .map((t) => [`${thuMucDo}/${t}`, doc(goc, `${thuMucDo}/${t}`)]));
  const boiCanh = khoiDS(doc(goc, 'src/hinh/canh/ds-canh.tsx')).map((d) => d.match(/^\s*'([a-z0-9-]+)':.*?(?:\/\/\s*(.*))?$/)).filter(Boolean).map(([, ten, chan]) => {
    if (!chan) throw new Error(`Bối cảnh "${ten}" trong src/hinh/canh/ds-canh.tsx thiếu chú thích "// Chân: …" cuối dòng`);
    return {ten, chan};
  });
  const manh = [];
  for (const t of fs.readdirSync(path.join(goc, 'src/hinh/canh')).filter((x) => x.endsWith('.tsx')).sort()) {
    const dong = doc(goc, `src/hinh/canh/${t}`).split('\n');
    dong.forEach((d, i) => {
      const m = d.match(/^\/\/ Mảnh (sau|truoc): (.*)$/), ten = dong[i + 1]?.match(/^export const (\w+)/)?.[1];
      if (m && ten) manh.push({ten, truocSau: m[1], cach: m[2], tep: `src/hinh/canh/${t}`});
    });
  }
  const thuTu = ['GiuongSau', 'Chan', 'BanLam', 'Quay'];
  manh.sort((a, b) => (thuTu.indexOf(a.ten) + 99) % 99 - (thuTu.indexOf(b.ten) + 99) % 99);
  const hop = (text, ten) => [...(text.match(new RegExp(`export type ${ten} = ([^;]+);`))?.[1] ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1]);
  return {
    vai: [...doc(goc, 'src/hinh/nguoi/vai.ts').matchAll(/^\s+'([a-z0-9-]+)': \{da:/gm)].map((m) => m[1]),
    ao: hop(doc(goc, 'src/hinh/nguoi/vai.ts'), 'KieuAo'),
    boiCanh,
    manh,
    do: docDo(doc(goc, `${thuMucDo}/ds-do.tsx`), tepDo),
    dangTay: hop(doc(goc, 'src/hoat-hinh/dien.ts'), 'TenTay'),
    khuon: [...doc(goc, 'src/hoat-hinh/khuon.tsx').matchAll(/^export const ([a-z]\w+) = /gm)].map((m) => m[1]),
    phu: [...doc(goc, 'src/hoat-hinh/phu.tsx').matchAll(/^export const (\w+)/gm)].map((m) => m[1]),
  };
};

/** Mọi tên được phép đứng trong bảng cảnh mà không cần dấu "+". */
export const tenHopLe = (dm) => new Set([...dm.vai, ...dm.boiCanh.map((b) => b.ten), ...dm.do.map((d) => d.ten)]);

/** Danh mục dạng Markdown, ghi ra references/danh-muc.md. */
export const veDanhMuc = (dm) => [
  '<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->',
  '# Danh mục hình',
  '',
  'Bảng cảnh chỉ được dùng tên trong tệp này. Thứ chưa có thì viết kèm dấu `+` ở đầu tên, và sẽ hiện ở mục "cần vẽ mới" khi duyệt.',
  '',
  `## Vai (${dm.vai.length})`,
  '',
  dm.vai.map((v) => `\`${v}\``).join(', '),
  '',
  `Kiểu áo (\`ao\`): ${dm.ao.map((v) => `\`${v}\``).join(', ')}. Mỗi người trong truyện một vai riêng trong cả tập.`,
  '',
  `## Bối cảnh (${dm.boiCanh.length})`,
  '',
  '| Tên | Chân người và vùng trống cho chữ |',
  '|---|---|',
  ...dm.boiCanh.map((b) => `| \`${b.ten}\` | ${b.chan} |`),
  '',
  '## Mảnh che người',
  '',
  '| Thành phần | Lớp | Cách đặt | Tệp |',
  '|---|---|---|---|',
  ...dm.manh.map((m) => `| \`${m.ten}\` | ${m.truocSau === 'sau' ? 'sau lưng người' : 'đè lên người'} | ${m.cach} | \`${m.tep}\` |`),
  '',
  `## Đạo cụ (${dm.do.length})`,
  '',
  'Mọi món nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng. Nhập thẳng thành phần từ tệp để được soát kiểu.',
  '',
  '| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |',
  '|---|---|---|---|---|',
  ...dm.do.map((d) => `| \`${d.ten}\` | \`${d.thanhPhan}\` | ${d.thamSo.map((t) => `\`${t}\``).join(', ') || '(không)'} | ${d.goc.replaceAll('|', '\\|')} | \`${d.tep.replace('src/hinh/do/', '')}\` |`),
  '',
  '## Dáng tay, khuôn, đồ phụ',
  '',
  `- Dáng tay: ${dm.dangTay.map((v) => `\`${v}\``).join(', ')}.`,
  `- Khuôn nhịp (\`src/hoat-hinh/khuon.tsx\`): ${dm.khuon.map((v) => `\`${v}\``).join(', ')}.`,
  `- Đồ phụ dùng chung (\`src/hoat-hinh/phu.tsx\`): ${dm.phu.map((v) => `\`${v}\``).join(', ')}.`,
  '',
].join('\n');
