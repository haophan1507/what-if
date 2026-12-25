// Kiểm bố cục và mã cảnh mà không cần xuất video: thay cho lượt soát bằng mắt ở những lỗi máy bắt được. Mọi hàm đều thuần.
import {DAU_CHUA_DIEN, soVoiMa} from './khung-canh.mjs';

const TROI = 0.06;          // như TROI của src/hoat-hinh/dien.ts
const GAN_S = 0.15, GAN_TAM = 150, CUNG_KHUNG = 0.1;
const so = (x) => x.toFixed(2).replace('.', ',');
const laRong = (n) => !n.vang && !n.may.mat && !n.may.coDinh;

/**
 * khoang: props.khoang của HoatHinh (mỗi cảnh {id, nhip: NhipXem[] | câu báo lỗi}).
 * Trả {loi, canhBao}. Độ gần và chỗ nhắm tính từ số KHAI trong mã; chỗ nhắm mặc định (bám theo người) coi là không đổi giữa hai nhịp.
 */
export const kiemBoCuc = (khoang) => {
  const loi = [], canhBao = [];
  for (const k of khoang) {
    if (typeof k.nhip === 'string') { loi.push(k.nhip); continue; }
    let truoc = null, chuoi = [];
    k.nhip.forEach((n, i) => {
      const cho = `cảnh ${k.id}, nhịp ${i + 1} "${n.ten}"`;
      if (!laRong(n)) { truoc = null; chuoi = []; return; }
      const {phong, tam} = n.may;
      let s0, s1, nham, lien = false;
      if (!phong && !tam && truoc) {
        s0 = truoc.s1;
        s1 = s0 >= 1 + TROI - 1e-6 ? Math.max(1, s0 - TROI) : s0 + TROI;
        nham = truoc.nham;
        lien = true;
      } else {
        [s0, s1] = phong ?? [1, 1 + TROI];
        nham = tam ?? null;
        if (truoc) {
          const ds = Math.abs(s0 - truoc.s1);
          // Một bên khai tam, bên kia để mặc định (nhắm theo người): không biết tâm lệch bao nhiêu, nên coi là có thể sát nhau.
          const dt = nham && truoc.nham ? Math.hypot(nham[0] - truoc.nham[0], nham[1] - truoc.nham[1]) : !nham && !truoc.nham ? 0 : null;
          lien = ds < 1e-6 && dt !== null && dt < 1e-6;
          if (!lien && ds < GAN_S && (dt === null || dt < GAN_TAM)) {
            const lech = dt === null ? 'một bên để tâm mặc định nên không so được tâm' : `tâm lệch ${Math.round(dt)}`;
            canhBao.push(`${cho}: chỗ cắt nhảy nhẹ so với nhịp trước (độ gần ${so(truoc.s1)} sang ${so(s0)}, ${lech}); nối liền bằng đúng số cuối của nhịp trước và cùng tam, hoặc cắt khác hẳn`);
          }
        }
      }
      if (truoc && lien) {
        for (const c of truoc.chu.filter((x) => x.den >= truoc.dai - 1)) {
          if (!n.chu.some((x) => x.chu === c.chu && x.tu <= 0)) {
            canhBao.push(`${cho}: "${c.chu}" của nhịp trước biến mất đúng chỗ nối; lặp lại ở nhịp này với tu: -1 và den khoảng 0.9, hoặc cho nó tắt sớm hơn`);
          }
        }
      }
      chuoi = chuoi.length && Math.abs(s0 - chuoi[0].s0) < CUNG_KHUNG ? [...chuoi, {i, s0}] : [{i, s0}];
      if (chuoi.length === 3) canhBao.push(`cảnh ${k.id}, nhịp ${chuoi[0].i + 1}–${i + 1}: ba nhịp khung rộng liền nhau cùng độ gần; xen một cận mặt, cận vật hoặc đổi hẳn độ gần`);
      truoc = {s1, nham, chu: n.chu, dai: n.dai};
    });
  }
  return {loi, canhBao};
};

/**
 * cacTep: {'chuong-2.tsx': nội dung}. chuong: {2: {cau: [...], dauDong: [số câu mở mỗi dòng của bảng cảnh]}}.
 * Trả danh sách lỗi: nhịp chưa điền, chương có lời mà chưa có mã, dòng bảng cảnh không có nhịp neo vào.
 */
export const kiemMa = (cacTep, chuong) => {
  const loi = [];
  for (const [tep, text] of Object.entries(cacTep)) {
    const daBao = new Set();
    for (const m of text.matchAll(/\/\/ @@canh (\d+)\n([\s\S]*?)(?=\/\/ @@canh |$)/g)) {
      const goi = [...m[2].matchAll(/(?:dungNoi|canMat|canVat|conSo)\(\s*\{neo: '(?:[^'\\]|\\.)*',(?: lech: [-\d.]+,)? ten: '((?:[^'\\]|\\.)*)'/g)];
      goi.forEach((g, j) => {
        const than = m[2].slice(g.index, goi[j + 1]?.index ?? m[2].length);
        if (!than.includes(`/* ${DAU_CHUA_DIEN} */`)) return;
        loi.push(`${tep}, cảnh ${m[1]}, nhịp "${g[1]}": chưa điền hình (còn dấu ${DAU_CHUA_DIEN})`);
        const dau = m.index + m[0].indexOf(m[2]) + g.index;
        for (const x of than.matchAll(/CHUA_DIEN/g)) daBao.add(dau + x.index);
      });
    }
    // Dấu nằm ngoài lối viết quen (mất dòng @@canh, lời gọi xuống dòng, dấu viết khác đi) vẫn không được lọt.
    for (const x of text.matchAll(/\/\*\s*CHUA_DIEN\s*\*\//g)) {
      const vt = x.index + x[0].indexOf('CHUA_DIEN');
      if (!daBao.has(vt)) loi.push(`${tep}, dòng ${text.slice(0, vt).split('\n').length}: chưa điền hình (còn dấu ${DAU_CHUA_DIEN})`);
    }
  }
  for (const [n, {cau, dauDong}] of Object.entries(chuong)) {
    const text = cacTep[`chuong-${n}.tsx`];
    if (text === undefined) { loi.push(`chương ${n}: có lời nhưng chưa có src/tap/…/chuong-${n}.tsx; chạy "npm run khung-canh"`); continue; }
    const thieu = new Set(soVoiMa(cau, text).cauChuaCoNhip);
    for (const i of dauDong.filter((x) => thieu.has(x))) loi.push(`chương ${n}: câu ${i} ("${cau[i - 1]}") mở một dòng của bảng cảnh nhưng không nhịp nào neo vào`);
  }
  return loi;
};
