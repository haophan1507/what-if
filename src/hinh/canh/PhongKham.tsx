// Phòng khám: tường bạc hà, cửa sổ rèm lá và cọc truyền bên trái, tủ thuốc bên phải, mảng tường trên bên trái để trống cho chữ.
// Bố cục rộng: bỏ cửa sổ và đèn, biển chữ thập dời xuống dưới tủ thuốc, thêm hàng ghế chờ ở góc phải; cả mảng tường trái và giữa trống.
// Quầy không vẽ sẵn trong nền, vì nền trôi chậm hơn lớp người khi máy zoom: cảnh tự đặt
// <Quay {...CHO_QUAY} /> ở lớp người, SAU người đứng trong quầy, cùng gio với nền.
import {Fragment} from 'react';
import {Hop, Nhom} from '../co-so';
import {BONG, SANG} from '../mau';
import type {CanhProps} from './dai';
import type {Gio} from './gio.ts';
import {DIA_DIEM} from './dia-diem.ts';
import {ChauCayNen, CuaSo, DenTran, OpChan, San, Tuong} from './manh';
import {bang, BienChuThap, CocTruyen, GheCho, TuThuoc} from './phong-kham-do';

// Chỗ đặt quầy trong cảnh.
export const CHO_QUAY = {x: DIA_DIEM['phong-kham'].mau.x, y: 1016};

const SAN = 957;   // mép trên của sàn
const OP = 668;    // mép trên của mảng ốp chân tường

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
