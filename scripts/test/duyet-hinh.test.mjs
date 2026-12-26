import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chonComp, chonTepXoa, NOI_CU, oSoSanh, tepMocThieu} from '../lib/duyet-hinh.mjs';

const IDS = ['Trong', 'BangDo1', 'BangCanh2', 'HoatHinh'];

test('chonComp: không tiền tố thì lấy mọi composition bắt đầu bằng Bang', () => {
  assert.deepEqual(chonComp(IDS, []), ['BangDo1', 'BangCanh2']);
});

test('chonComp: tiền tố lọc trong các bảng', () => {
  assert.deepEqual(chonComp(IDS, ['BangCanh']), ['BangCanh2']);
  assert.deepEqual(chonComp(IDS, ['Khong']), []);
  assert.deepEqual(chonComp(IDS, ['HoatHinh']), []);
});

test('chonComp: nhiều tiền tố chồng nhau vẫn giữ thứ tự và không trùng', () => {
  assert.deepEqual(chonComp(IDS, ['BangCanh', 'Bang']), ['BangDo1', 'BangCanh2']);
});

test('chonTepXoa: chỉ chọn ảnh bảng duyệt cũ Bang*.png', () => {
  assert.deepEqual(chonTepXoa(['BangDo1.png', 'BangDoGhep.png', 'XemCanh.png', 'goc', 'BangCanh1.jpg', 'x-Bang.png']),
    ['BangDo1.png', 'BangDoGhep.png']);
});

test('oSoSanh: cũ bên trái, mới bên phải; ngày hàng trên, đêm hàng dưới', () => {
  assert.deepEqual(oSoSanh('pho'), [
    {tep: 'goc/pho-ngay', trai: 0, tren: 0},
    {tep: 'moi/pho-ngay', trai: 960, tren: 0},
    {tep: 'goc/pho-dem', trai: 0, tren: 540},
    {tep: 'moi/pho-dem', trai: 960, tren: 540},
  ]);
});

test('ảnh mốc: tám nơi cũ khai cố định, thiếu tệp nào kể tên tệp đó', () => {
  assert.deepEqual(NOI_CU, ['phong-ngu', 'phong-khach', 'van-phong', 'lop-hoc', 'phong-kham', 'quan-nuoc', 'pho', 'cong-vien']);
  const du = NOI_CU.flatMap((t) => [`${t}-ngay.png`, `${t}-dem.png`]);
  assert.equal(du.length, 16);
  assert.deepEqual(tepMocThieu([...du, 'khac.png']), []);
  assert.deepEqual(tepMocThieu(du.filter((t) => t !== 'pho-ngay.png' && t !== 'cong-vien-dem.png')), ['pho-ngay.png', 'cong-vien-dem.png']);
  assert.deepEqual(tepMocThieu([]), du);
});
