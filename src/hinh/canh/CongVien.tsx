// Công viên: trời rộng, hàng cây xa, bãi cỏ có hồ nước và bụi hoa, một cột đèn, lối đi lát ở tiền cảnh.
// Khoảng trời giữa để trống cho chữ. Ghế đá và cây gần là đạo cụ (ghe-da, cay), bối cảnh không vẽ sẵn.
// Bố cục rộng: đường chân trời hạ thấp, cột đèn và mặt trời dạt sang phải.
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {Dai, type CanhProps} from './dai';
import {bangTheoGio, type Gio} from './gio.ts';
import {BuiCay, ChanTroi, CotDen, San, Troi} from './manh';

const LOI = 930;      // mép trên lối đi

const NGAY = {co: MAU.co, loi: '#EFE3C0', mepLoi: '#D9C99A', ho: '#7FC4CC', hoSang: '#B5E1E4', bo: '#A9BF58', say: '#6E9F48'};
type Mau = typeof NGAY;
const DE: Partial<Record<Gio, Partial<Mau>>> = {
  'hoang-hon': {co: '#D9B65C', loi: '#F2CFA6', mepLoi: '#D3A57E', ho: '#E79A86', hoSang: '#FFDDA8', bo: '#B98F48', say: '#8E7A3C'},
  dem: {co: '#3F6A55', loi: '#7F86AE', mepLoi: '#666D98', ho: '#2F4A80', hoSang: '#6F8AC6', bo: '#305445', say: '#23483F'},
};

// (x, y): tâm mặt hồ, rộng 600 × s. anh: chỗ mặt trời hay trăng soi xuống, tính từ tâm hồ; bỏ trống thì không có.
function HoNuoc({x, y, s, mau, anh}: {x: number; y: number; s: number; mau: Mau; anh?: number}) {
  return (
    <Nhom x={x} y={y} s={s}>
      <Oval x={0} y={5} rx={318} ry={50} mau={mau.bo} />
      <Oval x={0} y={0} rx={300} ry={40} mau={mau.ho} />
      <Duong d="M-300 0A300 40 0 0 1 300 0A300 34 0 0 0 -300 0Z" mau={BONG} />
      {[[40, 14, 150], [110, -14, 90], [-90, 20, 80], ...(anh === undefined ? [[-190, -4, 120]] : [])].map(([gx, gy, w]) => (
        <Hop key={gx} x={gx!} y={gy!} w={w!} h={6} mau={mau.hoSang} r={3} />
      ))}
      {anh === undefined ? null : [[-22, 120], [-8, 84], [6, 100], [20, 56]].map(([gy, w]) => (
        <Hop key={gy} x={anh - w! / 2} y={gy!} w={w!} h={8} mau={mau.hoSang} r={4} />
      ))}
      {/* Khóm cỏ cao ở hai đầu hồ. */}
      {[-292, 278].map((gx) => (
        <Duong key={gx} mau={mau.say} d={`M${gx - 26} 22L${gx - 34} -34L${gx - 12} 4L${gx - 4} -58L${gx + 8} 2L${gx + 28} -40L${gx + 24} 22Z`} />
      ))}
    </Nhom>
  );
}

// Lối đi chỗ chân đứng: y = 1010. Vùng chữ: xem dia-diem.ts.
export const CongVien: React.FC<CanhProps> = ({gio = 'ngay', boCuc = 'thuong'}) => {
  const mau = bangTheoGio(NGAY, gio, DE);
  const rong = boCuc === 'rong';
  const co = rong ? 716 : 600;   // mép trên bãi cỏ
  const maTroi: [number, number] = gio === 'hoang-hon' ? [rong ? 330 : 300, co - 150] : [rong ? 1770 : 1640, 150];
  return (
    <>
      <Troi gio={gio} den={co} may={rong ? 1 : 2} maTroi={maTroi} />
      <ChanTroi gio={gio} y={co} kieu="cay" />
      <San tu={co} mau={mau.co} kieu="co" />
      <HoNuoc x={rong ? 560 : 520} y={co + (rong ? 78 : 96)} s={rong ? 0.86 : 1} mau={mau} anh={gio === 'hoang-hon' ? -200 : undefined} />
      <BuiCay x={rong ? 130 : 250} y={LOI - 22} gio={gio} hoa />
      <BuiCay x={rong ? 1560 : 1820} y={LOI - 22} gio={gio} hoa />
      <CotDen x={rong ? 1740 : 1560} y={LOI - 20} gio={gio} cao={540} />
      <San tu={LOI} mau={mau.loi} kieu="be-tong" van={mau.mepLoi} />
      <Dai y={LOI} den={LOI + 14} mau={mau.mepLoi} />
      <Dai y={LOI} den={LOI + 4} mau={SANG} />
    </>
  );
};
