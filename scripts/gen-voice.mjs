#!/usr/bin/env node
// Gen giọng hàng loạt qua API GenMax (https://genmax.io/docs).
// Dùng: node scripts/gen-voice.mjs wi001 [--only 1,3] [--force] [--dry-run]
//        [--speed 1.2] [--voice <voice_id>] [--provider minimax|elevenlabs|capcut] [--model <model_id>] [--lang Vietnamese]
//        [--stability 0.5]
// Chốt chặn: tập chưa soát và chốt (soat.md, references/soat-truoc-giong.md) thì không gen, để khỏi tốn credit cho kịch bản
// còn lỗi. --dry-run chỉ cảnh báo rồi liệt kê tiếp.
// Cài đặt giọng lấy theo thứ tự: tham số dòng lệnh > "voice" trong episode.json (khi tập đã có voiceId)
//   > giọng của kênh trong channel/giong.json > VOICE_ID trong .env và mặc định (minimax, speech-2.8-hd, tốc độ 1.0).
// Thẻ giọng {tên} trong lời (scripts/lib/moc-am.mjs) chỉ gửi cho eleven_v3; chương dài quá giới hạn của model thì
// gen từng mảnh rồi nối bằng ffmpeg, mảnh đã gen được giữ lại nên lỗi giữa chừng không phải trả tiền hai lần.
// Đọc episodes/<tập>/script/chNN.tts.txt, ghi episodes/<tập>/audio/chNN.mp3.
// Ghi nhớ chữ + cài đặt của từng file trong voice-meta.json: chạy lại chỉ gen chương đã đổi (--force: gen lại hết,
// --dry-run: chỉ liệt kê việc sẽ làm). File đã có mà chưa có meta (gen từ bản cũ) thì giữ nguyên.
// Lỗi mạng/429/5xx được thử lại có chờ; file ghi dở không bị coi là đã xong.
import {readdir, readFile, writeFile, mkdir, access, rename, rm} from "node:fs/promises";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
import path from "node:path";
import {duongTap, ROOT} from "./lib/paths.mjs";
import {voiceHash, readVoiceMeta, writeVoiceMeta, caiDatGiong, loiCaiDat, chuDoc, catLoi, nhanThe, GIOI_HAN, tachNgoai, kyTuGui} from "./lib/voice.mjs";
import {ghepManh} from "./lib/ghep-manh.mjs";
import {THE_RE} from "./lib/moc-am.mjs";
import {tinhTrangSoat} from "./lib/cho-gen.mjs";
import {taoGenmax} from "./lib/genmax.mjs";


try { process.loadEnvFile(path.join(ROOT, ".env")); } catch {} // không có .env thì dùng biến môi trường

const args = process.argv.slice(2);
const tap = args[0]?.startsWith("--") ? undefined : args[0];
const opt = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const force = args.includes("--force");
const dryRun = args.includes("--dry-run");
const only = opt("only")?.split(",").map(Number);
if (!tap) { console.error("Dùng: node scripts/gen-voice.mjs <mã tập> [--speed 1.2] [--only 1,3] [--force] [--dry-run]"); process.exit(1); }

const E = duongTap(tap);
const savedJson = JSON.parse(await readFile(path.join(E.goc, "episode.json"), "utf8"));
const daDongY = args.includes("--da-duoc-dong-y");
// Chốt chặn phải đứng trước mọi lời gọi API.
const {duoc, lyDo} = tinhTrangSoat(E, savedJson);
if (!duoc) {
  console.error(`Chưa gen giọng: ${lyDo}. Chạy bước soát (references/soat-truoc-giong.md).`);
  if (!dryRun) process.exit(1);
}
// Lệnh này tốn tiền: chỉ chạy thật khi người dùng đã đồng ý tiền giọng cho đúng lần gọi này.
if (!dryRun && !daDongY) {
  console.error("Lệnh này gọi dịch vụ tính tiền. Xem trước bằng --dry-run; khi người dùng đã đồng ý tiền giọng thì chạy lại với --da-duoc-dong-y.");
  process.exit(1);
}
const saved = savedJson.voice ?? {};
let kenh = {};
try { kenh = JSON.parse(await readFile(path.join(ROOT, "channel/giong.json"), "utf8")); } catch {} // kênh chưa chọn giọng

const settings = caiDatGiong({
  dong: Object.fromEntries(["provider", "model", "voice", "speed", "lang", "stability"].map((k) => [k, opt(k)]).filter(([, v]) => v !== undefined)),
  tap: saved, kenh, envVoice: process.env.VOICE_ID,
});
const {provider, model, voice, speed, lang, stability} = settings;
const loi = loiCaiDat(settings);
if (loi) { console.error(loi); process.exit(1); }
const key = process.env.GENMAX_API_KEY;
if (!key && !dryRun) { console.error("Thiếu GENMAX_API_KEY (đặt trong .env hoặc biến môi trường)"); process.exit(1); }
console.log(`Giọng: ${provider}${model ? ` / ${model}` : ""} / ${voice} / ${lang} / tốc độ ${speed}${stability != null ? ` / stability ${stability}` : ""}`);

const exists = (p) => access(p).then(() => true, () => false);
const {genOne, download} = taoGenmax({key, ...settings});
// Mảnh tiếng khác (bảng phát âm của kênh, dạng {lang}) gen bằng đúng giọng này nhưng mã ngôn ngữ của nó.
const mayGen = {};
const genBang = (l) => (l ? (mayGen[l] ??= taoGenmax({key, ...settings, lang: l}).genOne) : genOne);

const dir = path.dirname(E.script(1));
const outDir = path.dirname(E.audio(1));
await mkdir(outDir, {recursive: true});
const files = (await readdir(dir)).filter((f) => /^ch\d+\.tts\.txt$/.test(f)).sort();
if (!files.length) { console.error(`Không có file .tts.txt trong ${dir}`); process.exit(1); }

const meta = readVoiceMeta(outDir);
let todoChars = 0, todoFiles = 0;
const jobs = [];
for (const f of files) {
  const n = Number(f.match(/\d+/)?.[0]);
  if (only && !only.includes(n)) continue;
  // mốc hiệu ứng [tên giây] không đọc; thẻ giọng {tên} chỉ gửi cho model hiểu thẻ (scripts/lib/moc-am.mjs)
  const raw = await readFile(path.join(dir, f), "utf8");
  const soThe = [...raw.matchAll(THE_RE)].length;
  if (soThe && !nhanThe(model)) console.warn(`${f}: ${soThe} thẻ giọng bị bỏ vì ${model ?? provider} không hiểu thẻ`);
  jobs.push({name: f.replace(".tts.txt", ".mp3"), text: chuDoc(raw, model)});
}
for (const {name, text} of jobs) {
  const out = path.join(outDir, name);
  const hash = voiceHash(text, settings);

  let why;
  if (force) why = "--force";
  else if (!(await exists(out))) why = "chưa có file";
  else if (!meta[name]) { console.log(`${name}: đã có, chưa có meta (gen từ bản cũ), giữ nguyên; --force để gen lại`); continue; }
  else if (meta[name].hash !== hash) why = "chữ hoặc cài đặt đã đổi";
  else { console.log(`${name}: không đổi, bỏ qua`); continue; }

  // Cắt theo giới hạn của model, rồi tách riêng các chữ đọc bằng tiếng khác; mỗi mảnh là một lượt gọi.
  const manh = catLoi(text, GIOI_HAN[model] ?? Infinity).flatMap((m) => tachNgoai(m));
  const coNgoai = manh.some((m) => m.lang || m.tep);
  for (const m of manh) if (m.tep && !(await exists(path.join(ROOT, m.tep)))) { console.error(`${name}: bảng phát âm trỏ tới ${m.tep} nhưng không có tệp đó`); process.exit(1); }
  const kyTu = kyTuGui(text);
  console.log(`${name}: ${kyTu} ký tự${manh.length > 1 ? `, ${manh.length} mảnh` : ""}${coNgoai ? ` (${manh.filter((m) => m.lang || m.tep).length} mảnh ghép vào: ${manh.filter((m) => m.tep).length} từ tệp thu sẵn)` : ""}, gen vì ${why}`);
  todoChars += kyTu; todoFiles++;
  if (dryRun) continue;

  // Mỗi mảnh ghi ra file riêng mang dấu vân tay của chính nó: chạy lại sau lỗi thì mảnh đã có không gen (không trả tiền) lần nữa.
  let credits = 0;
  const tepManh = [];
  const thuSan = new Set();
  for (const [i, {t: m, lang: ngoai, tep: san}] of manh.entries()) {
    if (san) { tepManh.push(path.join(ROOT, san)); thuSan.add(path.join(ROOT, san)); continue; }   // tệp thu sẵn: không gen
    // Mảnh tiếng khác không mang số thứ tự trong tên: cùng một chữ lặp lại trong chương chỉ gen một lần.
    const tep = path.join(outDir, ngoai ? `.${name}.${ngoai}-${voiceHash(m, {...settings, lang: ngoai})}.manh.mp3`
      : `.${name}.${i + 1}-${voiceHash(m, settings)}.manh.mp3`);
    tepManh.push(tep);
    if (await exists(tep)) { console.log(`  mảnh ${i + 1}/${manh.length}: đã có, bỏ qua`); continue; }
    const r = await genBang(ngoai)(m);
    await writeFile(`${tep}.part`, await download(r.url)); // ghi ra file tạm rồi đổi tên: file hỏng không bao giờ mang tên thật
    await rename(`${tep}.part`, tep);
    credits += Number(r.credits ?? 0);
    if (manh.length > 1) console.log(`  mảnh ${i + 1}/${manh.length}: ${m.length} ký tự, ${r.credits} credit`);
  }
  if (tepManh.length === 1) await rename(tepManh[0], out);
  else if (coNgoai) {
    await ghepManh(manh.map((m, i) => ({...m, chen: !!m.tep, tep: tepManh[i]})), `${out}.part`);
    await rename(`${out}.part`, out);
    for (const t of new Set(tepManh)) if (!thuSan.has(t)) await rm(t, {force: true});   // không bao giờ xóa tệp thu sẵn của kênh
  } else {
    const ds = `${out}.ds.txt`;
    await writeFile(ds, tepManh.map((t) => `file '${t.replaceAll("'", "'\\''")}'\n`).join(""));
    await promisify(execFile)("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", ds, "-c", "copy", "-f", "mp3", `${out}.part`]);
    await rename(`${out}.part`, out);
    for (const t of [...tepManh, ds]) await rm(t, {force: true});
  }
  meta[name] = {hash, chars: kyTu, ...settings, credits, at: new Date().toISOString()};
  writeVoiceMeta(outDir, meta); // lưu sau từng chương: lỗi giữa chừng không mất tiến độ
  console.log(`  -> ${out} (${credits} credit)`);
}
if (dryRun) console.log(`\n[dry-run] sẽ gen ${todoFiles} file, ${todoChars} ký tự. Không gọi API.`);
