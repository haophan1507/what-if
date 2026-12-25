import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {test} from 'node:test';
import {CONG_THUC, tiengCoSan, tiengThieu} from '../lib/tieng.mjs';

test('công thức: đúng tám tiếng chung, mỗi tiếng có mô tả, độ dài và nguồn ffmpeg', () => {
  assert.deepEqual(Object.keys(CONG_THUC).sort(), ['bup', 'dung', 'keng', 'pop', 'sai', 'tich-tac', 'ting', 'whoosh']);
  for (const [ten, c] of Object.entries(CONG_THUC)) {
    assert.ok(c.ta && c.dai > 0 && c.dai <= 1.2 && typeof c.ffmpeg === 'string' && c.ffmpeg.includes(`d=${c.dai}`), ten);
  }
  assert.equal(CONG_THUC['tich-tac'].lap, true);
  assert.equal(CONG_THUC.ting.dai, 0.6);
});

test('tiếng có sẵn: chỉ tính thư mục có tệp <tên>/<tên>.mp3; chưa có public/sfx thì rỗng', (t) => {
  const goc = fs.mkdtempSync(path.join(os.tmpdir(), 'tieng-'));
  t.after(() => fs.rmSync(goc, {recursive: true, force: true}));
  assert.deepEqual(tiengCoSan(goc), []);
  for (const f of ['ting/ting.mp3', 'nen-pho/nen-pho.mp3', 'do/khac.mp3', 'NGUON.md']) {
    fs.mkdirSync(path.dirname(path.join(goc, 'public/sfx', f)), {recursive: true});
    fs.writeFileSync(path.join(goc, 'public/sfx', f), 'x');
  }
  assert.deepEqual(tiengCoSan(goc), ['nen-pho', 'ting']);
});

test('tiếng thiếu: mốc trong lời và tiếng khai trong cues, bỏ qua cái đã chỉ tệp riêng', () => {
  const kichBan = ['Câu một. [ting] Câu hai. [ho-khan 1.2] [ting]', 'Chương hai. [ho-khan]'];
  assert.deepEqual(tiengThieu({kichBan, khai: {}, coSan: ['ting']}), ['ho-khan']);
  assert.deepEqual(tiengThieu({kichBan, khai: {moc: {'ho-khan': {file: 'rieng/ho.mp3'}}}, coSan: ['ting']}), []);
  assert.deepEqual(tiengThieu({kichBan: [], khai: {cues: [{am: 'nen-pho'}, {am: 'gio', file: 'x/gio.mp3'}, {am: 'ting'}]}, coSan: ['ting']}), ['nen-pho']);
  assert.deepEqual(tiengThieu({kichBan: ['Không có mốc.'], khai: {}, coSan: []}), []);
});

test('công thức có nhiễu phải khai seed, để chạy lại ra đúng tệp cũ', () => {
  for (const [ten, c] of Object.entries(CONG_THUC)) if (c.ffmpeg.includes('anoisesrc')) assert.match(c.ffmpeg, /anoisesrc=[^,]*seed=\d+/, ten);
});

test('tiếng thiếu: sfx-moc.json sai dạng (cues không phải mảng, phần tử rỗng) không làm lệnh ném lỗi', () => {
  assert.deepEqual(tiengThieu({kichBan: [], khai: {cues: {am: 'x'}}, coSan: []}), []);
  assert.deepEqual(tiengThieu({kichBan: [], khai: {cues: [null, {am: 'gio'}]}, coSan: []}), ['gio']);
  assert.deepEqual(tiengThieu({kichBan: ['[ting]'], khai: null, coSan: []}), ['ting']);
});
