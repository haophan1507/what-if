import assert from 'node:assert/strict';
import {test} from 'node:test';
import {docBangCanh, MAU_BANG_CANH, soatBangCanh} from '../lib/bang-canh.mjs';
import {buocTiep} from '../lib/buoc.mjs';

const XONG = {ma: 'wi002', coLoi: true, soDongBang: 20, loiBang: 0, thieuMa: [], chuaDien: 0, daChot: true, thieuGiong: [], daXuat: true};
const b = (doi) => buocTiep({...XONG, ...doi});

test('bước tiếp theo đi đúng thứ tự bốn bước của quy trình', () => {
  assert.match(b({coLoi: false}), /^Bước 1.*viết lời/);
  assert.match(b({soDongBang: 0}), /^Bước 1.*bảng cảnh/);
  assert.match(b({loiBang: 3}), /^Bước 1.*3 lỗi.*npm run duyet -- wi002/);
  assert.match(b({thieuMa: [2]}), /^Bước 1 sang 2.*duyệt.*npm run khung-canh -- wi002 2/);
  assert.match(b({chuaDien: 5}), /^Bước 2.*5 nhịp.*npm run kiem -- wi002/);
  assert.match(b({daChot: false}), /^Bước 3.*--chot/);
  assert.match(b({thieuGiong: [2]}), /^Bước 3.*gen-voice\.mjs wi002 --only 2.*tốn tiền/);
  assert.match(b({daXuat: false}), /^Bước 4.*npm run tap -- wi002/);
  assert.match(b({}), /^Xong/);
});

test('việc đứng trước thắng: còn nhịp chưa điền thì chưa nhắc tới giọng', () => {
  assert.match(b({chuaDien: 1, daChot: false, daXuat: false}), /^Bước 2/);
});

test('bảng cảnh mẫu của tập mới: đọc được, và báo rõ là chưa có dòng nào', () => {
  const kq = soatBangCanh(docBangCanh(MAU_BANG_CANH), {vai: [], boiCanh: [], do: []}, {1: 5});
  assert.deepEqual(kq.loi, ['chương 1: bảng cảnh chưa có dòng nào (lời có 5 câu)']);
});
