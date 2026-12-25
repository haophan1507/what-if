// Bước tiếp theo của một tập trong quy trình bốn bước (references/quy-trinh-tap.md), tính từ tình trạng tệp. Hàm thuần.
// t: {ma, coLoi, soDongBang, loiBang, thieuMa: [chương có lời chưa có mã cảnh], chuaDien, daChot, thieuGiong: [chương], daXuat}
export const buocTiep = (t) => {
  if (!t.coLoi) return `Bước 1: viết lời vào script/chNN.tts.txt và bảng cảnh vào bang-canh.md, rồi chạy npm run duyet -- ${t.ma}`;
  if (!t.soDongBang) return `Bước 1: lời đã có, bảng cảnh chưa có dòng nào; viết bang-canh.md rồi chạy npm run duyet -- ${t.ma}`;
  if (t.loiBang) return `Bước 1: bảng cảnh còn ${t.loiBang} lỗi; sửa rồi chạy npm run duyet -- ${t.ma}`;
  if (t.thieuMa.length) return `Bước 1 sang 2: người dùng duyệt out/${t.ma}/duyet.md, rồi chạy npm run khung-canh -- ${t.ma} ${t.thieuMa[0]}`;
  if (t.chuaDien) return `Bước 2: còn ${t.chuaDien} nhịp chưa điền hình; điền theo references/viet-canh.md rồi chạy npm run kiem -- ${t.ma}`;
  if (!t.daChot) return `Bước 3: chạy npm run kiem -- ${t.ma} cho sạch lỗi, rồi node scripts/soat-kich-ban.mjs ${t.ma} --chot`;
  if (t.thieuGiong.length) return `Bước 3: node scripts/gen-voice.mjs ${t.ma} --only ${t.thieuGiong.join(',')} --da-duoc-dong-y (tốn tiền: chỉ chạy khi người dùng đã đồng ý tiền giọng cho đúng lần này)`;
  if (!t.daXuat) return `Bước 4: npm run tap -- ${t.ma}, sửa các mốc giây bị nhắc, rồi đưa video cho người dùng xem`;
  return 'Xong: video đã xuất và khớp với mã, lời và giọng hiện tại';
};
