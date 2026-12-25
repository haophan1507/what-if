// Phòng khách: tường màu đào, hai khung tranh và đèn cây bên trái, cửa sổ có rèm bên phải, thảm tròn trên sàn gỗ.
// Mảng tường giữa để trống cho chữ. Sofa không vẽ sẵn: cảnh tự đặt <Sofa {...CHO_SOFA} /> ở lớp người, SAU người đứng sau sofa.
// Bố cục rong: sofa vẽ sẵn, dồn sang mép phải dưới cửa sổ; tường trái và giữa trống, không dùng mảnh che.
import {Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import type {CanhProps} from './dai';
import {DIA_DIEM} from './dia-diem.ts';
import {bangTheoGio, type Gio} from './gio.ts';
import {CuaSo, DenCay, KhungTranh, OpChan, San, Tuong} from './manh';

// Chỗ đặt sofa trong cảnh.
export const CHO_SOFA = {x: DIA_DIEM['phong-khach'].mau.x, y: 1016};

const NGAY = {
  tuong: '#F1C8A6', chanTuong: MAU.trang, san: '#B9825A', vanSan: '#AB764F', tham: '#E9DDC4', vienTham: MAU.ngoc, rem: '#E07A5F',
  sofa: '#4F7F94', sofaSang: '#6396AB', sofaToi: '#3F6A7D', goi: MAU.vang, goi2: MAU.kem, chanSofa: MAU.nauToi,
};
const DE: Partial<Record<Gio, Partial<typeof NGAY>>> = {
  'hoang-hon': {tuong: '#EBA98A', chanTuong: '#FBE0CB', san: '#A0644A', vanSan: '#925840', tham: '#F0CDA8', vienTham: '#4FA596', rem: '#C95A50',
    sofa: '#5A6E82', sofaSang: '#718497', sofaToi: '#485A6E', goi: '#FFC25A', goi2: '#FFE6CB', chanSofa: '#4A2A1E'},
  dem: {tuong: '#5E4F78', chanTuong: '#8C86AE', san: '#4F3B52', vanSan: '#463449', tham: '#6E6A8E', vienTham: '#2D7F7F', rem: '#8A4A5E',
    sofa: '#35566F', sofaSang: '#436A84', sofaToi: '#2A465C', goi: '#B99A3E', goi2: '#A9A6C4', chanSofa: '#2A1C22'},
};

// (x, y): điểm giữa chân sofa, trên mặt sàn. Rộng 800, lưng ghế cao 330 (ngang thắt lưng người đứng cỡ 1,4).
// Mảnh truoc: che: <Sofa {...CHO_SOFA} gio=… />. Sofa nhìn từ phía trước; người đứng sau lưng ghế, sofa che thân dưới.
export const Sofa: React.FC<{x: number; y: number; gio?: Gio}> = ({x, y, gio = 'ngay'}) => {
  const mau = bangTheoGio(NGAY, gio, DE);
  return (
    <Nhom x={x} y={y}>
      <Hop x={-390} y={-6} w={780} h={16} mau={BONG} r={8} />
      {[-340, 300].map((cx) => <Hop key={cx} x={cx} y={-30} w={40} h={30} mau={mau.chanSofa} r={4} />)}
      <Hop x={-330} y={-330} w={660} h={250} mau={mau.sofa} r={34} />
      <Hop x={-330} y={-330} w={660} h={26} mau={SANG} r={13} />
      {/* Hai tay vịn, đệm ngồi, rồi gối tựa. */}
      <Hop x={-400} y={-250} w={110} h={226} mau={mau.sofaSang} r={40} />
      <Hop x={290} y={-250} w={110} h={226} mau={mau.sofaSang} r={40} />
      <Hop x={-300} y={-150} w={600} h={126} mau={mau.sofaToi} r={10} />
      <Hop x={-294} y={-176} w={290} h={78} mau={mau.sofaSang} r={22} />
      <Hop x={4} y={-176} w={290} h={78} mau={mau.sofaSang} r={22} />
      <Hop x={-294} y={-112} w={588} h={10} mau={BONG} />
      <Nhom x={-232} y={-222} xoay={-0.16}><Hop x={-56} y={-52} w={112} h={104} mau={mau.goi} r={20} /></Nhom>
      <Nhom x={236} y={-218} xoay={0.14}><Hop x={-52} y={-48} w={104} h={96} mau={mau.goi2} r={18} /></Nhom>
    </Nhom>
  );
};

// Thảm bầu dục viền màu, tâm tại x.
function Tham({x, mau}: {x: number; mau: typeof NGAY}) {
  return (
    <>
      <Oval x={x} y={1024} rx={600} ry={46} mau={mau.vienTham} />
      <Oval x={x} y={1024} rx={574} ry={36} mau={mau.tham} />
      <Oval x={x} y={1024} rx={520} ry={27} mau={BONG} />
      <Oval x={x} y={1024} rx={508} ry={23} mau={mau.tham} />
    </>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010; đứng sau sofa thì 1000.
export const PhongKhach: React.FC<CanhProps> = ({gio = 'ngay', boCuc = 'thuong'}) => {
  const mau = bangTheoGio(NGAY, gio, DE);
  const rong = boCuc === 'rong';
  return (
    <>
      <Tuong den={957} mau={mau.tuong} />
      <OpChan tu={921} den={957} mau={mau.chanTuong} />
      <Hop x={-200} y={949} w={2320} h={10} mau={BONG} />
      <San tu={957} mau={mau.san} kieu="go" van={mau.vanSan} />
      <CuaSo x={rong ? 1396 : 1300} y={rong ? 110 : 120} w={rong ? 420 : 460} h={rong ? 460 : 500} gio={gio} kieu="rem-vai" ngoai="cay" rem={mau.rem} />
      <Tham x={rong ? 1800 : CHO_SOFA.x} mau={mau} />
      {rong ? (
        <Nhom x={1800} y={1016} s={0.9}><Sofa x={0} y={0} gio={gio} /></Nhom>
      ) : (
        <>
          <KhungTranh x={250} y={150} w={230} h={290} gio={gio} />
          <KhungTranh x={250} y={480} w={230} h={170} gio={gio} kieu="tron" />
          <DenCay x={150} y={985} gio={gio} />
        </>
      )}
    </>
  );
};
