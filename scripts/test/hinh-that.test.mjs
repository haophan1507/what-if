import {test} from 'node:test';
import assert from 'node:assert/strict';
import {docBangCanh} from '../lib/bang-canh.mjs';
import {MAU_HINH_THAT, canHinhThat, docNguonHinh, kiemHinhThat, laClip, tepTrongMa} from '../lib/hinh-that.mjs';

test('laClip: theo đuôi tệp, không phân biệt hoa thường', () => {
  assert.equal(laClip('wi999/hinh-that/pho.mp4'), true);
  assert.equal(laClip('wi999/hinh-that/pho.MOV'), true);
  assert.equal(laClip('wi999/hinh-that/pho.webm'), true);
  assert.equal(laClip('wi999/hinh-that/anh.JPG'), false);
  assert.equal(laClip('wi999/hinh-that/anh.png'), false);
});

const BANG = `## Chương 1

### Cảnh 1: Thử

| Câu | Khung | Bối cảnh | Vai | Đạo cụ | Chữ trên hình | Diễn tả |
|---|---|---|---|---|---|---|
| 1 | canVat | - | - | - | - | hình thật: toàn khung, clip phố đông người |
| 2 | canVat | - | - | may-tinh | - |  Hình thật:ảnh bầu trời trong màn hình |
| 3–4 | canVat | - | - | - | - | Tờ lịch lật, không có hình thật: nào |
`;

test('canHinhThat: lấy các dòng có ô Diễn tả mở bằng "hình thật:"', () => {
  const ds = canHinhThat(docBangCanh(BANG));
  assert.deepEqual(ds.map((d) => [d.chuong, d.cau, d.moTa]), [
    [1, [1, 1], 'toàn khung, clip phố đông người'],
    [1, [2, 2], 'ảnh bầu trời trong màn hình'],
  ]);
  assert.ok(ds.every((d) => Number.isInteger(d.soDong)));
  assert.deepEqual(canHinhThat([]), []);
});

test('tepTrongMa: gom đường dẫn hình thật trong mã cảnh, không lặp, đủ kiểu nháy và đuôi', () => {
  const ma = `
    canVat({neo: 'A', ten: 'a', vat: hinhThatKin('wi999/hinh-that/pho.mp4', {tu: 2})}),
    <MayTinh x={0} y={0} man={{tep: "wi999/hinh-that/sao.JPG"}} />
    <HinhThat tep={\`wi999/hinh-that/pho.mp4\`} x={0} y={0} w={10} h={10} />
    const khac = 'wi999/giong.wav', sfx = 'sfx/ting.wav';
  `;
  assert.deepEqual(tepTrongMa(ma), ['wi999/hinh-that/pho.mp4', 'wi999/hinh-that/sao.JPG']);
  assert.deepEqual(tepTrongMa('không có gì'), []);
});

const NGUON = `# Hình thật

| Tệp | Trang gốc | Tác giả | Giấy phép | Ngày tải |
|---|---|---|---|---|
| pho.mp4 | https://example.com/video/1 | Người Quay | Giấy phép thử | 2026-01-02 |
| sao.JPG | https://example.com/anh/2 | - | CC0 | 2026-01-02 |
| thieu.png |  | Ai Đó | - | 2026-01-02 |
`;

test('docNguonHinh: mỗi tệp một dòng, ô "-" hoặc trống là thiếu', () => {
  const n = docNguonHinh(NGUON);
  assert.deepEqual([...n.keys()], ['pho.mp4', 'sao.JPG', 'thieu.png']);
  assert.deepEqual(n.get('pho.mp4'), {trang: 'https://example.com/video/1', tacGia: 'Người Quay', giayPhep: 'Giấy phép thử', ngay: '2026-01-02'});
  assert.equal(n.get('sao.JPG').tacGia, '');
  assert.equal(n.get('thieu.png').trang, '');
  assert.equal(n.get('thieu.png').giayPhep, '');
  assert.equal(docNguonHinh(MAU_HINH_THAT).size, 0, 'mẫu của tập mới chưa có dòng nào');
});

test('kiemHinhThat: thiếu tệp, thiếu dòng nguồn, dòng nguồn thiếu trang gốc hoặc giấy phép', () => {
  const nguon = docNguonHinh(NGUON);
  const co = new Set(['wi999/hinh-that/pho.mp4', 'wi999/hinh-that/thieu.png', 'wi999/hinh-that/la.png']);
  const kiem = (tepDung) => kiemHinhThat({tepDung, nguon, coTep: (t) => co.has(t)});
  assert.deepEqual(kiem(['wi999/hinh-that/pho.mp4']), []);
  assert.deepEqual(kiem([]), []);
  const [thieuTep] = kiem(['wi999/hinh-that/sao.JPG']);
  assert.match(thieuTep, /sao\.JPG.*không có trong public\//);
  const [thieuNguon] = kiem(['wi999/hinh-that/la.png']);
  assert.match(thieuNguon, /la\.png.*chưa có dòng nào trong hinh-that\.md/);
  const loi = kiem(['wi999/hinh-that/thieu.png']);
  assert.equal(loi.length, 1);
  assert.match(loi[0], /thieu\.png.*thiếu trang gốc, giấy phép/);
});
