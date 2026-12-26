// Phần chung của render-canh và xem-nhip: đọc tham số, mở tập qua bundle Remotion, chọn cảnh.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {dauVan} from './dau-van.mjs';
import {soatCau} from './giong.mjs';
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

/** Cách nén clip của render-canh; ghi trong phiếu canh-NN.json cùng dấu vân. */
export const NEN = {codec: 'h264', crf: 18, colorSpace: 'bt709', imageFormat: 'png'};

const thuMucCanh = (ma, root = ROOT) => path.join(root, 'src/tap', ma);

/** Báo lỗi nếu tập chưa có mã cảnh. */
export const soatMaCanh = (ma, root = ROOT) => {
  if (!fs.existsSync(thuMucCanh(ma, root))) {
    throw new Error(`Tập ${ma} chưa có cảnh: dựng cảnh trong src/tap/${ma}/ và khai vào src/tap/index.ts trước (tập mới mở bằng node scripts/new-episode.mjs)`);
  }
};

/** Dấu vân của mốc câu và mọi mã vẽ của tập. Không cần đóng gói Remotion, nên status cũng gọi được. */
export const vanTap = (E, ma) =>
  dauVan([E.cau, thuMucCanh(ma), ...['src/tap/index.ts', 'src/hoat-hinh', 'src/hinh', 'src/types.ts'].map((p) => path.join(ROOT, p))]);

const NHIP_NGAN = 1.5, CHU_NGAN = 1; // giây
const giayViet = (khung, fps) => `${(khung / fps).toFixed(2).replace('.', ',')} giây`;

// Số khung một dòng chữ đã hiện ở nhịp trước, nếu nó hiện tới hết nhịp đó và có sẵn từ khung 0 của nhịp này (chữ nối qua chỗ nối nhịp).
const daHien = (truoc, c) => (c.tu === 0 ? truoc?.chu.find((x) => x.chu === c.chu && x.den >= truoc.dai - 1)?.dai ?? 0 : 0);

/** Câu nhắc cho mỗi nhịp và mỗi dòng chữ, nhãn hiện quá ngắn. khoang: props.khoang của HoatHinh. */
export const canhBaoNhip = (khoang, fps) => khoang.flatMap((k) => {
  if (typeof k.nhip === 'string') return [k.nhip];
  return k.nhip.flatMap((n, i) => {
    const cho = `cảnh ${k.id}, nhịp ${i + 1} "${n.ten}" (${((k.tu + n.tu) / fps).toFixed(1).replace('.', ',')}s)`;
    return [
      ...(n.dai < NHIP_NGAN * fps ? [`${cho}: nhịp dài ${giayViet(n.dai, fps)}, dưới 1,5 giây`] : []),
      ...n.chu.filter((c) => c.dai + daHien(k.nhip[i - 1], c) < CHU_NGAN * fps).map((c) => c.dai > 0
        ? `${cho}: "${c.chu}" chỉ hiện ${giayViet(c.dai, fps)}, dưới 1 giây`
        : `${cho}: "${c.chu}" không kịp hiện`),
    ];
  });
});

export const inCanhBao = (ds) => {
  if (ds.length) console.warn(`CHÚ Ý: ${ds.length} chỗ hiện quá ngắn, xem lại giờ trong src/tap/:\n${ds.map((x) => `  ${x}`).join('\n')}`);
};

/** Tên phần chương: "5" một cảnh, "1-3" các cảnh liền nhau trong chương, "1+3" các cảnh rời. */
export const tenPhan = (phan, caChuong) => {
  const id = phan.map((k) => k.id);
  if (id.length === 1) return String(id[0]);
  const lien = caChuong.indexOf(phan.at(-1)) - caChuong.indexOf(phan[0]) === phan.length - 1;
  return lien ? `${id[0]}-${id.at(-1)}` : id.join('+');
};

/**
 * Gọi goi() tới khi dấu vân trước và sau khi gọi bằng nhau: mã sửa đúng lúc đang đóng gói thì bundle không ứng với dấu vân nào.
 * outDir xóa trước mỗi lượt, vì bundle() của Remotion không ghi đè liên kết public/ của lượt trước.
 */
export const dongGoiOnDinh = async (outDir, layVan, goi) => {
  for (let lan = 1; lan <= 5; lan++) {
    fs.rmSync(outDir, {recursive: true, force: true});
    const van = layVan();
    const kq = await goi();
    if (layVan() === van) return {van, kq};
  }
  throw new Error('Mã nguồn hoặc cau.json đang bị sửa liên tục, chưa đóng gói được bản ổn định. Chạy lại sau');
};

/** Thư mục tạm cho bundle. Tạo sẵn để xóa được cả khi dừng giữa lúc đóng gói (Ctrl-C). */
export const thuMucBundle = () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'what-if-bundle-'));
  process.on('exit', () => fs.rmSync(outDir, {recursive: true, force: true}));
  process.on('SIGINT', () => process.exit(130));
  process.on('SIGTERM', () => process.exit(143));
  return outDir;
};

/** Đóng gói src/ vào outDir, trả serveUrl. public/ chỉ trỏ tới, không chép. */
export const dongGoi = async (outDir) => {
  const {bundle} = await import('@remotion/bundler');
  return bundle({entryPoint: path.join(ROOT, 'src/index.ts'), rootDir: ROOT, outDir, symlinkPublicDir: true})
    .catch((e) => { throw new Error(`Không đóng gói được mã trong src/: ${e?.message ?? 'xem lỗi biên dịch ở trên'}`); });
};

/**
 * Đóng gói mã rồi hỏi chính composition HoatHinh danh sách cảnh (props.khoang, tính từ TAP[ma].canh).
 * Trả {serveUrl, cau, khoang, fps, van, chon(canh)}; van là dấu vân của đúng bản mã đã đóng gói.
 */
export const moTap = async (ma, chromiumOptions) => {
  const E = duongTap(ma);
  soatMaCanh(ma);
  soatCau(E, ma);
  const {selectComposition} = await import('@remotion/renderer');

  const outDir = thuMucBundle();
  const {van, kq: {serveUrl, cauText}} = await dongGoiOnDinh(outDir, () => vanTap(E, ma), async () => {
    const cauText = fs.readFileSync(E.cau, 'utf8');
    const serveUrl = await dongGoi(outDir);
    return {serveUrl, cauText};
  });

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
