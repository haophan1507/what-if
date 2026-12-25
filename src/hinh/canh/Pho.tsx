// Phố: hai căn nhà hai bên, khoảng trời giữa để trống cho chữ, vỉa hè rồi tới lòng đường.
import {Fragment} from 'react';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {DamMay} from './BacThem';
import {Dai, DAY, DINH, PHAI, TRAI, gioCu, type CanhProps} from './dai';

const CHAN_NHA = 770;      // chân nhà, cũng là mép trong vỉa hè
const LE = 900;            // mép vỉa hè
const COT_DEN = '#515267';
const CUA = '#674536';
const CUA_TOI = '#493527';

// Màu lá và mặt trăng, dùng chung với chậu cây văn phòng và cửa sổ phòng ngủ.
export const LA = '#519748';
export const LA_SANG = '#68AB49';
export const TRANG_TRON = '#FFF0BC';

const BANG = {
  ngay: {troi: MAU.troi, xa: '#83BFC6', tiem: '#D98A6A', nha: '#E3B565', kinh: '#83B7CE', kinhToi: '#689EBE',
    vien: MAU.trang, bui: LA, buiSang: LA_SANG, via: '#E3E2DE', le: '#C6C7C2', duong: MAU.xanhReu, vach: MAU.trang, den: '#DFEDF2'},
  dem: {troi: '#20265A', xa: '#2A316B', tiem: '#5C4A7C', nha: '#4A5288', kinh: MAU.vang, kinhToi: '#F2B83A',
    vien: '#6F78AC', bui: '#24514F', buiSang: '#2E655C', via: '#7F86AE', le: '#666D98', duong: '#363B60', vach: '#C9CDE4', den: MAU.vang},
};
type BangPho = typeof BANG.ngay;

const XA = [[430, 560], [560, 480], [690, 590], [820, 520], [950, 610], [1080, 500], [1210, 570], [1340, 530]] as const;

// Cửa sổ kính, (x, y) là góc trái trên của khung.
function CuaKinh({x, y, w, h, mau}: {x: number; y: number; w: number; h: number; mau: BangPho}) {
  return (
    <>
      <Hop x={x} y={y} w={w} h={h} mau={mau.vien} />
      <Hop x={x + 16} y={y + 16} w={w - 32} h={h - 32} mau={mau.kinh} />
      <Duong d={`M${x + w * 0.6} ${y + 16}H${x + w - 16}V${y + h - 16}H${x + w * 0.34}Z`} mau={mau.kinhToi} />
      <Hop x={x + w / 2 - 7} y={y} w={14} h={h} mau={mau.vien} />
    </>
  );
}

// Cánh cửa cao hơn người đứng ở vỉa hè; y là mép trên của khung cửa.
function CuaRa({x, y, w, mau}: {x: number; y: number; w: number; mau: BangPho}) {
  const h = CHAN_NHA - y;
  return (
    <>
      <Hop x={x} y={y} w={w} h={h} mau={mau.vien} />
      <Hop x={x + 16} y={y + 16} w={w - 32} h={h - 16} mau={CUA} />
      {([[44, 230], [310, h - 350]] as const).map(([tren, cao]) => (
        <Hop key={tren} x={x + 44} y={y + tren} w={w - 88} h={cao} mau={CUA_TOI} r={6} />
      ))}
      <Hop x={x + 26} y={CHAN_NHA - 300} w={12} h={64} mau={MAU.vang} r={5} />
    </>
  );
}

// Chỉ thấy trọn tầng trệt; tầng trên chạy ra ngoài mép trên, như mặt tiền cắt khung của mẫu.
function TiemTrai({mau}: {mau: BangPho}) {
  const soc = 9;
  const rong = 72;
  return (
    <>
      <Hop x={TRAI} y={DINH} w={640} h={CHAN_NHA - DINH} mau={mau.tiem} />
      <Hop x={396} y={DINH} w={44} h={CHAN_NHA - DINH} mau={BONG} />
      <CuaKinh x={-160} y={150} w={320} h={440} mau={mau} />
      <Hop x={-176} y={590} w={352} h={24} mau={mau.vien} r={4} />
      <CuaRa x={196} y={150} w={200} mau={mau} />
      {Array.from({length: soc}, (_, i) => (
        <Duong key={i} mau={i % 2 ? MAU.kem : MAU.do}
          d={`M${TRAI + 6 + i * rong} 34h${rong}v106a${rong / 2} 30 0 0 1 ${-rong} 0Z`} />
      ))}
      <Hop x={TRAI} y={14} w={660} h={24} mau={mau.vien} r={4} />
    </>
  );
}

function NhaPhai({mau}: {mau: BangPho}) {
  const x = 1430;
  return (
    <>
      <Hop x={x} y={DINH} w={PHAI - x} h={CHAN_NHA - DINH} mau={mau.nha} />
      <Hop x={x} y={DINH} w={36} h={CHAN_NHA - DINH} mau={SANG} />
      <Hop x={x - 14} y={14} w={PHAI - x + 14} h={40} mau={mau.vien} r={4} />
      <Hop x={x} y={54} w={PHAI - x} h={14} mau={BONG} />
      <CuaRa x={1500} y={136} w={220} mau={mau} />
      <CuaKinh x={1790} y={170} w={280} h={380} mau={mau} />
      <Hop x={1774} y={550} w={312} h={24} mau={mau.vien} r={4} />
      <Hop x={1786} y={574} w={288} h={12} mau={BONG} />
    </>
  );
}

// Đứng gần mép vỉa hè, cao khoảng 850 để đầu đèn ở trên đầu người dưới lòng đường.
function CotDen({dem, mau}: {dem: boolean; mau: BangPho}) {
  return (
    <Nhom x={1330} y={858}>
      {dem ? <Duong d="M-206 -760H-94L50 2Q-150 50 -350 2Z" mau={SANG} /> : null}
      <Oval x={0} y={0} rx={54} ry={10} mau={BONG} />
      <Duong d="M0 -20V-780Q0 -826 -46 -826H-124" mau={COT_DEN} day={20} />
      <Hop x={-25} y={-92} w={50} h={94} mau={COT_DEN} r={7} />
      <Duong d="M-226 -776Q-218 -836 -150 -836Q-82 -836 -74 -776Z" mau={COT_DEN} />
      <Hop x={-210} y={-778} w={120} h={18} mau={mau.den} r={8} />
    </Nhom>
  );
}

// Chỗ chân đứng: vỉa hè y = 866; lòng đường (bánh xe, người qua đường) y = 1010.
export const Pho: React.FC<CanhProps> = ({t, gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
  const dem = gio === 'dem';
  return (
    <>
      <Dai y={DINH} den={CHAN_NHA} mau={mau.troi} />
      {dem ? (
        <>
          <Oval x={1010} y={150} rx={64} ry={64} mau={TRANG_TRON} />
          <Oval x={988} y={132} rx={15} ry={15} mau={BONG} />
          <Oval x={1030} y={172} rx={10} ry={10} mau={BONG} />
          {[[540, 110], [690, 230], [860, 70], [900, 330], [610, 380], [1390, 200]].map(([x, y]) => (
            <Oval key={x} x={x!} y={y!} rx={5} ry={5} mau={MAU.trang} />
          ))}
        </>
      ) : (
        <>
          <DamMay x={640 + 8 * t} y={150} s={0.9} />
          <DamMay x={960 + 6 * t} y={290} s={0.7} />
        </>
      )}
      {XA.map(([x, y]) => <Hop key={x} x={x} y={y} w={131} h={CHAN_NHA - y} mau={mau.xa} />)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Fragment key={i}>
          <Oval x={480 + i * 160} y={CHAN_NHA - 20} rx={120} ry={112 + 26 * Math.cos(i * 2)} mau={mau.bui} />
          <Oval x={450 + i * 160} y={CHAN_NHA - 46} rx={68} ry={62 + 22 * Math.cos(i * 2)} mau={mau.buiSang} />
        </Fragment>
      ))}
      <TiemTrai mau={mau} />
      <NhaPhai mau={mau} />
      <Dai y={CHAN_NHA} den={LE} mau={mau.via} />
      <Dai y={CHAN_NHA} den={CHAN_NHA + 10} mau={BONG} />
      {Array.from({length: 9}, (_, i) => (
        <Net key={i} x1={i * 280 - 130} y1={CHAN_NHA + 14} x2={i * 280 - 180} y2={LE - 4} mau={mau.le} day={5} />
      ))}
      <Dai y={LE} den={LE + 26} mau={mau.le} />
      <Dai y={LE + 26} den={DAY} mau={mau.duong} />
      <Dai y={LE + 26} den={LE + 38} mau={BONG} />
      {Array.from({length: 9}, (_, i) => (
        <Duong key={i} d={`M${i * 270 - 180} 1040h150l-8 18h-150Z`} mau={mau.vach} />
      ))}
      <CotDen dem={dem} mau={mau} />
    </>
  );
};
