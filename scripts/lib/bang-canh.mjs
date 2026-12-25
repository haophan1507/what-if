// Bảng cảnh: mỗi dòng là một nhịp hình. Đọc bảng từ Markdown và soát nó với danh mục hình. Mọi hàm đều thuần.
// Dạng: "## Chương N", rồi "### Cảnh K: tên", rồi bảng bảy cột
// | Câu | Khung | Bối cảnh | Vai | Đạo cụ | Chữ trên hình | Diễn tả |
// Một câu dài có thể chiếm nhiều dòng liền nhau. Tên chưa có trong danh mục viết kèm dấu "+" ở đầu.

export const KHUNG = ['dungNoi', 'canMat', 'canVat', 'conSo'];
const CO_BOI_CANH = ['dungNoi', 'canMat'];

/** Các đoạn của một chương, mỗi đoạn là danh sách câu; tách như scripts/moc-cau.mjs. */
export const tachDoan = (text) =>
  text.split(/\n\s*\n/).map((d) => d.replace(/\s+/g, ' ').trim()).filter(Boolean)
    .map((d) => (d.match(/[^.!?…]+[.!?…]+["”']?|[^.!?…]+$/g) ?? []).map((c) => c.trim()).filter(Boolean));

const ds = (o) => (o === '-' || o === '' ? [] : o.split(',').map((x) => x.trim()).filter(Boolean));

/** Đọc bảng cảnh thành [{chuong, dong[], loi[]}]; lỗi về hình thức của từng dòng nằm trong `loi`. */
export const docBangCanh = (text) => {
  const kq = [];
  let ch = null, canh = null;
  text.split('\n').forEach((dong, i) => {
    const soDong = i + 1;
    const mCh = dong.match(/^## Chương (\d+)/), mCanh = dong.match(/^### Cảnh (\d+)(?::\s*(.*))?$/);
    if (mCh) { ch = {chuong: Number(mCh[1]), dong: [], loi: []}; kq.push(ch); canh = null; return; }
    if (mCanh) { canh = {id: Number(mCanh[1]), ten: (mCanh[2] ?? '').trim()}; return; }
    if (!ch || !dong.startsWith('|')) return;
    const o = dong.replace(/^\|/, '').replace(/\|\s*$/, '').split(/(?<!\\)\|/).map((x) => x.trim());
    if (o[0] === 'Câu' || /^:?-{3,}/.test(o[0])) return;
    if (o.length !== 7) { ch.loi.push(`dòng ${soDong}: cần đúng 7 cột, đang có ${o.length}`); return; }
    if (!canh) { ch.loi.push(`dòng ${soDong}: dòng nhịp đứng trước tiêu đề "### Cảnh N: tên"`); return; }
    const mCau = o[0].match(/^(\d+)(?:\s*[–-]\s*(\d+))?$/);
    if (!mCau) { ch.loi.push(`dòng ${soDong}: cột Câu "${o[0]}" phải là một số hoặc một khoảng như 4–5`); return; }
    const [boiCanh, gio = null] = o[2] === '-' || o[2] === '' ? [null] : o[2].split(/\s+/);
    ch.dong.push({canh: canh.id, tenCanh: canh.ten, cau: [Number(mCau[1]), Number(mCau[2] ?? mCau[1])], khung: o[1], boiCanh, gio,
      vai: ds(o[3]), do: ds(o[4]), chu: o[5], dienTa: o[6], soDong});
  });
  return kq;
};

const tran = (t) => t.replace(/^\+/, '');

/** Soát bảng với danh mục và số câu của từng chương ({1: 45}). Gom đủ mọi lỗi, không dừng ở lỗi đầu. */
export const soatBangCanh = (bang, dm, soCau) => {
  const loi = [], canhBao = [], canVe = [];
  const co = {'bối cảnh': new Set(dm.boiCanh.map((b) => b.ten)), vai: new Set(dm.vai), 'đạo cụ': new Set(dm.do.map((d) => d.ten))};
  const xetTen = (loai, ten, soDong) => {
    const t = tran(ten);
    if (ten.startsWith('+')) {
      if (co[loai].has(t)) canhBao.push(`dòng ${soDong}: ${loai} "${t}" đã có trong danh mục, bỏ dấu +`);
      else if (!canVe.includes(`${loai} ${t}`)) canVe.push(`${loai} ${t}`);
    } else if (!co[loai].has(t)) loi.push(`dòng ${soDong}: ${loai} "${t}" không có trong danh mục; chọn tên khác hoặc viết "+${t}" để xin vẽ mới`);
  };
  for (const [n, tong] of Object.entries(soCau).map(([k, v]) => [Number(k), v])) {
    const ch = bang.find((b) => b.chuong === n);
    if (!ch || (!ch.dong.length && !ch.loi.length)) { loi.push(`chương ${n}: bảng cảnh chưa có dòng nào (lời có ${tong} câu)`); continue; }
    loi.push(...ch.loi);
    const duoc = new Set();
    let truoc = null, chuoi = [];
    for (const d of ch.dong) {
      const o = `dòng ${d.soDong}`;
      if (!KHUNG.includes(d.khung)) loi.push(`${o}: khung "${d.khung}" không có; dùng một trong ${KHUNG.join(', ')}`);
      if (CO_BOI_CANH.includes(d.khung) && !d.boiCanh) loi.push(`${o}: khung ${d.khung} cần bối cảnh`);
      if (d.boiCanh) xetTen('bối cảnh', d.boiCanh, d.soDong);
      if (d.gio && !['ngay', 'dem'].includes(d.gio)) loi.push(`${o}: giờ "${d.gio}" phải là ngay hoặc dem`);
      if (d.khung === 'canMat' && !d.vai.length) loi.push(`${o}: cận mặt cần một vai`);
      d.vai.forEach((v) => xetTen('vai', v, d.soDong));
      d.do.forEach((v) => xetTen('đạo cụ', v, d.soDong));
      const [a, b] = d.cau;
      if (b < a || (truoc && a < truoc[1])) loi.push(`${o}: câu ${a} đi lùi so với dòng trước`);
      if (b > tong) loi.push(`${o}: câu ${b} không có, chương ${n} chỉ có ${tong} câu`);
      for (let k = a; k <= Math.min(b, tong); k++) duoc.add(k);
      truoc = d.cau;
      chuoi = d.khung === 'dungNoi' && chuoi.length && chuoi[0].canh === d.canh ? [...chuoi, d] : d.khung === 'dungNoi' ? [d] : [];
      if (chuoi.length === 3) canhBao.push(`dòng ${chuoi[0].soDong}–${d.soDong}: ba nhịp đứng nói liền nhau trong một cảnh, xen một cận mặt, cận vật hoặc màn con số`);
    }
    const thieu = Array.from({length: tong}, (_, i) => i + 1).filter((k) => !duoc.has(k));
    if (thieu.length && ch.dong.length) loi.push(`chương ${n}: câu ${thieu.join(', ')} không có dòng nào trong bảng`);
  }
  return {loi, canhBao, canVe};
};
