// Ghi nhớ từng file giọng đã gen bằng chữ + cài đặt nào, để lần sau chỉ gen lại chương đã đổi (tiết kiệm credit).
// File: <thư mục audio>/voice-meta.json = { "ch01.mp3": { hash, chars, provider, model, voice, speed, lang, stability?, credits, at } }
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chuGui} from './moc-am.mjs';

export const META_FILE = 'voice-meta.json';

/** Dấu vân tay của một lần gen: đổi chữ, giọng, tốc độ, model, dịch vụ hoặc stability thì hash đổi. */
export const voiceHash = (text, s) =>
  createHash('sha1').update(JSON.stringify([text, s.provider, s.model ?? null, s.voice, s.speed, s.lang,
    ...(s.stability == null ? [] : [s.stability])])).digest('hex').slice(0, 16); // không có stability thì hash như bản cũ

/**
 * Bảng phát âm của kênh (channel/phat-am.json): chữ viết trong lời kể → cách gửi cho giọng đọc. So đúng hoa thường và trọn từ,
 * nên "AI" được đổi còn "ai", "Ai" giữ nguyên. Lời kể, mốc câu và chữ trên hình không đổi. Hai dạng giá trị:
 * - chuỗi: đọc bằng chữ khác, vẫn tiếng của kênh ("TP": "thành phố");
 * - {lang, doc?}: chữ này gen riêng bằng ngôn ngữ `lang` rồi ghép vào giữa lời (model bị ép một ngôn ngữ cho cả lượt gọi, nên
 *   chữ viết tắt tiếng Anh giữa câu tiếng Việt không đọc đúng được trong cùng một lượt). Trong chữ gửi nó thành <lang>chữ</lang>,
 *   dấu câu liền sau đi theo vào trong thẻ để mảnh ghép mang đúng ngữ điệu hỏi, ngắt.
 * - {tep, tocDo?}: chữ này không gen: ghép tệp âm đã thu sẵn `tep` (đường dẫn tính từ gốc kho) vào đúng chỗ, phát nhanh `tocDo` lần
 *   (mặc định 1). Trong chữ gửi nó thành <tep=đường dẫn;tốc độ>chữ</tep>, nên đổi tệp hay tốc độ thì chương bị coi là đã đổi.
 *   Sửa nội dung tệp mà giữ nguyên tên thì lệnh không biết: đổi tên tệp, hoặc gen lại với --force.
 */
const DAU_SAU = '[?!.,;:…]*';
export const phatAm = (text, bang = {}) => Object.entries(bang).reduce((s, [viet, doc]) => {
  const tu = `(?<![\\p{L}\\p{N}])${viet.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`;
  if (typeof doc === 'string') return s.replace(new RegExp(tu, 'gu'), doc);
  if (doc.tep) return s.replace(new RegExp(`${tu}(${DAU_SAU})`, 'gu'), (_, dau) => `<tep=${doc.tep};${doc.tocDo ?? 1}>${viet}${dau}</tep>`);
  return s.replace(new RegExp(`${tu}(${DAU_SAU})`, 'gu'), (_, dau) => `<${doc.lang}>${doc.doc ?? viet}${dau}</${doc.lang}>`);
}, text);

const NGOAI_RE = /<([a-z]{2,3})(?:=([^;>]+);([\d.]+))?>(.*?)<\/\1>/g;
const coChu = (t) => /[\p{L}\p{N}]/u.test(t.replace(/\[[^\]]*\]/g, ''));
/**
 * Tách chữ gửi thành các mảnh: [{t, lang?}] gen riêng (lang chỉ có ở mảnh tiếng khác), hoặc [{t, tep, tocDo}] lấy từ tệp thu sẵn. Mảnh chỉ còn thẻ giọng hay dấu câu
 * (không có chữ để đọc) thì nhập vào mảnh tiếng kênh liền sau, không có mảnh sau thì bỏ.
 */
export const tachNgoai = (text) => {
  const ra = [];
  let tu = 0, cho = '';
  const them = (t) => {
    const g = `${cho} ${t}`.replace(/[ \t]+/g, ' ').trim();
    if (!g) return;
    // Thẻ giọng nằm cuối mảnh là thẻ của chữ tiếng khác đứng sau nó: mảnh ấy gen riêng, nên bỏ thẻ.
    if (coChu(g)) { ra.push({t: g.replace(/(\s*\[[^\]]*\])+$/, '')}); cho = ''; } else cho = g;
  };
  for (const m of text.matchAll(NGOAI_RE)) {
    them(text.slice(tu, m.index));
    ra.push(m[1] === 'tep' ? {t: m[4], tep: m[2], tocDo: Number(m[3])} : {t: m[4], lang: m[1]});
    tu = m.index + m[0].length;
  }
  them(text.slice(tu));
  return ra;
};
/** Số ký tự thật sự gửi đi: không tính thẻ đánh dấu, không tính mảnh lấy từ tệp thu sẵn. */
export const kyTuGui = (text) => tachNgoai(text).reduce((a, {t, tep}) => a + (tep ? 0 : t.length), 0);
/** Quãng lặng (giây) chèn ở chỗ ghép giữa mảnh a và mảnh b, sau khi đã cắt lặng hai phía: theo dấu câu ở cuối mảnh a. */
export const nghiGiua = (a) => (/[.?!…]["”']?$/.test(a) ? 0.38 : /[,;:]$/.test(a) ? 0.2 : 0.03);

const TEP_PHAT_AM = fileURLToPath(new URL('../../channel/phat-am.json', import.meta.url));
const BANG_KENH = fs.existsSync(TEP_PHAT_AM) ? JSON.parse(fs.readFileSync(TEP_PHAT_AM, 'utf8')) : {};

/** Chỉ eleven_v3 hiểu thẻ giọng {tên}; model khác sẽ đọc thẻ thành tiếng nên phải bỏ. */
export const nhanThe = (model) => model === 'eleven_v3';
/** Chữ gửi cho model này, cũng là chữ đem băm: gen-voice và moc-cau phải dùng chung hàm này. */
export const chuDoc = (raw, model, bang = BANG_KENH) => chuGui(phatAm(raw, bang), {the: nhanThe(model)});

// Số ký tự tối đa một lần gọi (GET /v1/models của GenMax ghi 5000 cho eleven_v3; chừa lề). Model không ghi ở đây thì gửi nguyên chương.
export const GIOI_HAN = {eleven_v3: 4500};

/**
 * Cài đặt giọng của một lần gen. dong: tham số dòng lệnh; tap: "voice" trong episode.json; kenh: channel/giong.json.
 * Tập chưa chọn giọng (voiceId trống) thì lấy trọn bộ của kênh, để mã giọng không đi lạc sang hãng khác.
 */
export const caiDatGiong = ({dong = {}, tap = {}, kenh = {}, envVoice} = {}) => {
  const cuaKenh = Object.fromEntries(['provider', 'model', 'voiceId', 'language', 'speed', 'stability']
    .filter((k) => kenh[k] != null).map((k) => [k, kenh[k]]));
  const nen = tap.voiceId ? tap : {...tap, ...cuaKenh};
  const ten = (h) => (h === 'genmax' ? 'minimax' : h); // "genmax" là tên dịch vụ; API cần tên hãng giọng
  const provider = ten(dong.provider ?? nen.provider ?? 'minimax');
  // Đổi hãng trên dòng lệnh thì model, ngôn ngữ và stability của hãng cũ không còn nghĩa: lấy mặc định của hãng mới.
  const cu = nen.provider == null || ten(nen.provider) === provider ? nen : {};
  const stability = dong.stability ?? cu.stability;
  return {
    provider,
    model: dong.model ?? cu.model ?? {minimax: 'speech-2.8-hd', elevenlabs: 'eleven_v3'}[provider],
    voice: dong.voice || nen.voiceId || envVoice,
    speed: Number(dong.speed ?? nen.speed ?? 1),
    lang: dong.lang ?? cu.language ?? (provider === 'minimax' ? 'Vietnamese' : 'vi'),
    ...(stability != null && {stability: Number(stability)}),
  };
};

/** Câu báo lỗi nếu cài đặt không gen được, null nếu ổn. Chặn ở đây để khỏi tốn một lượt gọi hỏng. */
export const loiCaiDat = (s) => {
  if (!s.voice) return 'Thiếu giọng: đặt voiceId trong channel/giong.json hoặc episode.json, VOICE_ID trong .env, hoặc --voice <id>';
  if (!Number.isFinite(s.speed) || s.speed <= 0) return `Tốc độ không hợp lệ: ${s.speed}`;
  if (s.provider === 'elevenlabs' && (s.speed < 0.7 || s.speed > 1.2)) return `Tốc độ ${s.speed} ngoài khoảng 0.7 đến 1.2 của ElevenLabs`;
  if (s.stability != null && s.provider !== 'elevenlabs') return `stability chỉ dùng cho ElevenLabs, không dùng cho ${s.provider}`;
  if (s.stability != null && s.model === 'eleven_v3' && ![0, 0.5, 1].includes(s.stability)) return `stability của eleven_v3 chỉ nhận 0, 0.5 hoặc 1, nhận được ${s.stability}`;
  if (s.stability != null && !(s.stability >= 0 && s.stability <= 1)) return `stability phải từ 0 đến 1, nhận được ${s.stability}`;
  return null;
};

/** Cắt lời thành các mảnh không quá max ký tự: ưu tiên ranh đoạn, đoạn quá dài thì cắt ở ranh câu. */
export const catLoi = (text, max) => {
  if (text.length <= max) return [text];
  const manh = text.split(/\n\s*\n/).flatMap((d) => (d.length <= max ? [{t: d, noi: '\n\n'}]
    : d.match(/[^.!?…]+[.!?…]+["”']?\s*|[^.!?…]+$/g).map((c, i) => ({t: c.trim(), noi: i ? ' ' : '\n\n'}))));
  const ra = [];
  let dang = '';
  for (const {t, noi} of manh) {
    if (t.length > max) throw new Error(`Có một câu dài hơn ${max} ký tự, không cắt được: ${t.slice(0, 60)}…`);
    const thu = dang ? dang + noi + t : t;
    if (thu.length <= max) dang = thu; else { ra.push(dang); dang = t; }
  }
  return [...ra, dang];
};

export const readVoiceMeta = (dir) => {
  try { return JSON.parse(fs.readFileSync(path.join(dir, META_FILE), 'utf8')); } catch { return {}; }
};

/**
 * Câu báo lỗi nếu file giọng không thu từ đúng chữ này, null nếu khớp. text: chữ đã bỏ mốc hiệu ứng như gen-voice.
 * Chỉ so chữ: băm lại với cài đặt ghi trong meta, nên không cần .env.
 */
export const loiGiongCu = (meta, ten, text) => {
  const m = meta[ten];
  if (!m) return `${ten}: không có trong ${META_FILE} nên không biết giọng thu từ bản kịch bản nào — chạy lại gen-voice với --only <số chương> --force (lệnh này tốn tiền)`;
  return m.hash === voiceHash(text, m) ? null : `${ten}: giọng thu từ bản kịch bản cũ — chạy lại gen-voice`;
};

export const writeVoiceMeta = (dir, meta) =>
  fs.writeFileSync(path.join(dir, META_FILE), JSON.stringify(meta, null, 2) + '\n');
