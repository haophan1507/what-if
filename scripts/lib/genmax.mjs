// Gọi API GenMax (https://genmax.io/docs): tạo một tác vụ đọc, chờ xong, tải file. Dùng chung cho gen-voice và mau-giong.
// MỖI LẦN genOne LÀ MỘT LẦN TỐN CREDIT: nơi gọi phải có sự đồng ý của người dùng cho đúng lần gọi đó.
const API = "https://api.genmax.io";
const POLL_EVERY_MS = 4000;
const POLL_TIMEOUT_MS = 15 * 60 * 1000; // một chương quá lâu thì dừng, tránh treo vô hạn

/** settings: {key, provider, model, voice, speed, lang, stability?} (stability chỉ của ElevenLabs). Trả {genOne(text) -> {url, credits}, download(url) -> Buffer}. */
export const taoGenmax = ({key, provider, model, voice, speed, lang, stability}) => {
  const headers = {"xi-api-key": key, "Content-Type": "application/json"};
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  class HttpError extends Error {
    constructor(what, status, body) { super(`${what} ${status}: ${body}`); this.status = status; }
  }
  const okJson = async (res, what) => {
    if (!res.ok) throw new HttpError(what, res.status, await res.text());
    return res.json();
  };
  // Thử lại có chờ gấp đôi (2s, 4s, 8s). retryable quyết định lỗi nào đáng thử lại.
  async function retry(what, fn, retryable, tries = 4) {
    for (let i = 1; ; i++) {
      try { return await fn(); } catch (e) {
        if (i >= tries || !retryable(e)) throw e;
        const wait = Math.min(2000 * 2 ** (i - 1), 30000);
        console.log(`\n  ${what} lỗi (${String(e.message).slice(0, 120)}), thử lại sau ${wait / 1000}s (${i}/${tries - 1})`);
        await sleep(wait);
      }
    }
  }
  // Đọc/tải: lỗi mạng, 429, 5xx thì thử lại. Lỗi 4xx khác là lỗi thật.
  const transient = (e) => !(e instanceof HttpError) || e.status === 429 || e.status >= 500;
  // Tạo tác vụ gen (tốn credit): chỉ thử lại khi chắc chưa tạo (429, 503, hoặc không kết nối được), tránh gen trùng và bị tính hai lần.
  const safeToRepost = (e) => (e instanceof HttpError ? e.status === 429 || e.status === 503 : e instanceof TypeError);

  async function genOne(text) {
    const body = {text, provider, language_code: lang, voice_settings: {speed, ...(stability != null && {stability})}};
    if (model) body.model_id = model;
    const {id} = await retry("POST", async () => okJson(
      await fetch(`${API}/v1/text-to-speech/${encodeURIComponent(voice)}`, {method: "POST", headers, body: JSON.stringify(body)}), "POST"), safeToRepost);
    const t0 = Date.now();
    for (;;) {
      if (Date.now() - t0 > POLL_TIMEOUT_MS) throw new Error(`Task ${id} chưa xong sau ${POLL_TIMEOUT_MS / 60000} phút. Kiểm tra lịch sử trên GenMax trước khi gen lại (tránh bị tính hai lần).`);
      await sleep(POLL_EVERY_MS);
      // GET /v1/history/{id} trả 401 (2026-11-20, khóa đúng); tra qua danh sách gần nhất thay thế.
      const d = await retry("GET history", async () => {
        const list = await okJson(await fetch(`${API}/v1/history?page_size=20`, {headers}), "GET history");
        const t = list.tasks?.find((x) => x.id === id);
        if (!t) throw new Error(`Task ${id} không có trong 20 tác vụ gần nhất`);
        return t;
      }, transient);
      process.stdout.write(`  ${d.status} ${d.progress ?? ""}\r`);
      if (d.status === "failed") throw new Error(`Task ${id} lỗi: ${d.error}`);
      if (d.status === "completed") return {url: d.result.audio_url, credits: d.credits_deducted};
    }
  }

  async function download(url) {
    return retry("Tải audio", async () => {
      const res = await fetch(url);
      if (!res.ok) throw new HttpError("Tải audio", res.status, "");
      const buf = Buffer.from(await res.arrayBuffer());
      if (!buf.length) throw new Error("Tải audio: file rỗng");
      return buf;
    }, transient);
  }
  return {genOne, download};
};
