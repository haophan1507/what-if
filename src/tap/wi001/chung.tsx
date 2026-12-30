// wi001: đồ phụ dùng chung cho các chương.
import {GIUONG} from '../../hinh/canh/PhongNgu';
import {Chu} from '../../hinh/chu';
import {Hop, Nhom} from '../../hinh/co-so';
import {DauTich} from '../../hinh/do/do-ky-hieu';
import {BONG, MAU} from '../../hinh/mau';
import type {NhipNay, Tg} from '../../hoat-hinh/nhip';
import {The} from '../../hoat-hinh/phu';

export const HT = (ten: string) => `wi001/hinh-that/${ten}`;

// Bật lên từ `tu` trong 0,35 giây, chạy 0 đến `den`.
export const bat = (n: NhipNay, tu: Tg, den = 1) => {
  const u = Math.min(1, Math.max(0, (n.khung - n.at(tu)) / (0.35 * n.fps)));
  return den * u * u * (3 - 2 * u);
};

// Tờ hóa đơn: tiêu đề, số thứ tự và một dòng nội dung.
export const HoaDon = ({n, so, dong, x = 960}: {n: NhipNay; so: string; dong: string; x?: number}) => (
  <Nhom x={x} y={560} s={bat(n, 0.05)}>
    <Hop x={-330} y={-380} w={680} h={780} mau={BONG} r={24} />
    <Hop x={-340} y={-390} w={680} h={780} mau={MAU.kem} r={24} />
    <Chu chu="HÓA ĐƠN" x={0} y={-290} co={88} net={900} mau={MAU.do} can="middle" giua />
    <Hop x={-270} y={-222} w={540} h={8} mau={MAU.vangDat} r={4} />
    <Chu chu={so} x={0} y={-60} co={150} net={900} mau={MAU.muc} can="middle" giua rongToiDa={580} />
    <Hop x={-270} y={90} w={540} h={8} mau={MAU.vangDat} r={4} />
    <Chu chu={dong} x={0} y={210} co={56} net={800} mau={MAU.xanhReu} can="middle" giua rongToiDa={580} />
  </Nhom>
);

// Một hàng: dấu tích (hoặc dấu chéo) rồi thẻ chữ; hien chạy 0 đến 1.
export const Hang = ({y, chu, hien, kieu = 'tich', co = 76, h = 170}: {y: number; chu: string; hien: number; kieu?: 'tich' | 'cheo'; co?: number; h?: number}) => (
  <>
    <DauTich x={430} y={y} s={h / 200} ve={hien} kieu={kieu} />
    <The x={1090} y={y} w={980} h={h} chu={chu} co={co} s={hien} />
  </>
);

// Tờ giấy có một dòng tiêu đề và vài vạch.
export const ToGiay = ({x, y, xoay = 0, s = 1, chu}: {x: number; y: number; xoay?: number; s?: number; chu: string}) => (
  <Nhom x={x} y={y} xoay={xoay} s={s}>
    <Hop x={-210} y={-270} w={440} h={560} mau={BONG} r={16} />
    <Hop x={-220} y={-280} w={440} h={560} mau={MAU.trang} r={16} />
    <Chu chu={chu} x={0} y={-200} co={40} net={900} mau={MAU.muc} can="middle" giua rongToiDa={370} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Hop key={i} x={-170} y={-120 + i * 62} w={i === 5 ? 200 : 340} h={18} mau="#D9D4BC" r={9} />
    ))}
  </Nhom>
);

// Cánh đồng: trời, cỏ và một dải đất; mặt đất ở y = 840.
export const Ruong = () => (
  <>
    <Hop x={0} y={780} w={1920} h={300} mau={MAU.co} />
    <Hop x={0} y={880} w={1920} h={200} mau="#B5894F" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Hop key={i} x={40 + i * 280} y={930 + (i % 2) * 50} w={200} h={14} mau="#9C7440" r={7} />)}
  </>
);

// Dáng trên giường phòng ngủ. NAM: đầu trên gối trái, chăn kéo tới ngực. NGOI: ngồi dậy giữa giường.
export const NAM = {x: GIUONG.x - 180, y: 1150, nuaNguoi: true} as const;
export const NGOI = {x: GIUONG.x, y: 1000, nuaNguoi: false} as const;
