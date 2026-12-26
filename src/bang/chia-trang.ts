// Chia các nhóm ô của bảng duyệt thành trang. Tệp thuần (Node đọc thẳng): không JSX.

// Giữ thứ tự nhóm; một nhóm không bị tách qua hai trang trừ khi tự nó dài hơn moiTrang; nhóm rỗng bị bỏ.
export function chiaTrang<T>(nhom: readonly {ten: string; muc: readonly T[]}[], moiTrang: number): {ten: string; muc: T[]}[][] {
  const trang: {ten: string; muc: T[]}[][] = [];
  let con = 0; // số chỗ còn trống ở trang cuối
  for (const {ten, muc} of nhom) {
    for (let i = 0; i < muc.length; i += moiTrang) {
      const phan = muc.slice(i, i + moiTrang);
      if (phan.length > con) {
        trang.push([]);
        con = moiTrang;
      }
      trang.at(-1)!.push({ten, muc: phan});
      con -= phan.length;
    }
  }
  return trang;
}
