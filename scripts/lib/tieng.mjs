// Tiếng động của kho: công thức tổng hợp tám tiếng chung, danh sách tiếng đang có, và soát tên tiếng dùng trong một tập.
import fs from 'node:fs';
import path from 'node:path';
import {MOC_RE} from './moc-am.mjs';

/**
 * Tám tiếng chung, tổng hợp bằng ffmpeg (nguồn lavfi), không dùng bản thu nào. dai: giây. lap: dùng làm nền lặp được.
 * scripts/tao-sfx.mjs đọc bảng này; sửa công thức thì chạy lại lệnh đó.
 */
export const CONG_THUC = {
  'ting': {ta: 'một nốt chuông cao, trong, ngân ngắn', dai: 0.6,
    ffmpeg: "aevalsrc='0.6*sin(2*PI*1760*t)*exp(-7*t)+0.25*sin(2*PI*3520*t)*exp(-10*t)':s=48000:d=0.6"},
  'pop': {ta: 'tiếng "bốp" tròn, ngắn', dai: 0.15,
    ffmpeg: "aevalsrc='0.9*sin(2*PI*(520-1400*t)*t)*exp(-26*t)':s=48000:d=0.15"},
  'whoosh': {ta: 'tiếng gió lướt, to dần rồi tắt', dai: 0.5,
    ffmpeg: 'anoisesrc=c=pink:a=0.9:r=48000:seed=7:d=0.5,bandpass=f=1400:w=1100,afade=t=in:d=0.22,afade=t=out:st=0.22:d=0.28'},
  'bup': {ta: 'tiếng trầm, đục, như vật nặng đặt xuống', dai: 0.3,
    ffmpeg: "aevalsrc='0.9*sin(2*PI*(120-130*t)*t)*exp(-12*t)':s=48000:d=0.3"},
  'keng': {ta: 'chuông kim loại gõ một tiếng, ngân dài', dai: 1.2,
    ffmpeg: "aevalsrc='(0.5*sin(2*PI*880*t)+0.3*sin(2*PI*2217*t)+0.2*sin(2*PI*3520*t)+0.12*sin(2*PI*5274*t))*exp(-3.4*t)':s=48000:d=1.2"},
  'dung': {ta: 'hai nốt đi lên, vui', dai: 0.5,
    ffmpeg: "aevalsrc='0.6*sin(2*PI*660*t)*exp(-9*t)*lt(t,0.18)+0.6*sin(2*PI*990*(t-0.18))*exp(-7*(t-0.18))*gte(t,0.18)':s=48000:d=0.5"},
  'sai': {ta: 'tiếng rè trầm, cụt', dai: 0.4,
    ffmpeg: "aevalsrc='0.5*(2*gt(sin(2*PI*140*t),0)-1)*exp(-4*t)':s=48000:d=0.4,lowpass=f=900,afade=t=out:st=0.32:d=0.08"},
  'tich-tac': {ta: 'một cặp tích, tắc của đồng hồ', dai: 1, lap: true,
    ffmpeg: "aevalsrc='0.8*sin(2*PI*2400*t)*exp(-90*t)+0.7*sin(2*PI*1700*(t-0.5))*exp(-90*(t-0.5))*gte(t,0.5)':s=48000:d=1"},
};

/** Đỉnh âm của mọi tiếng tổng hợp sau khi chuẩn hóa (dBFS). */
export const DINH_DB = -3;

/** Tên các tiếng đang có: thư mục trong public/sfx/ chứa tệp <tên>/<tên>.mp3. */
export const tiengCoSan = (root) => {
  const goc = path.join(root, 'public/sfx');
  if (!fs.existsSync(goc)) return [];
  return fs.readdirSync(goc, {withFileTypes: true})
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(goc, d.name, `${d.name}.mp3`))).map((d) => d.name).sort();
};

/**
 * Tên tiếng một tập dùng mà kho chưa có. kichBan: lời từng chương (mốc "[tên]" hoặc "[tên giây]"); khai: nội dung sfx-moc.json.
 * Mốc có moc[tên].file và cue có file tự chỉ tệp riêng nên không tính. Mỗi tên một lần, theo thứ tự gặp.
 */
export const tiengThieu = ({kichBan, khai, coSan}) => {
  const co = new Set(coSan), ra = [];
  const xet = (ten, rieng) => { if (ten && !rieng && !co.has(ten) && !ra.includes(ten)) ra.push(ten); };
  for (const text of kichBan) for (const m of text.matchAll(MOC_RE)) xet(m[1], khai?.moc?.[m[1]]?.file);
  for (const q of Array.isArray(khai?.cues) ? khai.cues : []) xet(q?.am, q?.file);
  return ra;
};
