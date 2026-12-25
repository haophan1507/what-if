// Giọng đọc của macOS (lệnh say) dùng làm giọng tạm.
// `say -v <tên lạ>` vẫn trả mã 0 và đọc bằng giọng mặc định, nên phải soát tên trước khi đọc.
import {spawnSync} from 'node:child_process';

export const GIONG_TAM = 'Linh';

/** Tên các giọng trong kết quả của `say -v '?'`, bỏ phần trong ngoặc: "Linh (Vietnamese (Vietnam)) vi_VN  # …" → "Linh". */
export const tenGiongMay = (chu) => chu.split('\n')
  .map((d) => d.match(/^(.+?)\s+[a-z]{2,3}[_-]\S+\s+#/)?.[1].replace(/\s*\(.*$/, '').trim())
  .filter(Boolean);

/** Dừng nếu máy chưa có giọng tạm. */
export const soatGiongMay = (ten = GIONG_TAM) => {
  const r = spawnSync('say', ['-v', '?'], {encoding: 'utf8'});
  if (r.error || r.status !== 0) throw new Error(`Không chạy được lệnh say của macOS (${r.error?.message ?? `mã thoát ${r.status}`}); giọng tạm chỉ dùng được trên máy Mac`);
  if (!tenGiongMay(r.stdout).includes(ten)) {
    throw new Error(`Máy chưa có giọng "${ten}": mở Cài đặt hệ thống → Trợ năng → mục đọc nội dung (Spoken Content hoặc Read & Speak) → Giọng hệ thống → Quản lý giọng nói, tải giọng Tiếng Việt "${ten}" rồi chạy lại`);
  }
};
