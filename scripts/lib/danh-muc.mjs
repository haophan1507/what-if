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
const moTaCanh = ({ten, chanTa, chu: {thuong: v}, ghiChu}) => [
  `- Bối cảnh \`${ten}\`. Chân: ${chanTa}.`,
  v && `Chữ: ${v.ta}, x ${v.x.join('–')}, y ${v.y.join('–')}.`,
  ghiChu,
].filter(Boolean).join(' ');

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
  const boiCanh = Object.entries(DIA_DIEM).map(([ten, {goi, gio, boCuc, chan, chu, mauChu, ghiChu}]) => {
    if (goi !== 'chung' && !tenGoi.includes(goi)) throw new Error(`Địa điểm "${ten}": gói "${goi}" không có trong src/hinh/goi.ts`);
    return {ten, goi, gio, boCuc, chan, chanTa: chanTa(ten, chan), chu, mauChu, ghiChu};
  });
  // Mảnh che thuộc gói của địa điểm vẽ trong cùng tệp; bảng DS cho biết địa điểm nào vẽ bằng thành phần nào.
  const goiCuaTep = {};
  for (const [, ten, thanhPhan] of khoiDS(tepCanh[`${thuMucCanh}/ds-canh.tsx`]).map((d) => d.match(/^\s*'([a-z0-9-]+)':\s*(\w+)/)).filter(Boolean)) {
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
const bangDo = (ds) => ds.length ? [
  '| Tên | Thành phần | Tham số | Gốc tọa độ và ý nghĩa tham số | Tệp |',
  '|---|---|---|---|---|',
  ...ds.map((d) => `| \`${d.ten}\` | \`${d.thanhPhan}\` | ${ma(d.thamSo) || '(không)'} | ${d.goc.replaceAll('|', '\\|')} | \`${d.tep.replace('src/hinh/do/', '')}\` |`),
  '',
] : [];

/** Danh mục dạng Markdown, ghi ra references/danh-muc.md: vai, lớp chung, rồi từng gói địa điểm. */
export const veDanhMuc = (dm) => [
  '<!-- sinh tự động bởi npm run danh-muc; đừng sửa tay -->',
  '# Danh mục hình và tiếng',
  '',
  'Bảng cảnh chỉ được dùng tên trong tệp này. Thứ chưa có thì viết kèm dấu `+` ở đầu tên, và sẽ hiện ở mục "cần vẽ mới" khi duyệt.',
  'Kho có hai lớp: **dùng chung** (ở cảnh nào cũng được) và **gói địa điểm** (đồ của một nơi). Chọn nơi trước, rồi lấy đồ trong gói ấy và trong lớp chung.',
  'Gói chỉ để dễ tìm: đạo cụ của nơi này vẫn dùng được ở nơi khác. Mọi đạo cụ nhận `x, y, s, xoay, t`; cột "Tham số" là phần riêng.',
  '',
  `## Vai (${dm.vai.length})`,
  '',
  ma(dm.vai),
  '',
  `Kiểu áo (\`ao\`): ${ma(dm.ao)}. Mỗi người trong truyện một vai riêng trong cả tập.`,
  '',
  '## Dùng chung',
  '',
  ...dm.boiCanh.filter((b) => b.goi === 'chung').map(moTaCanh),
  `- Tiếng: ${ma(dm.tieng.filter((t) => !t.goi).map((t) => t.ten)) || 'chưa có'}. Trong lời kể viết \`[tên]\` hoặc \`[tên giây]\`.`,
  '',
  ...dm.nhomChung.flatMap((n) => [`### ${n}`, '', ...(bangDo(dm.do.filter((d) => d.nhom === n)).length ? bangDo(dm.do.filter((d) => d.nhom === n)) : ['Chưa có đạo cụ.', ''])]),
  '## Gói địa điểm',
  '',
  ...dm.goi.flatMap((g) => {
    const canh = dm.boiCanh.filter((b) => b.goi === g.ten), manh = dm.manh.filter((m) => m.goi === g.ten);
    const tieng = dm.tieng.filter((t) => t.goi === g.ten).map((t) => t.ten);
    return [
      `### ${g.ten} (${g.thoiDai})`,
      '',
      ...(canh.length ? canh.map(moTaCanh) : ['- Bối cảnh: chưa có.']),
      ...manh.map((m) => `- Mảnh che \`${m.ten}\` (${m.truocSau === 'sau' ? 'sau lưng người' : 'đè lên người'}, \`${m.tep}\`). ${m.cach}`),
      `- Tiếng nền: ${ma(tieng) || 'chưa có'}.`,
      ...(dm.do.some((d) => d.nhom === g.ten) ? [] : ['- Đạo cụ: chưa có.']),
      '',
      ...bangDo(dm.do.filter((d) => d.nhom === g.ten)),
    ];
  }),
  '## Dáng tay, khuôn, đồ phụ',
  '',
  `- Dáng tay: ${ma(dm.dangTay)}.`,
  `- Khuôn nhịp (\`src/hoat-hinh/khuon.tsx\`): ${ma(dm.khuon)}.`,
  `- Đồ phụ dùng chung (\`src/hoat-hinh/phu.tsx\`): ${ma(dm.phu)}.`,
  '',
].join('\n');
