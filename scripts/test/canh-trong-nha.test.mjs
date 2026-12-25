// Bốn nơi trong nhà ghép từ mảnh chung: đủ ba giờ, hai bố cục, và giữ nguyên phần các cảnh cũ đã dựa vào.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {DIA_DIEM} from '../../src/hinh/canh/dia-diem.ts';
import {CAC_GIO} from '../../src/hinh/canh/gio.ts';
import {docDanhMuc} from '../lib/danh-muc.mjs';
import {ROOT} from '../lib/paths.mjs';

const NOI = {
  'phong-ngu': {tep: 'PhongNgu.tsx', goi: 'nha', x: 1080, manh: ['GiuongSau', 'Chan'], hang: ['GIUONG'],
    chan: [{y: 1010, s: 1.4}, {y: 1000, s: 1.4, ta: 'sau giường'}], thuong: {x: [0, 650], y: [0, 700]}},
  'phong-khach': {tep: 'PhongKhach.tsx', goi: 'nha', x: 900, manh: ['Sofa'], hang: ['CHO_SOFA'],
    chan: [{y: 1010, s: 1.4}, {y: 1000, s: 1.4, ta: 'sau sofa'}], thuong: {x: [560, 1220], y: [60, 560]}},
  'van-phong': {tep: 'VanPhong.tsx', goi: 'van-phong', x: 960, manh: ['BanLam'], hang: [],
    chan: [{y: 1010, s: 1.4}, {y: 1000, s: 1.4, ta: 'sau bàn'}], thuong: {x: [0, 1080], y: [0, 530]}},
  'lop-hoc': {tep: 'LopHoc.tsx', goi: 'truong-hoc', x: 1050, manh: [], hang: [],
    chan: [{y: 1010, s: 1.4}], thuong: {x: [620, 1480], y: [60, 640]}},
};
const dm = docDanhMuc(ROOT);
const canh = (ten) => dm.boiCanh.find((b) => b.ten === ten);
const ma = (tep) => fs.readFileSync(path.join(ROOT, 'src/hinh/canh', tep), 'utf8');

for (const [ten, n] of Object.entries(NOI)) {
  test(`${ten}: ba giờ, hai bố cục, vùng chữ rộng nằm trong khung và đủ lớn`, () => {
    const b = canh(ten);
    assert.deepEqual([...b.gio], [...CAC_GIO]);
    assert.deepEqual([...b.boCuc], ['thuong', 'rong']);
    const {x, y} = b.chu.rong;
    assert.ok(x[1] - x[0] >= 1100 && y[1] - y[0] >= 520, `${x} × ${y}`);
    assert.ok(x[0] >= 0 && x[1] <= 1920 && y[0] >= 0 && y[1] <= 1080, `${x} × ${y}`);
  });
  test(`${ten}: gói, chân người, chỗ đứng, mảnh che và vùng chữ thường như cũ`, () => {
    const b = canh(ten);
    assert.equal(b.goi, n.goi);
    assert.deepEqual(b.chan, n.chan);
    assert.equal(DIA_DIEM[ten].mau.x, n.x);
    for (const truc of ['x', 'y']) for (const i of [0, 1]) {
      const lech = Math.abs(b.chu.thuong[truc][i] - n.thuong[truc][i]);
      assert.ok(lech <= 40, `${truc}[${i}] lệch ${lech}`);
    }
    for (const m of [...n.manh, ...n.hang]) assert.match(ma(n.tep), new RegExp(`^export const ${m}\\b`, 'm'));
    assert.deepEqual(dm.manh.filter((m) => m.tep.endsWith(n.tep)).map((m) => m.ten).sort(), [...n.manh].sort());
  });
  test(`${ten}: vẽ bằng mảnh chung, một bảng màu ngày, không quá 140 dòng`, () => {
    const chu = ma(n.tep);
    assert.match(chu, /from '\.\/manh'/);
    assert.match(chu, /bangTheoGio\(/);
    assert.doesNotMatch(chu, /const \w+ = \{\s*ngay:/);
    assert.doesNotMatch(chu, /gioCu/);
    assert.ok(chu.trimEnd().split('\n').length <= 140, `${chu.trimEnd().split('\n').length} dòng`);
  });
}
