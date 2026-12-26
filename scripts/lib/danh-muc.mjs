// Đọc danh mục hình thẳng từ mã, để hướng dẫn cho người viết kịch bản và viết cảnh không bao giờ cũ.
import fs from 'node:fs';
import {createRequire} from 'node:module';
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

// Chuỗi chỗ đặt chân của một địa điểm, ví dụ "1010; sau quầy 1000". Chỉ nêu cỡ người khi các chỗ khác cỡ nhau.
const chanTa = (ten, chan) => {
  if (ten === 'tron') return 'tùy cảnh';
  const khacCo = new Set(chan.map((c) => c.s)).size > 1;
  return chan.map((c) => `${c.ta ? `${c.ta} ` : ''}${c.y}${khacCo ? ` với cỡ ${String(c.s).replace('.', ',')}` : ''}`).join('; ');
};
/** Nơi trong bảng DS (ds-canh.tsx) và trong DIA_DIEM phải là cùng một tập; lệch thì ném lỗi nêu tên nơi và bên thiếu. */
export const soatDsCanh = (tenDs, tenDiaDiem) => {
  const lech = [
    ...tenDiaDiem.filter((t) => !tenDs.includes(t)).map((t) => `"${t}" thiếu trong bảng DS của src/hinh/canh/ds-canh.tsx`),
    ...tenDs.filter((t) => !tenDiaDiem.includes(t)).map((t) => `"${t}" thiếu trong DIA_DIEM của src/hinh/canh/dia-diem.ts`),
  ];
  if (lech.length) throw new Error(`Địa điểm lệch: ${lech.join('; ')}`);
};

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
      return {ten, thanhPhan, thamSo: tenThamSo(kieu), goc: chuThich.join(' '), tep, nhom: path.basename(tep).match(/^do-(.+)\.tsx$/)?.[1] ?? null};
    }
    throw new Error(`Không tìm thấy thành phần ${thanhPhan} của đạo cụ "${ten}" trong src/hinh/do/`);
  });

/** Nhóm chung và gói địa điểm khai trong src/hinh/goi.ts. */
export const docGoi = (text) => ({
  nhomChung: [...(text.match(/NHOM_CHUNG = \[([^\]]*)\]/)?.[1] ?? '').matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]),
  goi: [...(text.match(/GOI = \{([\s\S]*?)\n\}/)?.[1] ?? '').matchAll(/'([a-z0-9-]+)':\s*'([a-z-]+)'/g)].map(([, ten, thoiDai]) => ({ten, thoiDai})),
});

/** Toàn bộ danh mục của kho ở thư mục gốc `goc`. tieng: tên các tiếng đang có trong public/sfx/ (mặc định không có). */
export const docDanhMuc = (goc, tieng = []) => {
  const thuMucDo = 'src/hinh/do', thuMucCanh = 'src/hinh/canh';
  const {nhomChung, goi} = docGoi(doc(goc, 'src/hinh/goi.ts'));
  const tenGoi = goi.map((g) => g.ten);
  const tepDo = Object.fromEntries(fs.readdirSync(path.join(goc, thuMucDo)).filter((t) => t.endsWith('.tsx') && t !== 'ds-do.tsx').sort()
    .map((t) => [`${thuMucDo}/${t}`, doc(goc, `${thuMucDo}/${t}`)]));
  const tepCanh = Object.fromEntries(fs.readdirSync(path.join(goc, thuMucCanh)).filter((x) => x.endsWith('.tsx')).sort()
    .map((t) => [`${thuMucCanh}/${t}`, doc(goc, `${thuMucCanh}/${t}`)]));
  // require được tệp .ts thuần; đọc theo `goc` để test chạy trên bản chép của src.
  const {DIA_DIEM} = createRequire(import.meta.url)(path.resolve(goc, thuMucCanh, 'dia-diem.ts'));
  const boiCanh = Object.entries(DIA_DIEM).map(([ten, {goi, gio, boCuc, chan, chu, mauChu, mauRong, ghiChu}]) => {
    if (goi !== 'chung' && !tenGoi.includes(goi)) throw new Error(`Địa điểm "${ten}": gói "${goi}" không có trong src/hinh/goi.ts`);
    return {ten, goi, gio, boCuc, chan, chanTa: chanTa(ten, chan), chu, mauChu, mauRong, ghiChu};
  });
  // Mảnh che thuộc gói của địa điểm vẽ trong cùng tệp; bảng DS cho biết địa điểm nào vẽ bằng thành phần nào.
  const goiCuaTep = {};
  const dsCanh = khoiDS(tepCanh[`${thuMucCanh}/ds-canh.tsx`]).map((d) => d.match(/^\s*'([a-z0-9-]+)':\s*(\w+)/)).filter(Boolean);
  soatDsCanh(dsCanh.map(([, ten]) => ten), Object.keys(DIA_DIEM));
  for (const [, ten, thanhPhan] of dsCanh) {
    const tep = Object.keys(tepCanh).find((t) => new RegExp(`^export const ${thanhPhan}\\b`, 'm').test(tepCanh[t]));
    if (tep) goiCuaTep[tep] = DIA_DIEM[ten]?.goi;
  }
  const manh = [];
  for (const [tep, text] of Object.entries(tepCanh)) {
    const dong = text.split('\n');
    dong.forEach((d, i) => {
      const m = d.match(/^\/\/ Mảnh (sau|truoc): (.*)$/), ten = dong[i + 1]?.match(/^export const (\w+)/)?.[1];
      if (m && ten) manh.push({ten, truocSau: m[1], cach: m[2], tep, goi: goiCuaTep[tep] ?? null});
    });
  }
  // Theo thứ tự gói; trong một gói thì mảnh sau lưng người đứng trước.
  const thuTu = (m) => tenGoi.indexOf(m.goi) * 2 + (m.truocSau === 'sau' ? 0 : 1);
  manh.sort((a, b) => thuTu(a) - thuTu(b));
  const dsDo = docDo(doc(goc, `${thuMucDo}/ds-do.tsx`), tepDo);
  for (const d of dsDo) {
    if (![...nhomChung, ...tenGoi].includes(d.nhom)) {
      throw new Error(`${d.tep} (đạo cụ "${d.ten}"): tên tệp phải là do-<nhóm>.tsx với <nhóm> là một nhóm chung hoặc một gói trong src/hinh/goi.ts`);
    }
  }
  const hop = (text, ten) => [...(text.match(new RegExp(`export type ${ten} = ([^;]+);`))?.[1] ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1]);
  return {
    vai: [...doc(goc, 'src/hinh/nguoi/vai.ts').matchAll(/^\s+'([a-z0-9-]+)': \{da:/gm)].map((m) => m[1]),
    ao: hop(doc(goc, 'src/hinh/nguoi/vai.ts'), 'KieuAo'),
    nhomChung,
    goi,
    boiCanh,
    manh,
    do: dsDo,
    tieng: tieng.map((ten) => ({ten, goi: tenGoi.find((g) => ten === `nen-${g}`) ?? null})),
    dangTay: hop(doc(goc, 'src/hoat-hinh/dien.ts'), 'TenTay'),
    khuon: [...doc(goc, 'src/hoat-hinh/khuon.tsx').matchAll(/^export const ([a-z]\w+) = /gm)].map((m) => m[1]),
    phu: [...doc(goc, 'src/hoat-hinh/phu.tsx').matchAll(/^export const (\w+)/gm)].map((m) => m[1]),
  };
};

/** Mọi tên được phép đứng trong bảng cảnh mà không cần dấu "+". */
export const tenHopLe = (dm) => new Set([...dm.vai, ...dm.boiCanh.map((b) => b.ten), ...dm.do.map((d) => d.ten)]);

const ma = (ds) => ds.map((v) => `\`${v}\``).join(', ');
const o = (v) => String(v).replaceAll('|', '\\|');
const bang = (cot, dong) => [`| ${cot.join(' | ')} |`, `|${'---|'.repeat(cot.length)}`, ...dong.map((d) => `| ${d.join(' | ')} |`), ''];
const bangDo = (ds) => ds.length ? bang(
  ['Tên', 'Thành phần', 'Tham số', 'Gốc tọa độ và ý nghĩa tham số', 'Tệp'],
  ds.map((d) => [`\`${d.ten}\``, `\`${d.thanhPhan}\``, ma(d.thamSo) || '(không)', o(d.goc), `\`${d.tep.replace('src/hinh/do/', '')}\``]),
) : [];

// Nạp trễ: lệnh status nhập tệp này cả khi kho không có src/.
const cacGio = () => createRequire(import.meta.url)('../../src/hinh/canh/gio.ts').CAC_GIO;
// Giờ và bố cục viết gọn cho mục lục, ví dụ "3 giờ, có rong". Thiếu giờ nào thì kể tên các giờ có.
const gon = ({gio, boCuc}) => [
  cacGio().every((g) => gio.includes(g)) ? `${cacGio().length} giờ` : gio.join(', '),
  ...(boCuc.includes('rong') ? [boCuc.includes('thuong') ? 'có rong' : 'chỉ rong'] : []),
].join(', ');
const vungChu = ({boCuc, chu}) => boCuc.filter((b) => chu[b])
  .map((b) => `${b}: ${chu[b].ta}, x ${chu[b].x.join('–')}, y ${chu[b].y.join('–')}`).join('; ');
// Cùng luật với mauChuCua trong dia-diem.ts (test giữ hai bên khớp nhau).
const mauChuTheoGio = ({gio, mauChu}) => gio.map((g) => `${g}: ${mauChu?.[g] ?? (g === 'dem' ? 'trang' : 'muc')}`).join('; ');
const bangCanh = (ds) => ds.length ? bang(
  ['Địa điểm', 'Giờ', 'Bố cục', 'Chân người (y, cỡ)', 'Vùng chữ', 'Màu chữ', 'Ghi chú'],
  ds.map((b) => [
    `\`${b.ten}\``, ma(b.gio), ma(b.boCuc),
    b.chan.map((c) => `${c.ta ? `${c.ta} ` : ''}${c.y}, cỡ ${String(c.s).replace('.', ',')}`).join('; '),
    vungChu(b), mauChuTheoGio(b), o(b.ghiChu ?? ''),
  ]),
) : [];

const SINH = '<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->';

const vePhanMucLuc = (dm, coTrang) => [
  SINH,
  '# Danh mục hình và tiếng',
  '',
  'Bảng cảnh chỉ được dùng tên trong mục lục này. Thứ chưa có thì viết kèm dấu `+` ở đầu tên, và sẽ hiện ở mục "cần vẽ mới" khi duyệt.',
  'Viết bảng cảnh chỉ cần đọc tệp này. Dựng cảnh thì đọc thêm trang chi tiết (`references/danh-muc/<tên>.md`) của các gói và nhóm mà chương dùng.',
  'Kho có hai lớp: **dùng chung** (ở cảnh nào cũng được) và **gói địa điểm** (đồ của một nơi). Chọn nơi trước, rồi lấy đồ trong gói ấy và trong lớp chung.',
  'Gói chỉ để dễ tìm: đạo cụ của nơi này vẫn dùng được ở nơi khác.',
  'Bố cục `rong` không dùng mảnh che, người đứng tự do ở chỗ trống.',
  `Sau tên địa điểm là giờ và bố cục có: "${cacGio().length} giờ" là ${ma(cacGio())}; nơi nào cũng có bố cục \`thuong\` trừ khi ghi "chỉ rong".`,
  '',
  `## Vai (${dm.vai.length})`,
  '',
  ma(dm.vai),
  '',
  `Kiểu áo (\`ao\`): ${ma(dm.ao)}. Mỗi người trong truyện một vai riêng trong cả tập.`,
  '',
  '## Dùng chung',
  '',
  ...dm.boiCanh.filter((b) => b.goi === 'chung').map((b) => [`- Bối cảnh \`${b.ten}\` (${gon(b)}). Chân: ${b.chanTa}.`, b.ghiChu].filter(Boolean).join(' ')),
  `- Tiếng: ${ma(dm.tieng.filter((t) => !t.goi).map((t) => t.ten)) || 'chưa có'}. Trong lời kể viết \`[tên]\` hoặc \`[tên giây]\`.`,
  ...dm.nhomChung.map((n) => coTrang(n)
    ? `- ${n} (\`danh-muc/${n}.md\`): ${ma(dm.do.filter((d) => d.nhom === n).map((d) => d.ten))}.`
    : `- ${n}: chưa có đạo cụ.`),
  '',
  '## Gói địa điểm',
  '',
  ...dm.goi.flatMap((g) => {
    const canh = dm.boiCanh.filter((b) => b.goi === g.ten), manh = dm.manh.filter((m) => m.goi === g.ten);
    const mon = dm.do.filter((d) => d.nhom === g.ten), tieng = dm.tieng.filter((t) => t.goi === g.ten).map((t) => t.ten);
    return [
      `### ${g.ten} (${g.thoiDai})`,
      '',
      ...(coTrang(g.ten) ? [`Chi tiết: \`danh-muc/${g.ten}.md\`.`, ''] : []),
      `- Địa điểm: ${canh.map((b) => `\`${b.ten}\` (${gon(b)})`).join(', ') || 'chưa có'}.`,
      ...(manh.length ? [`- Mảnh che: ${ma(manh.map((m) => m.ten))}.`] : []),
      `- Đạo cụ: ${ma(mon.map((d) => d.ten)) || 'chưa có'}.`,
      `- Tiếng nền: ${ma(tieng) || 'chưa có'}.`,
      '',
    ];
  }),
  '## Dáng tay, khuôn, đồ phụ',
  '',
  `- Dáng tay: ${ma(dm.dangTay)}.`,
  `- Khuôn nhịp (\`src/hoat-hinh/khuon.tsx\`): ${ma(dm.khuon)}.`,
  `- Đồ phụ dùng chung (\`src/hoat-hinh/phu.tsx\`): ${ma(dm.phu)}.`,
  '',
].join('\n');

const veTrang = (dm, ten) => {
  const canh = dm.boiCanh.filter((b) => b.goi === ten), manh = dm.manh.filter((m) => m.goi === ten);
  const mon = dm.do.filter((d) => d.nhom === ten);
  const choRong = canh.filter((b) => b.boCuc.includes('rong') && b.mauRong).map((b) => `\`${b.ten}\` x ${b.mauRong.x}`);
  return [
    SINH,
    `# ${ten}`,
    '',
    ...(canh.length ? ['## Địa điểm', '', ...bangCanh(canh)] : []),
    ...(choRong.length ? [`Bố cục \`rong\`, chỗ đứng gợi ý: ${choRong.join('; ')}.`, ''] : []),
    ...(manh.length ? ['## Mảnh che', '', ...manh.map((m) => `- \`${m.ten}\` (${m.truocSau === 'sau' ? 'sau lưng người' : 'đè lên người'}, \`${m.tep}\`). ${m.cach}`), ''] : []),
    ...(mon.length ? ['## Đạo cụ', '', 'Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.', '', ...bangDo(mon)] : []),
  ].join('\n');
};

/** Danh mục dạng Markdown: mục lục và một trang cho mỗi nhóm, gói có đồ. Khóa là đường dẫn dưới references/. */
export const veDanhMuc = (dm) => {
  const trang = [...dm.nhomChung, ...dm.goi.map((g) => g.ten)]
    .filter((ten) => dm.do.some((d) => d.nhom === ten) || dm.boiCanh.some((b) => b.goi === ten));
  return {
    'danh-muc.md': vePhanMucLuc(dm, (ten) => trang.includes(ten)),
    ...Object.fromEntries(trang.map((ten) => [`danh-muc/${ten}.md`, veTrang(dm, ten)])),
  };
};

/** Ghi kết quả của veDanhMuc vào references/ của `goc`, xóa trang .md không còn trong kết quả. */
export const ghiDanhMuc = (goc, kq) => {
  const thuMuc = path.join(goc, 'references/danh-muc');
  fs.mkdirSync(thuMuc, {recursive: true});
  for (const [ten, nd] of Object.entries(kq)) fs.writeFileSync(path.join(goc, 'references', ten), nd);
  for (const tep of fs.readdirSync(thuMuc)) if (tep.endsWith('.md') && !(`danh-muc/${tep}` in kq)) fs.rmSync(path.join(thuMuc, tep));
};
