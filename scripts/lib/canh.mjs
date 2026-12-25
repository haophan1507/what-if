// Phần chung của render-canh và xem-nhip: đọc tham số, mở tập qua bundle Remotion, chọn cảnh, đọc nhịp từ mã cảnh.
import fs from 'node:fs';
import path from 'node:path';
import {timCau} from '../../src/hoat-hinh/cau.ts';
import {dauVan} from './dau-van.mjs';
import {duongTap, ROOT} from './paths.mjs';

/** Tách tham số thành {tu: [...], opt: {ten: giaTri}}; tham số không có trong `biet` thì ném lỗi. */
export const docThamSo = (args, biet) => {
  const opt = {};
  for (const a of args.filter((x) => x.startsWith('--'))) {
    const [k, ...v] = a.slice(2).split('=');
    if (!biet.includes(k)) throw new Error(`Không có tham số --${k}. Dùng được: ${biet.map((b) => `--${b}`).join(', ')}`);
    opt[k] = v.join('=');
  }
  return {tu: args.filter((x) => !x.startsWith('--')), opt};
};

/** Chọn cảnh theo "1-7" hoặc "1,3". Số không có trong tập thì ném lỗi, không bỏ qua. */
export const chonCanh = (chuoi, khoang) => {
  const so = new Set();
  for (const x of chuoi.split(',')) {
    const m = x.match(/^(\d+)(?:-(\d+))?$/);
    const a = Number(m?.[1]), b = Number(m?.[2] ?? a);
    if (!m || b < a) throw new Error(`Khoảng cảnh "${x}" viết sai, cần dạng 3 hoặc 1-7`);
    for (let k = a; k <= b; k++) so.add(k);
  }
  const thieu = [...so].filter((id) => !khoang.some((k) => k.id === id));
  if (thieu.length) throw new Error(`Tập không có cảnh ${thieu.join(', ')}. Các cảnh đang có: ${khoang.map((k) => k.id).join(', ')}`);
  return khoang.filter((k) => so.has(k.id));
};

/**
 * Đóng gói mã rồi hỏi chính composition HoatHinh danh sách cảnh (props.khoang, tính từ TAP[ma].canh).
 * Trả {serveUrl, cau, khoang, fps, van, props(id)}; van là dấu vân của đúng bản mã đã đóng gói.
 */
export const moTap = async (ma, chromiumOptions) => {
  const {bundle} = await import('@remotion/bundler');
  const {selectComposition} = await import('@remotion/renderer');
  const E = duongTap(ma);
  if (!fs.existsSync(E.cau)) throw new Error(`Thiếu public/${ma}/cau.json: chạy node scripts/moc-cau.mjs ${ma} --giong-tam`);
  const nguon = [E.cau, ...[`src/tap/${ma}`, 'src/hoat-hinh', 'src/hinh'].map((p) => path.join(ROOT, p))];

  // Mã sửa đúng lúc đang đóng gói thì dấu vân không còn ứng với bundle: đóng gói lại.
  let serveUrl, cauText, van;
  const xoa = () => { if (serveUrl) fs.rmSync(serveUrl, {recursive: true, force: true}); };
  process.on('exit', xoa);
  for (let lan = 1; ; lan++) {
    van = dauVan(nguon);
    cauText = fs.readFileSync(E.cau, 'utf8');
    // public/ chỉ trỏ tới, không chép
    serveUrl = await bundle({entryPoint: path.join(ROOT, 'src/index.ts'), rootDir: ROOT, symlinkPublicDir: true})
      .catch((e) => { throw new Error(`Không đóng gói được mã trong src/: ${e?.message ?? 'xem lỗi biên dịch ở trên'}`); });
    if (dauVan(nguon) === van) break;
    xoa();
    if (lan === 5) throw new Error('Mã nguồn hoặc cau.json đang bị sửa liên tục, chưa đóng gói được bản ổn định. Chạy lại sau');
  }

  const cau = JSON.parse(cauText);
  // cau: [] bắt buộc: Remotion trộn inputProps lên defaultProps, bỏ trống thì có thể dính câu thử thay vì cau.json
  const props = (canh) => ({ma, canh, giong: `${ma}/tron.wav`, amThanh: false, cau: []});
  const chon = async (canh) => {
    const inputProps = props(canh);
    const comp = await selectComposition({serveUrl, id: 'HoatHinh', inputProps, chromiumOptions, timeoutInMilliseconds: 120000});
    const co = comp.props.cau;
    if (JSON.stringify(co) !== JSON.stringify(cau)) {
      throw new Error(`Composition không dùng đúng public/${ma}/cau.json: có ${co?.length} câu, từ "${co?.[0]?.text}" đến "${co?.at(-1)?.text}"; file có ${cau.length} câu, từ "${cau[0]?.text}" đến "${cau.at(-1)?.text}"`);
    }
    return {comp, inputProps};
  };
  const {comp} = await chon([]);
  const khoang = comp.props.khoang;
  if (!khoang?.length) throw new Error(`TAP.${ma}.canh không có cảnh nào`);
  const trung = khoang.filter((k, i) => khoang.findIndex((x) => x.id === k.id) !== i);
  if (trung.length) throw new Error(`TAP.${ma}.canh có số cảnh trùng: ${trung.map((k) => k.id).join(', ')}`);
  const rong = khoang.filter((k) => k.den <= k.tu);
  if (rong.length) throw new Error(`Cảnh ${rong.map((k) => k.id).join(', ')} dài 0 khung: neo trùng câu với cảnh sau`);
  return {serveUrl, cau, khoang, fps: comp.fps, van, chon};
};

// ---------------------------------------------------------------- nhịp trong mã cảnh
const NHIP_RE = /\bneo: '([^']+)',\s*(?:lech: (-?[\d.]+),\s*)?ten: '([^']+)'/g;
const boGhiChu = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1');

/**
 * Đọc nhịp từ nội dung các file cảnh: mỗi cảnh mở bằng dòng `// @@canh N`, mỗi nhịp viết `neo: '…', [lech: n,] ten: '…'`.
 * Nhịp viết khác lối, hay nằm ngoài mọi cảnh, thì ném lỗi thay vì vắng mặt trong bảng.
 */
export const docNhip = (noiDung) => {
  const ra = new Map();
  for (const s of noiDung) {
    const [dau, ...khoi] = s.split(/^\/\/ @@canh (?=\d)/m);
    const ngoai = boGhiChu(dau).match(/\bneo:.*/);
    if (ngoai) throw new Error(`Nhịp nằm ngoài mọi cảnh, thiếu dòng "// @@canh N" ở trên nó: ${ngoai[0]}`);
    for (const k of khoi) {
      const id = Number(k.match(/^\d+/)[0]);
      if (ra.has(id)) throw new Error(`Cảnh ${id}: dấu "// @@canh ${id}" xuất hiện hai lần`);
      const ma = boGhiChu(k.slice(k.indexOf('\n')));
      const ds = [...ma.matchAll(NHIP_RE)].map((m) => ({neo: m[1], lech: Number(m[2] ?? 0), ten: m[3]}));
      const so = ma.match(/\bneo:/g)?.length ?? 0;
      if (so !== ds.length) throw new Error(`Cảnh ${id}: có ${so} chỗ ghi neo nhưng chỉ đọc được ${ds.length} nhịp. Viết mỗi nhịp mở đầu bằng neo: '…', [lech: n,] ten: '…'`);
      ra.set(id, ds);
    }
  }
  return ra;
};

/** Khung bắt đầu (tính từ đầu cảnh) và độ dài từng nhịp, cùng cách tính với xepNhip trong src/hoat-hinh/dien.ts. */
export const xepNhipMa = (canh, nhip, cau, fps) => {
  let i = cau.findIndex((c) => Math.round(c.start * fps) === canh.tu);
  const tu = nhip.map((n, k) => {
    i = timCau(cau, n.neo, i);
    return k === 0 ? 0 : Math.round((cau[i].start + n.lech) * fps) - canh.tu;
  });
  return nhip.map((n, k) => {
    const dai = (tu[k + 1] ?? canh.den - canh.tu) - tu[k];
    if (dai <= 0) throw new Error(`Cảnh ${canh.id}, nhịp "${n.ten}": dài ${dai} khung`);
    return {...n, so: k + 1, tu: tu[k], dai};
  });
};
