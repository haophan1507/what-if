// node scripts/so-khung.mjs luu <mp4> <thư mục>   lưu 40 khung cách đều làm bản gốc
// node scripts/so-khung.mjs so  <mp4> <thư mục>   so phim với bản gốc; thoát 1 nếu có khung khác
// Dùng để chứng minh một lần sửa mã không làm đổi hình.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const SO_KHUNG = 40;
const ff = (args, opt = {}) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], {maxBuffer: 1 << 28, ...opt});
const daiPhim = (mp4) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString());
const tenKhung = (i) => `khung-${String(i).padStart(2, '0')}.png`;
// Điểm ảnh đã giải nén, để hai tệp PNG nén khác nhau mà cùng hình vẫn tính là giống.
const tho = (tep) => ff(['-i', tep, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']);

/** Lưu 40 khung cách đều của phim vào thư mục; trả số khung đã lưu. */
export const luuKhung = (mp4, thuMuc, moc = null) => {
  const dai = daiPhim(mp4);
  fs.mkdirSync(thuMuc, {recursive: true});
  // Mốc giây của bản gốc được ghi lại, để phim sau dài ngắn khác đi vẫn được so ở đúng những giây ấy.
  const giay = moc ?? Array.from({length: SO_KHUNG}, (_, i) => ((i + 0.5) * dai) / SO_KHUNG);
  giay.forEach((t, i) => { if (t < dai) ff(['-ss', String(t), '-i', mp4, '-frames:v', '1', path.join(thuMuc, tenKhung(i))]); });
  if (!moc) fs.writeFileSync(path.join(thuMuc, 'moc.json'), JSON.stringify(giay));
  return SO_KHUNG;
};

/** So phim với bản đã lưu: số thứ tự các khung khác và số điểm ảnh khác nhiều nhất trong một khung. */
export const soKhung = (mp4, thuMuc) => {
  const thieu = Array.from({length: SO_KHUNG}, (_, i) => tenKhung(i)).filter((t) => !fs.existsSync(path.join(thuMuc, t)));
  if (thieu.length) throw new Error(`Bản lưu ở ${thuMuc} thiếu ${thieu.length} khung; chạy "luu" trước`);
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'so-khung-'));
  try {
    const tepMoc = path.join(thuMuc, 'moc.json');
    // Bản lưu cũ chưa có moc.json: so theo cách cũ, chia đều theo độ dài phim.
    luuKhung(mp4, tam, fs.existsSync(tepMoc) ? JSON.parse(fs.readFileSync(tepMoc, 'utf8')) : null);
    const khac = [];
    let nhieuNhat = 0;
    for (let i = 0; i < SO_KHUNG; i++) {
      // Phim mới ngắn hơn mốc này: coi là khác.
      if (!fs.existsSync(path.join(tam, tenKhung(i)))) { khac.push(i); nhieuNhat = Infinity; continue; }
      const [a, b] = [tho(path.join(thuMuc, tenKhung(i))), tho(path.join(tam, tenKhung(i)))];
      if (a.equals(b)) continue;
      let dem = a.length === b.length ? 0 : Math.max(a.length, b.length) / 3;
      if (a.length === b.length) for (let p = 0; p < a.length; p += 3) if (a[p] !== b[p] || a[p + 1] !== b[p + 1] || a[p + 2] !== b[p + 2]) dem++;
      khac.push(i);
      nhieuNhat = Math.max(nhieuNhat, dem);
    }
    return {khac, diemAnhKhacNhieuNhat: nhieuNhat};
  } finally {
    fs.rmSync(tam, {recursive: true, force: true});
  }
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [lenh, mp4, thuMuc] = process.argv.slice(2);
  if (!['luu', 'so'].includes(lenh) || !mp4 || !thuMuc) { console.error('Cách dùng: node scripts/so-khung.mjs luu|so <mp4> <thư mục>'); process.exit(1); }
  if (lenh === 'luu') console.log(`đã lưu ${luuKhung(mp4, thuMuc)} khung vào ${thuMuc}`);
  else {
    const kq = soKhung(mp4, thuMuc);
    console.log(kq.khac.length ? `${kq.khac.length} khung khác (số ${kq.khac.join(', ')}), nhiều nhất ${kq.diemAnhKhacNhieuNhat} điểm ảnh` : `0 khung khác trong ${SO_KHUNG} khung`);
    process.exit(kq.khac.length ? 1 : 0);
  }
}
