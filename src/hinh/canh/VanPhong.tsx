// Văn phòng: tường vàng đất, cửa sổ lớn có rèm lá bên phải, dãy vách ngăn thấp có màn hình phía sau.
// Mảng tường trái để trống cho chữ. Bàn làm không vẽ sẵn: cảnh tự đặt <BanLam /> ở lớp người, SAU người ngồi bàn.
// Bố cục rong: cửa sổ hẹp lại, cùng chậu cây và màn hình dồn sang phải; tường trái và giữa trống, không dùng mảnh che.
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {Dai, PHAI, TRAI, type CanhProps} from './dai';
import {bangTheoGio, type Gio} from './gio.ts';
import {ChauCayNen, CuaSo, OpChan, San, Tuong} from './manh';

const VACH = 700;          // mép trên dãy vách ngăn
const O_VACH = 460;        // bề rộng một tấm vách

const NGAY = {
  tuong: MAU.vangDat, vach: '#C89D8A', nepVach: '#DFA992', oVach: '#BD9180', chanTuong: '#A97160', san: '#875651', vanSan: '#936360',
  sang: '#83B7CE', man: '#343149', manSang: '#454764', nhan: '#525978',
  ban: '#C9825A', oBan: '#B8724D', matBan: '#E6AF8E', giay: MAU.trang, giay2: '#E6E5DE', bia: MAU.ngoc,
};
const DE: Partial<Record<Gio, Partial<typeof NGAY>>> = {
  'hoang-hon': {tuong: '#E39A55', vach: '#B97F70', nepVach: '#D99A80', oVach: '#AB7265', chanTuong: '#8F5850', san: '#6F4244', vanSan: '#7D4F4E',
    sang: '#F3C6A0', man: '#3A2C40', manSang: '#54405A', nhan: '#6B5570', ban: '#B96D4C', oBan: '#A65E42', matBan: '#E59E78', giay: '#FFEBD8', giay2: '#EBCFB4', bia: '#3FA79A'},
  dem: {tuong: '#6F5568', vach: '#5D5070', nepVach: '#7C6A88', oVach: '#514564', chanTuong: '#3E3552', san: '#352E4E', vanSan: '#433B60',
    sang: '#BFE6EA', man: '#262343', manSang: '#4B4C74', nhan: '#6A70A0',
    ban: '#96604A', oBan: '#87533F', matBan: '#B98570', giay: '#D3D7EA', giay2: '#B4B9D6', bia: '#239C99'},
};
type Mau = typeof NGAY;

// (x, y): điểm giữa chân bàn, trên mặt sàn. Rộng 820, mặt bàn cao 336.
// Mảnh truoc: che: <BanLam x={…} y={1016} gio=… />. Bàn làm việc; bối cảnh không vẽ sẵn.
export const BanLam: React.FC<{x: number; y: number; gio?: Gio}> = ({x, y, gio = 'ngay'}) => {
  const mau = bangTheoGio(NGAY, gio, DE);
  return (
    <Nhom x={x} y={y}>
      <Hop x={-400} y={-4} w={800} h={14} mau={BONG} r={7} />
      <Hop x={-384} y={-312} w={768} h={312} mau={mau.ban} />
      <Hop x={-350} y={-268} w={700} h={226} mau={mau.oBan} r={8} />
      <Hop x={-384} y={-312} w={768} h={18} mau={BONG} />
      <Hop x={-410} y={-336} w={820} h={28} mau={mau.matBan} r={6} />
      {/* Màn hình quay lưng về người xem, đặt lệch trái để không che ngực người ngồi. */}
      <Hop x={-326} y={-352} w={132} h={16} mau={mau.manSang} r={6} />
      <Hop x={-276} y={-400} w={32} h={54} mau={mau.manSang} />
      <Hop x={-380} y={-556} w={240} h={170} mau={mau.man} r={14} />
      <Duong d="M-380 -418V-400Q-380 -386 -366 -386H-154Q-140 -386 -140 -400V-418Z" mau={mau.manSang} />
      <Oval x={-260} y={-480} rx={15} ry={15} mau={mau.nhan} />
      <Hop x={176} y={-356} w={150} h={20} mau={mau.giay} r={3} />
      <Hop x={184} y={-374} w={150} h={18} mau={mau.giay2} r={3} />
      <Hop x={172} y={-392} w={150} h={18} mau={mau.bia} r={3} />
    </Nhom>
  );
};

// Màn hình của dãy bàn sau, nhô lên khỏi vách ngăn. Đêm màn hình hắt quầng sáng lên tường.
function ManHinh({x, gio, mau}: {x: number; gio: Gio; mau: Mau}) {
  return (
    <Nhom x={x} y={VACH}>
      {gio === 'dem' ? <Oval x={0} y={-80} rx={150} ry={112} mau={SANG} /> : null}
      <Hop x={-14} y={-40} w={28} h={50} mau={mau.man} />
      <Hop x={-92} y={-136} w={184} h={112} mau={mau.man} r={10} />
      <Hop x={-80} y={-124} w={160} h={88} mau={mau.sang} r={3} />
      <Duong d="M20 -124H80V-36H-16Z" mau={SANG} />
    </Nhom>
  );
}

function VachNgan({mau}: {mau: Mau}) {
  return (
    <>
      <OpChan tu={VACH} den={957} mau={mau.vach} chan={mau.chanTuong} />
      <Dai y={VACH} den={VACH + 22} mau={mau.nepVach} />
      <Dai y={VACH + 22} den={VACH + 32} mau={mau.chanTuong} />
      {Array.from({length: Math.floor((PHAI - TRAI) / O_VACH)}, (_, i) => (
        <Hop key={i} x={TRAI + 20 + i * O_VACH} y={VACH + 54} w={O_VACH - 40} h={174} mau={mau.oVach} r={9} />
      ))}
    </>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010; đứng sau bàn thì 1000.
export const VanPhong: React.FC<CanhProps> = ({gio = 'ngay', boCuc = 'thuong'}) => {
  const mau = bangTheoGio(NGAY, gio, DE);
  const rong = boCuc === 'rong';
  return (
    <>
      <Tuong den={957} mau={mau.tuong} />
      {(rong ? [1450] : [430, 890, 1350, 1810]).map((x) => <ManHinh key={x} x={x} gio={gio} mau={mau} />)}
      <CuaSo x={rong ? 1370 : 1090} y={76} w={rong ? 480 : 740} h={430} gio={gio} kieu="rem-la" ngoai="nha" />
      <VachNgan mau={mau} />
      <San tu={957} mau={mau.san} kieu="tham" van={mau.vanSan} />
      <ChauCayNen x={rong ? 1770 : 120} y={985} gio={gio} />
    </>
  );
};
