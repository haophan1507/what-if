// Lớp học: tường sáng, ốp chân tường xanh rêu, cửa sổ bên trái thấy sân trường, bảng tin và kệ sách bên phải.
// Mảng tường giữa để trống cho chữ hoặc cho đạo cụ bang-den; lớp không vẽ sẵn bảng hay bàn ghế.
// Bố cục rong: cửa sổ dời sang phải, trên kệ sách; bỏ bảng tin, tường trái và giữa trống.
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import type {CanhProps} from './dai';
import {bangTheoGio, type Gio} from './gio.ts';
import {BangTreo, CuaSo, DenTran, KeDo, OpChan, San, Tuong} from './manh';

const OP = 690;   // mép trên phần ốp chân tường

const NGAY = {
  tuong: '#F3E6BE', op: MAU.xanhReu, nep: '#86A09B', chan: '#536964', san: '#C99668', vanSan: '#BA875B', khung: MAU.trang,
  nha: '#EBC98A', mai: MAU.do, o: MAU.trang, oSang: MAU.trang, ke: MAU.go, chup: MAU.ngoc,
  sach: [MAU.do, MAU.ngoc, MAU.vangDat, MAU.trang, '#5B7FA6'], bien: '#5FA8C4', dat: '#8CC06A', de: MAU.vangDat,
};
// Ánh: màu vật trắng ngả sang ở từng giờ; màu ngày nhân với ánh ra màu của giờ đó (gio.ts).
const ANH = {'hoang-hon': '#EFD7C5', dem: '#7076B0'};
// Chọn tay: ô cửa sáng đèn. Ban đêm thêm ke, phải rất tối vì KeDo tự phủ hai lớp sáng lên khung,
// và o, ô cửa tắt đèn: ngày là màu trắng nên suy ra sẽ sáng hơn tường, trông như bật đèn.
const DE: Partial<Record<Gio, Partial<typeof NGAY>>> = {
  'hoang-hon': {oSang: '#FFE39A'},
  dem: {oSang: MAU.vang, ke: '#26121C', o: '#2B3268'},
};
type Mau = typeof NGAY;

// Cửa sổ nhìn ra sân trường: dãy lớp mái đỏ bên kia sân vẽ chồng lên ô kính của CuaSo, rồi vẽ lại hai nan cửa.
// w × h tính cả khung, khung dày 20 như CuaSo khi hai cạnh từ 400 trở lên.
function CuaSoSan({x, y, w, h, gio, mau}: {x: number; y: number; w: number; h: number; gio: Gio; mau: Mau}) {
  const phai = w - 20, day = h - 20;
  return (
    <>
      <CuaSo x={x} y={y} w={w} h={h} gio={gio} ngoai="cay" khung={mau.khung} />
      <Nhom x={x} y={y}>
        <Hop x={w * 0.4} y={day - 150} w={phai - w * 0.4} h={150} mau={mau.nha} />
        <Duong d={`M${w * 0.36} ${day - 146}H${phai}V${day - 180}H${w * 0.43}Z`} mau={mau.mai} />
        <Hop x={w * 0.4} y={day - 146} w={phai - w * 0.4} h={8} mau={BONG} />
        {[0.55, 0.68, 0.81].map((k, i) => <Hop key={k} x={w * k} y={day - 110} w={44} h={56} mau={i === 1 ? mau.oSang : mau.o} r={4} />)}
        <Hop x={w / 2 - 8} y={10} w={16} h={h - 20} mau={mau.khung} />
        <Hop x={10} y={h / 2 - 8} w={w - 20} h={16} mau={mau.khung} />
      </Nhom>
    </>
  );
}

// Quả địa cầu nhỏ. (x, y): giữa đáy, cao 118.
function QuaDiaCau({x, y, mau}: {x: number; y: number; mau: Mau}) {
  return (
    <Nhom x={x} y={y}>
      <Hop x={-30} y={-10} w={60} h={10} mau={mau.de} r={5} />
      <Hop x={-4} y={-24} w={8} h={18} mau={mau.de} />
      <Duong d="M-26 -104A48 48 0 1 0 34 -30" mau={mau.de} day={7} />
      <Oval x={0} y={-68} rx={40} ry={40} mau={mau.bien} />
      <Duong d="M-30 -88Q-14 -106 4 -100Q8 -86 -6 -82Q-8 -68 -20 -66Q-34 -72 -30 -88Z" mau={mau.dat} />
      <Duong d="M8 -70Q24 -80 36 -68Q34 -50 20 -40Q8 -48 8 -70Z" mau={mau.dat} />
      <Duong d="M14 -105A40 40 0 0 1 0 -28A56 56 0 0 0 14 -105Z" mau={BONG} />
      <Oval x={-16} y={-84} rx={8} ry={12} mau={SANG} />
    </Nhom>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010.
export const LopHoc: React.FC<CanhProps> = ({gio = 'ngay', boCuc = 'thuong'}) => {
  const mau = bangTheoGio(NGAY, gio, DE, ANH);
  const rong = boCuc === 'rong';
  return (
    <>
      <Tuong den={OP} mau={mau.tuong} />
      {/* Đèn vẽ trước đồ treo tường: vệt sáng hắt lên tường, dừng ở mặt kệ sách, không làm nhạt giấy và sách. */}
      <DenTran x={rong ? 1826 : 1710} gio={gio} dai={120} mau={mau.chup} san={690} />
      {rong
        ? <CuaSoSan x={1300} y={110} w={420} h={440} gio={gio} mau={mau} />
        : <CuaSoSan x={70} y={110} w={470} h={470} gio={gio} mau={mau} />}
      {rong ? null : <BangTreo x={1560} y={190} w={300} h={270} gio={gio} />}
      <OpChan tu={OP} den={957} mau={mau.op} nep={mau.nep} chan={mau.chan} />
      <San tu={957} mau={mau.san} kieu="go" van={mau.vanSan} />
      <KeDo x={1710} y={962} w={380} gio={gio} mau={mau.ke} do={mau.sach} />
      <QuaDiaCau x={rong ? 1826 : 1800} y={678} mau={mau} />
    </>
  );
};
