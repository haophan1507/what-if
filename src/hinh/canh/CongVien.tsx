// Công viên: trời rộng, hàng cây xa, bãi cỏ có bụi hoa, một cột đèn, lối đi lát sáng màu ở tiền cảnh.
// Khoảng trời giữa để trống cho chữ. Ghế đá và cây gần là đạo cụ (ghe-da, cay), bối cảnh không vẽ sẵn.
import {Fragment} from 'react';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {Dai, DAY, DINH, PHAI, TRAI, gioCu, type CanhProps} from './dai';
import {LA, LA_SANG} from './Pho';

const CO = 600;       // mép trên bãi cỏ
const LOI = 930;      // mép trên lối đi

const BANG = {
  ngay: {troi: MAU.troi, may: MAU.trang, xa: '#7FB8A4', xa2: '#6BA892', co: MAU.co, coDam: '#B4CC5A', loi: '#EFE3C0', mepLoi: '#D9C99A',
    bui: LA, buiSang: LA_SANG, hoa: [MAU.doTuoi, MAU.vang, MAU.trang], cot: MAU.thep, den: '#DFEDF2', ho: '#7FC4CC'},
  dem: {troi: '#20265A', may: '#2E3670', xa: '#24405A', xa2: '#1D3550', co: '#3F6A55', coDam: '#365E4C', loi: '#7F86AE', mepLoi: '#666D98',
    bui: '#24514F', buiSang: '#2E655C', hoa: ['#8A3A5A', '#B99A3E', '#A9A6C4'], cot: '#3A3B52', den: MAU.vang, ho: '#2F4A80'},
};
type Mau = typeof BANG.ngay;

function HangCayXa({mau}: {mau: Mau}) {
  const n = Math.ceil((PHAI - TRAI) / 150);
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const r = 84 + ((i * 5) % 4) * 14;
        return <Oval key={i} x={TRAI + 60 + i * 150} y={CO - 28 - ((i * 3) % 3) * 10} rx={r} ry={r * 0.86} mau={i % 2 ? mau.xa : mau.xa2} />;
      })}
    </>
  );
}

function BuiHoa({x, y, mau, k}: {x: number; y: number; mau: Mau; k: number}) {
  return (
    <Nhom x={x} y={y}>
      <Oval x={0} y={4} rx={120} ry={12} mau={BONG} />
      <Oval x={-56} y={-34} rx={64} ry={48} mau={mau.bui} />
      <Oval x={52} y={-38} rx={72} ry={52} mau={mau.bui} />
      <Oval x={0} y={-56} rx={66} ry={54} mau={mau.buiSang} />
      {[[-70, -48], [-16, -82], [40, -60], [84, -36], [10, -34]].map(([hx, hy], i) => (
        <Oval key={i} x={hx!} y={hy!} rx={9} ry={9} mau={mau.hoa[(i + k) % 3]!} />
      ))}
    </Nhom>
  );
}

function CotDen({mau, dem}: {mau: Mau; dem: boolean}) {
  return (
    <Nhom x={1560} y={LOI - 20}>
      {dem ? <Duong d="M-60 -470L-250 110H250L60 -470Z" mau={SANG} /> : null}
      <Oval x={0} y={0} rx={46} ry={9} mau={BONG} />
      <Hop x={-22} y={-16} w={44} h={16} mau={mau.cot} r={5} />
      <Hop x={-7} y={-440} w={14} h={430} mau={mau.cot} />
      <Hop x={-40} y={-452} w={80} h={14} mau={mau.cot} r={7} />
      <Oval x={0} y={-492} rx={38} ry={42} mau={mau.den} />
      <Hop x={-30} y={-540} w={60} h={14} mau={mau.cot} r={7} />
    </Nhom>
  );
}

// Lối đi chỗ chân đứng: y = 1010. Chữ: trời giữa, x 420–1420, y 40–440.
export const CongVien: React.FC<CanhProps> = ({gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
  const dem = gio === 'dem';
  return (
    <>
      <Dai y={DINH} den={CO} mau={mau.troi} />
      {dem ? (
        <>
          <Oval x={1640} y={150} rx={56} ry={56} mau={MAU.kem} />
          <Oval x={1622} y={136} rx={12} ry={12} mau={BONG} />
          <Oval x={1660} y={170} rx={8} ry={8} mau={BONG} />
          {[[120, 90], [330, 210], [560, 70], [1180, 120], [1420, 260], [1820, 330], [240, 380], [900, 40]].map(([x, y]) => (
            <Oval key={x} x={x!} y={y!} rx={5} ry={5} mau={MAU.trang} />
          ))}
        </>
      ) : (
        <>
          <Oval x={1640} y={150} rx={64} ry={64} mau={MAU.vang} />
          {[[160, 150, 1], [1240, 300, 0.8], [-40, 380, 0.7]].map(([x, y, s]) => (
            <Nhom key={x} x={x!} y={y!} s={s}>
              <Hop x={0} y={0} w={280} h={64} mau={mau.may} r={32} />
              <Hop x={70} y={-44} w={130} h={80} mau={mau.may} r={40} />
            </Nhom>
          ))}
        </>
      )}
      <HangCayXa mau={mau} />
      <Dai y={CO} den={LOI} mau={mau.co} />
      {/* Hồ nhỏ phía xa và vài vệt cỏ đậm cho bãi cỏ đỡ phẳng. */}
      <Oval x={520} y={CO + 96} rx={300} ry={40} mau={mau.ho} />
      <Oval x={470} y={CO + 88} rx={120} ry={8} mau={SANG} />
      {[[1100, 700, 260], [1640, 780, 200], [140, 800, 240], [860, 850, 300]].map(([x, y, w]) => (
        <Hop key={x} x={x!} y={y!} w={w!} h={14} mau={mau.coDam} r={7} />
      ))}
      <BuiHoa x={250} y={LOI - 26} mau={mau} k={0} />
      <BuiHoa x={1820} y={LOI - 26} mau={mau} k={1} />
      <CotDen mau={mau} dem={dem} />
      <Dai y={LOI} den={DAY} mau={mau.loi} />
      <Dai y={LOI} den={LOI + 14} mau={mau.mepLoi} />
      {Array.from({length: Math.ceil((PHAI - TRAI) / 320)}, (_, i) => (
        <Fragment key={i}>
          <Hop x={TRAI + 40 + i * 320} y={1050} w={150} h={8} mau={mau.mepLoi} r={4} />
          <Hop x={TRAI + 200 + i * 320} y={980} w={90} h={8} mau={mau.mepLoi} r={4} />
        </Fragment>
      ))}
    </>
  );
};
