// Phông Be Vietnam Pro nạp từ tệp nằm sẵn trong kho (public/phong/), để dựng hình không cần mạng.
// Nguồn và giấy phép: public/phong/NGUON.md.
import {staticFile} from 'remotion';

export const PHONG = 'Be Vietnam Pro';

const NET = ['700', '800', '900'];
// Mỗi nét chia ba tệp theo vùng mã, như cách Google Fonts chia.
const VUNG: Record<string, string> = {
  'vietnamese': 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB',
  'latin-ext': 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF',
  'latin': 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
};

let dangNap: Promise<void> | undefined;

// Nạp đủ các nét một lần; gọi lại thì trả về cùng một lời hứa. Ngoài trình duyệt thì coi như xong.
export function napPhong(): Promise<void> {
  if (typeof document === 'undefined' || typeof FontFace === 'undefined') return Promise.resolve();
  // Nạp xong hết rồi mới thêm vào trang, theo đúng một thứ tự. Vài chữ (Đ, ă, ơ, ư) có ở cả hai tệp vùng mã;
  // thêm theo thứ tự "tệp nào xong trước" thì mỗi tab dựng hình chọn một tệp khác nhau và chữ lệch nhau một điểm ảnh.
  dangNap ??= Promise.all(
    NET.flatMap((net) =>
      Object.entries(VUNG).map(([vung, khoang]) =>
        new FontFace(PHONG, `url(${staticFile(`phong/be-vietnam-pro-${net}-${vung}.woff2`)}) format('woff2')`, {
          weight: net, style: 'normal', unicodeRange: khoang,
        }).load(),
      ),
    ),
  ).then((cacMat) => {
    for (const mat of cacMat) document.fonts.add(mat);
  });
  return dangNap;
}
