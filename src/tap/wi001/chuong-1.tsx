// Chương 1 của wi001: bảy cảnh, 45 câu. Bảng gợi ý hình ở episodes/wi001-khong-ngu-11-ngay/bang-canh.md.
// "Bạn" là vai 'ban' mặc đồ ngủ, từ 07:00 thứ Ba là 'ban-toc-dung'; người dẫn là 'sep' mặc vest.
import type {ReactNode} from 'react';
import {Hop, Nhom, Oval} from '../../hinh/co-so';
import {spring} from '../../hinh/dong';
import {Chan, GIUONG, GiuongSau, PhongNgu} from '../../hinh/canh/PhongNgu';
import {Pho} from '../../hinh/canh/Pho';
import {PhongKham} from '../../hinh/canh/PhongKham';
import {BanLam, VanPhong} from '../../hinh/canh/VanPhong';
import {Bang} from '../../hinh/do/Bang';
import {Chuong, CocCaPhe, Khoai, LyNuoc} from '../../hinh/do/do-an-uong';
import {BanTayLon, BongLa, CanhCua, MatTroi, SongBuonNgu} from '../../hinh/do/do-canh-lon';
import {DongHoBamGio, DongHoBaoThuc, DongHoCat, DongHoTreo} from '../../hinh/do/do-dong-ho';
import {AoChoang, ChauCay, CongTac, Ghe, Goi, Tivi} from '../../hinh/do/do-gia-dung';
import {Nao, NuiLua} from '../../hinh/do/do-khoa-hoc';
import {AnhKhoChiu, CHO_CAT, DauCat, LuoiThatNut} from '../../hinh/do/do-minh-hoa';
import {BienBao, BienCam, DenRoi, XeHoi} from '../../hinh/do/do-pho';
import {BanDoMy, BieuDo, KimDo, SoKyLuc, ThanhTienDo, ToLich} from '../../hinh/do/do-so-lieu';
import {Chu} from '../../hinh/chu';
import {MAU} from '../../hinh/mau';
import type {Tay} from '../../hinh/nguoi/kieu';
import {canMat, canVat, conSo, dungNoi} from '../../hoat-hinh/khuon';
import {CanhNhip, type DanCanh, type Nhip} from '../../hoat-hinh/nhip';
import {BongThoai, CAN, DEM, Dv, GanDau, HAI_MAT, Khoi, MiCua, Phang, SaoQuay, The, doiDang} from '../../hoat-hinh/phu';
import {BanHoiThi, DuongTrong, TaiXe, VoLang} from './phu';

const RANDY = {vai: 'randy'} as const;
const BAN = {vai: 'ban', ao: 'doNgu'} as const;
const BAN_TOC_DUNG = {vai: 'ban-toc-dung', ao: 'doNgu'} as const;

// Phòng ngủ có giường, cho các nhịp canVat; người đứng sau chăn.
const PhongGiuong: React.FC<{t: number; gio: 'ngay' | 'dem'; children: ReactNode}> = ({t, gio, children}) => (
  <><PhongNgu t={t} gio={gio} /><GiuongSau {...GIUONG} gio={gio} />{children}<Chan {...GIUONG} gio={gio} /></>
);

// Lịch lật từng tờ một: mỗi tờ nằm yên một nhịp ngắn rồi mới cuốn lên, không trôi đều liên tục.
const latTungTo = (v: number) => {
  const so = Math.floor(v);
  const le = v - so;
  return so + Math.min(1, Math.max(0, (le - 0.25) / 0.75));
};

// @@canh 1
const DAN1: DanCanh = {
  nen: 'pho', gio: 'dem', y: 866, s: 1.2,
  nguoi: {randy: {...RANDY, x: 520, nhin: 1}},
};
const NHIP1: Nhip[] = [
  dungNoi({neo: 'Ba giờ sáng', ten: 'chào biển báo', phong: [1, 1.06], tam: [960, 540],
    nguoi: {randy: {tayP: 'gio', cuoi: true}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'randy', 0.3)},
      {loai: 'chu', chu: '03:00', tu: 0.15, x: 740, y: 160, co: 100},
      {loai: 'chu', chu: '17 TUỔI', tu: 0.9, x: 862, y: 440, co: 76, mau: MAU.vang},
      {loai: 'vat', lop: 'sau', C: <BienBao x={1130} y={870} s={1.2} />},
    ]}),
  dungNoi({neo: 'Ba giờ sáng', lech: 2.7, ten: 'bóng thành người', phong: [1.06, 1.14], tam: [960, 540],
    nguoi: {randy: {tayP: [[0, 128, 50], [0.4, 150, 20], [0.8, 118, 40], [1.2, 150, 20], [1.6, 118, 40], [2, 150, 20], [2.4, 128, 50]], dangTay: 'xoe', cuoi: true}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'randy', 0.3)},
      // Hai dòng chữ của nhịp trước ở lại thêm một lúc (tu âm: hiện sẵn, không bật lại), để chỗ nối nhịp không giật.
      {loai: 'chu', chu: '03:00', tu: -1, den: 0.9, x: 740, y: 160, co: 100},
      {loai: 'chu', chu: '17 TUỔI', tu: -1, den: 0.9, x: 862, y: 440, co: 76, mau: MAU.vang},
      // Bóng người hiện dần sau tấm biển: thứ cậu tưởng là mình thấy.
      {loai: 'vat', lop: 'sau', C: (n) => (
        <>
          <g opacity={n.gt([[0.5, 0], [1.5, 1]])}><BongLa x={1130} y={866} s={1.32} mau="#3D4795" /></g>
          <BienBao x={1130} y={870} s={1.2} bongNguoi={n.gt([[0.3, 0], [1.6, 1]])} />
        </>
      )},
      {loai: 'vat', tu: 0.7, C: (n) => <BongThoai x={610} y={310} dx={150} dy={-80} w={300} chu={['CHÀO ANH!']} co={48} t={n.khung / n.fps - 0.7} />},
    ]}),
  canMat({neo: 'Cậu chẳng bị ai', ten: 'mắt thâm quầng', ai: 'randy', nguoi: {randy: {ngaDau: 0.1}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'randy', n.gt([[0, 0.3], [1.2, 0.75], [1.6, 0.35], [2.8, 0.8]]))},
      {loai: 'chu', chu: 'ĐÊM THỨ 4', tu: 1.4, x: 1540, y: 300, co: 100},
    ]}),
  canVat({neo: 'Và cậu sẽ còn thức', ten: 'lịch lật', nen: DEM,
    vat: (n) => <ToLich x={960} y={550} s={2.5} t={n.tCanh} ngay={latTungTo(n.gt([[0.25, 4], [2.6, 11]]))} />}),
  conSo({neo: 'Và cậu sẽ còn thức', lech: 2.75, ten: '264 giờ', so: '264 GIỜ', nhan: '= 11 NGÀY LIỀN'}),
];
export const Canh1: React.FC = () => <CanhNhip dan={DAN1} nhip={NHIP1} />;

// @@canh 2
const DAN2: DanCanh = {
  nen: 'pho', gio: 'dem', y: 866, s: 1.2,
  nguoi: {
    ban: {...BAN, x: 560, nhin: 1, an: true},
    dan: {vai: 'sep', x: 1130, y: 1010, s: 1.4, nhin: 1},
  },
};
// Bục và tường cho hai nhịp sổ kỷ lục.
const PhongKyLuc = () => <Phang tuong="#D9A947" san="#A8714E" />;
const NHIP2: Nhip[] = [
  dungNoi({neo: 'Bây giờ, thử đặt', ten: 'nhấc đi, đặt vào', phong: [1, 1.06], tam: [800, 540], nguoi: {dan: {an: true}},
    them: [
      {loai: 'vat', lop: 'sau', C: <BienBao x={1130} y={870} s={1.2} />},
      {loai: 'vat', C: (n) => {
        const randy = n.gt([[0.55, 866], [1.1, -420]]);
        const ban = n.gt([[1.1, -420], [1.75, 866]]);
        const dau = n.khung < 1.1 * n.fps;
        const vai = dau ? n.gt([[0, -300], [0.45, 392]]) + randy - 866 : ban - 474 + n.gt([[2.15, 0], [2.75, -900]]);
        const dua = 0.07 * Math.sin(n.khung / 5) * (dau ? n.gt([[0.6, 0], [0.8, 1]]) : n.gt([[1.6, 1], [1.75, 0]]));
        return (
          <>
            {dau ? <Dv {...RANDY} x={560} y={randy} s={1.2} t={n.tCanh} nhin={1} may="lo" nghieng={dua} tham mi={0.3} />
              : <Dv {...BAN} x={560} y={ban} s={1.2} t={n.tCanh} nhin={1} may="lo" nghieng={dua} />}
            <BanTayLon x={560} y={vai} s={1.2} mo={dau ? n.gt([[0.4, 1], [0.6, 0]]) : n.gt([[1.85, 0], [2.1, 1]])} />
          </>
        );
      }},
    ]}),
  dungNoi({neo: 'Chỉ tưởng tượng', ten: 'đừng làm thử', phong: [1.55, 1.63], tam: [965, 445],
    nguoi: {
      ban: {an: false, may: 'lo', tay: 'chong-hong'},
      dan: {noi: true, may: 'gian', dangTay: 'nam', tayP: [[0, 158, 215], [0.35, 158, 165]], tayT: 'chong-hong', doCam: <BienCam x={0} y={0} s={0.95} />},
    }}),
  canVat({neo: 'Ngay cả Guinness', ten: 'gập sổ kỷ lục', nen: MAU.vangDat,
    vat: (n) => (
      <>
        <PhongKyLuc />
        <Dv vai="ong-lao" x={370} y={1010} t={n.tCanh} nhin={1} may="gian" phai="chi" trai="chong-hong" chiHuong={1} />
        <Hop x={790} y={880} w={860} h={400} mau={MAU.go} r={10} />
        <Hop x={750} y={860} w={940} h={36} mau="#BF8862" r={8} />
        <SoKyLuc x={1435} y={862} s={1.8} mo={n.gt([[1, 1], [1.5, 0]])} />
      </>
    )}),
  canVat({neo: 'Ngay cả Guinness', lech: 2.1, ten: 'khóa sổ', nen: MAU.vangDat, phong: [1, 1.05],
    vat: (n) => (
      <>
        <PhongKyLuc />
        <Hop x={600} y={880} w={720} h={400} mau={MAU.go} r={10} />
        <Hop x={560} y={860} w={800} h={36} mau="#BF8862" r={8} />
        <SoKyLuc x={960} y={862} s={2.05} khoa={n.gt([[0.1, 0], [0.8, 1]])} />
        <The x={960} y={970} w={760} h={110} chu="VÌ QUÁ NGUY HIỂM" co={72} s={spring(n.khung / n.fps - 0.9)} />
      </>
    ),
    them: [
      {loai: 'chu', chu: 'NGỪNG THEO DÕI', tu: 0.6, x: 960, y: 140, co: 130, mau: MAU.do},
    ]}),
];
export const Canh2: React.FC = () => <CanhNhip dan={DAN2} nhip={NHIP2} />;

// @@canh 3
const DAN3: DanCanh = {
  nen: 'lop-hoc', y: 1010,
  nguoi: {
    a: {vai: 'ban-hoc-1', x: 1170, an: true, nhin: 1},
    randy: {...RANDY, x: 1430, nhin: 1},
    b: {vai: 'ban-hoc-2', x: 1690, an: true, nhin: -1},
  },
};
const NHIP3: Nhip[] = [
  canMat({neo: 'Cậu học sinh ấy', ten: 'Randy Gardner', ai: 'randy', nguoi: {randy: {cuoi: [[0.3, 2.6]], tayP: 'gio'}},
    them: [{loai: 'C', lop: 'man', C: () => <The x={960} y={905} w={900} h={130} chu="RANDY GARDNER" co={92} />}]}),
  canVat({neo: 'Cậu học sinh ấy', lech: 2.2, ten: 'San Diego', nen: MAU.xanhReu, phong: [1, 1.05],
    vat: (n) => <BanDoMy x={960} y={540} s={2} ghim={n.gt([[0.2, 0], [1.1, 1]])} />}),
  dungNoi({neo: 'Cuối năm một nghìn', ten: 'hội thi khoa học', phong: [1, 1.02], tam: [960, 540],
    doi: {a: {an: false}, b: {an: false}, randy: {cuoi: true}},
    nguoi: {a: {cuoi: true, tayT: 'gio', tayP: 'buong'}, randy: {tay: 'buong'}, b: {cuoi: true, tayT: 'buong', tayP: 'chong-hong'}},
    them: [{loai: 'vat', lop: 'sau', C: (n) => (
      <Bang x={690} y={460}>
        <Chu chu="HỘI THI KHOA HỌC" x={-110} y={-215} co={78} net={900} mau={MAU.muc} can="middle" giua />
        <Nhom x={-110} y={30} s={spring(n.khung / n.fps - 0.5)}><Chu chu="1963" x={0} y={0} co={300} net={900} mau={MAU.do} can="middle" giua /></Nhom>
        <Chu chu="CUỐI NĂM" x={-110} y={-125} co={52} net={800} mau={MAU.xanhReu} can="middle" giua />
      </Bang>
    )}]}),
  dungNoi({neo: 'Cuối năm một nghìn', lech: 3, ten: 'ba người bạn', phong: [1.5, 1.62], tam: [1430, 450],
    nguoi: {
      a: {cuoi: true, ngaDau: 0.08, tayT: 'chong-hong', tayP: 'buong', nhin: 1},
      randy: {tay: 'buong'},
      b: {cuoi: true, ngaDau: -0.08, tayT: 'buong', tayP: 'chong-hong'},
    }}),
  dungNoi({neo: 'Người ta làm núi lửa', ten: 'núi lửa và cái gối', phong: [1, 1.05], tam: [960, 540],
    doi: {a: {an: true}, randy: {x: 1590, cuoi: false, nhin: -1}, b: {an: true}},
    nguoi: {randy: {tayT: 'chi', tayP: 'chong-hong', cuoi: [[1.7, 3.6]]}},
    them: [
      {loai: 'vat', C: (n) => (
        <>
          <BanHoiThi x={490} y={1016} w={760} mau="#2F8F9D" chu="NÚI LỬA" />
          <NuiLua x={490} y={708} s={1.45} t={n.tCanh} phun={n.gt([[0.2, 0], [1.6, 1]])} />
          <BanHoiThi x={1400} y={1016} w={860} mau={MAU.do} chu="DỰ ÁN: KHÔNG NGỦ" />
          <Goi x={1210} y={706} s={1.2} gach={n.gt([[1.8, 0], [2.5, 1]])} />
        </>
      )},
    ]}),
  canVat({neo: 'Còn bạn thì', ten: 'đèn rọi trúng bạn', nen: DEM, phong: [1.4, 1.5], tam: [960, 440],
    vat: (n) => {
      const mo = n.gt([[1.1, 0], [1.4, 1]]);
      return (
        <>
          <Hop x={-200} y={930} w={2320} h={400} mau="#161A44" />
          <DenRoi x={960} y={965} cao={880} rong={620} mo={mo} />
          <Dv {...BAN} x={960} y={970} t={n.tCanh} nhin={1} may="lo" {...doiDang(n, 'buong', 'om-dau', 1.0, 0.55)} />
        </>
      );
    },
    them: [
      {loai: 'chu', chu: 'BẠN', tu: 1.4, x: 430, y: 420, co: 140, mau: MAU.vang},
      {loai: 'chu', chu: 'ĐƯỢC', tu: 1.6, x: 1565, y: 340, co: 140, mau: MAU.vang},
      {loai: 'chu', chu: 'CHỌN!', tu: 1.6, x: 1565, y: 500, co: 140, mau: MAU.vang},
    ]}),
];
export const Canh3: React.FC = () => <CanhNhip dan={DAN3} nhip={NHIP3} />;

// @@canh 4
const DAN4: DanCanh = {
  nen: 'phong-ngu', gio: 'ngay', y: 1010,
  sauNguoi: <GiuongSau {...GIUONG} gio="ngay" />, che: <Chan {...GIUONG} gio="ngay" />,
  nguoi: {ban: {...BAN, x: 1080, y: 1000, nhin: 1}},
};
const NHIP4: Nhip[] = [
  dungNoi({neo: 'Đồng hồ bắt đầu chạy', ten: 'bấm giờ', phong: [1, 1.06], tam: [960, 540],
    nguoi: {ban: {cuoi: [[0.5, 3.6]], tayT: [[0, -78, 230], [0.5, -128, 10]], tayP: [[0, 78, 230], [0.5, 128, 10]], dangTay: 'nam', nhin: -1}},
    them: [
      {loai: 'nhan', nhan: 'THỨ HAI', giaTri: '07:00', tu: 0.2},
      {loai: 'vat', lop: 'sau', C: (n) => <DongHoBamGio x={350} y={650} s={1.35} gio={n.gt([[1.2, 0], [3.8, 0.9]])} bam={n.gt([[0.7, 0], [0.85, 1], [1, 1], [1.2, 0]])} />},
    ]}),
  canVat({neo: 'Ban ngày trôi qua', ten: 'đi làm', phong: [1.4, 1.48], tam: [880, 480],
    vat: (n) => (
      <>
        <VanPhong t={n.tCanh} gio="ngay" />
        <Dv vai="ban" x={860} y={1000} t={n.tCanh} nhin={1} cuoi trai="chong-hong" tayP={{x: 118, y: 128}} cam={<CocCaPhe x={14} y={0} s={0.85} t={n.tCanh} />} />
        <BanLam x={760} y={1016} gio="ngay" />
      </>
    ),
    them: [{loai: 'nhan', nhan: 'THỨ HAI', giaTri: '10:00', tu: -1}]}),
  canVat({neo: 'Ban ngày trôi qua', lech: 1.9, ten: 'về nhà', phong: [1.12, 1.18], tam: [960, 520],
    vat: (n) => (
      <>
        <Pho t={n.tCanh} gio="ngay" />
        <Dv vai="ban" x={600} y={866} s={1.2} t={n.tCanh} nhin={1} cuoi trai="chong-hong" phai="gio" />
        <Dv vai="ban-than" x={1060} y={866} s={1.2} t={n.tCanh} nhin={-1} cuoi trai="gio" phai="chong-hong" />
      </>
    ),
    them: [{loai: 'nhan', nhan: 'THỨ HAI', giaTri: '18:00', tu: -1}]}),
  canVat({neo: 'Nhưng trong người bạn', ten: 'adenosin', nen: MAU.ngoc, phong: [1, 1.06],
    vat: (n) => (
      <DauCat x={600} y={1120} s={1.36} mi={n.gt([[0, 0], [3.8, 0.3]])}>
        <DongHoCat {...CHO_CAT} t={n.tCanh} day={n.gt([[0, 0.03], [4, 0.3]])} />
      </DauCat>
    ),
    them: [
      {loai: 'chu', chu: 'ADENOSIN', tu: 1.2, x: 1410, y: 430, co: 140, mau: MAU.muc},
      {loai: 'chu', chu: 'thức càng lâu, tích càng nhiều', tu: 1.9, x: 1410, y: 560, co: 50, mau: MAU.muc},
    ]}),
  canVat({neo: 'Cứ hình dung', ten: 'cát đầy dần', nen: DEM, phong: [1, 1.12],
    vat: (n) => <DongHoCat x={960} y={960} s={2.8} t={n.tCanh} day={n.gt([[0, 0.3], [3, 0.92]])} />}),
  // Từ đây là buổi tối thứ Hai: phòng ngủ đêm, khác nền ban ngày của dàn cảnh.
  canVat({neo: 'Cứ hình dung', lech: 2.7, ten: 'mí mắt sụp', phong: [2.6, 2.75], tam: [1080, 350],
    vat: (n) => (
      <PhongGiuong t={n.tCanh} gio="dem">
        <Dv {...BAN} x={1080} y={1000} t={n.tCanh} nhin={-1} may="lo" ngaDau={0.16} mi={n.gt([[0, 0.25], [1.4, 0.95]])} />
      </PhongGiuong>
    )}),
  canVat({neo: 'Bạn pha một cốc', ten: 'cốc cà phê', phong: [1.3, 1.42], tam: [1080, 440],
    vat: (n) => {
      const nang = n.gt([[0, 0], [0.9, 1]]);
      return (
        <PhongGiuong t={n.tCanh} gio="dem">
          <Dv {...BAN} x={1080} y={1000} t={n.tCanh} nhin={1} mi={0.2} tayP={{x: 190 + 10 * nang, y: 215 - 65 * nang}}
            cam={<CocCaPhe x={0} y={0} s={1} ben={-1} t={n.tCanh} />} />
        </PhongGiuong>
      );
    }}),
  canVat({neo: 'Bạn pha một cốc', lech: 1.8, ten: 'bịt chuông', nen: '#F2B27A',
    vat: (n) => <Chuong x={960} y={935} s={2.35} t={n.tCanh} rung={1} bit={n.gt([[1.1, 0], [1.8, 1]])} />,
    them: [
      {loai: 'chu', chu: 'CHUÔNG BÁO BUỒN NGỦ', tu: 0, den: 1.8, x: 960, y: 140, co: 88, mau: MAU.muc},
      {loai: 'chu', chu: 'CÀ PHÊ BỊT TẠM', tu: 1.8, x: 960, y: 125, co: 96, mau: MAU.do},
    ]}),
];
export const Canh4: React.FC = () => <CanhNhip dan={DAN4} nhip={NHIP4} />;

// @@canh 5
const DAN5: DanCanh = {
  nen: 'phong-ngu', gio: 'dem', y: 1010,
  sauNguoi: <GiuongSau {...GIUONG} gio="dem" />, che: <Chan {...GIUONG} gio="dem" />,
  nguoi: {ban: {...BAN, x: 1080, y: 1000, nhin: -1}},
};
const NHIP5: Nhip[] = [
  dungNoi({neo: 'Đến nửa đêm', ten: 'nửa đêm', phong: [1, 1.06], tam: [960, 540], nguoi: {ban: {may: 'lo', tay: 'buong'}},
    them: [
      {loai: 'nhan', nhan: 'THỨ HAI', giaTri: '24:00', tu: -1},
      {loai: 'vat', lop: 'sau', C: (n) => <DongHoTreo x={345} y={455} s={1.25} gio={n.gt([[0, 23.6], [0.6, 24]])} />},
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 0.35)},
      {loai: 'chu', chu: 'THỨC 17 GIỜ', tu: 0.8, x: 345, y: 715, co: 74},
    ]}),
  canVat({neo: 'Lúc này, bạn kém', ten: 'tương đương 0,05%', nen: MAU.troi,
    vat: (n) => (
      <>
        <Phang tuong={MAU.troi} san="#83BFC6" />
        <Dv {...BAN} x={470} y={1010} t={n.tCanh} nhin={1} may="lo" mi={0.45} tham nghieng={0.11 * Math.sin(n.tCanh * 1.9)} ngaDau={0.12 * Math.sin(n.tCanh * 1.9 + 1)}
          trai="chong-hong" tayP={{x: 122, y: 130}} cam={<LyNuoc x={0} y={0} t={n.tCanh} muc={0.7} />} />
        <KimDo x={1330} y={600} s={2.1} muc={n.gt([[0.6, 0], [2.4, 0.4]]) + 0.008 * Math.sin(n.tCanh * 13)} giaTri="0,05%" />
      </>
    ),
    them: [{loai: 'chu', chu: 'THỨC 17 GIỜ', tu: 0.2, x: 1330, y: 160, co: 100}]}),
  canMat({neo: 'Bạn chưa uống', ten: 'ly nước lọc', ai: 'ban',
    nguoi: {ban: {nhin: 1, may: 'lo', tayP: [[0, 112, 118]], dangTay: 'nam', ngaDau: 0.14, doCam: (n) => <LyNuoc x={0} y={0} s={0.8} t={n.tCanh} muc={0.7} />}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 0.5)},
      {loai: 'vat', C: (n) => <GanDau vai="ban" x={1080} y={1000} s={1.4} t={n.tCanh} ngaDau={0.14}><SaoQuay t={n.tCanh} /></GanDau>},
      {loai: 'chu', chu: 'CHỈ LÀ NƯỚC LỌC!', tu: 0.4, x: 390, y: 330, co: 66},
    ]}),
  dungNoi({neo: 'Hai giờ, ba giờ', ten: 'sóng buồn ngủ', phong: [1, 1.05], tam: [960, 540],
    nguoi: {ban: {may: 'lo', tay: 'buong', doCam: null, nhin: -1}},
    them: [
      {loai: 'vat', lop: 'sau', C: (n) => <DongHoTreo x={370} y={400} s={1} gio={n.gt([[0, 2], [2, 4]])} />},
      {loai: 'vat', C: (n) => MiCua(n, 'ban', n.gt([[0, 0.4], [3, 0.75]]))},
      {loai: 'vat', C: (n) => <SongBuonNgu x={0} y={0} t={n.tCanh} muc={n.gt([[0, 0.28], [3.4, 0.56]])} />},
      {loai: 'chu', chu: '02:00', tu: 0, x: 250, y: 150, co: 90},
      {loai: 'chu', chu: '03:00', tu: 0.6, x: 560, y: 150, co: 90},
      {loai: 'chu', chu: '04:00', tu: 1.2, x: 870, y: 150, co: 90, mau: MAU.vang},
      {loai: 'chu', chu: 'CƠN BUỒN NGỦ', tu: 2, x: 480, y: 860, co: 90},
    ]}),
  dungNoi({neo: 'Cái gối nhìn bạn', ten: 'nhìn cái gối', phong: [1.45, 1.6], tam: [1090, 470],
    doi: {ban: {x: 900}}, nguoi: {ban: {nhin: 1, may: 'lo', ngaDau: 0.1}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 0.3)},
      {loai: 'vat', C: (n) => <Goi x={1300} y={664} s={1.35} t={n.tCanh} mat="buon" nhin={-1} xoay={-0.05 + 0.03 * Math.sin(n.tCanh * 2)} />},
    ]}),
  canVat({neo: 'Bảy giờ sáng thứ Ba', ten: 'mặt trời mọc', nen: '#F7D9A0', phong: [1, 1.06],
    vat: (n) => (
      <>
        <MatTroi x={960} y={800} s={1.5} t={n.tCanh} cao={n.gt([[0, 0.1], [2.4, 1]])} />
        {[0, 1, 2, 3].map((i) => <Oval key={i} x={i * 700 - 120} y={1010} rx={560} ry={240} mau={i % 2 ? '#A9CC7C' : MAU.co} />)}
        <Hop x={-200} y={960} w={2320} h={400} mau={MAU.co} />
        <Dv {...BAN_TOC_DUNG} x={620} y={1010} t={n.tCanh} nhin={1} may="lo" mi={0.4} tham ngaDau={0.08} />
        <DongHoBamGio x={1480} y={560} s={1.7} gio={n.gt([[0, 17], [1.9, 24]])} />
      </>
    ),
    them: [{loai: 'nhan', nhan: 'THỨ BA', giaTri: '07:00', tu: 0.1}]}),
  canVat({neo: 'Con số kia', ten: 'gấp đôi 0,1%', nen: '#F2B27A', phong: [1, 1.1],
    vat: (n) => <KimDo x={840} y={600} s={2.4} muc={n.gt([[0.3, 0.4], [1.5, 0.8]]) + 0.008 * Math.sin(n.tCanh * 13)} giaTri={n.khung < 1.1 * n.fps ? '0,05%' : '0,1%'} />,
    them: [
      {loai: 'chu', chu: 'THỨC 24 GIỜ', tu: 1.1, x: 840, y: 110, co: 100, mau: MAU.muc},
      {loai: 'chu', chu: 'GẤP ĐÔI', tu: 1.1, x: 1560, y: 560, co: 110, mau: MAU.do},
    ]}),
  canVat({neo: 'Tệ hơn, não bạn', ten: 'não tự tắt', nen: DEM,
    vat: (n) => {
      const bat = n.gt([[0.9, 1], [1.1, 0], [2, 0], [2.2, 1]]);
      return (
        <>
          <Nao x={640} y={550} s={2.5} t={n.tCanh} bat={bat} mat />
          <CongTac x={1480} y={540} s={2.6} bat={bat} />
        </>
      );
    }}),
  conSo({neo: 'Tệ hơn, não bạn', lech: 2.5, ten: '30 giây', so: '30 GIÂY', nhan: 'có khi chưa đầy 1 giây, có khi tới 30 giây', mau: '#343149'}),
  canVat({neo: 'Bạn không điều khiển', ten: 'không hay biết', nen: MAU.troi,
    vat: (n) => {
      const ngu = n.gt([[0.4, 0.2], [0.6, 1], [2.3, 1], [2.45, 0.2]]);
      const nga = 0.05 + 0.2 * (ngu - 0.2);
      return (
        <>
          <Dv {...BAN_TOC_DUNG} x={960} y={CAN.y} s={CAN.s} t={n.tCanh} nhin={1} mi={ngu} tham cuoi={ngu < 0.5} ngaDau={nga} />
          {n.khung > 2.45 * n.fps ? <BongThoai x={1200} y={560} dx={330} dy={-210} w={560} h={200} chu={['MÌNH CÓ', 'NGỦ ĐÂU!']} co={70} t={n.khung / n.fps - 2.45} /> : null}
        </>
      );
    },
    them: [{loai: 'chu', chu: 'Z Z Z', tu: 0.55, den: 2.45, x: 1430, y: 260, co: 130}]}),
  canVat({neo: 'Thử tính nhé', ten: '60 km/h', nen: MAU.troi, phong: [1, 1.05],
    vat: (n) => (
      <>
        <DuongTrong quang={n.tCanh * 1100} />
        <XeHoi x={960} y={905 + 2 * Math.sin(n.tCanh * 17)} s={1.6} quang={(n.tCanh * 1100) / 1.6} />
        <TaiXe x={960} y={905 + 2 * Math.sin(n.tCanh * 17)} s={1.6} t={n.tCanh} mi={0.4} ngaDau={0.04} />
      </>
    ),
    them: [{loai: 'chu', chu: '60 KM/H', tu: 0.6, x: 960, y: 220, co: 170, mau: MAU.muc}]}),
  canVat({neo: 'Thử tính nhé', lech: 2.5, ten: 'lịm đi 3 giây', nen: '#BFE3EC', phong: [1, 1.05],
    vat: (n) => (
      <>
        <Dv vai="ban-toc-dung" ao="aoThun" x={860} y={CAN.y} s={CAN.s} t={n.tCanh} nhin={1} may="lo" mi={n.gt([[0, 0.4], [0.5, 1]])} tham ngaDau={n.gt([[0.2, 0.05], [1, 0.32]])}
          tayT={{x: -52, y: 172}} tayP={{x: 112, y: 172}} cam={<VoLang x={-82} y={14} s={0.3} />} />
      </>
    ),
    them: [{loai: 'chu', chu: '3 GIÂY', tu: 0, x: 1530, y: 260, co: 140, mau: MAU.do}]}),
  canVat({neo: 'Thử tính nhé', lech: 4.4, ten: '50 mét', nen: MAU.troi, phong: [1, 1.03],
    vat: (n) => {
      const di = 4840 + n.gt([[0, 0], [2.4, 2100]]);
      return (
        <>
          <DuongTrong quang={di} />
          <XeHoi x={1340} y={905 + 2 * Math.sin(n.tCanh * 17)} s={1.35} quang={di / 1.35} thuoc={n.gt([[0, 0], [1.6, 600]])} />
          <TaiXe x={1340} y={905 + 2 * Math.sin(n.tCanh * 17)} s={1.35} t={n.tCanh} mi={1} ngaDau={0.5} />
        </>
      );
    },
    them: [{loai: 'chu', chu: '60 KM/H × 3 GIÂY = 50 M', tu: 0.4, x: 960, y: 220, co: 110, mau: MAU.muc}]}),
];
export const Canh5: React.FC = () => <CanhNhip dan={DAN5} nhip={NHIP5} />;

// @@canh 6
const DAN6: DanCanh = {
  nen: 'phong-ngu', gio: 'ngay', y: 1010,
  sauNguoi: <GiuongSau {...GIUONG} gio="ngay" />, che: <Chan {...GIUONG} gio="ngay" />,
  nguoi: {
    ban: {...BAN_TOC_DUNG, x: 1080, y: 1000, nhin: -1},
    cungPhong: {vai: 'ban-than', x: 400, y: 1040, nhin: 1, an: true},
  },
};
const NHIP6: Nhip[] = [
  canMat({neo: 'Khoảng chín giờ sáng', ten: 'chạm đáy', ai: 'ban', nguoi: {ban: {may: 'lo', ngaDau: -0.2, nhin: 1}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', n.gt([[0, 0.6], [1.2, 0.9], [1.5, 0.6], [2.4, 1]]))},
      {loai: 'nhan', nhan: 'THỨ BA', giaTri: '09:00', tu: 0.1},
    ]}),
  canVat({neo: 'Khoảng chín giờ sáng', lech: 2, ten: 'đỉnh buồn ngủ', nen: MAU.kem, phong: [1, 1.05],
    vat: (n) => (
      <>
        <BieuDo x={960} y={880} s={1.6} muc={n.gt([[0, 0.05], [2.2, 1]])} />
        <Chu chu="GIỜ THỨC" x={1632} y={945} co={64} net={900} mau={MAU.thanToi} can="end" giua />
      </>
    )}),
  canVat({neo: 'Rồi lạ thay', ten: 'tỉnh ra', phong: [1.4, 1.5], tam: [900, 440],
    vat: (n) => (
      <>
        <PhongNgu t={n.tCanh} gio="ngay" />
        <Dv {...BAN_TOC_DUNG} x={900} y={1010} t={n.tCanh} nhin={1} may={n.khung < 1.2 * n.fps ? 'lo' : 'thuong'} tham
          mi={n.gt([[0.7, 0.8], [1.2, 0]])} ngaDau={n.gt([[0.7, 0.2], [1.2, -0.04]])} trai="buong" tayP={doiDang(n, 'buong', 'gio', 1.2).tayP} />
      </>
    ),
    them: [{loai: 'chu', chu: 'TỈNH HƠN?', tu: 1.4, x: 400, y: 330, co: 110, mau: MAU.muc}]}),
  canVat({neo: 'Bạn đắc ý', ten: 'siêu nhân', nen: MAU.vang, phong: [1.05, 1.18], tam: [960, 500],
    vat: (n) => (
      <>
        {Array.from({length: 8}, (_, i) => (
          <Nhom key={i} x={960} y={560} xoay={(i * Math.PI) / 4 + n.tCanh * 0.1}><path d="M0 0L-190 -1500H190Z" fill="#F9B92C" /></Nhom>
        ))}
        <AoChoang x={960} y={940} s={1.45} t={n.tCanh} phan="sau" bay={1} />
        <Dv {...BAN_TOC_DUNG} x={960} y={940} s={1.45} t={n.tCanh} nhin={1} cuoi tham mi={0.12} trai="chong-hong" phai="chong-hong" ngaDau={-0.06} />
        <AoChoang x={960} y={940} s={1.45} t={n.tCanh} phan="truoc" bay={1} />
      </>
    ),
    them: [{loai: 'chu', chu: 'SIÊU NHÂN?', tu: 0.8, x: 1500, y: 330, co: 100, mau: MAU.do}]}),
  canVat({neo: 'Rất tiếc, đó chỉ', ten: 'đồng hồ đẩy lưng', nen: MAU.troi, phong: [1.5, 1.6], tam: [960, 515],
    vat: (n) => {
      const day = 0.5 + 0.5 * Math.sin(n.tCanh * 6);
      const p = {x: 1130, y: 1010, s: 1.4, t: n.tCanh};
      return (
        <>
          <Phang tuong="#97CED1" san="#DDBB92" />
          <DongHoBaoThuc x={640 + 12 * day} y={1010} s={2.6} t={n.tCanh} gio={9 + n.tCanh * 0.4} tayChan />
          <Dv {...BAN_TOC_DUNG} {...p} nhin={1} may="lo" tham mi={0.15} nghieng={0.08 + 0.05 * day} trai="gio" phai="gio" />
        </>
      );
    },
    them: [{loai: 'vat', tu: 0.8, C: (n) => <The x={960} y={790} w={700} h={96} chu="ĐỒNG HỒ SINH HỌC" co={64} nen={MAU.vang} s={spring(n.khung / n.fps - 0.8)} />}]}),
  canVat({neo: 'Món nợ ngủ', ten: 'người thu nợ', nen: '#E3B565', phong: [1.9, 2.05], tam: [1230, 780],
    vat: (n) => (
      <>
        <Phang tuong="#E3B565" san="#A8714E" />
        <CanhCua x={1330} y={1010} s={1.4} mo={n.gt([[0.7, 0], [1.2, 1]])} trong="#5B5F9E">
          <Goi x={22} y={0} s={0.88} t={n.tCanh} mat="doNo" nhin={-1} />
        </CanhCua>
      </>
    ),
    them: [{loai: 'chu', chu: 'NỢ NGỦ:', tu: 1.2, x: 430, y: 380, co: 120, mau: MAU.do}, {loai: 'chu', chu: '1 ĐÊM', tu: 1.2, x: 430, y: 530, co: 150, mau: MAU.do}]}),
  canVat({neo: 'Trong một thí nghiệm', ten: 'thí nghiệm 35 giờ', phong: [1, 1.05],
    vat: (n) => (
      <>
        <PhongKham t={n.tCanh} gio="ngay" />
        <Dv vai="bac-si" x={400} y={1010} t={n.tCanh} nhin={1} trai="chong-hong" phai="chi" chiHuong={1} />
        <Dv vai="dong-nghiep" ao="aoThun" x={1640} y={1010} t={n.tCanh} nhin={-1} may="lo" mi={0.7} tham ngaDau={0.16} />
        <Dv vai="co-giao" ao="aoThun" x={1360} y={1010} t={n.tCanh} nhin={-1} may="lo" mi={0.6} tham ngaDau={-0.14} />
        <Dv vai="ong-lao" ao="aoThun" x={1080} y={1010} t={n.tCanh} nhin={-1} may="lo" mi={0.8} tham ngaDau={0.12} />
        <The x={1360} y={770} w={780} h={150} chu="THỨC 35 GIỜ" co={104} nen={MAU.vang} s={spring(n.khung / n.fps - 1.1)} />
      </>
    )}),
  canVat({neo: 'Trong một thí nghiệm', lech: 3.3, ten: 'ảnh khó chịu', nen: MAU.xanhReu,
    vat: (n) => <AnhKhoChiu x={960} y={540} s={2.5} xoe={n.gt([[0.1, 0], [0.9, 1]])} />}),
  canVat({neo: 'Vùng cảm xúc', ten: 'hơn 60%', nen: DEM,
    vat: (n) => (
      <>
        <Nao x={510} y={520} s={2.1} t={0} camXuc={n.gt([[0.3, 0], [1, 0.25]])} />
        <Nao x={1410} y={520} s={2.1} t={n.tCanh} camXuc={n.gt([[0.3, 0], [1.6, 1]])} />
        <The x={510} y={880} w={560} chu="ĐƯỢC NGỦ" co={64} />
        <The x={1410} y={880} w={560} chu="THỨC 35 GIỜ" co={64} nen={MAU.vang} />
      </>
    ),
    them: [{loai: 'chu', chu: 'MẠNH HƠN TRÊN 60%', tu: 1.8, x: 1200, y: 150, co: 110, mau: MAU.vang}]}),
  dungNoi({neo: 'Sáu giờ chiều', ten: 'đến lượt bạn', phong: [1, 1.05], tam: [960, 540],
    doi: {cungPhong: {an: false, tayP: [[0, 96, 190]], tayT: [[0, -40, 240]], dangTay: 'nam', tayCam: 'T', doCam: <Khoai x={0} y={48} s={0.8} />}},
    nguoi: {ban: {nhin: -1, may: 'lo', tay: 'chong-hong'}, cungPhong: {cuoi: true}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 0.3)},
      {loai: 'nhan', nhan: 'THỨ BA', giaTri: '18:00', tu: 0.1},
    ]}),
  canMat({neo: 'Bạn cùng phòng', ten: 'nhai khoai', ai: 'cungPhong',
    nguoi: {cungPhong: {tayCam: 'P', noi: [[0.3, 2.2]], tayT: 'buong', tayP: [[0, 70, 110], [0.3, 46, 76]], dangTay: 'nam', doCam: (n) => <Khoai x={0} y={0} s={0.6} kieu="mieng" can={n.gt([[0.3, 0], [0.5, 0.9]])} />}},
    them: [
      {loai: 'chu', chu: 'RỘP!', tu: 0.3, x: 1510, y: 330, co: 200, mau: MAU.do},
      {loai: 'chu', chu: 'RỘP!', tu: 1.3, x: 380, y: 760, co: 150, mau: MAU.do},
    ]}),
  canMat({neo: 'Bạn cùng phòng', lech: 2, ten: 'bốc khói đầu', ai: 'ban', nguoi: {ban: {may: 'gian', nhin: -1}, cungPhong: {an: true}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 0.3)},
      {loai: 'vat', C: (n) => <GanDau vai="ban-toc-dung" x={1080} y={1000} s={1.4} t={n.tCanh} nhin={-1}><Khoi t={n.tCanh} /></GanDau>},
      {loai: 'chu', chu: 'RỘP!', tu: -1, x: 360, y: 250, co: 130, mau: MAU.do},
      {loai: 'chu', chu: 'RỘP!', tu: -1, x: 1560, y: 330, co: 160, mau: MAU.do},
      {loai: 'chu', chu: 'RỘP!', tu: 0.1, x: 330, y: 700, co: 190, mau: MAU.do},
    ]}),
];
export const Canh6: React.FC = () => <CanhNhip dan={DAN6} nhip={NHIP6} />;

// @@canh 7
const DAN7: DanCanh = {
  nen: 'phong-ngu', gio: 'ngay', y: 1010,
  sauNguoi: <GiuongSau {...GIUONG} gio="ngay" />, che: <Chan {...GIUONG} gio="ngay" />,
  nguoi: {ban: {...BAN_TOC_DUNG, x: 1080, y: 1000, nhin: -1}},
};
const NHIP7: Nhip[] = [
  canVat({neo: 'Tiếp theo là đôi mắt', ten: 'đôi mắt', nen: MAU.troi, phong: [1, 1.12],
    vat: (n) => <Dv {...BAN_TOC_DUNG} x={860} y={540 + 494 * 10} s={10} t={0.9} nhin={1} may="lo" mi={n.gt([[0, 0.9], [0.4, 0.2], [0.9, 0.55]])} tham />}),
  canVat({neo: 'Ngay trong ngày thứ hai', lech: 0.2, ten: 'tivi nhòe', nen: '#E3B565', phong: [1, 1.08],
    vat: (n) => {
      const lech = 34 + 22 * Math.sin(n.tCanh * 1.7);
      const tivi = <Tivi x={960} y={960} s={2.2} t={n.tCanh} nhieu={0.25} />;
      return (
        <>
          <Phang tuong="#E3B565" san="#A8714E" />
          <g opacity={0.55}><Nhom x={-lech} y={-10}>{tivi}</Nhom></g>
          <g opacity={0.55}><Nhom x={lech} y={10}>{tivi}</Nhom></g>
        </>
      );
    },
    them: [{loai: 'nhan', nhan: 'RANDY', giaTri: 'NGÀY 2', tu: 0.1}]}),
  canVat({neo: 'Ngay trong ngày thứ hai', lech: 3, ten: 'bỏ tivi', nen: '#E3B565', phong: [1, 1.06],
    vat: (n) => (
      <>
        <Phang tuong="#E3B565" san="#A8714E" />
        <Tivi x={1370} y={1010} s={1.6} t={n.tCanh} bat={n.gt([[0.5, 1], [0.8, 0]])} />
        <Dv {...RANDY} x={640} y={1010} t={n.tCanh} nhin={-1} may="lo" mi={n.gt([[0, 0.5], [2, 0.9]])} tham ngaDau={-0.12} trai="chong-hong" phai="buong" />
      </>
    ),
    them: [{loai: 'nhan', nhan: 'RANDY', giaTri: 'NGÀY 2', tu: -1}]}),
  canVat({neo: 'Theo các nghiên cứu', ten: 'phòng méo', nen: MAU.troi, phong: [1, 1.03],
    vat: (n) => {
      const k = n.gt([[0.6, 0], [2.4, 1]]);
      const sx = 1 + k * 0.1 * Math.sin(n.tCanh * 1.8), xien = k * 9 * Math.sin(n.tCanh * 1.3);
      return (
        <g transform={`translate(960 540) skewX(${xien}) skewY(${xien * 0.35}) scale(${1.1 * sx} ${1.1 * (2 - sx)}) translate(-960 -540)`}>
          <PhongNgu t={n.tCanh} gio="ngay" />
          <GiuongSau {...GIUONG} gio="ngay" />
          <Dv {...BAN_TOC_DUNG} x={1080} y={1000} t={n.tCanh} nhin={-1} may="lo" tham mi={0.2} trai="om-dau" phai="om-dau" />
          <Chan {...GIUONG} gio="ngay" />
        </g>
      );
    },
    them: [{loai: 'chu', chu: 'SAU 1 ĐÊM', tu: 1.2, x: 420, y: 240, co: 110, mau: MAU.muc}]}),
  canVat({neo: 'Theo các nghiên cứu', lech: 3.4, ten: 'đồ vật méo', nen: '#C9B6E4', phong: [1, 1.05],
    vat: (n) => {
      const m = (i: number) => Math.sin(n.tCanh * 2 + i * 2);
      return (
        <>
          <Phang tuong="#C9B6E4" san="#8E7BB5" />
          <g transform={`translate(420 1010) scale(${1.5 + 0.5 * m(0)} ${1.9 - 0.5 * m(0)})`}><Ghe x={0} y={0} t={n.tCanh} /></g>
          <g transform={`translate(960 430) skewX(${22 * m(1)}) scale(${1.7 + 0.4 * m(1)} ${1.7 - 0.4 * m(1)})`}><DongHoTreo x={0} y={0} gio={7} /></g>
          <g transform={`translate(1500 1010) scale(${2 - 0.6 * m(2)} ${1.9 + 0.6 * m(2)})`}><ChauCay x={0} y={0} lac={0.4 * m(3)} /></g>
        </>
      );
    }}),
  canVat({neo: 'Có người thấy căn phòng', ten: 'phòng rộng ra', nen: MAU.troi, phong: [1, 1.02],
    vat: (n) => {
      const s = n.gt([[0.2, 1.4], [1.9, 0.5]]);
      const k = 0.35 + s * 0.4;   // cỡ bức tường trong cùng so với khung
      const [x0, x1, y0, y1] = [960 - 1160 * k, 960 + 1160 * k, 560 - 560 * k, 560 + 380 * k];
      return (
        <>
          <Hop x={-200} y={-200} w={2320} h={1480} mau="#84BFC4" />
          <path d={`M-200 -200H2120L${x1} ${y0}H${x0}Z`} fill="#D9F0F1" />
          <path d={`M-200 1280H2120L${x1} ${y1}H${x0}Z`} fill="#DDBB92" />
          <Hop x={x0} y={y0} w={x1 - x0} h={y1 - y0} mau={MAU.troi} />
          <Dv {...BAN_TOC_DUNG} x={960} y={y1 + 60} s={s * 0.9} t={n.tCanh} nhin={1} may="lo" trai="om-dau" phai="om-dau" />
        </>
      );
    }}),
  canVat({neo: 'Có người thấy căn phòng', lech: 2.1, ten: 'chậu cây lắc lư', nen: MAU.troi, phong: [1, 1.05],
    vat: (n) => (
      <>
        <Phang tuong="#97CED1" san="#DDBB92" />
        <ChauCay x={1330} y={1010} s={2.4} t={n.tCanh} lac={Math.sin(n.tCanh * 5)} />
        <Dv {...BAN_TOC_DUNG} x={560} y={1010} t={n.tCanh} nhin={1} may="lo" mi={0.1} tham trai="chong-hong" phai="chi" chiHuong={1} />
      </>
    )}),
  conSo({neo: 'Bảy giờ sáng thứ Tư', ten: '48 giờ', so: '48 GIỜ', nhan: 'THỨ TƯ, 07:00', mau: '#2F6FB5'}),
  dungNoi({neo: 'Cái ghế ở góc', ten: 'ghế nhích', phong: [1, 1.05], tam: [960, 540], nguoi: {ban: {nhin: -1, may: 'lo', tay: 'buong'}},
    them: [
      {loai: 'vat', C: (n) => <Ghe x={420} y={1010} s={1.6} t={n.tCanh} buoc={n.gt([[1, 0], [1.6, 1]])} />},
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 0.25)},
    ]}),
  // Nắm tay nhỏ có bóng viền, chỉ che một mắt; mắt kia nhắm.
  canVat({neo: 'Bạn dụi mắt', lech: -0.3, ten: 'dụi mắt', nen: '#97CED1', phong: [1, 1.05],
    vat: (n) => {
      const tay: Tay = {x: -43 + 3 * Math.sin(n.khung * 0.75), y: 2 + 3 * Math.cos(n.khung * 0.75), khuyu: [-118, 122]};
      return (
        <Dv {...BAN_TOC_DUNG} x={960} y={CAN.y} s={CAN.s} t={n.tCanh} nhin={-1} may="lo" mi={1} tham mat={[HAI_MAT[0]]} banTay={19}
          tayT={tay} camBen="T" cam={<Oval x={1} y={2} rx={22.5} ry={22.5} mau="#7A3A2C70" />} />
      );
    }}),
  canVat({neo: 'Bạn dụi mắt', lech: 1.2, ten: 'ghế huýt sáo', nen: '#97CED1', phong: [1, 1.08],
    vat: (n) => <><Phang tuong="#97CED1" san="#DDBB92" /><Ghe x={960} y={1010} s={2.4} t={n.tCanh} huytSao /></>}),
  canVat({neo: 'Tin vui là', ten: '2/11 ngày', nen: MAU.ngoc, phong: [1, 1.05],
    vat: (n) => {
      const buon = n.khung > 1.8 * n.fps;
      return (
        <>
          <Dv {...BAN_TOC_DUNG} x={960} y={1690} s={2.2} t={n.tCanh} nhin={1} cuoi={!buon} may={buon ? 'lo' : 'thuong'} mi={0.15} tham {...doiDang(n, 'chong-hong', 'om-dau', 1.7)} />
          <ThanhTienDo x={960} y={215} s={1.2} so={n.gt([[0.1, 0], [1.3, 2]])} />
        </>
      );
    },
    them: [{loai: 'chu', chu: 'CÒN 9 NGÀY', tu: 2, x: 1530, y: 500, co: 96, mau: MAU.muc}]}),
  canVat({neo: 'Đến ngày thứ ba', ten: 'buồn nôn, loạng choạng', nen: '#CADB73', phong: [1.12, 1.2], tam: [960, 580],
    vat: (n) => {
      const nghieng = 0.16 * Math.sin(n.tCanh * 2.4);
      const ngaDau = 0.14 * Math.sin(n.tCanh * 2.4 + 0.8);
      return (
        <>
          <Phang tuong="#CADB73" san="#8FA653" />
          <Dv {...RANDY} x={960} y={1010} t={n.tCanh} nhin={1} may="lo" mi={0.45} tham goi={10 * Math.sin(n.tCanh * 3)}
            nghieng={nghieng} ngaDau={ngaDau} tayT={{x: 4, y: 206, khuyu: [-104, 172]}} tayP={{x: 78, y: 274, khuyu: [90, 188]}} />
          <GanDau vai={RANDY.vai} x={960} y={1010} s={1.4} t={n.tCanh} nghieng={nghieng} ngaDau={ngaDau}><SaoQuay t={n.tCanh} /></GanDau>
        </>
      );
    },
    them: [{loai: 'nhan', nhan: 'RANDY', giaTri: 'NGÀY 3', tu: 0.1}]}),
  canVat({neo: 'Đến ngày thứ ba', lech: 3.3, ten: 'líu lưỡi', nen: '#CADB73', phong: [1, 1.06],
    vat: (n) => (
      <>
        <Dv {...RANDY} x={620} y={CAN.y + 60} s={CAN.s} t={n.tCanh} nhin={1} may="lo" mi={0.4} tham ngaDau={n.gt([[0.2, 0], [0.9, 0.1]])} />
        <LuoiThatNut x={900} y={730} s={1.55 * spring(n.khung / n.fps)} t={n.tCanh} />
      </>
    )}),
  canVat({neo: 'Nhưng đó mới chỉ', ten: 'cơ thể lên tiếng', nen: MAU.kem, phong: [1, 1.05],
    vat: (n) => {
      const t = n.khung / n.fps;
      return (
        <>
          <Phang tuong="#CADB73" san="#8FA653" />
          <Dv {...RANDY} x={960} y={1010} s={1.5} t={n.tCanh} nhin={1} may="lo" mi={0.4} tham />
          <BongThoai x={1040} y={320} dx={380} dy={-60} w={420} chu={['LÍU LƯỠI']} co={64} mau={MAU.do} t={t - 0.2} />
          <BongThoai x={880} y={620} dx={-400} dy={-60} w={440} chu={['BUỒN NÔN']} co={64} mau={MAU.do} t={t - 0.6} />
          <BongThoai x={1040} y={880} dx={400} dy={-90} w={520} chu={['LOẠNG CHOẠNG']} co={64} mau={MAU.do} t={t - 0.85} />
        </>
      );
    }}),
  canVat({neo: 'Chẳng bao lâu nữa', ten: 'não làm đạo diễn', nen: DEM, phong: [1, 1.08], tam: [960, 520],
    vat: (n) => (
      <>
        <Hop x={-200} y={960} w={2320} h={400} mau="#161A44" />
        <DenRoi x={860} y={1012} cao={940} rong={900} mo={n.gt([[0.3, 0], [0.6, 1]])} />
        <Ghe x={860} y={1012} s={1.7} kieu="daoDien" />
        <Nao x={860} y={560} s={1.7} t={n.tCanh} daoDien />
        {n.khung > 1.2 * n.fps ? <BongThoai x={1260} y={590} dx={280} dy={-190} w={420} h={200} chu={['DIỄN!']} co={96} mau={MAU.do} t={n.khung / n.fps - 1.2} /> : null}
      </>
    )}),
  canVat({neo: 'Chẳng bao lâu nữa', lech: 3.1, ten: 'bóng lạ ở cửa', nen: DEM, phong: [1, 1.15], tam: [1240, 560],
    vat: (n) => (
      <>
        <Phang tuong={DEM} san="#161A44" />
        <CanhCua x={1240} y={1010} s={1.45} mo={n.gt([[0.2, 0], [1.6, 1]])} mau="#5C4A7C" trong="#F2C879">
          <BongLa x={34} y={0} s={0.98} />
        </CanhCua>
      </>
    ),
    them: [
      {loai: 'chu', chu: 'CHƯƠNG 2', tu: 1.2, x: 380, y: 520, co: 100},
    ]}),
];
export const Canh7: React.FC = () => <CanhNhip dan={DAN7} nhip={NHIP7} />;
