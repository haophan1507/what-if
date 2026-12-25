import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {test} from 'node:test';
import {luuKhung, soKhung} from '../so-khung.mjs';

// Phim thử 4 giây, nén không mất để khung ngoài chỗ sửa giống nhau từng điểm ảnh.
const phim = (tep, loc, dai = 4) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `testsrc=size=320x180:rate=30:duration=${dai}`,
  ...(loc ? ['-vf', loc] : []), '-c:v', 'libx264', '-qp', '0', '-pix_fmt', 'yuv444p', tep]);

test('so-khung: phim giống bản lưu thì 0 khung khác, phim bị đổi một chỗ thì đúng 1 khung khác', () => {
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'so-khung-'));
  const [goc, sua, luu] = ['goc.mp4', 'sua.mp4', 'luu'].map((x) => path.join(tam, x));
  phim(goc);
  phim(sua, "drawbox=x=10:y=10:w=60:h=60:color=red:t=fill:enable='between(t,1.93,1.97)'");
  assert.equal(luuKhung(goc, luu), 40);
  assert.deepEqual(soKhung(goc, luu), {khac: [], diemAnhKhacNhieuNhat: 0});
  const kq = soKhung(sua, luu);
  assert.equal(kq.khac.length, 1);
  assert.equal(kq.khac[0], 19);
  assert.ok(kq.diemAnhKhacNhieuNhat >= 3000 && kq.diemAnhKhacNhieuNhat <= 3600, String(kq.diemAnhKhacNhieuNhat));
});

test('so-khung: thư mục lưu thiếu khung thì báo lỗi nêu thư mục, không coi là giống', () => {
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'so-khung-'));
  const goc = path.join(tam, 'goc.mp4');
  phim(goc);
  assert.throws(() => soKhung(goc, path.join(tam, 'khong-co')), /khong-co/);
});

test('so-khung: phim dài thêm ở đuôi mà phần chung không đổi thì vẫn là 0 khung khác', () => {
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'so-khung-'));
  const [goc, dai, luu] = ['goc.mp4', 'dai.mp4', 'luu'].map((x) => path.join(tam, x));
  phim(goc);
  phim(dai, null, 4.5);
  luuKhung(goc, luu);
  assert.deepEqual(soKhung(dai, luu), {khac: [], diemAnhKhacNhieuNhat: 0});
});
