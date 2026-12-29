// Mốc hiệu ứng trong kịch bản chNN.tts.txt: viết [tên] hoặc [tên giây] đứng riêng như một câu, ví dụ [ho-khan 1.2].
// - gen-voice bỏ mốc trước khi gửi chữ đi, giọng không đọc.
// - moc-cau chèn chừng ấy giây im lặng (mặc định 1) vào giọng ở đúng chỗ, ghi mốc thành một câu "[tên]" trong cau.json.
// - tron-am tự phát public/sfx/<tên>/<tên>.mp3 ở đầu khoảng lặng ấy (khai thêm hoặc chỉnh trong sfx-moc.json).
// Cảnh neo vào mốc bằng chính tên: neo '[ho-khan]', lần thứ hai '[ho-khan]#2'.
// Thẻ giọng viết {tên} bằng chữ thường tiếng Anh, ví dụ {curious}, {whispers}: chỉ dẫn cách đọc cho model eleven_v3.
// - gen-voice đổi {tên} thành [tên] lúc gửi đi (chuGui); model khác không hiểu thẻ nên thẻ bị bỏ.
// - Mọi nơi đếm chữ, tách câu, soát hay neo cảnh đều không thấy thẻ (boMoc, tachMoc). Ngoặc nhọn để không lẫn với mốc.
export const MOC_SRC = String.raw`\[([a-z0-9-]+)(?:\s+(\d+(?:\.\d+)?))?\]`;
export const MOC_RE = new RegExp(MOC_SRC, 'g');
export const THE_SRC = String.raw`\{([a-z][a-z' -]*)\}`;
export const THE_RE = new RegExp(THE_SRC, 'g');

const don = (text) => text
  .replace(/[ \t]+/g, ' ')
  .replace(/^ +| +$/gm, '')
  .replace(/\n{3,}/g, '\n\n')
  .trim();

/** Chữ giọng đọc thành tiếng: bỏ mốc và thẻ giọng, dọn khoảng trắng và đoạn rỗng còn lại. */
export const boMoc = (text) => don(text.replace(MOC_RE, ' ').replace(THE_RE, ' '));

/** Chữ gửi cho dịch vụ giọng: bỏ mốc; thẻ giọng {tên} thành [tên], hoặc bỏ luôn khi the = false. */
export const chuGui = (text, {the = true} = {}) => don(text.replace(MOC_RE, ' ').replace(THE_RE, the ? '[$1]' : ' '));

/** Tách một đoạn thành các mảnh chữ và mốc theo thứ tự: [{chu}|{am, giay}]. Thẻ giọng bị bỏ. */
export const tachMoc = (doanGoc) => {
  const doan = doanGoc.replace(THE_RE, ' ').replace(/[ \t]+/g, ' ');
  const ra = [];
  let k = 0;
  for (const m of doan.matchAll(MOC_RE)) {
    if (m.index > k) ra.push({chu: doan.slice(k, m.index)});
    ra.push({am: m[1], giay: Number(m[2] ?? 1)});
    k = m.index + m[0].length;
  }
  if (k < doan.length) ra.push({chu: doan.slice(k)});
  return ra.filter((x) => x.am || x.chu.trim());
};
