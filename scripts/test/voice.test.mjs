import test from 'node:test';
import assert from 'node:assert/strict';
import {loiGiongCu, voiceHash} from '../lib/voice.mjs';
import {tenGiongMay} from '../lib/giong-may.mjs';

const CAI_DAT = {provider: 'minimax', model: 'speech-2.8-hd', voice: 'thu', speed: 1, lang: 'Vietnamese'};

test('giọng thu đúng bản kịch bản thì qua; chữ đổi hoặc thiếu meta thì báo', () => {
  const meta = {'ch01.mp3': {hash: voiceHash('Cậu thức ba ngày.', CAI_DAT), chars: 17, ...CAI_DAT, at: 'x'}};
  assert.equal(loiGiongCu(meta, 'ch01.mp3', 'Cậu thức ba ngày.'), null);
  assert.match(loiGiongCu(meta, 'ch01.mp3', 'Cậu thức bốn ngày.'), /ch01\.mp3: giọng thu từ bản kịch bản cũ — chạy lại gen-voice/);
  assert.match(loiGiongCu(meta, 'ch02.mp3', 'Khác.'), /ch02\.mp3: không có trong voice-meta\.json.*chạy lại gen-voice/);
});
test('model bỏ trống vẫn khớp sau khi meta đi qua JSON', () => {
  const s = {...CAI_DAT, model: undefined};
  const meta = JSON.parse(JSON.stringify({'ch01.mp3': {hash: voiceHash('A.', s), ...s}}));
  assert.equal(loiGiongCu(meta, 'ch01.mp3', 'A.'), null);
});
test('đọc tên giọng từ say -v ?, kể cả tên có ngoặc và khoảng trắng', () => {
  const ten = tenGiongMay([
    'Albert              en_US    # Hello! My name is Albert.',
    'Bad News            en_US    # Hello! My name is Bad News.',
    'Linh (Vietnamese (Vietnam)) vi_VN    # Xin chào! Tên tôi là Linh.', '',
  ].join('\n'));
  assert.deepEqual(ten, ['Albert', 'Bad News', 'Linh']);
  assert.deepEqual(tenGiongMay('Linhh               vi_VN    # Linh'), ['Linhh']);
  assert.deepEqual(tenGiongMay(''), []);
});
