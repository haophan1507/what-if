// node scripts/mau-giong.mjs <mã> <mã giọng 1> [<mã giọng 2> ...] [--dry-run] [--da-duoc-dong-y] [--provider minimax] [--model …] [--speed 1.0] [--stability 0.5]
// Nghe thử giọng: đọc ba câu đầu của chương 1 bằng từng giọng, ghi out/mau-giong/<mã giọng>.mp3.
// TỐN CREDIT GenMax: không có --dry-run thì bắt buộc có --da-duoc-dong-y, và cờ đó chỉ được thêm sau khi người dùng
// đã thấy kế hoạch của --dry-run và đồng ý cho đúng lượt này. Mã giọng lấy từ thư viện giọng trên trang GenMax.
import fs from 'node:fs';
import path from 'node:path';
import {taoGenmax} from './lib/genmax.mjs';
import {keHoachMau, mauCau} from './lib/mau-giong.mjs';
import {caiDatGiong, loiCaiDat} from './lib/voice.mjs';
import {duongTap, ROOT} from './lib/paths.mjs';

const args = process.argv.slice(2);
const co = (t) => args.includes(`--${t}`);
const opt = (t) => { const i = args.indexOf(`--${t}`); return i >= 0 ? args[i + 1] : undefined; };
const coGiaTri = ['provider', 'model', 'speed', 'lang', 'stability'];
const tu = args.filter((a, i) => !a.startsWith('--') && !coGiaTri.includes(args[i - 1]?.slice(2)));
const [ma, ...ungVien] = tu;
try {
  if (!ma) throw new Error('Cách dùng: node scripts/mau-giong.mjs <mã> <mã giọng> [<mã giọng> ...] [--dry-run]');
  const E = duongTap(ma);
  const ep = JSON.parse(fs.readFileSync(path.join(E.goc, 'episode.json'), 'utf8')).voice ?? {};
  const tepGia = path.join(ROOT, 'channel/giong.json');
  const gia = fs.existsSync(tepGia) ? JSON.parse(fs.readFileSync(tepGia, 'utf8')) : {};
  const mau = mauCau(fs.readFileSync(E.script(1), 'utf8'));
  const kh = keHoachMau(ungVien, mau, gia.creditMoiKyTu ?? null);
  // Cùng luật với gen-voice (tập đã có giọng > kênh); mã giọng thì lấy từ danh sách ứng viên.
  const {voice: _, ...cai} = caiDatGiong({dong: Object.fromEntries(coGiaTri.map((k) => [k, opt(k)]).filter(([, v]) => v !== undefined)), tap: ep, kenh: gia, envVoice: 'ung-vien'});
  const loi = loiCaiDat({...cai, voice: 'ung-vien'});
  if (loi) throw new Error(loi);
  console.log(`Mẫu (${kh.kyTu} ký tự): ${mau}`);
  console.log(`Giọng thử: ${kh.ungVien.join(', ')} · ${cai.provider} / ${cai.model} / tốc độ ${cai.speed}${cai.stability != null ? ` / stability ${cai.stability}` : ''}`);
  console.log(kh.tong == null
    ? `Chưa biết đơn giá: tổng ${kh.kyTu * kh.ungVien.length} ký tự cho ${kh.ungVien.length} giọng. GenMax báo số credit đã trừ sau mỗi lượt; lượt đầu sẽ ghi đơn giá vào channel/giong.json.`
    : `Ước tính: ${kh.moiGiong} credit mỗi giọng, ${kh.tong} credit cho ${kh.ungVien.length} giọng.`);
  if (co('dry-run')) { console.log('[dry-run] Không gọi GenMax.'); process.exit(0); }
  if (!co('da-duoc-dong-y')) throw new Error('Lượt này tốn credit. Chạy --dry-run, đưa kế hoạch cho người dùng, chỉ thêm --da-duoc-dong-y sau khi họ đồng ý.');
  try { process.loadEnvFile(path.join(ROOT, '.env')); } catch {}
  const key = process.env.GENMAX_API_KEY;
  if (!key) throw new Error('Thiếu GENMAX_API_KEY (đặt trong .env)');
  const ra = path.join(ROOT, 'out/mau-giong');
  fs.mkdirSync(ra, {recursive: true});
  let tong = 0;
  for (const voice of kh.ungVien) {
    const {genOne, download} = taoGenmax({key, voice, ...cai});
    const {url, credits} = await genOne(mau);
    fs.writeFileSync(path.join(ra, `${voice}.mp3`), await download(url));
    tong += Number(credits ?? 0);
    console.log(`đã ghi out/mau-giong/${voice}.mp3 (${credits ?? '?'} credit)`);
  }
  if (tong > 0 && gia.creditMoiKyTu == null) {
    fs.mkdirSync(path.dirname(tepGia), {recursive: true});
    fs.writeFileSync(tepGia, `${JSON.stringify({...gia, creditMoiKyTu: +(tong / (kh.kyTu * kh.ungVien.length)).toFixed(4)}, null, 2)}\n`);
    console.log(`đã ghi đơn giá vào channel/giong.json: ${(tong / (kh.kyTu * kh.ungVien.length)).toFixed(4)} credit mỗi ký tự`);
  }
} catch (e) { console.error(e.message); process.exit(1); }
