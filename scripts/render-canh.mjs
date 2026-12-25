// node scripts/render-canh.mjs <mã> [--canh=1-7] [--lai] [--chi-noi] [--giong=<file trong public/>] [--gl=angle] [--concurrency=N]
// Remotion xuất từng cảnh (không tiếng) ra out/<mã>/canh/canh-NN.mp4, rồi ffmpeg nối các cảnh của mỗi chương và ghép tiếng,
// ra out/<mã>/chuong-N.mp4. Chỉ chọn một phần chương (--canh) thì không đè bản cả chương:
// out/<mã>/chuong-N-canh-A-B.mp4 cho các cảnh liền nhau từ A đến B, chuong-N-canh-A.mp4 cho một cảnh, chuong-N-canh-A+C.mp4 cho các cảnh rời.
// Danh sách cảnh lấy từ TAP[mã].canh, giờ từng cảnh từ public/<mã>/cau.json, cả hai do composition HoatHinh trả về (lib/canh.mjs).
// canh-NN.json cạnh clip ghi dấu vân của cau.json và mã cảnh, cách nén, khoảng khung; khác một thứ thì cảnh được xuất lại.
//   --lai      xuất lại dù dấu vân còn khớp
//   --chi-noi  chỉ nối và ghép tiếng, dùng sau khi trộn lại tiếng; clip thiếu hoặc cũ thì dừng
// Tiếng mặc định: public/<mã>/tron.wav (tron-am), rồi giong.wav, rồi giong-tam.wav (moc-cau). tron.wav cũ hơn cau.json thì dừng.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {renderMedia} from '@remotion/renderer';
import {chonCanh, docThamSo, moTap, tenPhan} from './lib/canh.mjs';
import {GL_MAC_DINH, LUONG_MAC_DINH} from './lib/may.mjs';
import {ROOT} from './lib/paths.mjs';

const NEN = {codec: 'h264', crf: 18, colorSpace: 'bt709', imageFormat: 'png'};
const HZ = 48000;
const LECH_TOI_DA = 0.1; // giây, giữa hình và tiếng

const doFile = (file) => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file], {encoding: 'utf8'}));
const luong = (file, loai) => doFile(file).streams.find((s) => s.codec_type === loai);
const ngan = (f) => path.relative(ROOT, f);

const chay = async () => {
  const {tu: [ma], opt} = docThamSo(process.argv.slice(2), ['canh', 'lai', 'chi-noi', 'giong', 'gl', 'concurrency']);
  if (!ma) throw new Error('Cách dùng: node scripts/render-canh.mjs <mã> [--canh=1-7] [--lai] [--chi-noi]');
  if ('lai' in opt && 'chi-noi' in opt) throw new Error('--lai và --chi-noi trái nhau, chọn một');
  const chromiumOptions = {gl: opt.gl ?? GL_MAC_DINH};
  const {serveUrl, cau, khoang, fps, van, chon} = await moTap(ma, chromiumOptions);
  const ds = 'canh' in opt ? chonCanh(opt.canh, khoang) : khoang;

  const PUB = path.join(ROOT, 'public');
  const giong = opt.giong ?? ['tron.wav', 'giong.wav', 'giong-tam.wav'].map((f) => `${ma}/${f}`).find((f) => fs.existsSync(path.join(PUB, f)));
  if (!giong || !fs.existsSync(path.join(PUB, giong))) throw new Error(`Không có file tiếng ${giong ? `public/${giong}` : `trong public/${ma}/`}: chạy moc-cau rồi tron-am`);
  const fileGiong = path.join(PUB, giong);
  if (!opt.giong && giong.endsWith('/tron.wav') && fs.statSync(fileGiong).mtimeMs < fs.statSync(path.join(PUB, ma, 'cau.json')).mtimeMs) {
    throw new Error(`public/${giong} cũ hơn cau.json, tiếng có thể lệch hình: chạy tron-am (node scripts/tron-am.mjs ${ma}) rồi xuất lại`);
  }
  const daiGiong = Number(doFile(fileGiong).format.duration);
  const cuoi = Math.max(...ds.map((k) => k.den)) / fps;
  if (daiGiong < cuoi - LECH_TOI_DA) throw new Error(`public/${giong} dài ${daiGiong.toFixed(2)} giây, cảnh cuối kết thúc ở ${cuoi.toFixed(2)} giây: tiếng cũ hơn cau.json, chạy lại tron-am`);

  // ---- xuất từng cảnh
  const out = path.join(ROOT, 'out', ma), thuMuc = path.join(out, 'canh');
  fs.mkdirSync(thuMuc, {recursive: true});
  const ten = (id) => `canh-${String(id).padStart(2, '0')}`;
  const clip = (id) => path.join(thuMuc, `${ten(id)}.mp4`);
  const phieu = (id) => path.join(thuMuc, `${ten(id)}.json`);
  const noiPhieu = (k) => JSON.stringify({dauVan: van, nen: NEN, tu: k.tu, den: k.den}) + '\n';
  const conKhop = (k) => fs.existsSync(clip(k.id)) && fs.existsSync(phieu(k.id)) && fs.readFileSync(phieu(k.id), 'utf8') === noiPhieu(k);
  if ('chi-noi' in opt) {
    const cu = ds.filter((k) => !conKhop(k));
    if (cu.length) throw new Error(`--chi-noi: clip cảnh ${cu.map((k) => k.id).join(', ')} thiếu hoặc cũ hơn mã và cau.json. Chạy lại không có --chi-noi`);
  }
  for (const k of ds) {
    if (!('lai' in opt) && conKhop(k)) { console.log(`cảnh ${k.id}: còn khớp, bỏ qua`); continue; }
    const t0 = performance.now(), khung = k.den - k.tu;
    try {
      fs.rmSync(phieu(k.id), {force: true}); // dừng giữa chừng thì lần sau xuất lại
      const {comp, inputProps} = await chon([k.id]);
      if (comp.durationInFrames !== khung) throw new Error(`composition dài ${comp.durationInFrames} khung, cần ${khung}`);
      await renderMedia({serveUrl, composition: comp, inputProps, ...NEN, muted: true,
        outputLocation: clip(k.id), overwrite: true, timeoutInMilliseconds: 120000, chromiumOptions,
        concurrency: Number(opt.concurrency) || LUONG_MAC_DINH,
        onProgress: ({progress}) => { if (process.stdout.isTTY) process.stdout.write(`\rcảnh ${k.id}: ${Math.round(progress * 100)}%  `); }});
    } catch (e) {
      throw new Error(`Cảnh ${k.id} (${k.ten}) xuất lỗi: ${e.message}`);
    }
    fs.writeFileSync(phieu(k.id), noiPhieu(k));
    const s = (performance.now() - t0) / 1000;
    console.log(`${process.stdout.isTTY ? '\r' : ''}cảnh ${k.id}: ${(khung / fps).toFixed(1)} giây phim, xuất ${s.toFixed(0)} giây (${(khung / s).toFixed(1)} khung/giây)`);
  }

  // ---- nối từng chương
  const mau = HZ / fps; // số mẫu tiếng mỗi khung
  for (const ch of new Set(ds.map((k) => k.ch))) {
    const phan = ds.filter((k) => k.ch === ch), ca = khoang.filter((k) => k.ch === ch);
    const du = phan.length === ca.length;
    const dauChuong = Math.round(cau.find((c) => c.ch === ch).start * fps);
    if (du && ca[0].tu > dauChuong) console.warn(`CHÚ Ý: chương ${ch} mở ở ${(dauChuong / fps).toFixed(2)} giây nhưng cảnh đầu (cảnh ${ca[0].id}) mở ở ${(ca[0].tu / fps).toFixed(2)} giây; lời kể ở giữa không có trong video`);
    for (const k of phan) {
      const khung = Number(luong(clip(k.id), 'video')?.nb_frames);
      if (khung !== k.den - k.tu) throw new Error(`Cảnh ${k.id}: clip có ${khung} khung, cần ${k.den - k.tu}. Chạy lại với --canh=${k.id} --lai`);
    }
    const danhSach = path.join(thuMuc, `noi-${ch}.txt`);
    fs.writeFileSync(danhSach, phan.map((k) => `file '${path.basename(clip(k.id))}'\n`).join(''));
    const tong = phan.reduce((a, k) => a + k.den - k.tu, 0);
    // tiếng mỗi cảnh cắt đúng [tu, den) của chính cảnh đó, tính bằng mẫu
    const loc = [
      `[1:a]aresample=${HZ},aformat=channel_layouts=stereo,asplit=${phan.length}${phan.map((_, i) => `[v${i}]`).join('')}`,
      ...phan.map((k, i) => `[v${i}]atrim=start_sample=${k.tu * mau}:end_sample=${k.den * mau},asetpts=PTS-STARTPTS[c${i}]`),
      `${phan.map((_, i) => `[c${i}]`).join('')}concat=n=${phan.length}:v=0:a=1,apad=whole_len=${tong * mau}[a]`,
    ].join(';');
    const ra = path.join(out, `chuong-${ch}${du ? '' : `-canh-${tenPhan(phan, ca)}`}.mp4`);
    const tam = path.join(thuMuc, `noi-${ch}.mp4`);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', danhSach, '-i', fileGiong, '-filter_complex', loc,
      '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tam], {stdio: ['ignore', 'inherit', 'inherit']});
    const v = luong(tam, 'video'), a = luong(tam, 'audio');
    if (Number(v.nb_frames) !== tong) throw new Error(`Chương ${ch}: bản nối có ${v.nb_frames} khung, cần ${tong}`);
    const lech = Math.abs(Number(v.duration) - Number(a.duration));
    if (!(lech < LECH_TOI_DA)) throw new Error(`Chương ${ch}: hình ${v.duration} giây, tiếng ${a.duration} giây, lệch ${lech.toFixed(3)}`);
    fs.renameSync(tam, ra);
    console.log(`đã ghi ${ngan(ra)}: ${phan.length} cảnh, ${(tong / fps).toFixed(1)} giây, tiếng từ ${giong}, hình và tiếng lệch ${lech.toFixed(3)} giây`);
  }
};

try { await chay(); } catch (e) { console.error(`\n${e.message}`); process.exit(1); }
