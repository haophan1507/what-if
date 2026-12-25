// wi001, chương 2: ngày thứ ba đến ngày thứ năm. Khung sinh từ bang-canh.md bằng "npm run khung-canh", rồi điền tay.
// Cách viết: references/viet-canh.md. Hình có sẵn: references/danh-muc.md.
import {Chan, GIUONG, GiuongSau} from '../../hinh/canh/PhongNgu';
import {Hop, Oval} from '../../hinh/co-so';
import {BongLa, CanhCua, SongBuonNgu} from '../../hinh/do/do-canh-lon';
import {DongHoBamGio} from '../../hinh/do/do-dong-ho';
import {AoChoang, BongBauDuc, ChauCay, Ghe, Tivi, TuLanh} from '../../hinh/do/do-gia-dung';
import {Nao} from '../../hinh/do/do-khoa-hoc';
import {LuoiThatNut} from '../../hinh/do/do-minh-hoa';
import {BienBao, DenRoi} from '../../hinh/do/do-pho';
import {SoKyLuc, ThanhTienDo, ToLich} from '../../hinh/do/do-so-lieu';
import {MAU} from '../../hinh/mau';
import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {canMat, canVat, conSo, dungNoi} from '../../hoat-hinh/khuon';
import {CanhNhip, type DanCanh, type Nhip} from '../../hoat-hinh/nhip';
import {BongThoai, DEM, Dv, GanDau, MiCua, Phang, The, doiDang} from '../../hoat-hinh/phu';

const TOI = '#3A4175';
const CAT = '#DDBB92';

// @@canh 8
const DAN8: DanCanh = {nen: 'van-phong', y: 1010, nguoi: {ban: {vai: 'ban-toc-dung', ao: 'soMi', x: 640, nhin: 1}, sep: {vai: 'sep', x: 1320, nhin: -1}}};
const NHIP8: Nhip[] = [
  dungNoi({neo: 'Thứ Tư, ngày thứ', ten: 'chào sếp rồi khựng', phong: [1, 1.06], tam: [960, 540],
    nguoi: {ban: {tayP: 'gio', cuoi: [[0, 2.2]], may: 'lo'}, sep: {tay: 'chong-hong'}},
    them: [
      {loai: 'chu', chu: 'THỨ TƯ · NGÀY 3', tu: 0.3, x: 420, y: 130, co: 76},
      {loai: 'vat', tu: 3.2, C: (n) => <BongThoai x={740} y={410} dx={300} dy={-40} w={330} chu={['ANH… GÌ NHỈ?']} co={44} t={n.khung / n.fps - 3.2} />},
    ]}),
  canVat({neo: 'Trí nhớ ngắn hạn', ten: 'bộ não xám dần', nen: MAU.kem,
    vat: (n) => <Nao x={960} y={640} s={1.8} t={n.tCanh} mat bat={n.gt([[0.3, 1], [2.2, 0.15]])} />,
    them: [{loai: 'chu', chu: 'TRÍ NHỚ NGẮN HẠN', tu: 0.3, x: 960, y: 170, co: 100}]}),
  canVat({neo: 'Bạn mở tủ lạnh', ten: 'đứng trước tủ lạnh', nen: MAU.troi,
    vat: (n) => (
      <>
        <Phang tuong={MAU.troi} san={CAT} />
        <TuLanh x={1180} y={1010} s={1.25} mo={n.gt([[0.2, 0], [0.9, 1]])} />
        <Dv vai="ban-toc-dung" ao="soMi" x={760} y={1010} t={n.tCanh} nhin={1} mi={0.35} tham {...doiDang(n, 'buong', 'om-dau', 1.4, 0.55)} />
      </>
    ),
    them: [{loai: 'chu', chu: 'LẤY GÌ NHỈ?', tu: 1.6, x: 330, y: 150, co: 84}]}),
  canMat({neo: 'Bạn đọc một câu', ten: 'mí sụp dần', ai: 'ban',
    nguoi: {ban: {may: 'lo'}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', n.gt([[0, 0.3], [2, 0.7]]))},
      {loai: 'chu', chu: 'ĐỌC LẦN 3', tu: 0.4, x: 1500, y: 300, co: 100},
    ]}),
];
export const Canh8: React.FC = () => <CanhNhip dan={DAN8} nhip={NHIP8} />;

// Quầng sương quanh ngọn đèn đường có sẵn của bối cảnh phố (đầu đèn ở khoảng x 1195, y 70).
const QuangSuong = () => (
  <>
    <Oval x={1195} y={80} rx={230} ry={230} mau="#FFFFFF14" />
    <Oval x={1195} y={80} rx={140} ry={140} mau="#FFFFFF24" />
  </>
);

// @@canh 9
const DAN9: DanCanh = {nen: 'pho', gio: 'dem', y: 866, s: 1.2, sauNguoi: <QuangSuong />, nguoi: {randy: {vai: 'randy', x: 620, nhin: 1}}};
const NHIP9: Nhip[] = [
  canVat({neo: 'Sang ngày thứ tư,', ten: 'lịch sang ngày 4', nen: DEM,
    vat: (n) => (
      <>
        <Phang tuong={DEM} san="#151A44" />
        <ToLich x={1220} y={540} s={2} t={n.tCanh} ngay={n.gt([[0.3, 3], [1.3, 4]])} />
        <Dv vai="randy" x={620} y={1010} t={n.tCanh} nhin={1} phai="om-dau" mi={0.3} tham />
      </>
    ),
    them: [{loai: 'chu', chu: 'RANDY · NGÀY 4', tu: 0.3, x: 560, y: 150, co: 84}]}),
  canMat({neo: 'Cậu cáu kỉnh, không', ten: 'dải băng siết trán', ai: 'randy',
    nguoi: {randy: {may: 'gian'}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'randy', 0.35)},
      {loai: 'vat', tu: 1.6, C: (n) => <GanDau vai="randy" x={620} y={866} s={1.2} t={n.tCanh} nhin={1}><Hop x={-50} y={-34} w={100} h={12} mau={MAU.do} r={4} /></GanDau>},
      {loai: 'chu', chu: 'CÁU KỈNH', tu: 0.4, x: 1500, y: 300, co: 100},
    ]}),
  dungNoi({neo: 'Ngoài phố, quanh những', ten: 'quầng sương quanh đèn', phong: [1, 1.06], tam: [960, 540],
    nguoi: {randy: {may: 'lo', ngaDau: 0.1}}}),
  dungNoi({neo: 'Rồi tới ba giờ', ten: 'biển báo thành người',
    nguoi: {randy: {tayP: 'chi', may: 'lo'}},
    them: [
      {loai: 'chu', chu: '03:00', tu: 0.3, x: 690, y: 130, co: 100},
      {loai: 'vat', lop: 'sau', C: (n) => <BienBao x={1130} y={870} s={1.2} t={n.tCanh} bongNguoi={n.gt([[0.5, 0], [1.8, 1]])} />},
    ]}),
  canVat({neo: 'Bác sĩ gọi đó', ten: 'biển báo bằng người', nen: MAU.kem,
    vat: (n) => (
      <>
        <BienBao x={620} y={900} s={1.3} t={n.tCanh} />
        <BongLa x={1300} y={900} s={0.95} t={n.tCanh} />
      </>
    ),
    them: [
      {loai: 'chu', chu: 'ẢO ẢNH', tu: 0.3, x: 960, y: 140, co: 110},
      {loai: 'chu', chu: '=', tu: 0.8, x: 960, y: 620, co: 180, mau: MAU.do},
      {loai: 'chu', chu: 'nhìn nhầm một vật có thật', tu: 1.2, x: 960, y: 990, co: 56},
    ]}),
];
export const Canh9: React.FC = () => <CanhNhip dan={DAN9} nhip={NHIP9} />;

// @@canh 10
const DAN10: DanCanh = {nen: 'pho', gio: 'dem', y: 866, s: 1.2, nguoi: {randy: {vai: 'randy', x: 620, nhin: 1}}};
const NHIP10: Nhip[] = [
  canMat({neo: 'Chuyện xảy ra ngay', ten: 'mắt mở to', ai: 'randy',
    nguoi: {randy: {may: 'lo'}}}),
  canVat({neo: 'Randy tin rằng mình', ten: 'cầu thủ dưới đèn rọi', nen: DEM,
    vat: (n) => (
      <>
        <Phang tuong={DEM} san="#151A44" />
        <DenRoi x={960} y={1010} cao={900} rong={460} mo={n.gt([[0.2, 0], [0.9, 1]])} t={n.tCanh} />
        <Dv vai="randy" x={960} y={1010} t={n.tCanh} nhin={1} trai="chong-hong" phai="gio" cam={<BongBauDuc x={0} y={-30} s={0.9} />} camBen="P" />
      </>
    ),
    them: [{loai: 'chu', chu: 'CẦU THỦ NỔI TIẾNG?', tu: 1.2, x: 1480, y: 640, co: 64, mau: MAU.vang}]}),
  canMat({neo: 'Cậu còn tự ái', ten: 'giận, quay đi', ai: 'randy',
    nguoi: {randy: {may: 'gian', nhin: -1}},
    them: [{loai: 'chu', chu: 'TỰ ÁI', tu: 0.4, x: 1500, y: 300, co: 110}]}),
  conSo({neo: 'Đó không còn là', ten: 'tin nhầm', so: 'TIN NHẦM', nhan: 'KHÔNG CÒN LÀ NHÌN NHẦM', mau: MAU.do}),
];
export const Canh10: React.FC = () => <CanhNhip dan={DAN10} nhip={NHIP10} />;

// Bộ não gác cạnh cánh cửa; dùng chung cho ba nhịp đầu cảnh 11.
const GacCong = ({t, bat, mo, lac = 0, children}: {t: number; bat: number; mo: number; lac?: number; children?: React.ReactNode}) => (
  <>
    <CanhCua x={1220} y={980} s={1.2} mo={mo} trong={TOI} t={t}>{children}</CanhCua>
    <Nao x={620} y={640 + lac} s={1.6} t={t} mat bat={bat} />
  </>
);

// @@canh 11
const DAN11: DanCanh = {nen: 'tron', y: 1010, nguoi: {}};
const NHIP11: Nhip[] = [
  canVat({neo: 'Lúc này, não bạn', ten: 'não gác cổng', nen: MAU.kem,
    vat: (n) => <GacCong t={n.tCanh} bat={1} mo={0} />,
    them: [{loai: 'chu', chu: 'NGƯỜI GÁC CỔNG', tu: 0.3, x: 760, y: 120, co: 90}]}),
  canVat({neo: 'Bình thường, người gác', ten: 'soi từng tín hiệu', nen: MAU.troi,
    vat: (n) => (
      <>
        <GacCong t={n.tCanh} bat={1} mo={n.gt([[0.2, 0], [0.9, 0.4]])} />
        <Oval x={n.gt([[0.9, 1200], [2.4, 880]])} y={640} rx={28} ry={28} mau={MAU.ngoc} />
        <Oval x={n.gt([[1.9, 1200], [3.4, 880]])} y={700} rx={28} ry={28} mau={MAU.vang} />
      </>
    ),
    them: [{loai: 'chu', chu: 'KIỂM TRA TỪNG TÍN HIỆU', tu: 0.3, x: 880, y: 120, co: 80}]}),
  canVat({neo: 'Giờ thì người ấy', ten: 'gật gù, bóng lọt vào', nen: DEM,
    vat: (n) => {
      const t = n.khung / n.fps;
      return (
        <>
          <GacCong t={n.tCanh} bat={n.gt([[0.2, 1], [1.8, 0.2]])} mo={n.gt([[0.4, 0.4], [1.3, 1]])} lac={Math.sin(t * 3) * 16}>
            {t < 1.8 ? <BongLa x={30} y={0} s={0.83} mau="#0D0C2B" /> : null}
          </GacCong>
          {t >= 1.8 ? <BongLa x={n.gt([[1.8, 1256], [3.6, 1040]])} y={980} s={1} mau="#0D0C2B" t={n.tCanh} /> : null}
        </>
      );
    }}),
  conSo({neo: 'Một bài tổng quan', ten: '21 nghiên cứu', so: '21 NGHIÊN CỨU', nhan: 'VỀ THỨC TRẮNG NHIỀU NGÀY', mau: DEM}),
  canVat({neo: 'Trong hai ngày đầu,', ten: 'hai ngày đầu', nen: MAU.kem,
    vat: (n) => <ThanhTienDo x={960} y={680} s={1.6} t={n.tCanh} so={n.gt([[0.2, 0], [1.5, 2]])} />,
    them: [{loai: 'chu', chu: '24–48 GIỜ', tu: 0.3, x: 960, y: 170, co: 120}, {loai: 'chu', chu: 'NHÌN MÉO', tu: 0.8, x: 960, y: 330, co: 84, mau: MAU.do}]}),
  canVat({neo: 'Từ khoảng bốn mươi', ten: 'tới gần ngày 4', nen: MAU.troi,
    vat: (n) => <ThanhTienDo x={960} y={680} s={1.6} t={n.tCanh} so={n.gt([[0.2, 2], [2, 3.75]])} />,
    them: [{loai: 'chu', chu: '48–90 GIỜ', tu: 0.3, x: 960, y: 170, co: 120}, {loai: 'chu', chu: 'ẢO GIÁC, SUY NGHĨ RỐI', tu: 0.8, x: 960, y: 330, co: 84, mau: MAU.do}]}),
  canVat({neo: 'Sau khoảng bảy mươi', ten: 'sau 72 giờ', nen: MAU.vang,
    vat: (n) => <ThanhTienDo x={960} y={680} s={1.6} t={n.tCanh} so={n.gt([[0.2, 3], [1.6, 4]])} />,
    them: [{loai: 'chu', chu: 'SAU 72 GIỜ', tu: 0.3, x: 960, y: 170, co: 120}, {loai: 'chu', chu: 'TIN ĐIỀU VÔ LÝ', tu: 0.8, x: 960, y: 330, co: 84, mau: MAU.do}]}),
  canVat({neo: 'Mắt bị lừa nhiều', ten: 'mắt, da, tai', nen: MAU.kem,
    vat: (n) => (
      <>
        <The x={400} y={500} w={460} h={220} chu="MẮT 90%" co={88} nen={MAU.vang} s={n.gt([[0.2, 0], [0.5, 1]])} />
        <The x={960} y={500} w={460} h={220} chu="DA 52%" co={88} nen={MAU.ngoc} s={n.gt([[1.3, 0], [1.6, 1]])} />
        <The x={1520} y={500} w={460} h={220} chu="TAI 33%" co={88} nen={MAU.troi} s={n.gt([[2.3, 0], [2.6, 1]])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'số nghiên cứu có ghi nhận', tu: 0.4, x: 960, y: 820, co: 56}]}),
];
export const Canh11: React.FC = () => <CanhNhip dan={DAN11} nhip={NHIP11} />;

// @@canh 12
const DAN12: DanCanh = {
  nen: 'phong-ngu', gio: 'dem', y: 1010,
  sauNguoi: <GiuongSau {...GIUONG} gio="dem" />, che: <Chan {...GIUONG} gio="dem" />,
  nguoi: {ban: {vai: 'ban-toc-dung', ao: 'doNgu', x: 1080, y: 1000, nhin: -1}},
};
const NHIP12: Nhip[] = [
  dungNoi({neo: 'Quay lại với bạn,', ten: 'đêm thứ Năm, 88 giờ', phong: [1, 1.06], tam: [960, 540],
    nguoi: {ban: {may: 'lo'}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 0.45)},
      {loai: 'chu', chu: 'ĐÊM THỨ NĂM', tu: 0.3, x: 360, y: 130, co: 72},
      {loai: 'vat', lop: 'sau', tu: 0.8, C: (n) => <DongHoBamGio x={340} y={440} s={0.85} t={n.tCanh} gio={n.gt([[0.8, 84], [2.6, 88]])} />},
    ]}),
  canVat({neo: 'Sau cánh cửa, có', ten: 'bóng người sau cửa', nen: DEM,
    vat: (n) => (
      <CanhCua x={960} y={990} s={1.25} mo={n.gt([[0.2, 0.2], [1.4, 1]])} trong={TOI} t={n.tCanh}>
        <BongLa x={30} y={0} s={0.86} mau="#0D0C2B" />
      </CanhCua>
    )}),
  canVat({neo: 'Bạn bật đèn, hóa', ten: 'hóa ra cái áo', nen: '#FFF1B8',
    vat: (n) => (
      <CanhCua x={960} y={990} s={1.25} mo={1} trong="#FFE08A" t={n.tCanh}>
        <Hop x={-10} y={-560} w={80} h={14} mau="#343149" r={6} />
        <AoChoang x={30} y={0} s={1.1} phan="sau" bay={0} />
      </CanhCua>
    ),
    them: [{loai: 'chu', chu: 'À, CÁI ÁO', tu: 0.5, x: 1480, y: 300, co: 100}]}),
  canMat({neo: 'Trên cánh tay, bạn', ten: 'hoảng nhìn cánh tay', ai: 'ban',
    nguoi: {ban: {may: 'lo', ngaDau: 0.12}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 0.2)},
      {loai: 'chu', chu: 'CÓ GÌ ĐANG BÒ?', tu: 0.4, x: 1500, y: 300, co: 76},
    ]}),
  dungNoi({neo: 'Rồi bạn nghe ai', ten: 'tiếng gọi bên trái', phong: [1, 1.06], tam: [960, 540],
    nguoi: {ban: {may: 'lo', nhin: -1, tayP: 'om-dau'}},
    them: [{loai: 'vat', tu: 0.9, C: (n) => <BongThoai x={200} y={430} dx={230} dy={-30} w={300} chu={['NÀY!']} co={72} t={n.khung / n.fps - 0.9} />}]}),
  canVat({neo: 'Căn phòng ấy không', ten: 'phòng trống', nen: TOI,
    vat: (n) => (
      <>
        <Phang tuong={TOI} san={DEM} />
        <Ghe x={960} y={1010} s={1.3} kieu="go" t={n.tCanh} />
      </>
    ),
    them: [{loai: 'chu', chu: 'KHÔNG CÓ AI', tu: 0.2, x: 960, y: 220, co: 120}]}),
];
export const Canh12: React.FC = () => <CanhNhip dan={DAN12} nhip={NHIP12} />;

// @@canh 13
const DAN13: DanCanh = {nen: 'pho', y: 866, s: 1.2, nguoi: {randy: {vai: 'randy', x: 620, nhin: 1}}};
const NHIP13: Nhip[] = [
  canVat({neo: 'Đến ngày thứ năm,', ten: 'lịch sang ngày 5', nen: MAU.troi,
    vat: (n) => (
      <>
        <Phang tuong={MAU.troi} san={CAT} />
        <ToLich x={1220} y={540} s={2} t={n.tCanh} ngay={n.gt([[0.3, 4], [1.3, 5]])} />
        <Dv vai="randy" x={620} y={1010} t={n.tCanh} nhin={1} phai="gio" mi={0.3} tham />
      </>
    ),
    them: [{loai: 'chu', chu: 'RANDY · NGÀY 5', tu: 0.3, x: 500, y: 150, co: 84}]}),
  canVat({neo: 'Nhưng thỉnh thoảng, đang', ten: 'khu vườn mọc quanh', nen: MAU.troi,
    vat: (n) => (
      <>
        <Phang tuong={MAU.troi} san={MAU.co} />
        <Oval x={960} y={1050} rx={n.gt([[0.6, 0], [2.4, 760]])} ry={36} mau={CAT} />
        {[[330, 1.0, 1.1], [1590, 1.5, 1.2], [1310, 2.2, 0.9], [610, 2.8, 0.8]].map(([x, tu, s]) => (
          <ChauCay key={x} x={x} y={1010} s={s * n.gt([[tu, 0], [tu + 0.6, 1]])} t={n.tCanh} lac={Math.sin(n.tCanh * 1.4 + x) * 0.5} />
        ))}
        <Dv vai="randy" x={960} y={1010} t={n.tCanh} nhin={1} mi={0.2} tham />
      </>
    )}),
  canVat({neo: 'Đó là những giấc', ten: 'não nổi trên sóng', nen: DEM,
    vat: (n) => {
      const muc = n.gt([[0, 0.25], [3, 0.42]]);
      return (
        <>
          <Nao x={960} y={1250 - 1700 * muc} s={1.5} t={n.tCanh} mat bat={0.6} />
          <SongBuonNgu x={0} y={0} t={n.tCanh} muc={muc} />
        </>
      );
    },
    them: [{loai: 'chu', chu: 'MƠ KHI ĐANG THỨC', tu: 0.4, x: 960, y: 150, co: 100}]}),
  canMat({neo: 'Não cậu không chờ', ten: 'mí sụp giữa phố', ai: 'randy',
    them: [{loai: 'vat', C: (n) => MiCua(n, 'randy', n.gt([[0, 0.2], [1.6, 0.65]]))}]}),
];
export const Canh13: React.FC = () => <CanhNhip dan={DAN13} nhip={NHIP13} />;

// @@canh 14
const DAN14: DanCanh = {nen: 'phong-kham', y: 1010, nguoi: {bacSi: {vai: 'bac-si', x: 1000, nhin: -1}}};
const NHIP14: Nhip[] = [
  dungNoi({neo: 'Nghe thì đáng sợ,', ten: 'xin nhớ một điều', phong: [1, 1.06], tam: [960, 540],
    nguoi: {bacSi: {tayT: 'chi', noi: true}},
    them: [{loai: 'chu', chu: 'XIN NHỚ MỘT ĐIỀU', tu: 0.3, x: 420, y: 170, co: 68}]}),
  dungNoi({neo: 'Vị bác sĩ theo', ten: 'cuốn sổ ghi chép', phong: [1.4, 1.46], tam: [860, 480],
    nguoi: {bacSi: {tayT: 'chi', dangTay: 'nam', doCam: <SoKyLuc x={-30} y={70} s={0.42} mo={1} chu1="SỔ" chu2="KHÁM" />, tayCam: 'T', noi: true}},
    them: [
      {loai: 'chu', chu: '1 LẦN NHÌN NHẦM', tu: 0.5, x: 440, y: 150, co: 68},
      {loai: 'chu', chu: '1 LẦN TIN NHẦM', tu: 1.6, x: 440, y: 260, co: 68},
    ]}),
  canMat({neo: 'Cậu không hề phát', ten: 'bác sĩ mỉm cười', ai: 'bacSi',
    nguoi: {bacSi: {cuoi: true}},
    them: [{loai: 'chu', chu: 'KHÔNG HỀ', tu: 0.2, x: 1500, y: 260, co: 100}, {loai: 'chu', chu: 'PHÁT ĐIÊN', tu: 0.2, x: 1500, y: 380, co: 100}]}),
  canVat({neo: 'Còn bạn, sáng thứ', ten: 'nói chuyện với tivi', nen: '#FFF1B8',
    vat: (n) => (
      <>
        <Phang tuong="#FFF1B8" san={CAT} />
        <Tivi x={1280} y={1010} s={1.3} bat={0} t={n.tCanh} />
        <Dv vai="ban-toc-dung" ao="doNgu" x={720} y={1010} t={n.tCanh} nhin={1} phai="chi" mi={0.5} tham />
      </>
    ),
    them: [{loai: 'chu', chu: 'THỨ BẢY 07:00', tu: 0.3, x: 1280, y: 150, co: 80}, {loai: 'chu', chu: '120 GIỜ', tu: 1.2, x: 1280, y: 290, co: 120, mau: MAU.do}]}),
  canVat({neo: 'Năm ngày đã qua,', ten: 'năm trên mười một', nen: MAU.troi,
    vat: (n) => <ThanhTienDo x={960} y={680} s={1.6} t={n.tCanh} so={n.gt([[0.2, 0], [1.6, 5]])} />,
    them: [{loai: 'chu', chu: '5/11 NGÀY', tu: 0.3, x: 960, y: 170, co: 120}, {loai: 'chu', chu: 'CHƯA TỚI MỘT NỬA', tu: 1.0, x: 960, y: 330, co: 84, mau: MAU.do}]}),
  canVat({neo: 'Phía trước, giọng nói', ten: 'lưỡi thắt nút', nen: MAU.kem,
    vat: (n) => (
      <>
        <Phang tuong={MAU.kem} san={CAT} />
        <Dv vai="randy" x={700} y={1010} t={n.tCanh} nhin={1} mi={0.5} tham />
        {n.khung > 0.8 * n.fps ? <LuoiThatNut x={790} y={440} s={n.gt([[0.8, 0], [1.1, 0.85]])} t={n.tCanh} /> : null}
      </>
    )}),
  canVat({neo: 'Chương sau, ta sẽ', ten: 'não đánh rơi suy nghĩ', nen: DEM,
    vat: (n) => (
      <>
        <CanhCua x={1320} y={990} s={1.2} mo={1} trong={TOI} t={n.tCanh} />
        <Oval x={560} y={900} rx={n.gt([[1.2, 0], [1.6, 90]])} ry={n.gt([[1.2, 0], [1.6, 60]])} mau={MAU.trang} />
        <Oval x={680} y={820} rx={n.gt([[1.4, 0], [1.7, 26]])} ry={n.gt([[1.4, 0], [1.7, 20]])} mau={MAU.trang} />
        <Nao x={n.gt([[0.2, 480], [3, 1180]])} y={640} s={1.2} t={n.tCanh} mat bat={0.4} />
      </>
    ),
    them: [{loai: 'chu', chu: 'CHƯƠNG 3', tu: 1.8, x: 620, y: 200, co: 110}]}),
];
export const Canh14: React.FC = () => <CanhNhip dan={DAN14} nhip={NHIP14} />;

export const CHUONG2: DinhNghiaCanh[] = [
  {id: 8, ten: 'Ngày thứ ba, trí nhớ rụng trước', neo: 'Thứ Tư, ngày thứ', C: Canh8},
  {id: 9, ten: 'Randy ngày thứ tư', neo: 'Sang ngày thứ tư,', C: Canh9},
  {id: 10, ten: 'Tin vào điều không có thật', neo: 'Chuyện xảy ra ngay', C: Canh10},
  {id: 11, ten: 'Người gác cổng gật gù', neo: 'Lúc này, não bạn', C: Canh11},
  {id: 12, ten: 'Đêm thứ Năm của bạn', neo: 'Quay lại với bạn,', C: Canh12},
  {id: 13, ten: 'Randy ngày thứ năm', neo: 'Đến ngày thứ năm,', C: Canh13},
  {id: 14, ten: 'Chưa tới một nửa', neo: 'Nghe thì đáng sợ,', C: Canh14},
];
