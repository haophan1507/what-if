// Bảng duyệt bộ mảnh ghép: mỗi mảnh và mỗi kiểu một ô, ba cột ngày, hoàng hôn, đêm. Số trang tính theo số ô.
import type {ReactNode} from 'react';
import {
  BangTreo, BuiCay, ChanTroi, ChauCayNen, CotDen, CuaRaVao, CuaSo, DenCay, DenTran, KeDo, KhungTranh, OpChan, San, Troi, Tuong,
} from '../hinh/canh/manh';
import {bangTheoGio, CAC_GIO, type Gio} from '../hinh/canh/gio.ts';
import {MAU} from '../hinh/mau';
import {KhungBang, Nhan} from './khung';

const RONG = 302, CAO = 200, MOI_TRANG = 8;
const TEN_GIO: Record<Gio, string> = {ngay: 'Ngày', 'hoang-hon': 'Hoàng hôn', dem: 'Đêm'};

const NEN = {tuong: '#F1C8A6', op: MAU.xanhReu, nep: '#86A09B', chan: '#536964', san: '#C99668', ke: MAU.go,
  tham: '#5B8A9A', beTong: '#C6C7C2', dat: '#C08A5C',
  co: MAU.co, vanCo: '#AFCB58', cat: '#F0DDAE', vanCat: '#DCC48C', duong: MAU.xanhReu, vach: MAU.trang, gach: '#E9DCC3', vanGach: '#D3C2A2',
  chup: MAU.do, rem: '#5B86A6', do: [MAU.do, MAU.ngoc, MAU.vangDat, MAU.trang, '#5B7FA6']};
// Vài màu đêm chọn tay, như cách một địa điểm thật ghi đè.
const DE = {dem: {ke: '#6B5160', do: ['#7A3A4A', '#3F8F8B', '#8F7A48', '#B9BDD6', '#46618A'], chup: '#8A3A4E', rem: '#46618A', vach: '#C9CDE4', vanGach: '#46507E'}};
const mauNen = (gio: Gio) => bangTheoGio(NEN, gio, DE);
type Mau = ReturnType<typeof mauNen>;

// nhin: góc trái trên và bề rộng của phần khung hình hiện trong ô.
type O = {ten: string; nhin: [number, number, number]; ve: (gio: Gio, mau: Mau) => ReactNode};

const CA_KHUNG: O['nhin'] = [150, 0, 1620];
const trongPhong = (ten: string, nhin: O['nhin'], ve: O['ve']): O => ({
  ten, nhin, ve: (gio, mau) => <><Tuong den={957} mau={mau.tuong} /><San tu={957} mau={mau.san} kieu="go" />{ve(gio, mau)}</>,
});
const ngoaiTroi = (ten: string, nhin: O['nhin'], ve: O['ve']): O => ({
  ten, nhin, ve: (gio, mau) => <><Troi gio={gio} den={820} may={0} maTroi={false} /><San tu={820} mau={mau.co} kieu="co" van={mau.vanCo} />{ve(gio, mau)}</>,
});
const san = (ten: string, kieu: Parameters<typeof San>[0]['kieu'], nen: keyof Mau, van?: keyof Mau): O => ({
  ten: `Sàn: ${ten}`, nhin: [360, 480, 1200],
  ve: (_, mau) => <><Tuong den={800} mau={mau.tuong} /><San tu={800} mau={mau[nen] as string} kieu={kieu} van={van && mau[van] as string} /></>,
});
const chanTroi = (ten: string, kieu: Parameters<typeof ChanTroi>[0]['kieu']): O => ({
  ten: `Chân trời: ${ten}`, nhin: CA_KHUNG,
  ve: (gio, mau) => <><Troi gio={gio} den={760} /><ChanTroi gio={gio} y={760} kieu={kieu} /><San tu={760} mau={kieu === 'bien' ? mau.cat : mau.co} kieu={kieu === 'bien' ? 'cat' : 'co'} van={kieu === 'bien' ? mau.vanCat : mau.vanCo} /></>,
});
// Mỗi kiểu cửa sổ hiện ở cỡ thường và cỡ nhỏ 110 × 120.
const cuaSo = (ten: string, kieu: Parameters<typeof CuaSo>[0]['kieu'], ngoai: Parameters<typeof CuaSo>[0]['ngoai']): O =>
  trongPhong(`Cửa sổ: ${ten}`, [400, 60, 900], (gio, mau) => (
    <>
      <CuaSo x={500} y={140} w={kieu === 'tron' ? 440 : 480} h={440} gio={gio} kieu={kieu} ngoai={ngoai} />
      <CuaSo x={1110} y={300} w={110} h={120} gio={gio} kieu={kieu} ngoai={ngoai} rem={mau.rem} />
    </>
  ));

const DS: O[] = [
  {ten: 'Tường, ốp chân có nẹp và len', nhin: CA_KHUNG, ve: (_, mau) => (
    <><Tuong den={700} mau={mau.tuong} /><OpChan tu={700} den={957} mau={mau.op} nep={mau.nep} chan={mau.chan} /><San tu={957} mau={mau.san} /></>
  )},
  san('trơn', 'tron', 'san'), san('gỗ', 'go', 'san'), san('gạch', 'gach', 'gach', 'vanGach'), san('thảm', 'tham', 'tham'),
  san('bê tông', 'be-tong', 'beTong'), san('đất', 'dat', 'dat'), san('cỏ', 'co', 'co', 'vanCo'),
  san('cát', 'cat', 'cat', 'vanCat'), san('đường', 'duong', 'duong', 'vach'),
  {ten: 'Trời, ba cụm mây', nhin: CA_KHUNG, ve: (gio) => <Troi gio={gio} den={1080} />},
  {ten: 'Trời thấp, tám cụm mây', nhin: CA_KHUNG, ve: (gio, mau) => <><Troi gio={gio} den={500} may={8} /><San tu={500} mau={mau.co} /></>},
  chanTroi('nhà', 'nha'), chanTroi('cây', 'cay'), chanTroi('đồi', 'doi'), chanTroi('núi', 'nui'), chanTroi('biển', 'bien'), chanTroi('đồng', 'dong'),
  cuaSo('chữ thập, trời', 'chu-thap', 'troi'), cuaSo('kính lớn, nhà', 'kinh-lon', 'nha'), cuaSo('rèm vải, cây', 'rem-vai', 'cay'),
  cuaSo('rèm lá, nhà', 'rem-la', 'nha'), cuaSo('tròn, biển', 'tron', 'bien'),
  trongPhong('Cửa sổ lớn nhất 1500 × 620', CA_KHUNG, (gio) => <CuaSo x={210} y={120} w={1500} h={620} gio={gio} kieu="kinh-lon" ngoai="nha" />),
  trongPhong('Cửa gỗ, cỡ thường và nhỏ', [300, 160, 1300], (gio, mau) => (
    <><CuaRaVao x={740} y={957} gio={gio} /><CuaRaVao x={1180} y={957} w={150} h={320} gio={gio} mau={mau.rem} /></>
  )),
  trongPhong('Cửa kính, cỡ thường và nhỏ', [300, 160, 1300], (gio) => (
    <><CuaRaVao x={740} y={957} w={440} gio={gio} kieu="kinh" /><CuaRaVao x={1220} y={957} w={150} h={320} gio={gio} kieu="kinh" /></>
  )),
  trongPhong('Đèn trần, ngắn và dài', CA_KHUNG, (gio, mau) => (
    <><DenTran x={480} gio={gio} dai={90} /><DenTran x={960} gio={gio} /><DenTran x={1420} gio={gio} dai={420} mau={mau.chup} /></>
  )),
  trongPhong('Đèn cây', [400, 260, 1150], (gio, mau) => <><DenCay x={720} y={985} gio={gio} /><DenCay x={1260} y={985} gio={gio} mau={gio === 'ngay' ? mau.rem : undefined} /></>),
  ngoaiTroi('Đèn đường 840, đèn vườn 540', [250, 60, 1500], (gio) => <><CotDen x={800} y={960} gio={gio} /><CotDen x={1350} y={960} gio={gio} cao={540} /></>),
  ngoaiTroi('Đèn vườn 300, đèn đường 1000', [250, -30, 1650], (gio) => <><CotDen x={620} y={960} gio={gio} cao={300} /><CotDen x={1350} y={960} gio={gio} cao={1000} /></>),
  ...([['sách', 'sach'], ['hộp', 'hop'], ['ly', 'ly']] as const).map(([ten, kieu]) =>
    trongPhong(`Kệ ${ten}: một, hai, năm tầng`, [300, 200, 1290], (gio, mau) => (
      <>
        <KeDo x={400} y={kieu === 'ly' ? 700 : 980} w={110} tang={1} gio={gio} mau={mau.ke} do={mau.do} kieu={kieu} />
        <KeDo x={710} y={kieu === 'ly' ? 700 : 980} w={380} gio={gio} mau={mau.ke} do={mau.do} kieu={kieu} />
        <KeDo x={1240} y={kieu === 'ly' ? 860 : 980} w={560} tang={5} gio={gio} mau={mau.ke} do={mau.do} kieu={kieu} />
      </>
    ))),
  ...([['núi', 'nui'], ['tròn', 'tron'], ['kẻ', 'ke']] as const).map(([ten, kieu]) =>
    trongPhong(`Tranh ${ten}`, [400, 60, 900], (gio) => (
      <><KhungTranh x={450} y={140} w={230} h={300} gio={gio} kieu={kieu} /><KhungTranh x={730} y={140} w={420} h={260} gio={gio} kieu={kieu} /><KhungTranh x={1190} y={140} w={70} h={80} gio={gio} kieu={kieu} /></>
    ))),
  ...([['bần', 'ban'], ['phấn', 'phan']] as const).map(([ten, kieu]) =>
    trongPhong(`Bảng ${ten}: ba cỡ`, [280, 40, 1360], (gio) => (
      <><BangTreo x={330} y={120} w={300} h={270} gio={gio} kieu={kieu} /><BangTreo x={690} y={120} w={880} h={420} gio={gio} kieu={kieu} /><BangTreo x={330} y={470} w={120} h={100} gio={gio} kieu={kieu} /></>
    ))),
  trongPhong('Chậu cây cỡ 0,5, 1 và 1,4', [360, 300, 1130], (gio) => (
    <><ChauCayNen x={470} y={990} gio={gio} s={0.5} /><ChauCayNen x={760} y={990} gio={gio} /><ChauCayNen x={1230} y={990} gio={gio} s={1.4} /></>
  )),
  ngoaiTroi('Bụi cây, bụi hoa: cỡ 0,5, 1 và 1,8', [340, 340, 1180], (gio) => (
    <>
      <BuiCay x={440} y={880} gio={gio} s={0.5} /><BuiCay x={680} y={880} gio={gio} />
      <BuiCay x={440} y={1070} gio={gio} hoa s={0.5} /><BuiCay x={700} y={1070} gio={gio} hoa /><BuiCay x={1200} y={1000} gio={gio} hoa s={1.8} />
    </>
  )),
];

export const SO_TRANG_MANH = Math.ceil(DS.length / MOI_TRANG);

// trang đếm từ 1.
export const BangManh: React.FC<{trang: number}> = ({trang}) => (
  <KhungBang>
    {[0, 1].flatMap((cot) => CAC_GIO.map((gio, k) => (
      <Nhan key={`${cot}-${gio}`} x={34 + cot * 944 + k * (RONG + 6) + RONG / 2} y={44} co={28}>{TEN_GIO[gio]}</Nhan>
    )))}
    {DS.slice((trang - 1) * MOI_TRANG, trang * MOI_TRANG).map(({ten, nhin: [nx, ny, nw], ve}, i) => {
      const x = 34 + (i % 2) * 944;
      const y = 62 + Math.floor(i / 2) * 252;
      return (
        <g key={ten}>
          {CAC_GIO.map((gio, k) => (
            <svg key={gio} x={x + k * (RONG + 6)} y={y} width={RONG} height={CAO} viewBox={`${nx} ${ny} ${nw} ${(nw * CAO) / RONG}`}>
              {ve(gio, mauNen(gio))}
            </svg>
          ))}
          <Nhan x={x + (RONG * 3 + 12) / 2} y={y + CAO + 34} co={28}>{ten}</Nhan>
        </g>
      );
    })}
  </KhungBang>
);
