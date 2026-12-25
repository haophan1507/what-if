// Phòng ngủ: cửa sổ rèm vàng và tủ đầu giường bên phải, mảng tường trái để trống cho chữ.
// Giường không vẽ sẵn trong nền, vì nền trôi chậm hơn lớp người khi máy zoom. Cảnh đặt ở lớp người,
// theo thứ tự <GiuongSau {...GIUONG} />, người, <Chan {...GIUONG} />, cả ba cùng gio với nền.
// Bố cục rong: giường vẽ sẵn, dồn sang mép phải và không cho người nằm; tường trái và giữa trống, không dùng mảnh che.
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import type {CanhProps} from './dai';
import {DIA_DIEM} from './dia-diem.ts';
import {bangTheoGio, type Gio} from './gio.ts';
import {CuaSo, OpChan, San, Tuong} from './manh';

// Chỗ đặt giường trong cảnh.
export const GIUONG = {x: DIA_DIEM['phong-ngu'].mau.x, y: 1016};

const NGAY = {
  tuong: MAU.troi, op: '#84BFC4', nep: '#B9DFE0', chanTuong: '#6CA6AD', san: '#DDBB92', vanSan: '#D0AC82',
  tham: '#F3E6D0', vienTham: '#F2A98F', rem: '#F2C879', chup: MAU.kem, chanDen: '#EDE5D1', num: MAU.vang,
  go: '#A8714E', goSang: '#BF8862', chan: MAU.ngoc, vai: MAU.trang, goi: MAU.kem, nepGoi: MAU.trang,
};
const DE: Partial<Record<Gio, Partial<typeof NGAY>>> = {
  'hoang-hon': {tuong: '#E6B9A8', op: '#CF9A90', nep: '#F3D0BC', chanTuong: '#B27C78', san: '#C98F6A', vanSan: '#BC815D',
    tham: '#F4D9BC', vienTham: '#D9776A', rem: '#F0AE5C', chup: '#FFE39A', num: '#FFD070', chan: '#3FA79A', vai: '#FFEBD8', goi: '#FBDDBE', nepGoi: '#FFF3E2',
    chanDen: '#F3DFC0', go: '#9A6248', goSang: '#B37A59'},
  dem: {tuong: '#35477A', op: '#2C3C69', nep: '#43568C', chanTuong: '#222F55', san: '#4C5C8C', vanSan: '#435280',
    tham: '#6C7AAC', vienTham: '#8A6A94', rem: '#B98A4A', chup: MAU.vang, chanDen: '#C9CDE4', num: MAU.vang,
    go: '#7A5668', goSang: '#8F687A', chan: '#239C99', vai: '#C3CCE6', goi: '#AEB9DB', nepGoi: '#C3CCE6'},
};

type MonProps = {x: number; y: number; gio?: Gio};

// (x, y) của GiuongSau và Chan: điểm giữa mép dưới giường, trên mặt sàn.
// Đầu giường và gối, vẽ TRƯỚC người (nằm sau lưng người).
// Mảnh sau: sauNguoi: <GiuongSau {...GIUONG} gio=… />. Đầu giường và gối, luôn đi cùng Chan.
export const GiuongSau: React.FC<MonProps> = ({x, y, gio = 'ngay'}) => {
  const mau = bangTheoGio(NGAY, gio, DE);
  return (
    <Nhom x={x} y={y}>
      <Hop x={-404} y={-560} w={808} h={530} mau={mau.go} r={64} />
      <Hop x={-376} y={-532} w={752} h={480} mau={mau.goSang} r={44} />
      {[-1, 1].map((ben) => (
        <Nhom key={ben} x={ben * 180} y={-400}>
          <Hop x={-160} y={-76} w={320} h={150} mau={mau.goi} r={52} />
          <Duong d="M-120 -34Q-60 -50 0 -46" mau={mau.nepGoi} day={12} />
        </Nhom>
      ))}
    </Nhom>
  );
};

// Chăn và thành giường, vẽ SAU người để che thân dưới. Rộng 840, cao 366.
// Mảnh truoc: che: <Chan {...GIUONG} gio=… />. Chăn và thành giường, che thân dưới.
export const Chan: React.FC<MonProps> = ({x, y, gio = 'ngay'}) => {
  const mau = bangTheoGio(NGAY, gio, DE);
  return (
    <Nhom x={x} y={y}>
      <Hop x={-420} y={-4} w={840} h={14} mau={BONG} r={7} />
      {/* Thành giường xuống sát sàn để che hết giày của người phía sau. */}
      <Hop x={-408} y={-92} w={816} h={92} mau={mau.go} />
      <Hop x={-408} y={-48} w={816} h={12} mau={BONG} />
      <Duong d="M-420 -290Q-420 -340 -370 -340H370Q420 -340 420 -290V-66Q420 -48 402 -48H-402Q-420 -48 -420 -66Z" mau={mau.chan} />
      <Duong d="M300 -340H370Q420 -340 420 -290V-66Q420 -48 402 -48H322Z" mau={BONG} />
      <Duong d="M-250 -226Q-268 -160 -254 -104" mau={SANG} day={14} />
      <Duong d="M-40 -200Q-30 -150 -44 -112" mau={SANG} day={14} />
      <Duong d="M170 -226Q152 -168 166 -120" mau={SANG} day={14} />
      <Hop x={-426} y={-366} w={852} h={84} mau={mau.vai} r={34} />
      <Duong d="M-426 -316Q-426 -282 -392 -282H392Q426 -282 426 -316Q426 -302 392 -302H-392Q-426 -302 -426 -316Z" mau={BONG} />
    </Nhom>
  );
};

// Tủ hai ngăn và đèn ngủ. x: giữa tủ. Đêm đèn có quầng và vũng sáng trên mặt tủ, hoàng hôn chỉ một quầng nhỏ.
function TuDauGiuong({x, gio, mau}: {x: number; gio: Gio; mau: typeof NGAY}) {
  return (
    <Nhom x={x} y={990}>
      {gio === 'dem' ? <Oval x={0} y={-312} rx={180} ry={180} mau={SANG} /> : null}
      {gio === 'ngay' ? null : <Oval x={0} y={-312} rx={118} ry={118} mau={SANG} />}
      <Hop x={-104} y={-4} w={208} h={12} mau={BONG} r={6} />
      <Hop x={-96} y={-200} w={192} h={200} mau={mau.go} r={6} />
      <Hop x={-80} y={-172} w={160} h={68} mau={mau.goSang} r={4} />
      <Hop x={-80} y={-90} w={160} h={68} mau={mau.goSang} r={4} />
      {[-138, -56].map((y) => <Oval key={y} x={0} y={y} rx={9} ry={9} mau={mau.num} />)}
      <Hop x={-110} y={-216} w={220} h={22} mau={mau.goSang} r={5} />
      <Hop x={-96} y={-194} w={192} h={8} mau={BONG} />
      {gio === 'dem' ? <Duong d="M-66 -264H66L104 -216H-104Z" mau={SANG} /> : null}
      <Hop x={-7} y={-272} w={14} h={50} mau={mau.chanDen} />
      <Hop x={-38} y={-228} w={76} h={12} mau={mau.chanDen} r={5} />
      <Duong d="M-40 -366H40L66 -264H-66Z" mau={mau.chup} />
      <Duong d="M14 -366H40L66 -264H22Z" mau={BONG} />
    </Nhom>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010; đứng sau giường thì 1000.
export const PhongNgu: React.FC<CanhProps> = ({gio = 'ngay', boCuc = 'thuong'}) => {
  const mau = bangTheoGio(NGAY, gio, DE);
  const rong = boCuc === 'rong';
  const xGiuong = rong ? 1840 : GIUONG.x;
  return (
    <>
      <Tuong den={957} mau={mau.tuong} />
      <OpChan tu={718} den={957} mau={mau.op} nep={mau.nep} chan={mau.chanTuong} />
      <San tu={957} mau={mau.san} kieu="go" van={mau.vanSan} />
      <Oval x={xGiuong} y={1026} rx={580} ry={40} mau={mau.vienTham} />
      <Oval x={xGiuong} y={1026} rx={556} ry={31} mau={mau.tham} />
      <CuaSo x={rong ? 1540 : 1485} y={rong ? 100 : 150} w={rong ? 300 : 330} h={rong ? 380 : 400} gio={gio} kieu="rem-vai" ngoai="cay" rem={mau.rem} />
      <TuDauGiuong x={rong ? 1356 : 1700} gio={gio} mau={mau} />
      {rong ? (
        <Nhom x={xGiuong} y={1016} s={0.86}>
          <GiuongSau x={0} y={0} gio={gio} />
          <Chan x={0} y={0} gio={gio} />
        </Nhom>
      ) : null}
    </>
  );
};
