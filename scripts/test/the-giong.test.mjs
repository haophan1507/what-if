import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {boMoc, chuGui, tachMoc} from '../lib/moc-am.mjs';
import {caiDatGiong, catLoi, chuDoc, loiCaiDat, loiGiongCu, voiceHash} from '../lib/voice.mjs';

const LOI = '{curious} Nếu mai trời sập thì sao? [ting 0.5] {whispers} Không ai biết.';

test('thẻ giọng {tên} không lẫn với mốc hiệu ứng [tên]: chữ để đếm bỏ cả hai, chữ gửi đi giữ thẻ', () => {
  assert.equal(boMoc(LOI), 'Nếu mai trời sập thì sao? Không ai biết.');
  assert.equal(chuGui(LOI), '[curious] Nếu mai trời sập thì sao? [whispers] Không ai biết.');
  assert.equal(chuGui(LOI, {the: false}), boMoc(LOI));
  assert.equal(chuGui('{laughs softly} À.'), '[laughs softly] À.');
});
test('tách câu và mốc: thẻ giọng không thành câu, không dính vào chữ', () => {
  assert.deepEqual(tachMoc(LOI), [{chu: ' Nếu mai trời sập thì sao? '}, {am: 'ting', giay: 0.5}, {chu: ' Không ai biết.'}]);
  assert.deepEqual(tachMoc('{sighs}'), []);
});
test('chỉ eleven_v3 nhận thẻ; model khác đọc chữ trơn như trước', () => {
  assert.equal(chuDoc(LOI, 'eleven_v3'), chuGui(LOI));
  assert.equal(chuDoc(LOI, 'speech-2.8-hd'), boMoc(LOI));
  assert.equal(chuDoc(LOI, undefined), boMoc(LOI));
});
test('dấu vân tay: stability đổi thì hash đổi; không có stability thì hash như cũ', () => {
  const s = {provider: 'minimax', model: 'speech-2.8-hd', voice: 'thu', speed: 1, lang: 'Vietnamese'};
  assert.equal(voiceHash('A.', s), voiceHash('A.', {...s, stability: undefined}));
  const v3 = {provider: 'elevenlabs', model: 'eleven_v3', voice: 'thu', speed: 1, lang: 'vi', stability: 0.5};
  assert.notEqual(voiceHash('A.', v3), voiceHash('A.', {...v3, stability: 0}));
  const meta = JSON.parse(JSON.stringify({'ch01.mp3': {hash: voiceHash(chuDoc(LOI, 'eleven_v3'), v3), ...v3}}));
  assert.equal(loiGiongCu(meta, 'ch01.mp3', chuDoc(LOI, meta['ch01.mp3'].model)), null);
  assert.match(loiGiongCu(meta, 'ch01.mp3', chuDoc(LOI.replace('whispers', 'excited'), 'eleven_v3')), /bản kịch bản cũ/);
});
test('cài đặt giọng: dòng lệnh > tập đã có giọng > kênh > .env', () => {
  const kenh = {voiceId: 'k', provider: 'elevenlabs', model: 'eleven_v3', language: 'vi', speed: 1, stability: 0.5, creditMoiKyTu: 1};
  const tapTrong = {provider: 'genmax', model: 'speech-2.8-hd', voiceId: null, language: 'Vietnamese', speed: 1, tempo: 1};
  assert.deepEqual(caiDatGiong({tap: tapTrong, kenh, envVoice: 'e'}),
    {provider: 'elevenlabs', model: 'eleven_v3', voice: 'k', speed: 1, lang: 'vi', stability: 0.5});
  // tập đã chọn giọng riêng thì giữ nguyên bộ của tập
  assert.deepEqual(caiDatGiong({tap: {...tapTrong, voiceId: 't'}, kenh, envVoice: 'e'}),
    {provider: 'minimax', model: 'speech-2.8-hd', voice: 't', speed: 1, lang: 'Vietnamese'});
  // kênh kiểu cũ chỉ có voiceId: giữ hãng của tập
  assert.deepEqual(caiDatGiong({tap: tapTrong, kenh: {voiceId: 'k'}}),
    {provider: 'minimax', model: 'speech-2.8-hd', voice: 'k', speed: 1, lang: 'Vietnamese'});
  assert.equal(caiDatGiong({tap: tapTrong, envVoice: 'e'}).voice, 'e');
  assert.equal(caiDatGiong({dong: {stability: '0', speed: '1.1', voice: 'd'}, tap: tapTrong, kenh}).stability, 0);
  assert.equal(caiDatGiong({dong: {voice: 'd'}, tap: tapTrong, kenh}).voice, 'd');
  assert.equal(caiDatGiong({dong: {provider: 'elevenlabs'}}).model, 'eleven_v3');
});
test('cài đặt sai bị chặn trước khi gọi dịch vụ', () => {
  const v3 = {provider: 'elevenlabs', model: 'eleven_v3', voice: 'k', speed: 1, lang: 'vi', stability: 0.5};
  assert.equal(loiCaiDat(v3), null);
  assert.match(loiCaiDat({...v3, stability: 0.2}), /stability.*0, 0\.5 hoặc 1/);
  assert.match(loiCaiDat({...v3, speed: 1.5}), /0\.7.*1\.2/);
  assert.match(loiCaiDat({...v3, speed: NaN}), /Tốc độ/);
  assert.match(loiCaiDat({...v3, voice: undefined}), /Thiếu giọng/);
  assert.equal(loiCaiDat({provider: 'minimax', model: 'speech-2.8-hd', voice: 'k', speed: 1.5, lang: 'Vietnamese'}), null);
  assert.match(loiCaiDat({provider: 'minimax', model: 'speech-2.8-hd', voice: 'k', speed: 1, lang: 'Vietnamese', stability: 0.5}), /stability chỉ dùng cho ElevenLabs/);
});
test('cắt lời dài: mỗi mảnh không quá giới hạn, cắt ở ranh đoạn rồi tới ranh câu, không mất chữ', () => {
  assert.deepEqual(catLoi('Ngắn thôi.', 100), ['Ngắn thôi.']);
  const doan = ['Một hai ba. Bốn năm sáu.', 'Bảy tám chín. Mười.', 'Hết rồi nhé.'];
  const manh = catLoi(doan.join('\n\n'), 45);
  assert.deepEqual(manh, ['Một hai ba. Bốn năm sáu.\n\nBảy tám chín. Mười.', 'Hết rồi nhé.']);
  const dai = catLoi('Câu một dài dài. Câu hai dài dài. Câu ba dài dài.', 34);
  assert.deepEqual(dai, ['Câu một dài dài. Câu hai dài dài.', 'Câu ba dài dài.']);
  for (const m of [...manh, ...dai]) assert.ok(m.length <= 45);
  assert.throws(() => catLoi('Mộtcâukhôngcóchỗngắtnàodàiquágiớihạn.', 10), /dài hơn 10 ký tự/);
});

// Chạy lệnh thật trên bản chép của scripts/ trong thư mục tạm: không đụng kho thật, không gọi API.
const khoTam = (t, giongKenh) => {
  const goc = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'the-giong-')));
  t.after(() => fs.rmSync(goc, {recursive: true, force: true}));
  fs.cpSync(path.join(import.meta.dirname, '..'), path.join(goc, 'scripts'), {recursive: true});
  fs.mkdirSync(path.join(goc, 'channel'));
  if (giongKenh) fs.writeFileSync(path.join(goc, 'channel/giong.json'), JSON.stringify(giongKenh));
  const env = {...process.env, GENMAX_API_KEY: '', VOICE_ID: 'giong-env'};
  return {goc, chay: (lenh, ...co) => spawnSync(process.execPath, [path.join(goc, `scripts/${lenh}.mjs`), ...co], {encoding: 'utf8', env})};
};
const KENH = {voiceId: 'giong-kenh', provider: 'elevenlabs', model: 'eleven_v3', language: 'vi', speed: 1, stability: 0.5, creditMoiKyTu: 1};

test('tập mới mang trọn cấu hình giọng của kênh; gen-voice --dry-run đếm cả thẻ và báo đúng giọng', (t) => {
  const k = khoTam(t, KENH);
  assert.equal(k.chay('new-episode', 'wi998', 'thu-the', 'Thử thẻ').status, 0);
  const dir = path.join(k.goc, 'episodes/wi998-thu-the');
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, 'episode.json'), 'utf8')).voice,
    {provider: 'elevenlabs', model: 'eleven_v3', voiceId: 'giong-kenh', language: 'vi', speed: 1, stability: 0.5, tempo: 1});
  fs.writeFileSync(path.join(dir, 'script/ch01.tts.txt'), `${LOI}\n`);
  const kq = k.chay('gen-voice', 'wi998', '--dry-run');
  assert.match(kq.stdout, /Giọng: elevenlabs \/ eleven_v3 \/ giong-kenh \/ vi \/ tốc độ 1 \/ stability 0\.5/);
  assert.match(kq.stdout, new RegExp(`ch01\\.mp3: ${chuGui(LOI).length} ký tự`));
  // model không hiểu thẻ: thẻ bị bỏ, có cảnh báo, số ký tự là của chữ trơn
  const mm = k.chay('gen-voice', 'wi998', '--dry-run', '--provider', 'minimax', '--voice', 'x');
  assert.match(mm.stdout, new RegExp(`ch01\\.mp3: ${boMoc(LOI).length} ký tự`));
  assert.match(mm.stderr, /2 thẻ giọng bị bỏ/);
  assert.equal(k.chay('gen-voice', 'wi998', '--dry-run', '--stability', '0.2').status, 1);
});
test('tập chưa chọn giọng lấy giọng của kênh chứ không rơi về VOICE_ID trong .env; chương dài báo số mảnh', (t) => {
  const k = khoTam(t, KENH);
  const dir = path.join(k.goc, 'episodes/wi997-cu');
  fs.mkdirSync(path.join(dir, 'script'), {recursive: true});
  fs.writeFileSync(path.join(dir, 'episode.json'), JSON.stringify({voice: {provider: 'genmax', model: 'speech-2.8-hd', voiceId: null, language: 'Vietnamese', speed: 1, tempo: 1}, chapters: [{n: 1}]}));
  fs.writeFileSync(path.join(dir, 'script/ch01.tts.txt'), Array.from({length: 400}, (_, i) => `Câu thứ ${'a'.repeat(i % 7 + 1)} dài vừa.`).join('\n\n'));
  const kq = k.chay('gen-voice', 'wi997', '--dry-run');
  assert.match(kq.stdout, /Giọng: elevenlabs \/ eleven_v3 \/ giong-kenh /);
  assert.match(kq.stdout, /ch01\.mp3: \d+ ký tự, [2-9] mảnh/);
  // kênh chưa chọn giọng: như trước, rơi về .env
  fs.rmSync(path.join(k.goc, 'channel/giong.json'));
  assert.match(k.chay('gen-voice', 'wi997', '--dry-run').stdout, /Giọng: minimax \/ speech-2\.8-hd \/ giong-env \/ Vietnamese/);
});

test('bảng phát âm dạng chuỗi: đổi đúng từ viết hoa trọn vẹn, chữ thường và từ dài hơn giữ nguyên', async () => {
  const {phatAm} = await import('../lib/voice.mjs');
  const bang = {AI: 'ây ai'};
  assert.equal(phatAm('AI đâu rồi? Ai biết, ai thì cũng đi làm. Hỏi AI, TRAI, AIR.', bang), 'ây ai đâu rồi? Ai biết, ai thì cũng đi làm. Hỏi ây ai, TRAI, AIR.');
  assert.equal(chuDoc('{curious} Có AI không?', 'eleven_v3', bang), '[curious] Có ây ai không?');
  assert.equal(chuDoc('Có AI không?', 'eleven_v3', {}), 'Có AI không?');
});
test('bảng phát âm dạng {lang}: chữ thành mảnh riêng, dấu câu liền sau đi theo, chữ "ai" thường không đụng tới', async () => {
  const {phatAm, tachNgoai, kyTuGui, nghiGiua} = await import('../lib/voice.mjs');
  const bang = {AI: {lang: 'en'}};
  const gui = chuDoc('{curious} Chưa từng có AI? {excited} Bạn hỏi: AI đâu rồi? {casual} Nó đáp: ai thì cũng đi làm. Không có AI, họ sống sao?', 'eleven_v3', bang);
  assert.deepEqual(tachNgoai(gui), [
    {t: '[curious] Chưa từng có'}, {t: 'AI?', lang: 'en'},
    {t: '[excited] Bạn hỏi:'}, {t: 'AI', lang: 'en'},
    {t: 'đâu rồi? [casual] Nó đáp: ai thì cũng đi làm. Không có'}, {t: 'AI,', lang: 'en'},
    {t: 'họ sống sao?'},
  ]);
  assert.equal(kyTuGui(gui), tachNgoai(gui).reduce((a, m) => a + m.t.length, 0));
  assert.notEqual(gui, chuDoc('Chưa từng có AI?', 'eleven_v3', {}));   // chữ gửi khác thì dấu vân tay khác: file cũ bị gen lại
  // Thẻ giọng đứng một mình trước chữ tiếng khác thì dồn sang mảnh sau; thẻ nằm cuối mảnh (của chữ tiếng khác) thì bỏ.
  assert.deepEqual(tachNgoai(phatAm('[serious] AI chưa từng có. [casual] AI.', bang)), [
    {t: 'AI', lang: 'en'}, {t: '[serious] chưa từng có.'}, {t: 'AI.', lang: 'en'}]);
  assert.deepEqual(tachNgoai('Không có gì lạ.'), [{t: 'Không có gì lạ.'}]);
  assert.ok(nghiGiua('AI?') > nghiGiua('AI,') && nghiGiua('AI,') > nghiGiua('AI'));
});
test('ghép mảnh: chỉ cắt lặng ở phía kề mảnh tiếng khác', async () => {
  const {locManh} = await import('../lib/ghep-manh.mjs');
  const m = [{t: 'Một câu.'}, {t: 'Bạn hỏi:'}, {t: 'AI', lang: 'en'}, {t: 'đâu rồi?'}];
  assert.equal(locManh(m, 0), 'anull');
  assert.match(locManh(m, 1), /^areverse,silenceremove.*areverse,apad=pad_dur=0\.2$/);
  assert.match(locManh(m, 2), /^silenceremove.*,areverse,silenceremove.*apad=pad_dur=0\.03$/);
  assert.match(locManh(m, 3), /^silenceremove[^,]*$/);
});

test('bảng phát âm dạng {tep}: chữ lấy từ tệp thu sẵn, không tính ký tự, đổi tốc độ thì chữ gửi đổi', async () => {
  const {tachNgoai, kyTuGui} = await import('../lib/voice.mjs');
  const {locManh} = await import('../lib/ghep-manh.mjs');
  const bang = (tocDo) => ({AI: {tep: 'channel/am/ay-ai.mp3', tocDo}});
  const gui = chuDoc('{excited} Bạn hỏi: AI đâu rồi? Nó đáp: ai cũng đi làm. Chưa từng có AI?', 'eleven_v3', bang(1.2));
  assert.deepEqual(tachNgoai(gui), [
    {t: '[excited] Bạn hỏi:'}, {t: 'AI', tep: 'channel/am/ay-ai.mp3', tocDo: 1.2},
    {t: 'đâu rồi? Nó đáp: ai cũng đi làm. Chưa từng có'}, {t: 'AI?', tep: 'channel/am/ay-ai.mp3', tocDo: 1.2},
  ]);
  assert.equal(kyTuGui(gui), '[excited] Bạn hỏi:'.length + 'đâu rồi? Nó đáp: ai cũng đi làm. Chưa từng có'.length);
  assert.notEqual(gui, chuDoc('Bạn hỏi: AI đâu rồi?', 'eleven_v3', bang(1.3)));
  assert.notEqual(chuDoc('Có AI.', 'eleven_v3', bang(1.2)), chuDoc('Có AI.', 'eleven_v3', bang(1.3)));
  const m = tachNgoai(gui).map((x) => ({...x, chen: !!x.tep}));
  assert.match(locManh(m, 1), /^silenceremove.*atempo=1\.2,afade.*apad=pad_dur=0\.03$/);
  assert.match(locManh(m, 3), /atempo=1\.2/);
  assert.doesNotMatch(locManh(m, 3), /apad/);                      // mảnh cuối không đệm thêm
  assert.match(locManh(m, 0), /^areverse.*apad=pad_dur=0\.2$/);     // mảnh tiếng Việt trước nó: cắt lặng đuôi, nghỉ theo dấu hai chấm
  assert.doesNotMatch(locManh([{t: 'AI', chen: true, tocDo: 1}], 0), /atempo/);
});
