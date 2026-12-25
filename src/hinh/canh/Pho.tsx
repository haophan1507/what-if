// Phố: hai căn nhà hai bên, khoảng trời giữa để trống cho chữ, vỉa hè rồi tới lòng đường.
// Bố cục rộng: hai căn nhà dạt ra mép khung, cột đèn sang phải, dãy nhà xa hạ thấp; khoảng trời giữa rộng gần gấp đôi.
import {Duong, Hop, Nhom} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {Dai, DINH, PHAI, TRAI, type CanhProps} from './dai';
import {bangTheoGio, type Gio} from './gio.ts';
import {BuiCay, ChanTroi, ChauCayNen, CotDen, CuaRaVao, San, Troi} from './manh';

const CHAN_NHA = 770;      // chân nhà, cũng là mép trong vỉa hè
const LE = 900;            // mép vỉa hè
const DUONG = LE + 26;     // mép trên lòng đường

// Màu lá và mặt trăng, các bối cảnh khác nhập lại.
export const LA = '#519748';
export const LA_SANG = '#68AB49';
export const TRANG_TRON = '#FFF0BC';

const NGAY = {
  tiem: '#D98A6A', nha: '#E3B565', kinh: '#83B7CE', kinhToi: '#689EBE', vien: MAU.trang, cua: '#674536',
  soc: [MAU.do, MAU.kem], via: '#E3E2DE', le: '#C6C7C2', duong: MAU.xanhReu, vach: MAU.trang,
};
type Mau = typeof NGAY;
const DE: Partial<Record<Gio, Partial<Mau>>> = {
  'hoang-hon': {
    tiem: '#C9705C', nha: '#E0A052', kinh: '#FFD98C', kinhToi: '#F9BE6E', vien: '#FFE9D2', cua: '#6B3F38',
    soc: ['#B23A3A', '#FFE9C4'], via: '#EBCDB8', le: '#CBA798', duong: '#85706F', vach: '#FFEBD6',
  },
  dem: {
    tiem: '#5C4A7C', nha: '#4A5288', kinh: MAU.vang, kinhToi: '#F2B83A', vien: '#6F78AC', cua: '#4B3650',
    soc: ['#8C2F4C', '#B9B4D2'], via: '#7F86AE', le: '#666D98', duong: '#363B60', vach: '#C9CDE4',
  },
};

// Cửa sổ mặt tiền nhìn từ ngoài phố, (x, y) là góc trái trên của khung.
function CuaKinh({x, y, w, h, mau}: {x: number; y: number; w: number; h: number; mau: Mau}) {
  return (
    <>
      <Hop x={x} y={y} w={w} h={h} mau={mau.vien} />
      <Hop x={x + 16} y={y + 16} w={w - 32} h={h - 32} mau={mau.kinh} />
      <Duong d={`M${x + w * 0.6} ${y + 16}H${x + w - 16}V${y + h - 16}H${x + w * 0.34}Z`} mau={mau.kinhToi} />
      <Hop x={x + 16} y={y + 16} w={w - 32} h={12} mau={BONG} />
      <Hop x={x + w / 2 - 7} y={y} w={14} h={h} mau={mau.vien} />
      <Hop x={x - 16} y={y + h} w={w + 32} h={24} mau={mau.vien} r={4} />
      <Hop x={x - 4} y={y + h + 24} w={w + 8} h={12} mau={BONG} />
    </>
  );
}

// Vài viên gạch lộ rải rác cho mặt tường đỡ phẳng.
function Gach({cho}: {cho: readonly (readonly [number, number])[]}) {
  return cho.map(([x, y]) => (
    <g key={`${x}-${y}`}>
      <Hop x={x} y={y} w={46} h={18} mau={BONG} r={3} />
      <Hop x={x + 24} y={y + 24} w={46} h={18} mau={BONG} r={3} />
    </g>
  ));
}

function CuaNha({x, w, h, gio, mau}: {x: number; w: number; h: number; gio: Gio; mau: Mau}) {
  return (
    <>
      <Hop x={x - w / 2} y={CHAN_NHA - h} w={w} h={h} mau={mau.vien} />
      <CuaRaVao x={x} y={CHAN_NHA} w={w - 32} h={h - 16} gio={gio} mau={mau.cua} />
    </>
  );
}

// Chỉ thấy trọn tầng trệt; tầng trên chạy ra ngoài mép trên, như mặt tiền cắt khung của mẫu.
function TiemTrai({mau, gio}: {mau: Mau; gio: Gio}) {
  const rong = 72;
  const cao = CHAN_NHA - DINH;
  return (
    <>
      <Hop x={TRAI} y={DINH} w={640} h={cao} mau={mau.tiem} />
      <Hop x={396} y={DINH} w={44} h={cao} mau={BONG} />
      <Hop x={TRAI} y={CHAN_NHA - 40} w={640} h={40} mau={BONG} />
      <Gach cho={[[60, 664], [-90, 690]]} />
      <CuaKinh x={-160} y={150} w={320} h={440} mau={mau} />
      <CuaNha x={296} w={200} h={620} gio={gio} mau={mau} />
      <Hop x={TRAI} y={38} w={640} h={136} mau={BONG} />
      {Array.from({length: 9}, (_, i) => (
        <Duong key={i} mau={mau.soc[i % 2]!} d={`M${TRAI + 6 + i * rong} 34h${rong}v106a${rong / 2} 30 0 0 1 ${-rong} 0Z`} />
      ))}
      <Hop x={TRAI + 6} y={38} w={648} h={14} mau={BONG} />
      <Hop x={TRAI} y={14} w={660} h={24} mau={mau.vien} r={4} />
    </>
  );
}

function NhaPhai({mau, gio}: {mau: Mau; gio: Gio}) {
  const x = 1430;
  const w = PHAI - x;
  return (
    <>
      <Hop x={x} y={DINH} w={w} h={CHAN_NHA - DINH} mau={mau.nha} />
      <Hop x={x} y={DINH} w={36} h={CHAN_NHA - DINH} mau={SANG} />
      <Hop x={x} y={CHAN_NHA - 40} w={w} h={40} mau={BONG} />
      <Hop x={x - 14} y={14} w={w + 14} h={40} mau={mau.vien} r={4} />
      <Hop x={x} y={54} w={w} h={14} mau={BONG} />
      <Gach cho={[[1746, 96], [1850, 664]]} />
      <CuaNha x={1610} w={220} h={634} gio={gio} mau={mau} />
      <CuaKinh x={1790} y={170} w={280} h={380} mau={mau} />
      <ChauCayNen x={1778} y={CHAN_NHA + 12} gio={gio} s={0.42} />
    </>
  );
}

// Chỗ chân đứng: vỉa hè y = 866; lòng đường (bánh xe, người qua đường) y = 1010.
export const Pho: React.FC<CanhProps> = ({t, gio = 'ngay', boCuc = 'thuong'}) => {
  const mau = bangTheoGio(NGAY, gio, DE);
  const rong = boCuc === 'rong';
  // Mặt trời lặn sau dãy nhà xa, ngoài vùng chữ. Trăng chỉ có ở bố cục thường: bố cục rộng không còn chỗ cho nó ngoài vùng chữ.
  const maTroi: Record<Gio, [number, number] | false> = {
    ngay: false, 'hoang-hon': rong ? [1190, 620] : [1150, 530], dem: rong ? false : [1010, 150],
  };
  return (
    <>
      <Troi gio={gio} den={CHAN_NHA} may={rong ? 2 : gio === 'ngay' ? 5 : 3} maTroi={maTroi[gio]} t={t} />
      {/* Bố cục rộng: chân dãy nhà xa nằm khuất sau vỉa hè nên cả dãy thấp đi 50. */}
      <ChanTroi gio={gio} y={rong ? CHAN_NHA + 50 : CHAN_NHA} kieu="nha" />
      {Array.from({length: rong ? 7 : 5}, (_, i) => (
        <BuiCay key={i} x={(rong ? 270 : 530) + i * 212} y={CHAN_NHA + 4} gio={gio} s={[1.1, 0.92, 1.18, 0.98][i % 4]!} />
      ))}
      <Nhom x={rong ? -210 : 0} y={0}><TiemTrai mau={mau} gio={gio} /></Nhom>
      <Nhom x={rong ? 220 : 0} y={0}><NhaPhai mau={mau} gio={gio} /></Nhom>
      <San tu={CHAN_NHA} mau={mau.via} kieu="be-tong" />
      <Dai y={CHAN_NHA} den={CHAN_NHA + 10} mau={BONG} />
      <Dai y={LE} den={DUONG} mau={mau.le} />
      <Dai y={LE} den={LE + 6} mau={SANG} />
      <San tu={DUONG} mau={mau.duong} kieu="duong" van={mau.vach} />
      <CotDen x={rong ? 1610 : 1330} y={858} gio={gio} />
    </>
  );
};
