import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {duongTap} from '../lib/paths.mjs';

const duoi = (p, cuoi) => assert.ok(p.endsWith(path.normalize(cuoi)), `${p} không kết thúc bằng ${cuoi}`);

test('duongTap tìm thư mục tập và trả đủ đường dẫn', () => {
  const E = duongTap('wi001');
  duoi(E.goc, 'episodes/wi001-khong-ngu-11-ngay');
  duoi(E.script(1), 'episodes/wi001-khong-ngu-11-ngay/script/ch01.tts.txt');
  duoi(E.audio(12), 'episodes/wi001-khong-ngu-11-ngay/audio/ch12.mp3');
  duoi(E.public, 'public/wi001');
  duoi(E.cau, 'public/wi001/cau.json');
});
test('duongTap báo lỗi nêu mã khi không có tập hoặc thiếu mã', () => {
  assert.throws(() => duongTap('wi999'), /wi999/);
  assert.throws(() => duongTap(undefined), /mã tập/);
});
test('duongTap báo lỗi nêu mã khi hai thư mục trùng mã', () => {
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'paths-'));
  try {
    for (const d of ['wi002-a', 'wi002-b']) fs.mkdirSync(path.join(tam, 'episodes', d), {recursive: true});
    assert.throws(() => duongTap('wi002', tam), /wi002.*wi002-a.*wi002-b/);
  } finally { fs.rmSync(tam, {recursive: true, force: true}); }
});
