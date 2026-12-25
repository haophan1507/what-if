// Văn phòng: tường vàng đất, cửa sổ lớn bên phải, dãy vách ngăn thấp phía sau.
// Mảng tường trái để trống cho chữ. Bàn làm không vẽ sẵn: cảnh tự đặt <BanLam /> ở lớp người, SAU người ngồi bàn.
import {Fragment} from 'react';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {Dai, DAY, DINH, PHAI, TRAI, gioCu, type CanhProps} from './dai';
import type {Gio} from './gio.ts';
import {LA, LA_SANG} from './Pho';

const VACH = 700;          // mép trên dãy vách ngăn
const MAN_HINH = '#343149';

const BANG = {
  ngay: {tuong: MAU.vangDat, vach: '#C89D8A', nepVach: '#DFA992', oVach: '#BD9180', chanTuong: '#A97160', san: '#875651',
    kinh: MAU.troi, nha: '#7DB9C6', o: '#A9D8DC', khung: MAU.trang, sang: '#83B7CE',
    ban: '#C9825A', oBan: '#B8724D', matBan: '#E6AF8E'},
  dem: {tuong: '#8C6A3F', vach: '#7E5E5A', nepVach: '#96736B', oVach: '#73544F', chanTuong: '#5E423F', san: '#4E3438',
    kinh: '#1D2250', nha: '#343C74', o: MAU.vang, khung: '#D8D2C4', sang: '#BFE6EA',
    ban: '#96604A', oBan: '#87533F', matBan: '#B98570'},
};

// (x, y): điểm giữa chân bàn, trên mặt sàn. Rộng 820, mặt bàn cao 336.
// Mảnh truoc: che: <BanLam x={…} y={1016} gio=… />. Bàn làm việc; bối cảnh không vẽ sẵn.
export const BanLam: React.FC<{x: number; y: number; gio?: Gio}> = ({x, y, gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
  return (
    <Nhom x={x} y={y}>
      <Hop x={-400} y={-4} w={800} h={14} mau={BONG} r={7} />
      <Hop x={-384} y={-312} w={768} h={312} mau={mau.ban} />
      <Hop x={-350} y={-268} w={700} h={226} mau={mau.oBan} r={8} />
      <Hop x={-384} y={-312} w={768} h={18} mau={BONG} />
      <Hop x={-410} y={-336} w={820} h={28} mau={mau.matBan} r={6} />
      {/* Màn hình quay lưng về người xem, đặt lệch trái để không che ngực người ngồi. */}
      <Hop x={-326} y={-352} w={132} h={16} mau="#454764" r={6} />
      <Hop x={-276} y={-400} w={32} h={54} mau="#454764" />
      <Hop x={-380} y={-556} w={240} h={170} mau={MAN_HINH} r={14} />
      <Duong d="M-380 -418V-400Q-380 -386 -366 -386H-154Q-140 -386 -140 -400V-418Z" mau="#454764" />
      <Oval x={-260} y={-480} rx={15} ry={15} mau="#525978" />
      <Hop x={176} y={-356} w={150} h={20} mau={MAU.trang} r={3} />
      <Hop x={184} y={-374} w={150} h={18} mau="#E6E5DE" r={3} />
      <Hop x={172} y={-392} w={150} h={18} mau={MAU.ngoc} r={3} />
    </Nhom>
  );
};

function CuaSo({dem, mau}: {dem: boolean; mau: typeof BANG.ngay}) {
  const nha = [[20, 190, 120], [140, 110, 110], [250, 230, 100], [380, 150, 130], [510, 80, 110], [620, 210, 100]] as const;
  return (
    <Nhom x={1090} y={76}>
      <Hop x={0} y={0} w={740} h={430} mau={mau.khung} r={6} />
      <Hop x={20} y={20} w={700} h={390} mau={mau.kinh} />
      {nha.map(([x, y, w], i) => (
        <Fragment key={x}>
          <Hop x={x} y={y} w={w} h={410 - y} mau={mau.nha} />
          {[0, 1, 2, 3].map((k) => (
            // Ban đêm chỉ vài ô còn sáng đèn.
            !dem || (i * 3 + k * 5) % 4 === 0
              ? <Hop key={k} x={x + w / 2 + (k % 2 ? 8 : -32)} y={y + 34 + Math.floor(k / 2) * 56} w={24} h={34} mau={mau.o} />
              : null
          ))}
        </Fragment>
      ))}
      {[240, 484].map((x) => <Hop key={x} x={x} y={10} w={16} h={410} mau={mau.khung} />)}
      {[0, 1, 2].map((i) => (
        <Fragment key={i}>
          <Hop x={20} y={18 + i * 26} w={700} h={26} mau={mau.khung} />
          <Hop x={20} y={38 + i * 26} w={700} h={6} mau={BONG} />
        </Fragment>
      ))}
      <Hop x={-22} y={424} w={784} h={24} mau={mau.khung} r={4} />
      <Hop x={-8} y={448} w={756} h={12} mau={BONG} />
    </Nhom>
  );
}

function ChauCay() {
  return (
    <Nhom x={120} y={985}>
      <Hop x={-74} y={-4} w={148} h={12} mau={BONG} r={6} />
      {([[-0.62, 0.86], [0.62, 0.86], [-0.28, 1.05], [0.3, 1.02], [0, 1.2]] as const).map(([xoay, s], i) => (
        <Nhom key={xoay} x={0} y={-130} xoay={xoay} s={s}>
          <Duong d="M0 0Q-70 -120 0 -270Q70 -120 0 0Z" mau={i % 2 ? LA_SANG : LA} />
        </Nhom>
      ))}
      <Duong d="M-72 -150H72L54 0H-54Z" mau={MAU.da} />
      <Duong d="M26 -150H72L54 0H20Z" mau={BONG} />
      <Hop x={-80} y={-164} w={160} h={26} mau={MAU.trang} r={5} />
    </Nhom>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010.
export const VanPhong: React.FC<CanhProps> = ({gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
  return (
    <>
      <Dai y={DINH} den={957} mau={mau.tuong} />
      <CuaSo dem={gio === 'dem'} mau={mau} />
      {/* Màn hình của dãy bàn sau, nhô lên khỏi vách ngăn. */}
      {[430, 890, 1350, 1810].map((x) => (
        <Fragment key={x}>
          <Hop x={x - 14} y={VACH - 40} w={28} h={50} mau={MAN_HINH} />
          <Hop x={x - 92} y={VACH - 136} w={184} h={112} mau={MAN_HINH} r={10} />
          <Hop x={x - 80} y={VACH - 124} w={160} h={88} mau={mau.sang} r={3} />
          <Duong d={`M${x + 20} ${VACH - 124}H${x + 80}V${VACH - 36}H${x - 16}Z`} mau={SANG} />
        </Fragment>
      ))}
      <Dai y={VACH} den={957} mau={mau.vach} />
      <Dai y={VACH} den={VACH + 22} mau={mau.nepVach} />
      <Dai y={VACH + 22} den={VACH + 32} mau={mau.chanTuong} />
      {Array.from({length: Math.floor((PHAI - TRAI) / 460)}, (_, i) => (
        <Hop key={i} x={TRAI + 20 + i * 460} y={VACH + 54} w={420} h={174} mau={mau.oVach} r={9} />
      ))}
      <Dai y={945} den={957} mau={mau.chanTuong} />
      <Dai y={957} den={DAY} mau={mau.san} />
      <ChauCay />
    </>
  );
};
