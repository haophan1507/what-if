// Phòng khám: tường bạc hà, cửa sổ rèm lá và cọc truyền bên trái, tủ thuốc bên phải, mảng tường trên bên trái để trống cho chữ.
// Bố cục rộng: bỏ cửa sổ và đèn, biển chữ thập dời xuống dưới tủ thuốc, thêm hàng ghế chờ ở góc phải; cả mảng tường trái và giữa trống.
// Quầy không vẽ sẵn trong nền, vì nền trôi chậm hơn lớp người khi máy zoom: cảnh tự đặt
// <Quay {...CHO_QUAY} /> ở lớp người, SAU người đứng trong quầy, cùng gio với nền.
import {Fragment} from 'react';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import type {CanhProps} from './dai';
import {bangTheoGio, type Gio} from './gio.ts';
import {DIA_DIEM} from './dia-diem.ts';
import {ChauCayNen, CuaSo, DenTran, OpChan, San, Tuong} from './manh';

// Chỗ đặt quầy trong cảnh.
export const CHO_QUAY = {x: DIA_DIEM['phong-kham'].mau.x, y: 1016};

const SAN = 957;   // mép trên của sàn
const OP = 668;    // mép trên của mảng ốp chân tường

const NGAY = {
  tuong: '#A9E3D8', op: MAU.ngoc, nep: MAU.trang, chanTuong: '#1F9E8E', san: MAU.da, tu: MAU.trang, trongTu: '#D3EFEA', thap: '#1F9E8E',
  quay: MAU.trang, soc: MAU.ngoc, chanQuay: '#B9C9C6', matQuay: MAU.xanhReu, gia: '#C98A5E', thuyTinh: '#E9F5F4', dich: '#8CC7DD',
  thep: '#7C8F9C', thepToi: '#58697A', nap: '#4C6A68', rem: '#F1FAF7', nem: '#F2B05E',
  lo: [MAU.vangDat, MAU.do, MAU.trang, '#5B86A6'], ong: [MAU.do, MAU.vang, '#5B86A6'], hoSo: [MAU.vangDat, MAU.kem, MAU.do],
};
type Mau = typeof NGAY;
const DE: Partial<Record<Gio, Partial<Mau>>> = {
  'hoang-hon': {
    tuong: '#EBC9A6', op: '#5FA893', nep: '#FFEBD3', chanTuong: '#3F7F72', san: '#F3DDC2', tu: '#FFF0DE', trongTu: '#F3DCC0', thap: '#2F8C7C',
    quay: '#FFEFDC', soc: '#5FA893', chanQuay: '#D2B8A2', matQuay: '#8A7A6C', thuyTinh: '#FBEFE2', rem: '#FFE7CB', nem: '#E8954C', dich: '#A3C0BC',
    thep: '#94857F', thepToi: '#6E5F5E', lo: ['#DB9A40', '#B23A3A', '#FFF6EA', '#7A7F9C'], hoSo: ['#DB9A40', '#FFF0D2', '#B23A3A'],
  },
  dem: {
    tuong: '#2F6F72', op: '#23595F', nep: '#5F9C9A', chanTuong: '#18444B', san: '#5E8587', tu: '#C9DAD6', trongTu: '#8FB6B2', thap: '#1F8E82',
    quay: '#B4CBC8', soc: '#239C90', chanQuay: '#86A3A1', matQuay: '#48686A', gia: '#A9745A', thuyTinh: '#C9DEDF', dich: '#6FAFCB',
    thep: '#8FA9B4', thepToi: '#6B8794', nap: '#3B5B60', rem: '#7FA9A8', nem: '#B98A56',
    lo: ['#C29A4C', '#9A3440', '#D5E2E0', '#4C769A'], ong: ['#A8343F', '#E0B848', '#4C769A'], hoSo: ['#B8924A', '#D9D6C4', '#9A3440'],
  },
};
const bang = (gio: Gio): Mau => bangTheoGio(NGAY, gio, DE);

// (x, y): điểm giữa chân quầy, trên mặt sàn. Rộng 900, mặt quầy cao 346.
// Mảnh truoc: che: <Quay {...CHO_QUAY} gio=… />. Quầy; vẽ lại đúng chỗ để che người đứng sau.
export const Quay: React.FC<{x: number; y: number; gio?: Gio}> = ({x, y, gio = 'ngay'}) => {
  const mau = bang(gio);
  return (
    <Nhom x={x} y={y}>
      <Hop x={-440} y={-4} w={880} h={14} mau={BONG} r={7} />
      <Hop x={-424} y={-322} w={848} h={322} mau={mau.quay} />
      <Hop x={-424} y={-212} w={848} h={64} mau={mau.soc} />
      <Hop x={-424} y={-24} w={848} h={24} mau={mau.chanQuay} />
      <Hop x={250} y={-322} w={174} h={322} mau={BONG} />
      <Hop x={-424} y={-322} w={848} h={16} mau={BONG} />
      <Hop x={-450} y={-346} w={900} h={30} mau={mau.matQuay} r={6} />
      <Hop x={-450} y={-346} w={900} h={10} mau={SANG} r={5} />
      {/* Giá ống nghiệm bên trái, bìa hồ sơ bên phải; giữa quầy để trống cho người. */}
      {mau.ong.map((nuoc, i) => (
        <Fragment key={nuoc}>
          <Hop x={-384 + i * 54} y={-466} w={34} h={112} mau={mau.thuyTinh} r={16} />
          <Hop x={-384 + i * 54} y={-420} w={34} h={66} mau={nuoc} r={16} />
          <Hop x={-384 + i * 54} y={-420} w={34} h={20} mau={nuoc} />
          <Hop x={-378 + i * 54} y={-454} w={7} h={86} mau={SANG} r={3} />
        </Fragment>
      ))}
      <Hop x={-404} y={-404} w={182} h={14} mau={mau.gia} r={4} />
      <Hop x={-404} y={-362} w={182} h={18} mau={mau.gia} r={4} />
      <Hop x={-404} y={-404} w={12} h={56} mau={mau.gia} />
      <Hop x={-234} y={-404} w={12} h={56} mau={mau.gia} />
      {mau.hoSo.map((bia, i) => <Hop key={bia} x={[226, 236, 222][i]!} y={-366 - i * 20} w={170} h={20} mau={bia} r={3} />)}
    </Nhom>
  );
};

function TuThuoc({mau}: {mau: Mau}) {
  const lo = [[30, 66, 0], [92, 84, 1], [156, 58, 2], [236, 78, 3], [300, 60, 0], [362, 84, 2]] as const;
  return (
    <Nhom x={1440} y={130}>
      <Hop x={10} y={330} w={410} h={12} mau={BONG} />
      <Hop x={0} y={0} w={430} h={330} mau={mau.tu} r={8} />
      <Hop x={18} y={18} w={394} h={294} mau={mau.trongTu} />
      <Hop x={18} y={18} w={394} h={10} mau={BONG} />
      {[156, 304].map((day, tang) => (
        <Fragment key={day}>
          {lo.map(([x, cao], i) => (
            <Fragment key={x}>
              <Hop x={x + 8} y={day - cao - 14} w={24} h={16} mau={mau.nap} r={3} />
              <Hop x={x} y={day - cao} w={40} h={cao} mau={mau.lo[lo[(i + tang * 2) % lo.length]![2]]!} r={7} />
              <Hop x={x} y={day - cao * 0.62} w={40} h={cao * 0.3} mau={SANG} />
              <Duong d={`M${x + 26} ${day - cao}h7q7 0 7 7v${cao - 14}q0 7 -7 7h-7Z`} mau={BONG} />
            </Fragment>
          ))}
          <Hop x={18} y={day} w={394} h={12} mau={mau.tu} />
        </Fragment>
      ))}
      <Hop x={208} y={10} w={14} h={310} mau={mau.tu} />
      <Duong d="M130 18H196L92 312H26Z" mau={SANG} />
      <Duong d="M330 18H396L292 312H226Z" mau={SANG} />
      {[196, 228].map((x) => <Hop key={x} x={x} y={148} w={6} h={42} mau={mau.thep} r={3} />)}
    </Nhom>
  );
}

// Chữ thập màu ngọc, không dùng chữ thập đỏ vì đó là biểu trưng được bảo hộ. Ban đêm biển phát sáng.
function BienChuThap({mau, gio, x, y, s = 1}: {mau: Mau; gio: Gio; x: number; y: number; s?: number}) {
  return (
    <Nhom x={x} y={y} s={s}>
      {gio === 'dem' ? [140, 112].map((r) => <Oval key={r} x={0} y={0} rx={r} ry={r} mau={SANG} />) : null}
      <Oval x={4} y={8} rx={84} ry={84} mau={BONG} />
      <Oval x={0} y={0} rx={84} ry={84} mau={mau.tu} />
      <Hop x={-18} y={-54} w={36} h={108} mau={mau.thap} r={4} />
      <Hop x={-54} y={-18} w={108} h={36} mau={mau.thap} r={4} />
    </Nhom>
  );
}

function CocTruyen({mau}: {mau: Mau}) {
  return (
    <Nhom x={110} y={985}>
      <Hop x={-74} y={2} w={148} h={12} mau={BONG} r={6} />
      <Net x1={0} y1={-20} x2={0} y2={-620} mau={mau.thep} day={12} />
      <Net x1={-46} y1={-620} x2={46} y2={-620} mau={mau.thep} day={12} />
      <Net x1={-60} y1={0} x2={60} y2={0} mau={mau.thepToi} day={16} />
      <Net x1={0} y1={0} x2={0} y2={-30} mau={mau.thepToi} day={16} />
      <Hop x={8} y={-606} w={76} h={120} mau={mau.thuyTinh} r={14} />
      <Duong d="M8 -560H84V-500Q84 -486 70 -486H22Q8 -486 8 -500Z" mau={mau.dich} />
      <Hop x={16} y={-598} w={10} h={100} mau={SANG} r={5} />
      <Duong d="M46 -486V-380Q46 -330 16 -330" mau={mau.thuyTinh} day={6} />
    </Nhom>
  );
}

// Ba ghế chờ nối liền; (x, y): điểm giữa chân ghế.
function GheCho({mau, x, y}: {mau: Mau; x: number; y: number}) {
  return (
    <Nhom x={x} y={y}>
      <Hop x={-214} y={-4} w={428} h={13} mau={BONG} r={6} />
      {[-150, 150].map((cx) => <Hop key={cx} x={cx - 8} y={-104} w={16} h={104} mau={mau.thepToi} r={4} />)}
      {[-138, 0, 138].map((gx) => (
        <Fragment key={gx}>
          <Hop x={gx - 60} y={-250} w={120} h={122} mau={mau.nem} r={14} />
          <Hop x={gx - 60} y={-250} w={120} h={14} mau={SANG} r={7} />
          <Hop x={gx - 64} y={-134} w={128} h={28} mau={mau.nem} r={10} />
          <Hop x={gx - 64} y={-120} w={128} h={14} mau={BONG} r={7} />
        </Fragment>
      ))}
      <Hop x={-204} y={-108} w={408} h={12} mau={mau.thep} r={5} />
    </Nhom>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010.
export const PhongKham: React.FC<CanhProps> = ({gio = 'ngay', boCuc = 'thuong'}) => {
  const mau = bang(gio);
  const rong = boCuc === 'rong';
  return (
    <>
      <Tuong den={SAN} mau={mau.tuong} />
      {rong ? null : <CuaSo x={250} y={384} w={440} h={236} gio={gio} kieu="rem-la" ngoai="cay" khung={mau.tu} rem={mau.rem} />}
      <OpChan tu={OP} den={SAN} mau={mau.op} nep={mau.nep} chan={mau.chanTuong} />
      <San tu={SAN} mau={mau.san} kieu="be-tong" />
      <TuThuoc mau={mau} />
      {rong ? (
        <>
          <BienChuThap mau={mau} gio={gio} x={1655} y={566} s={0.72} />
          <GheCho mau={mau} x={1590} y={985} />
          <ChauCayNen x={1866} y={990} gio={gio} s={0.72} />
        </>
      ) : (
        <>
          <BienChuThap mau={mau} gio={gio} x={900} y={230} />
          <DenTran x={1212} gio={gio} dai={120} mau={mau.tu} san={670} />
        </>
      )}
      <CocTruyen mau={mau} />
    </>
  );
};
