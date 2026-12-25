// Phòng khám: tường bạc hà, tủ thuốc bên phải, mảng tường trái để trống cho chữ.
// Quầy không vẽ sẵn trong nền, vì nền trôi chậm hơn lớp người khi máy zoom: cảnh tự đặt
// <Quay {...CHO_QUAY} /> ở lớp người, SAU người đứng trong quầy, cùng gio với nền.
import {Fragment} from 'react';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {Dai, DAY, DINH, gioCu, type CanhProps} from './dai';
import type {Gio} from './gio.ts';
import {DIA_DIEM} from './dia-diem.ts';

// Chỗ đặt quầy trong cảnh.
export const CHO_QUAY = {x: DIA_DIEM['phong-kham'].mau.x, y: 1016};

const NGOC_DAM = '#1F9E8E';

const BANG = {
  ngay: {tuong: '#A9E3D8', op: MAU.ngoc, nep: MAU.trang, chanTuong: NGOC_DAM, san: MAU.da, tu: MAU.trang, trongTu: '#D3EFEA',
    quay: MAU.trang, soc: MAU.ngoc, chanQuay: '#B9C9C6', matQuay: MAU.xanhReu},
  dem: {tuong: '#2F6F72', op: '#23595F', nep: '#5F9C9A', chanTuong: '#18444B', san: '#5E8587', tu: '#C9DAD6', trongTu: '#8FB6B2',
    quay: '#B4CBC8', soc: '#239C90', chanQuay: '#86A3A1', matQuay: '#48686A'},
};

// (x, y): điểm giữa chân quầy, trên mặt sàn. Rộng 900, mặt quầy cao 346.
// Mảnh truoc: che: <Quay {...CHO_QUAY} gio=… />. Quầy; vẽ lại đúng chỗ để che người đứng sau.
export const Quay: React.FC<{x: number; y: number; gio?: Gio}> = ({x, y, gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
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
      {[MAU.do, MAU.vang, '#5B86A6'].map((nuoc, i) => (
        <Fragment key={nuoc}>
          <Hop x={-384 + i * 54} y={-466} w={34} h={112} mau="#E9F5F4" r={16} />
          <Hop x={-384 + i * 54} y={-420} w={34} h={66} mau={nuoc} r={16} />
          <Hop x={-384 + i * 54} y={-420} w={34} h={20} mau={nuoc} />
        </Fragment>
      ))}
      <Hop x={-404} y={-404} w={182} h={14} mau="#C98A5E" r={4} />
      <Hop x={-404} y={-362} w={182} h={18} mau="#C98A5E" r={4} />
      <Hop x={-404} y={-404} w={12} h={56} mau="#C98A5E" />
      <Hop x={-234} y={-404} w={12} h={56} mau="#C98A5E" />
      <Hop x={226} y={-366} w={170} h={20} mau={MAU.vangDat} r={3} />
      <Hop x={236} y={-386} w={170} h={20} mau={MAU.kem} r={3} />
      <Hop x={222} y={-406} w={170} h={20} mau={MAU.do} r={3} />
    </Nhom>
  );
};

function TuThuoc({mau}: {mau: typeof BANG.ngay}) {
  const lo = [[30, 66, MAU.vangDat], [92, 84, MAU.do], [156, 58, MAU.trang], [236, 78, '#5B86A6'], [300, 60, MAU.vangDat], [362, 84, MAU.trang]] as const;
  return (
    <Nhom x={1440} y={130}>
      <Hop x={0} y={0} w={430} h={330} mau={mau.tu} r={8} />
      <Hop x={18} y={18} w={394} h={294} mau={mau.trongTu} />
      {[156, 304].map((day, tang) => (
        <Fragment key={day}>
          {lo.map(([x, cao], i) => {
            const [, , mauLo] = lo[(i + tang * 2) % lo.length]!;
            return (
              <Fragment key={x}>
                <Hop x={x + 8} y={day - cao - 14} w={24} h={16} mau="#4C6A68" r={3} />
                <Hop x={x} y={day - cao} w={40} h={cao} mau={mauLo} r={7} />
                <Duong d={`M${x + 26} ${day - cao}h7q7 0 7 7v${cao - 14}q0 7 -7 7h-7Z`} mau={BONG} />
              </Fragment>
            );
          })}
          <Hop x={18} y={day} w={394} h={12} mau={mau.tu} />
        </Fragment>
      ))}
      <Hop x={208} y={10} w={14} h={310} mau={mau.tu} />
      <Duong d="M130 18H196L92 312H26Z" mau={SANG} />
      <Duong d="M330 18H396L292 312H226Z" mau={SANG} />
      <Hop x={10} y={330} w={410} h={12} mau={BONG} />
    </Nhom>
  );
}

// Chữ thập màu ngọc, không dùng chữ thập đỏ vì đó là biểu trưng được bảo hộ.
function BienChuThap({mau}: {mau: typeof BANG.ngay}) {
  return (
    <Nhom x={900} y={230}>
      <Oval x={4} y={8} rx={84} ry={84} mau={BONG} />
      <Oval x={0} y={0} rx={84} ry={84} mau={mau.tu} />
      <Hop x={-18} y={-54} w={36} h={108} mau={NGOC_DAM} r={4} />
      <Hop x={-54} y={-18} w={108} h={36} mau={NGOC_DAM} r={4} />
    </Nhom>
  );
}

function CayTruyen() {
  return (
    <Nhom x={110} y={985}>
      <Net x1={0} y1={-20} x2={0} y2={-620} mau="#7C8F9C" day={12} />
      <Net x1={-46} y1={-620} x2={46} y2={-620} mau="#7C8F9C" day={12} />
      <Net x1={-60} y1={0} x2={60} y2={0} mau="#58697A" day={16} />
      <Net x1={0} y1={0} x2={0} y2={-30} mau="#58697A" day={16} />
      <Hop x={8} y={-606} w={76} h={120} mau="#E9F5F4" r={14} />
      <Duong d="M8 -560H84V-500Q84 -486 70 -486H22Q8 -486 8 -500Z" mau="#8CC7DD" />
      <Duong d="M46 -486V-380Q46 -330 16 -330" mau="#E9F5F4" day={6} />
    </Nhom>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010.
export const PhongKham: React.FC<CanhProps> = ({gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
  return (
    <>
      <Dai y={DINH} den={957} mau={mau.tuong} />
      <Dai y={680} den={957} mau={mau.op} />
      <Dai y={668} den={682} mau={mau.nep} />
      <Dai y={941} den={957} mau={mau.chanTuong} />
      <Dai y={957} den={DAY} mau={mau.san} />
      <BienChuThap mau={mau} />
      <TuThuoc mau={mau} />
      <CayTruyen />
    </>
  );
};
