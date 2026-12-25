// Phần thuần của lệnh nghe thử giọng: chọn đoạn mẫu và tính trước số ký tự, số credit.
import {tachDoan} from './bang-canh.mjs';
import {boMoc} from './moc-am.mjs';

/** Ba câu đầu của một chương, đã bỏ mốc hiệu ứng. */
export const mauCau = (text, soCau = 3) => tachDoan(boMoc(text)).flat().slice(0, soCau).join(' ');

/** Số ký tự của mẫu và số credit ước tính (null khi chưa biết đơn giá) cho danh sách mã giọng. */
export const keHoachMau = (ungVien, mau, creditMoiKyTu) => {
  if (!ungVien.length) throw new Error('Cần ít nhất một mã giọng');
  const trung = ungVien.find((v, i) => ungVien.indexOf(v) !== i);
  if (trung) throw new Error(`Mã giọng "${trung}" bị trùng`);
  const kyTu = mau.length, moiGiong = creditMoiKyTu == null ? null : kyTu * creditMoiKyTu;
  return {kyTu, moiGiong, tong: moiGiong == null ? null : moiGiong * ungVien.length, ungVien};
};
