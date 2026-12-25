// Phòng ngủ: giường nhìn từ cuối giường, cửa sổ bên phải, mảng tường trái để trống cho chữ.
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {Dai, DAY, DINH, type CanhProps} from './dai';

// Chỗ đặt chăn trong cảnh; đặt <Chan {...GIUONG} /> ở lớp trước để che thân dưới người trên giường.
export const GIUONG = {x: 1080, y: 1016};

const GO = '#A8714E';
const GO_SANG = '#BF8862';

const BANG = {
  ngay: {tuong: MAU.troi, op: '#84BFC4', nep: '#B9DFE0', chanTuong: '#6CA6AD', san: '#DDBB92',
    troi: '#D9F0F1', rem: '#F2C879', chup: MAU.kem},
  dem: {tuong: '#35477A', op: '#2C3C69', nep: '#43568C', chanTuong: '#222F55', san: '#4C5C8C',
    troi: '#171B45', rem: '#B98A4A', chup: MAU.vang},
};

// (x, y): điểm giữa mép dưới giường, trên mặt sàn. Rộng 840, cao 366.
export const Chan: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Nhom x={x} y={y}>
    <Hop x={-420} y={-4} w={840} h={14} mau={BONG} r={7} />
    {/* Thành giường xuống sát sàn để che hết giày của người phía sau. */}
    <Hop x={-408} y={-92} w={816} h={92} mau={GO} />
    <Hop x={-408} y={-48} w={816} h={12} mau={BONG} />
    <Duong d="M-420 -290Q-420 -340 -370 -340H370Q420 -340 420 -290V-66Q420 -48 402 -48H-402Q-420 -48 -420 -66Z" mau={MAU.ngoc} />
    <Duong d="M300 -340H370Q420 -340 420 -290V-66Q420 -48 402 -48H322Z" mau={BONG} />
    <Duong d="M-250 -226Q-268 -160 -254 -104" mau={SANG} day={14} />
    <Duong d="M-40 -200Q-30 -150 -44 -112" mau={SANG} day={14} />
    <Duong d="M170 -226Q152 -168 166 -120" mau={SANG} day={14} />
    <Hop x={-426} y={-366} w={852} h={84} mau={MAU.trang} r={34} />
    <Duong d="M-426 -316Q-426 -282 -392 -282H392Q426 -282 426 -316Q426 -302 392 -302H-392Q-426 -302 -426 -316Z" mau={BONG} />
  </Nhom>
);

function CuaSo({dem, mau}: {dem: boolean; mau: typeof BANG.ngay}) {
  return (
    <Nhom x={1690} y={150}>
      <Hop x={-150} y={0} w={300} h={400} mau={MAU.trang} r={6} />
      <Hop x={-132} y={18} w={264} h={364} mau={mau.troi} />
      {dem ? (
        <>
          <Oval x={54} y={98} rx={42} ry={42} mau="#FFF0BC" />
          <Oval x={40} y={86} rx={10} ry={10} mau={BONG} />
          <Oval x={66} y={112} rx={7} ry={7} mau={BONG} />
          {[[-66, 76], [-40, 150], [62, 250]].map(([x, y]) => <Oval key={x} x={x!} y={y!} rx={5} ry={5} mau={MAU.trang} />)}
        </>
      ) : <Duong d="M30 18H132V382H-60Z" mau="#C3E5E8" />}
      <Hop x={-8} y={10} w={16} h={380} mau={MAU.trang} />
      <Hop x={-140} y={192} w={280} h={14} mau={MAU.trang} />
      <Hop x={-172} y={396} w={344} h={24} mau={MAU.trang} r={4} />
      <Hop x={-160} y={420} w={320} h={12} mau={BONG} />
      {[-1, 1].map((ben) => (
        <Nhom key={ben} x={0} y={0} latX={ben === 1}>
          <Duong d="M-206 -26H-70Q-76 150 -148 236Q-128 330 -130 446H-206Z" mau={mau.rem} />
          <Duong d="M-206 -26H-160Q-164 150 -178 236Q-166 330 -168 446H-206Z" mau={BONG} />
        </Nhom>
      ))}
      <Net x1={-226} y1={-32} x2={226} y2={-32} mau={GO} day={16} />
    </Nhom>
  );
}

function TuDauGiuong({chup}: {chup: string}) {
  return (
    <Nhom x={1700} y={990}>
      <Hop x={-104} y={-4} w={208} h={12} mau={BONG} r={6} />
      <Hop x={-96} y={-200} w={192} h={200} mau={GO} r={6} />
      <Hop x={-80} y={-172} w={160} h={68} mau={GO_SANG} r={4} />
      <Hop x={-80} y={-90} w={160} h={68} mau={GO_SANG} r={4} />
      {[-138, -56].map((y) => <Oval key={y} x={0} y={y} rx={9} ry={9} mau={MAU.vang} />)}
      <Hop x={-110} y={-216} w={220} h={22} mau={GO_SANG} r={5} />
      <Hop x={-7} y={-272} w={14} h={50} mau="#EDE5D1" />
      <Hop x={-38} y={-228} w={76} h={12} mau="#EDE5D1" r={5} />
      <Duong d="M-40 -366H40L66 -264H-66Z" mau={chup} />
      <Duong d="M14 -366H40L66 -264H22Z" mau={BONG} />
    </Nhom>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010.
export const PhongNgu: React.FC<CanhProps> = ({gio = 'ngay'}) => {
  const mau = BANG[gio];
  const {x, y} = GIUONG;
  return (
    <>
      <Dai y={DINH} den={957} mau={mau.tuong} />
      <Dai y={730} den={957} mau={mau.op} />
      <Dai y={718} den={732} mau={mau.nep} />
      <Dai y={941} den={957} mau={mau.chanTuong} />
      <Dai y={957} den={DAY} mau={mau.san} />
      <CuaSo dem={gio === 'dem'} mau={mau} />
      <TuDauGiuong chup={mau.chup} />
      <Hop x={x - 404} y={y - 560} w={808} h={530} mau={GO} r={64} />
      <Hop x={x - 376} y={y - 532} w={752} h={480} mau={GO_SANG} r={44} />
      {[-1, 1].map((ben) => (
        <Nhom key={ben} x={x + ben * 180} y={y - 400}>
          <Hop x={-160} y={-76} w={320} h={150} mau={MAU.kem} r={52} />
          <Duong d="M-120 -34Q-60 -50 0 -46" mau={MAU.trang} day={12} />
        </Nhom>
      ))}
      <Chan x={x} y={y} />
    </>
  );
};
