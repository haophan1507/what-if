// Nối các mảnh giọng thành một file. Chỗ ghép với mảnh chen vào (tiếng khác `lang`, hoặc tệp thu sẵn `chen`) thì cắt quãng lặng model tự thêm ở hai phía rồi
// chèn lại quãng nghỉ theo dấu câu, để chữ ghép vào nghe liền với câu; chỗ nối giữa hai mảnh thường thì giữ nguyên.
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {nghiGiua} from './voice.mjs';

const CAT = 'silenceremove=start_periods=1:start_threshold=-42dB:start_duration=0.015';

/** Bộ lọc ffmpeg cho mảnh thứ i: cắt lặng ở phía kề mảnh tiếng khác, đệm quãng nghỉ sau nó. Thuần, để test được. */
export const locManh = (manh, i) => {
  const chen = (m) => !!m.lang || !!m.chen;
  const ke = (j) => j >= 0 && j < manh.length && (chen(manh[i]) || chen(manh[j]));
  const loc = [];
  if (ke(i - 1)) loc.push(CAT);
  // Tệp thu sẵn: cắt lặng cả hai đầu (kể cả khi nó mở đầu hay kết thúc chương), phát nhanh tocDo lần, vuốt 12 ms hai đầu cho khỏi lụp bụp.
  if (manh[i].chen) {
    const td = manh[i].tocDo ?? 1;
    return [CAT, 'areverse', CAT, 'areverse', ...(td !== 1 ? [`atempo=${td}`] : []), 'afade=t=in:d=0.012', 'areverse', 'afade=t=in:d=0.012', 'areverse',
      ...(i + 1 < manh.length ? [`apad=pad_dur=${nghiGiua(manh[i].t)}`] : [])].join(',');
  }
  if (ke(i + 1)) loc.push('areverse', CAT, 'areverse', `apad=pad_dur=${nghiGiua(manh[i].t)}`);
  return loc.join(',') || 'anull';
};

/** manh: [{tep, t, lang?, chen?, tocDo?}] theo thứ tự đọc; chen: mảnh là tệp thu sẵn. Ghi out (mp3). */
export const ghepManh = async (manh, out) => {
  const vao = manh.flatMap(({tep}) => ['-i', tep]);
  const loc = manh.map((_, i) => `[${i}:a]aresample=44100,aformat=channel_layouts=mono,${locManh(manh, i)}[a${i}]`).join(';');
  const noi = `${manh.map((_, i) => `[a${i}]`).join('')}concat=n=${manh.length}:v=0:a=1[ra]`;
  await promisify(execFile)('ffmpeg', ['-v', 'error', '-y', ...vao, '-filter_complex', `${loc};${noi}`, '-map', '[ra]',
    '-c:a', 'libmp3lame', '-b:a', '128k', '-f', 'mp3', out]);
};
