// Bảng màu và đồ riêng của phòng khám: tủ thuốc, biển chữ thập, cọc truyền, ghế chờ. Quầy nằm ở PhongKham.tsx.
import {Fragment} from 'react';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {bangTheoGio, type Gio} from './gio.ts';

const NGAY = {
  tuong: '#A9E3D8', op: MAU.ngoc, nep: MAU.trang, chanTuong: '#1F9E8E', san: MAU.da, tu: MAU.trang, trongTu: '#D3EFEA', thap: '#1F9E8E',
  bien: MAU.trang, quay: MAU.trang, soc: MAU.ngoc, chanQuay: '#B9C9C6', matQuay: MAU.xanhReu, gia: '#C98A5E', thuyTinh: '#E9F5F4', dich: '#8CC7DD',
  thep: '#7C8F9C', thepToi: '#58697A', nap: '#4C6A68', rem: '#F1FAF7', nem: '#F2B05E',
  lo: [MAU.vangDat, MAU.do, MAU.trang, '#5B86A6'], ong: [MAU.do, MAU.vang, '#5B86A6'], hoSo: [MAU.vangDat, MAU.kem, MAU.do],
};
export type Mau = typeof NGAY;
// Ánh: màu vật trắng ngả sang ở từng giờ; màu ngày nhân với ánh ra màu của giờ đó (gio.ts).
const ANH = {'hoang-hon': '#FFE7D5', dem: '#789FAA'};
// Tường và ốp ngày nhạt gần bằng tủ, quầy trắng: cùng một ánh thì đêm chìm vào nhau, nên hai màu tường chọn tay cho tối hẳn.
// bien: mặt biển chữ thập phát sáng ban đêm.
const DE = {dem: {tuong: '#2F6F72', op: '#23595F', bien: '#C9DAD6'}};
export const bang = (gio: Gio): Mau => bangTheoGio(NGAY, gio, DE, ANH);

export function TuThuoc({mau}: {mau: Mau}) {
  // Sáu lọ một tầng: [x, chiều cao]; màu lấy theo thứ tự trong mauLo, tầng dưới lệch đi hai lọ cho khỏi trùng tầng trên.
  const lo = [[30, 66], [92, 84], [156, 58], [236, 78], [300, 60], [362, 84]] as const;
  const [vang, doSam, trang, xanh] = mau.lo;
  const mauLo = [vang, doSam, trang, xanh, vang, trang];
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
              <Hop x={x} y={day - cao} w={40} h={cao} mau={mauLo[(i + tang * 2) % mauLo.length]!} r={7} />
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
export function BienChuThap({mau, gio, x, y, s = 1}: {mau: Mau; gio: Gio; x: number; y: number; s?: number}) {
  return (
    <Nhom x={x} y={y} s={s}>
      {gio === 'dem' ? [140, 112].map((r) => <Oval key={r} x={0} y={0} rx={r} ry={r} mau={SANG} />) : null}
      <Oval x={4} y={8} rx={84} ry={84} mau={BONG} />
      <Oval x={0} y={0} rx={84} ry={84} mau={mau.bien} />
      <Hop x={-18} y={-54} w={36} h={108} mau={mau.thap} r={4} />
      <Hop x={-54} y={-18} w={108} h={36} mau={mau.thap} r={4} />
    </Nhom>
  );
}

export function CocTruyen({mau}: {mau: Mau}) {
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
export function GheCho({mau, x, y}: {mau: Mau; x: number; y: number}) {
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
