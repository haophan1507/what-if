// Đường dẫn của một tập. Dùng: const E = duongTap('wi001');
import fs from 'node:fs';
import path from 'node:path';

export const ROOT = path.resolve(import.meta.dirname, '../..');
export const ID_RE = /^[a-z]{2}[0-9]{3,}$/; // mã tập: 2 chữ + số, ví dụ wi001

/** Tìm episodes/<ma>-* rồi trả các đường dẫn tuyệt đối của tập. goc: thư mục tập; public: file sinh ra cho Remotion. */
export function duongTap(ma, root = ROOT) {
  if (!ID_RE.test(ma ?? '')) throw new Error(`Cần mã tập dạng wi001, nhận được: ${ma ?? '(trống)'}`);
  const base = path.join(root, 'episodes');
  const co = (fs.existsSync(base) ? fs.readdirSync(base, {withFileTypes: true}) : [])
    .filter((d) => d.isDirectory() && d.name.startsWith(`${ma}-`)).map((d) => d.name).sort();
  if (!co.length) throw new Error(`Không có thư mục episodes/${ma}-*`);
  if (co.length > 1) throw new Error(`Mã ${ma} trùng nhiều thư mục trong episodes/: ${co.join(', ')}`);
  const goc = path.join(base, co[0]);
  const ch2 = (ch) => `ch${String(ch).padStart(2, '0')}`;
  const pub = path.join(root, 'public', ma);
  return {
    goc,
    script: (ch) => path.join(goc, 'script', `${ch2(ch)}.tts.txt`),
    audio: (ch) => path.join(goc, 'audio', `${ch2(ch)}.mp3`),
    public: pub,
    cau: path.join(pub, 'cau.json'),
  };
}
