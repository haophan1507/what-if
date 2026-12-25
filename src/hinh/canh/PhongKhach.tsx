// Phòng khách: tường màu đào, hai khung tranh và đèn cây bên trái, cửa sổ có rèm bên phải, thảm tròn trên sàn gỗ.
// Mảng tường giữa để trống cho chữ. Sofa không vẽ sẵn: cảnh tự đặt <Sofa {...CHO_SOFA} /> ở lớp người, SAU người đứng sau sofa.
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {Dai, DAY, DINH, gioCu, type CanhProps} from './dai';
import type {Gio} from './gio.ts';
import {DIA_DIEM} from './dia-diem.ts';

// Chỗ đặt sofa trong cảnh.
export const CHO_SOFA = {x: DIA_DIEM['phong-khach'].mau.x, y: 1016};

const BANG = {
  ngay: {tuong: '#F1C8A6', chanTuong: MAU.trang, san: '#B9825A', vanSan: '#AB764F', tham: '#E9DDC4', vienTham: MAU.ngoc,
    khung: MAU.trang, kinh: MAU.troi, may: MAU.trang, rem: '#E07A5F', khungTranh: MAU.go, nenTranh: MAU.kem, nui: MAU.xanhReu, troiTranh: '#F6D58A',
    sofa: '#4F7F94', sofaSang: '#6396AB', sofaToi: '#3F6A7D', goi: MAU.vang, goi2: MAU.kem, chanSofa: MAU.nauToi,
    den: MAU.thep, chup: MAU.kem},
  dem: {tuong: '#5E4F78', chanTuong: '#8C86AE', san: '#4F3B52', vanSan: '#463449', tham: '#6E6A8E', vienTham: '#2D7F7F',
    khung: '#C9CDE4', kinh: '#1D2250', may: '#343C74', rem: '#8A4A5E', khungTranh: '#54414F', nenTranh: '#8C86AE', nui: '#3B4A63', troiTranh: '#8F7A6A',
    sofa: '#35566F', sofaSang: '#436A84', sofaToi: '#2A465C', goi: '#B99A3E', goi2: '#A9A6C4', chanSofa: '#2A1C22',
    den: '#3A3B52', chup: MAU.vang},
};
type Mau = typeof BANG.ngay;

// (x, y): điểm giữa chân sofa, trên mặt sàn. Rộng 800, lưng ghế cao 330 (ngang thắt lưng người đứng cỡ 1,4).
// Mảnh truoc: che: <Sofa {...CHO_SOFA} gio=… />. Sofa nhìn từ phía trước; người đứng sau lưng ghế, sofa che thân dưới.
export const Sofa: React.FC<{x: number; y: number; gio?: Gio}> = ({x, y, gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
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

function CuaSo({mau, dem}: {mau: Mau; dem: boolean}) {
  return (
    <Nhom x={1300} y={120}>
      <Hop x={0} y={0} w={460} h={500} mau={mau.khung} r={8} />
      <Hop x={20} y={20} w={420} h={460} mau={mau.kinh} />
      {dem ? (
        <>
          <Oval x={330} y={110} rx={38} ry={38} mau={MAU.kem} />
          {[[80, 80], [170, 170], [240, 70], [110, 280], [370, 300]].map(([x, y]) => <Oval key={x} x={x!} y={y!} rx={4} ry={4} mau={MAU.trang} />)}
        </>
      ) : (
        <>
          <Hop x={70} y={110} w={170} h={44} mau={mau.may} r={22} />
          <Hop x={120} y={82} w={90} h={50} mau={mau.may} r={25} />
          <Hop x={250} y={300} w={130} h={36} mau={mau.may} r={18} />
        </>
      )}
      <Duong d="M250 20H330L150 480H70Z" mau={SANG} />
      <Hop x={222} y={12} w={16} h={476} mau={mau.khung} />
      {/* Rèm vén hai bên, thanh treo phía trên. */}
      <Duong d="M-30 -10H110Q96 250 0 330Q-10 420 -30 540Z" mau={mau.rem} />
      <Duong d="M490 -10H350Q364 250 460 330Q470 420 490 540Z" mau={mau.rem} />
      <Duong d="M-30 -10H20Q14 300 -30 540Z" mau={BONG} />
      <Duong d="M490 -10H440Q446 300 490 540Z" mau={BONG} />
      <Hop x={-60} y={-34} w={580} h={22} mau={mau.khungTranh} r={11} />
    </Nhom>
  );
}

function Tranh({x, y, w, h, mau, kieu}: {x: number; y: number; w: number; h: number; mau: Mau; kieu: 'nui' | 'tron'}) {
  return (
    <Nhom x={x} y={y}>
      <Hop x={6} y={8} w={w} h={h} mau={BONG} r={6} />
      <Hop x={0} y={0} w={w} h={h} mau={mau.khungTranh} r={6} />
      <svg x={14} y={14} width={w - 28} height={h - 28} viewBox={`0 0 ${w - 28} ${h - 28}`}>
        <Hop x={0} y={0} w={w} h={h} mau={kieu === 'nui' ? mau.troiTranh : mau.nenTranh} />
        {kieu === 'nui' ? (
          <>
            <Oval x={(w - 28) * 0.7} y={(h - 28) * 0.34} rx={22} ry={22} mau={mau.nenTranh} />
            <Duong d={`M0 ${h}L${(w - 28) * 0.34} ${(h - 28) * 0.4}L${(w - 28) * 0.62} ${(h - 28) * 0.78}L${(w - 28) * 0.8} ${(h - 28) * 0.56}L${w} ${h}Z`} mau={mau.nui} />
          </>
        ) : (
          <>
            <Oval x={(w - 28) * 0.4} y={(h - 28) * 0.44} rx={(w - 28) * 0.24} ry={(w - 28) * 0.24} mau={mau.rem} />
            <Oval x={(w - 28) * 0.62} y={(h - 28) * 0.6} rx={(w - 28) * 0.2} ry={(w - 28) * 0.2} mau={mau.vienTham} />
          </>
        )}
      </svg>
    </Nhom>
  );
}

function DenCay({mau, dem}: {mau: Mau; dem: boolean}) {
  return (
    <Nhom x={150} y={985}>
      {dem ? <Duong d="M-70 -500L-260 10H260L70 -500Z" mau={SANG} /> : null}
      <Oval x={0} y={0} rx={70} ry={11} mau={BONG} />
      <Hop x={-52} y={-14} w={104} h={14} mau={mau.den} r={7} />
      <Hop x={-6} y={-510} w={12} h={500} mau={mau.den} />
      <Duong d="M-56 -640H56L92 -500H-92Z" mau={mau.chup} />
      <Duong d="M20 -640H56L92 -500H44Z" mau={BONG} />
    </Nhom>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010; đứng sau sofa thì 1000. Chữ: tường giữa, x 560–1220, y 60–560.
export const PhongKhach: React.FC<CanhProps> = ({gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
  return (
    <>
      <Dai y={DINH} den={957} mau={mau.tuong} />
      <Tranh x={250} y={150} w={230} h={290} mau={mau} kieu="nui" />
      <Tranh x={250} y={480} w={230} h={170} mau={mau} kieu="tron" />
      <CuaSo mau={mau} dem={gio === 'dem'} />
      <Dai y={921} den={957} mau={mau.chanTuong} />
      <Dai y={949} den={957} mau={BONG} />
      <Dai y={957} den={DAY} mau={mau.san} />
      {[1000, 1056, 1130].map((y) => <Dai key={y} y={y} den={y + 6} mau={mau.vanSan} />)}
      <Oval x={900} y={1024} rx={600} ry={46} mau={mau.vienTham} />
      <Oval x={900} y={1024} rx={574} ry={36} mau={mau.tham} />
      <DenCay mau={mau} dem={gio === 'dem'} />
    </>
  );
};
