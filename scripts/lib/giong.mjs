// Chọn file tiếng cho tron-am và render-canh. moc-cau ghi public/<mã>/giong.json: {"giong": "<file đã đo mốc>"},
// null khi mốc chỉ ước theo số chữ. Hai lệnh kia dùng đúng file đó, không đoán theo file nào đang có.
import fs from 'node:fs';
import path from 'node:path';

/** Giây hình còn giữ sau câu cuối của phim; bằng DUOI_CUOI trong src/hoat-hinh/cau.ts. */
export const DUOI_CUOI = 1.5;

const phieu = (E) => path.join(E.public, 'giong.json');

/** Báo lỗi nếu tập chưa có mốc câu. */
export const soatCau = (E, ma) => {
  if (!fs.existsSync(E.cau)) throw new Error(`Thiếu public/${ma}/cau.json: chạy node scripts/moc-cau.mjs ${ma} --giong-tam`);
};

export const ghiGiong = (E, giong) => fs.writeFileSync(phieu(E), JSON.stringify({giong}) + '\n');

/** Tên file giọng ghi ở giong.json; null khi chưa có phiếu hoặc mốc chỉ ước theo số chữ. */
export const docGiong = (E) => {
  try { return JSON.parse(fs.readFileSync(phieu(E), 'utf8')).giong ?? null; } catch { return null; }
};

/** Đường dẫn (trong public/) của file giọng mà cau.json được đo từ đó. */
export const giongCuaCau = (E, ma) => {
  soatCau(E, ma);
  const chayLai = `chạy lại node scripts/moc-cau.mjs ${ma} --giong-tam (hoặc --giong-that)`;
  if (!fs.existsSync(phieu(E))) throw new Error(`Thiếu public/${ma}/giong.json nên không biết cau.json đo từ giọng nào: ${chayLai}`);
  const {giong} = JSON.parse(fs.readFileSync(phieu(E), 'utf8'));
  if (!giong) throw new Error(`cau.json của ${ma} chỉ ước theo số chữ, không có file giọng đi kèm: ${chayLai}`);
  if (!fs.existsSync(path.join(E.public, giong))) throw new Error(`cau.json đo từ public/${ma}/${giong} nhưng file này không còn: ${chayLai}`);
  return `${ma}/${giong}`;
};

/** Tiếng để ghép vào video: bản trộn nếu có, không thì giọng của cau.json. Bản trộn cũ hơn cau.json thì từ chối. */
export const tiengXuat = (E, ma) => {
  soatCau(E, ma);
  const tron = path.join(E.public, 'tron.wav');
  if (!fs.existsSync(tron)) return giongCuaCau(E, ma);
  if (fs.statSync(tron).mtimeMs < fs.statSync(E.cau).mtimeMs) {
    throw new Error(`public/${ma}/tron.wav cũ hơn cau.json, tiếng có thể lệch hình: chạy tron-am (node scripts/tron-am.mjs ${ma}) rồi xuất lại`);
  }
  return `${ma}/tron.wav`;
};
