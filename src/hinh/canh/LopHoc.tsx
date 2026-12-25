// Lớp học: tường sáng, ốp chân tường xanh rêu, cửa sổ bên trái thấy sân trường, bảng tin và kệ sách bên phải.
// Mảng tường giữa để trống cho chữ hoặc cho đạo cụ bang-den; lớp không vẽ sẵn bảng hay bàn ghế.
import {Fragment} from 'react';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {Dai, DAY, DINH, gioCu, type CanhProps} from './dai';
import {LA, LA_SANG} from './Pho';

const OP = 690;   // mép trên phần ốp chân tường

const BANG = {
  ngay: {tuong: '#F3E6BE', op: MAU.xanhReu, nep: '#86A09B', chan: '#536964', san: '#C99668', vanSan: '#BA875B',
    khung: MAU.trang, kinh: MAU.troi, may: MAU.trang, la: LA, laSang: LA_SANG, than: '#8A5B3C', nha: '#EBC98A', mai: MAU.do,
    ban: '#C9925E', vienBan: MAU.go, giay: [MAU.trang, MAU.vang, MAU.ngoc, '#F2A7A0'], ke: MAU.go, keToi: '#8E5F45',
    sach: [MAU.do, MAU.ngoc, MAU.vangDat, MAU.trang, '#5B7FA6']},
  dem: {tuong: '#5A5C85', op: '#3B4A63', nep: '#4C5D77', chan: '#2D3950', san: '#5E4A58', vanSan: '#54414F',
    khung: '#C9CDE4', kinh: '#1D2250', may: '#343C74', la: '#24514F', laSang: '#2E655C', than: '#3F3145', nha: '#3A4178', mai: '#4A3A63',
    ban: '#6F5A66', vienBan: '#54414F', giay: ['#B9BDD6', '#B5A36A', '#3F8F8B', '#A07A86'], ke: '#5E4A58', keToi: '#4A3947',
    sach: ['#7A3A4A', '#3F8F8B', '#8F7A48', '#B9BDD6', '#46618A']},
};
type Mau = typeof BANG.ngay;

function CuaSo({mau, dem}: {mau: Mau; dem: boolean}) {
  return (
    <Nhom x={70} y={110}>
      <Hop x={0} y={0} w={470} h={470} mau={mau.khung} r={8} />
      <svg x={20} y={20} width={430} height={430} viewBox="0 0 430 430">
        <Hop x={0} y={0} w={430} h={430} mau={mau.kinh} />
        {dem ? (
          <>
            <Oval x={330} y={84} rx={40} ry={40} mau={MAU.kem} />
            <Oval x={348} y={72} rx={34} ry={34} mau={mau.kinh} />
            {[[60, 60], [150, 120], [230, 50], [96, 190], [390, 200]].map(([x, y]) => <Oval key={x} x={x!} y={y!} rx={4} ry={4} mau={MAU.trang} />)}
          </>
        ) : (
          <>
            <Hop x={36} y={70} w={150} h={40} mau={mau.may} r={20} />
            <Hop x={84} y={46} w={80} h={44} mau={mau.may} r={22} />
          </>
        )}
        {/* Dãy nhà bên kia sân trường và một tán cây. */}
        <Hop x={150} y={270} w={300} h={170} mau={mau.nha} />
        <Duong d="M130 276H450V244H164Z" mau={mau.mai} />
        {[190, 270, 350].map((x) => <Hop key={x} x={x} y={310} w={44} h={56} mau={dem && x !== 270 ? mau.may : dem ? MAU.vang : mau.khung} r={4} />)}
        <Hop x={64} y={300} w={22} h={140} mau={mau.than} />
        <Oval x={76} y={262} rx={86} ry={78} mau={mau.la} />
        <Oval x={52} y={236} rx={50} ry={44} mau={mau.laSang} />
        <Duong d="M250 0H330L150 430H70Z" mau={SANG} />
      </svg>
      <Hop x={227} y={12} w={16} h={446} mau={mau.khung} />
      <Hop x={12} y={227} w={446} h={16} mau={mau.khung} />
      <Hop x={-20} y={462} w={510} h={26} mau={mau.khung} r={5} />
      <Hop x={-8} y={488} w={486} h={12} mau={BONG} />
    </Nhom>
  );
}

// Bảng tin bằng bần, ghim vài tờ giấy màu, không chữ.
function BangTin({mau}: {mau: Mau}) {
  const to = [[26, 30, 92, 116, -0.05], [140, 24, 110, 80, 0.04], [146, 126, 96, 100, -0.03], [28, 168, 96, 62, 0.06]] as const;
  return (
    <Nhom x={1560} y={170}>
      <Hop x={6} y={10} w={300} h={270} mau={BONG} r={10} />
      <Hop x={0} y={0} w={300} h={270} mau={mau.vienBan} r={10} />
      <Hop x={14} y={14} w={272} h={242} mau={mau.ban} r={4} />
      {to.map(([x, y, w, h, xoay], i) => (
        <Nhom key={i} x={x + w / 2} y={y + h / 2} xoay={xoay}>
          <Hop x={-w / 2} y={-h / 2} w={w} h={h} mau={mau.giay[i]!} r={3} />
          <Hop x={-w / 2 + 12} y={-h / 2 + 30} w={w - 24} h={8} mau={BONG} r={4} />
          <Hop x={-w / 2 + 12} y={-h / 2 + 48} w={(w - 24) * 0.7} h={8} mau={BONG} r={4} />
          <Oval x={0} y={-h / 2 + 12} rx={7} ry={7} mau={MAU.doTuoi} />
        </Nhom>
      ))}
    </Nhom>
  );
}

function KeSach({mau}: {mau: Mau}) {
  const gay = [0, 3, 1, 4, 2, 0, 1, 3, 2, 4, 0];
  return (
    <Nhom x={1710} y={957}>
      <Hop x={-196} y={-6} w={392} h={14} mau={BONG} r={7} />
      <Hop x={-190} y={-240} w={380} h={240} mau={mau.ke} r={6} />
      {[-222, -112].map((y) => (
        <Fragment key={y}>
          <Hop x={-172} y={y} w={344} h={94} mau={mau.keToi} />
          {gay.map((k, i) => {
            const cao = 62 + ((i * 7 + (y < -200 ? 3 : 0)) % 4) * 8;
            return <Hop key={i} x={-166 + i * 28} y={y + 94 - cao} w={24} h={cao} mau={mau.sach[(k + (y < -200 ? 0 : 2)) % 5]!} r={2} />;
          })}
          <Hop x={-172} y={y} w={344} h={12} mau={BONG} />
        </Fragment>
      ))}
      <Hop x={-200} y={-256} w={400} h={20} mau={mau.ke} r={5} />
      <Hop x={-200} y={-240} w={400} h={6} mau={BONG} />
    </Nhom>
  );
}

// Mặt sàn chỗ chân đứng: y = 1010. Chữ: tường giữa, x 620–1480, y 60–640.
export const LopHoc: React.FC<CanhProps> = ({gio: gioVao}) => {
  const gio = gioCu(gioVao);
  const mau = BANG[gio];
  return (
    <>
      <Dai y={DINH} den={OP} mau={mau.tuong} />
      <CuaSo mau={mau} dem={gio === 'dem'} />
      <BangTin mau={mau} />
      <Dai y={OP} den={957} mau={mau.op} />
      <Dai y={OP} den={OP + 20} mau={mau.nep} />
      <Dai y={OP + 20} den={OP + 30} mau={BONG} />
      <Dai y={941} den={957} mau={mau.chan} />
      <Dai y={957} den={DAY} mau={mau.san} />
      {[1004, 1064, 1140].map((y) => <Dai key={y} y={y} den={y + 6} mau={mau.vanSan} />)}
      <KeSach mau={mau} />
    </>
  );
};
