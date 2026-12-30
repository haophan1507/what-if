// wi001, chương 2: ba buổi sáng của dịch giả, nhà báo, nhà toán học ở thế giới không có AI.
// Cách viết: references/viet-canh.md. Hình có sẵn: references/danh-muc.md.
import {Chan, GIUONG, GiuongSau} from '../../hinh/canh/PhongNgu';
import {BanLam} from '../../hinh/canh/VanPhong';
import {Chu} from '../../hinh/chu';
import {Hop, Nhom} from '../../hinh/co-so';
import {DauHoi, DauTich, MuiTen, VuongMien} from '../../hinh/do/do-ky-hieu';
import {CanhCua} from '../../hinh/do/do-minh-hoa';
import {ToBao} from '../../hinh/do/do-pho';
import {CocCaPhe, LyNuoc} from '../../hinh/do/do-quan-nuoc';
import {ToLich} from '../../hinh/do/do-so-lieu';
import {BangDen, CuonSach} from '../../hinh/do/do-truong-hoc';
import {DienThoai, MayGhiAm, MayTinh, TapHoSo} from '../../hinh/do/do-van-phong';
import {HinhThat} from '../../hinh/hinh-that';
import {MAU} from '../../hinh/mau';
import {NAM} from './chung';
import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {canMat, canVat, conSo, dungNoi} from '../../hoat-hinh/khuon';
import {CanhNhip, type DanCanh, type Nhip, type NhipNay, type Tg} from '../../hoat-hinh/nhip';
import {DEM, MiCua, SaoQuay, The, hinhThatKin} from '../../hoat-hinh/phu';

const HT = (ten: string) => `wi001/hinh-that/${ten}`;
// Hình thật đã tải về. Tệp chưa có trong danh sách này thì nhịp dùng hình phẳng thay thế (tham số `thay`).
const DA_CO: string[] = ['bang-den.jpg', 'chong-sach.jpg', 'may-danh-chu.jpg', 'doi-tinh-nhan.jpg', 'xuc-xich.jpg', 'tu-sach.jpg', 'may-nang.jpg'];
const co = (ten: string) => DA_CO.includes(ten);
const kin = (ten: string, o: {tu?: number; doPhu?: number}, thay: (n: NhipNay) => React.ReactNode = () => null) =>
  co(ten) ? hinhThatKin(HT(ten), o) : thay;
// Bật lên từ giây `tu` trong 0,35 giây.
const bat = (n: NhipNay, tu: Tg, den = 1) => {
  const u = Math.min(1, Math.max(0, (n.khung - n.at(tu)) / (0.35 * n.fps)));
  return den * u * u * (3 - 2 * u);
};
const GIUONG_NGAY = {sauNguoi: <GiuongSau {...GIUONG} gio="ngay" />, che: <Chan {...GIUONG} gio="ngay" />};
const BAN_NGU = {vai: 'ban', x: GIUONG.x, y: 1000, nhin: -1, ao: 'doNgu'} as const;
// Hai mũi tên ngược chiều quay quanh tâm: dấu hiệu đổi vai.
const DoiVai = ({n, chu, s}: {n: NhipNay; chu: string; s: number}) => (
  <>
    <Nhom x={960} y={600} xoay={n.tCanh * 2.2}>
      <MuiTen x={-170} y={-150} dai={340} mau={MAU.ngoc} />
      <MuiTen x={170} y={150} dai={340} xoay={Math.PI} mau={MAU.do} />
    </Nhom>
    <The x={960} y={600} w={560} h={170} chu={chu} co={92} s={s} />
  </>
);
// Một hàng: dấu tích rồi thẻ chữ; hien chạy 0 đến 1.
const Hang = ({y, chu, hien}: {y: number; chu: string; hien: number}) => (
  <>
    <DauTich x={430} y={y} s={0.85} ve={hien} />
    <The x={1090} y={y} w={980} h={170} chu={chu} co={76} s={hien} />
  </>
);

// @@canh 10
const DAN10: DanCanh = {nen: 'phong-ngu', y: 1010, ...GIUONG_NGAY, nguoi: {ban: BAN_NGU}};
const NHIP10: Nhip[] = [
  canVat({neo: 'Giờ mình thử đổi', ten: 'hai mũi tên xoay', nen: MAU.troi,
    vat: (n) => <DoiVai n={n} chu="ĐỔI VAI" s={bat(n, 0.1)} />}),
  dungNoi({neo: 'Sáng mai bạn thức', ten: 'bạn là dịch giả', phong: [1, 1],
    nguoi: {ban: {tayT: 'gio', may: 'lo'}},
    them: [{loai: 'chu', chu: 'DỊCH GIẢ', tu: 1.0, x: 330, y: 300, co: 110, mau: MAU.do}]}),
];
export const Canh10: React.FC = () => <CanhNhip dan={DAN10} nhip={NHIP10} />;

// @@canh 11
const BAN_BAN = {vai: 'ban', x: 1300, y: 1000, nhin: -1} as const;
const DAN11: DanCanh = {nen: 'van-phong', gio: 'dem', y: 1010, che: <BanLam x={1300} y={1016} gio="dem" />, nguoi: {ban: BAN_BAN}};
const NHIP11: Nhip[] = [
  dungNoi({neo: 'Bạn vừa dịch xong', ten: 'đặt cuốn sách xuống', phong: [1, 1],
    nguoi: {ban: {cuoi: true}},
    them: [{loai: 'vat', lop: 'truoc', C: (n) => <CuonSach x={1500} y={n.gt([[0.15, 560], [0.45, 680]])} s={1.2} />}]}),
  canVat({neo: 'Bạn vừa dịch xong', lech: 1.5, ten: 'lịch lật gần một năm', nen: DEM,
    vat: (n) => <ToLich x={960} y={470} s={2.2} t={n.tCanh} ngay={n.gt([[0, 1], [1.3, 12]])} />,
    them: [{loai: 'chu', chu: 'GẦN MỘT NĂM', tu: 0.1, x: 960, y: 950, co: 100}]}),
  canMat({neo: 'Một năm, vì có', ten: 'mắt thâm quầng', ai: 'ban',
    nguoi: {ban: {may: 'lo', ngaDau: -0.08}},
    them: [{loai: 'vat', C: (n) => MiCua(n, 'ban', 0.45)}]}),
  canVat({neo: 'Trong tiếng Anh, người', ten: 'một chữ', nen: MAU.troi,
    vat: (n) => <The x={960} y={600} w={640} h={300} chu="MỘT CHỮ" co={130} s={bat(n, 0.9)} />,
    them: [{loai: 'chu', chu: 'TIẾNG ANH', tu: 0.1, x: 960, y: 200, co: 100}]}),
  canVat({neo: 'Sang tiếng Việt, bạn', ten: 'sáu thẻ xưng hô', nen: MAU.vangDat,
    vat: (n) => (
      <>
        {['ANH', 'EM', 'ÔNG', 'BÀ', 'MÀY', 'NGÀI'].map((c, i) => (
          <The key={c} x={440 + (i % 3) * 520} y={480 + Math.floor(i / 3) * 290} w={440} h={230} chu={c} co={120}
            nen={i % 2 ? MAU.kem : MAU.trang} s={bat(n, 1.7 + i * 0.42)} />
        ))}
      </>
    ),
    them: [{loai: 'chu', chu: 'TIẾNG VIỆT', tu: 0.1, x: 960, y: 170, co: 100, mau: MAU.trang}]}),
  canVat({neo: 'Chọn sai một chữ', ten: 'đôi tình nhân thành chú cháu', nen: MAU.muc, vat: kin('doi-tinh-nhan.jpg', {doPhu: 0.4}),
    them: [{loai: 'vat', C: (n) => <The x={960} y={560} w={900} h={230} chu="HAI CHÚ CHÁU" co={120} nen={MAU.doTuoi} mau={MAU.trang} xoay={-0.07} s={bat(n, ['Chọn sai một chữ', 2.0])} />}]}),
];
export const Canh11: React.FC = () => <CanhNhip dan={DAN11} nhip={NHIP11} />;

// @@canh 12
const DAN12: DanCanh = {nen: 'van-phong', gio: 'dem', y: 1010, che: <BanLam x={1300} y={1016} gio="dem" />, nguoi: {ban: BAN_BAN}};
const NHIP12: Nhip[] = [
  canVat({neo: 'Thế giới này cũng', ten: 'máy tính bật lên', nen: DEM,
    vat: (n) => <MayTinh x={960} y={900} s={2.6} bat={n.gt([[0.2, 0], [0.8, 1]])} />,
    them: [{loai: 'chu', chu: 'MÁY DỊCH ĐỜI CŨ', tu: 0.9, x: 960, y: 160, co: 96}]}),
  canVat({neo: 'Bạn thử gõ vào', ten: 'xúc xích trong màn hình', nen: DEM, phong: [1, 1.12],
    vat: () => <MayTinh x={960} y={900} s={2.6} bat={1} man={co('xuc-xich.jpg') ? {tep: HT('xuc-xich.jpg')} : undefined} />}),
  canVat({neo: 'Máy trả về: chó', ten: 'chó nóng', nen: MAU.do,
    vat: (n) => <The x={960 + 10 * Math.sin(n.khung * 2.1) * n.gt([[0.3, 1], [0.8, 0]])} y={540} w={1000} h={340} chu="CHÓ NÓNG" co={190} s={bat(n, 0.25)} />}),
  canVat({neo: 'Bạn gõ một câu', ten: 'gõ câu tỏ tình', nen: MAU.troi,
    vat: (n) => <The x={960} y={540} w={1100} h={240} chu={'ANH YÊU EM'.slice(0, Math.round(n.gt([[0.1, 0], [1.0, 10]]))) + (n.khung % 16 < 8 ? '|' : ' ')} co={130} />}),
  canVat({neo: 'Máy trả về một', ten: 'thư đòi nợ', nen: MAU.troi,
    vat: (n) => (
      <>
        <The x={960} y={420} w={1300} h={210} chu="ĐỀ NGHỊ THANH TOÁN" co={100} nen={MAU.doTuoi} mau={MAU.trang} s={bat(n, 0.15)} />
        <The x={960} y={680} w={1300} h={210} chu="TÌNH CẢM ĐÚNG HẠN" co={100} nen={MAU.doTuoi} mau={MAU.trang} s={bat(n, 0.55)} />
      </>
    )}),
  canMat({neo: 'Bạn bĩu môi, tắt', ten: 'bĩu môi', ai: 'ban', nguoi: {ban: {may: 'gian', ngaDau: 0.08}}}),
  dungNoi({neo: 'Bạn bĩu môi, tắt', lech: 1.5, ten: 'khoanh tay, rất có giá', phong: [1, 1],
    nguoi: {ban: {tay: 'khoanh', cuoi: true, ngaDau: -0.1}},
    them: [
      {loai: 'chu', chu: 'RẤT CÓ GIÁ', tu: 0.5, x: 500, y: 280, co: 110, mau: MAU.vang},
      {loai: 'vat', lop: 'truoc', C: () => <MayTinh x={1530} y={680} s={0.8} bat={0} />},
    ]}),
  canVat({neo: 'Nhà xuất bản gọi', ten: 'nhà xuất bản gọi', nen: MAU.xanhReu,
    vat: (n) => <DienThoai x={620} y={560} s={1.7} t={n.tCanh} rung={1} bat={1} o={0} />,
    them: [
      {loai: 'chu', chu: 'NHÀ XUẤT BẢN', tu: 0.2, x: 1300, y: 440, co: 96, mau: MAU.trang},
      {loai: 'chu', chu: 'ĐANG GỌI…', tu: 0.5, x: 1300, y: 580, co: 96, mau: MAU.vang},
    ]}),
  canVat({neo: 'Vì bạn mà ốm', ten: 'cả tủ sách đứng im', nen: MAU.muc, vat: kin('tu-sach.jpg', {doPhu: 0.5}),
    them: [{loai: 'chu', chu: 'ĐỨNG IM', tu: 1.0, x: 960, y: 540, co: 170}]}),
];
export const Canh12: React.FC = () => <CanhNhip dan={DAN12} nhip={NHIP12} />;

// @@canh 13
const DAN13: DanCanh = {nen: 'quan-nuoc', boCuc: 'rong', y: 1010, nguoi: {ban: {vai: 'ban', x: 640, nhin: 1}, nguoiLa: {vai: 'nguoi-la', x: 1280, nhin: -1}}};
const NHIP13: Nhip[] = [
  canVat({neo: 'Đổi vai lần nữa.', ten: 'đổi vai sang nhà báo', nen: MAU.troi,
    vat: (n) => <DoiVai n={n} chu="NHÀ BÁO" s={bat(n, 'Bây giờ bạn là')} />}),
  canVat({neo: 'Bạn theo một câu', ten: 'lịch lật mấy tháng', nen: MAU.vangDat,
    vat: (n) => <ToLich x={960} y={470} s={2.2} t={n.tCanh} ngay={n.gt([[0.1, 3], [1.4, 7]])} />,
    them: [{loai: 'chu', chu: 'MẤY THÁNG', tu: 0.1, x: 960, y: 950, co: 100, mau: MAU.trang}]}),
  canVat({neo: 'Bạn gõ cửa từng', ten: 'gõ cửa', nen: MAU.xanhReu,
    vat: (n) => <CanhCua x={760 + 5 * Math.sin(n.khung * 1.9) * (n.khung % 20 < 8 ? 1 : 0)} y={1010} s={1.35} mo={0} />,
    them: [{loai: 'chu', chu: 'CỐC CỐC', tu: 0.1, x: 1400, y: 460, co: 130, mau: MAU.trang}]}),
  dungNoi({neo: 'Bạn ngồi uống trà', ten: 'uống trà với người chưa muốn nói', phong: [1, 1],
    nguoi: {
      ban: {tayP: 'gio', dangTay: 'nam', doCam: <LyNuoc x={0} y={0} s={0.8} muc={0.6} />, tayCam: 'P', cuoi: true, nghieng: 0.06},
      nguoiLa: {tay: 'khoanh', nhin: 1, may: 'gian'},
    }}),
];
export const Canh13: React.FC = () => <CanhNhip dan={DAN13} nhip={NHIP13} />;

// @@canh 14
const DAN14: DanCanh = {nen: 'van-phong', gio: 'hoang-hon', y: 1010, che: <BanLam x={1300} y={1016} gio="hoang-hon" />, nguoi: {ban: BAN_BAN}};
const CAU_MO = 'NGÀY ẤY, CẢ KHU PHỐ…';
const NHIP14: Nhip[] = [
  dungNoi({neo: 'Bạn ghi âm, rồi', ten: 'nghe lại băng', phong: [1, 1],
    nguoi: {ban: {nghieng: 0.1, may: 'lo'}},
    them: [{loai: 'vat', lop: 'truoc', C: (n) => <MayGhiAm x={1520} y={680} s={0.85} t={n.tCanh} quay={1} />}]}),
  canVat({neo: 'Bạn ghi âm, rồi', lech: 1.8, ten: 'cuộn băng quay', nen: co('bang-cat-xet.mp4') ? MAU.muc : MAU.vangDat,
    vat: kin('bang-cat-xet.mp4', {doPhu: 0.2}, (n) => <MayGhiAm x={960} y={850} s={3.6} t={n.tCanh} quay={1} />)}),
  canMat({neo: 'Chép xong một cuộn', ten: 'ù một bên tai', ai: 'ban',
    nguoi: {ban: {may: 'lo', tay: 'om-dau'}},
    them: [
      {loai: 'chu', chu: 'Ù LUÔN', tu: ['Chép xong một cuộn', 2.0], x: 1600, y: 170, co: 84},
      {loai: 'chu', chu: 'MỘT BÊN TAI', tu: ['Chép xong một cuộn', 2.2], x: 1600, y: 280, co: 84, mau: MAU.do},
    ]}),
  canVat({neo: 'Rồi bạn viết.', ten: 'viết rồi xóa', nen: MAU.troi,
    vat: (n) => {
      const k = Math.round(n.gt([[0, 0], [0.7, CAU_MO.length], ['Viết xong lại xóa', CAU_MO.length], [{e: 'Viết xong lại xóa'}, 0]]));
      return <The x={960} y={540} w={1400} h={230} chu={CAU_MO.slice(0, k) + (n.khung % 16 < 8 ? '|' : ' ')} co={92} />;
    }}),
  canVat({neo: 'Câu mở bài, bạn', ten: 'các bản bị gạch', nen: MAU.kem,
    vat: (n) => (
      <>
        {[0, 1, 2, 3].map((i) => (
          <Nhom key={i} x={0} y={0}>
            <The x={960} y={330 + i * 185} w={900} h={150} chu={`BẢN THỨ ${i + 1}`} co={76} nen={i === 3 ? MAU.ngoc : MAU.trang} mau={i === 3 ? MAU.trang : MAU.muc} s={bat(n, 0.2 + i * 0.3)} />
            {i < 3 ? <Hop x={560} y={322 + i * 185} w={800 * n.gt([[1.5 + i * 0.45, 0], [1.8 + i * 0.45, 1]])} h={16} mau={MAU.doTuoi} r={8} /> : null}
          </Nhom>
        ))}
      </>
    ),
    them: [{loai: 'chu', chu: 'CÂU MỞ BÀI', tu: 0.1, x: 960, y: 140, co: 100}]}),
];
export const Canh14: React.FC = () => <CanhNhip dan={DAN14} nhip={NHIP14} />;

// @@canh 15
const DAN15: DanCanh = {nen: 'pho', y: 866, s: 1.2, nguoi: {coGiao: {vai: 'co-giao', x: 640, nhin: 1}, hocSinh1: {vai: 'hoc-sinh-1', x: 960, nhin: -1}}};
const NHIP15: Nhip[] = [
  canVat({neo: 'Nhưng ngày bài báo', ten: 'tờ báo bay tới', nen: MAU.vangDat,
    vat: (n) => <ToBao x={960} y={540} s={n.gt([[0, 0.2], [0.6, 1.6]])} xoay={n.gt([[0, 9], [0.6, -0.05]])} />}),
  dungNoi({neo: 'Nhưng ngày bài báo', lech: 1.5, ten: 'chuyền tay nhau đọc', phong: [1, 1],
    nguoi: {
      coGiao: {tayP: 'chi', doCam: <ToBao x={30} y={-20} s={0.3} />, tayCam: 'P', cuoi: true},
      hocSinh1: {tayT: 'gio', cuoi: true},
    }}),
  canVat({neo: 'Người ta đọc chậm,', ten: 'đọc chậm, đọc kỹ', nen: co('doc-bao.jpg') ? MAU.muc : MAU.xanhReu,
    vat: kin('doc-bao.jpg', {doPhu: 0.4}, () => <ToBao x={960} y={640} s={1.25} />),
    them: [{loai: 'chu', chu: 'ĐỌC CHẬM, ĐỌC KỸ', tu: 0.2, x: 960, y: 150, co: 100, mau: MAU.trang}]}),
  canVat({neo: 'Người ta đọc chậm,', lech: 3.2, ten: 'đã đi, đã hỏi, đã nghĩ', nen: MAU.kem,
    vat: (n) => (
      <>
        <Hang y={280} chu="ĐÃ ĐI" hien={bat(n, 0.2)} />
        <Hang y={540} chu="ĐÃ HỎI" hien={bat(n, 1.0)} />
        <Hang y={800} chu="ĐÃ NGHĨ RẤT LÂU" hien={bat(n, 1.8)} />
      </>
    )}),
  canVat({neo: 'Không ai hỏi bài', ten: 'câu hỏi chưa từng có', nen: MAU.troi,
    vat: (n) => {
      const mat = n.gt([[['Câu hỏi đó chưa', 0.2], 0], [['Câu hỏi đó chưa', 1.0], 1]]);
      return (
        <>
          <The x={960} y={430} w={1500} h={230} chu="NGƯỜI VIẾT HAY MÁY VIẾT?" co={96} s={bat(n, 0.15) * (1 - mat)} />
          <DauHoi x={960} y={760 + 700 * mat * mat} s={0.9} xoay={mat * 1.2} nay={bat(n, 0.5)} />
        </>
      );
    },
    them: [{loai: 'chu', chu: 'CHƯA TỪNG TỒN TẠI', tu: ['Câu hỏi đó chưa', 0.9], x: 960, y: 540, co: 110, mau: MAU.trang}]}),
];
export const Canh15: React.FC = () => <CanhNhip dan={DAN15} nhip={NHIP15} />;

// @@canh 16
const NHA_TOAN = {nen: 'phong-khach', gio: 'dem', boCuc: 'rong', y: 1010} as const;
const Bang = (chu: string) => ({loai: 'vat', lop: 'sau', C: () => <BangDen x={390} y={370} s={0.75} chu={chu} />}) as const;
const DAN16: DanCanh = {...NHA_TOAN, nguoi: {ban: {vai: 'ban', x: 1130, nhin: -1}, nguoiNha: {vai: 'hoc-sinh-2', x: 1640, nhin: -1, an: true}}};
const NHIP16: Nhip[] = [
  canVat({neo: 'Đổi vai lần cuối.', ten: 'đổi vai sang nhà toán học', nen: MAU.troi,
    vat: (n) => <DoiVai n={n} chu="NHÀ TOÁN HỌC" s={bat(n, 'Bạn là nhà toán')} />}),
  canVat({neo: 'Trên bảng nhà bạn', ten: 'bảng đen thật', nen: MAU.muc, vat: kin('bang-den.jpg', {doPhu: 0.35}),
    them: [{loai: 'chu', chu: 'TỪ MÙA ĐÔNG', tu: 1.0, x: 960, y: 540, co: 140}]}),
  canVat({neo: 'Bạn thức với nó', ten: 'cà phê nguội', nen: DEM,
    vat: (n) => <CocCaPhe x={470} y={560} s={3.2} hoi={n.gt([[0, 1], [2.6, 0]])} />,
    them: [{loai: 'chu', chu: 'NGUỘI', tu: ['Bạn thức với nó', 2.2], x: 1420, y: 540, co: 150}]}),
  dungNoi({neo: 'Người nhà thấy bạn', ten: 'ngồi im nhìn bảng', phong: [1, 1],
    nguoi: {ban: {tay: 'khoanh', may: 'lo'}, nguoiNha: {an: false, may: 'lo'}},
    them: [Bang('= ?')]}),
  canMat({neo: 'Bạn không giận ai', ten: 'không giận ai', ai: 'ban', nguoi: {ban: {may: 'gian'}}}),
  conSo({neo: 'Bạn đang giận một', lech: 0.25, ten: 'dấu bằng', so: '=', nhan: 'ĐANG GIẬN CÁI NÀY', mau: MAU.do}),
];
export const Canh16: React.FC = () => <CanhNhip dan={DAN16} nhip={NHIP16} />;

// @@canh 17
const DAN17: DanCanh = {...NHA_TOAN, nguoi: {ban: {vai: 'ban', x: 1130, nhin: -1}}};
const Sao = {loai: 'vat', lop: 'truoc', C: (n: NhipNay) => <Nhom x={1130} y={300} s={1.9}><SaoQuay t={n.tCanh} /></Nhom>} as const;
const NHIP17: Nhip[] = [
  dungNoi({neo: 'Có đêm bạn bật', ten: 'tìm ra rồi', phong: [1, 1],
    nguoi: {ban: {tayT: 'gio', dangTay: 'chi', cuoi: true}},
    them: [Bang('TÌM RA RỒI!'), Sao]}),
  canVat({neo: 'Bạn viết kín mấy', ten: 'chồng giấy cao dần', nen: DEM,
    vat: (n) => <TapHoSo x={960} y={900} s={2.2} cao={Math.round(n.gt([[0, 1], [1.2, 6]]))} />}),
  canVat({neo: 'Sáng hôm sau đọc', ten: 'đẹp nhưng sai', nen: MAU.troi,
    vat: (n) => (
      <>
        <TapHoSo x={760} y={920} s={2} cao={6} />
        <DauTich x={1300} y={560} s={1.7} kieu="cheo" ve={bat(n, ['Sáng hôm sau đọc', 2.2])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'ĐẸP, NHƯNG SAI', tu: ['Sáng hôm sau đọc', 2.3], x: 960, y: 150, co: 110, mau: MAU.do}]}),
  canVat({neo: 'Rồi tới một đêm,', ten: 'mảnh ghép cuối', nen: co('manh-ghep.jpg') ? MAU.muc : DEM,
    vat: kin('manh-ghep.jpg', {doPhu: 0.3}, (n) => <DauTich x={960} y={520} s={2.4} ve={bat(n, 0.3)} />),
    them: [{loai: 'chu', chu: 'KHỚP!', tu: 0.9, x: 960, y: 930, co: 130, mau: MAU.trang}]}),
  dungNoi({neo: 'Không có ai để', ten: 'không có ai để khoe', phong: [1, 1],
    nguoi: {ban: {nhin: 1, may: 'lo', tayP: 'gio'}},
    them: [Bang('XONG!')]}),
  dungNoi({neo: 'Bạn đứng một mình', ten: 'cười như trúng số', phong: [1.6, 1.6], tam: [1320, 500],
    nguoi: {ban: {tay: 'gio', cuoi: true}},
    them: [Bang('XONG!'), Sao]}),
  canMat({neo: 'Niềm vui đó không', ten: 'niềm vui của riêng mình', ai: 'ban',
    nguoi: {ban: {cuoi: true}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 1, false)},
      {loai: 'chu', chu: 'KHÔNG AI', tu: 0.3, x: 1480, y: 260, co: 88, mau: MAU.trang},
      {loai: 'chu', chu: 'LÀM HỘ ĐƯỢC', tu: 0.6, x: 1480, y: 380, co: 88, mau: MAU.vang},
    ]}),
];
export const Canh17: React.FC = () => <CanhNhip dan={DAN17} nhip={NHIP17} />;

// @@canh 18
const DAN18: DanCanh = {nen: 'phong-ngu', y: 1010, ...GIUONG_NGAY, nguoi: {ban: {...BAN_NGU, ...NAM}}};
const BA_ANH: [string, string][] = [['chong-sach.jpg', 'DỊCH GIẢ'], ['may-danh-chu.jpg', 'NHÀ BÁO'], ['bang-den.jpg', 'NHÀ TOÁN HỌC']];
const NHIP18: Nhip[] = [
  canVat({neo: 'Đó là ba buổi', ten: 'ba nghề', nen: MAU.muc,
    vat: (n) => (
      <>
        {BA_ANH.map(([tep, chu], i) => (
          <Nhom key={tep} x={0} y={0}>
            <HinhThat tep={HT(tep)} x={70 + i * 610} y={230} w={560} h={740} r={28} doPhu={0.12} />
            <The x={350 + i * 610} y={900} w={500} h={120} chu={chu} co={64} s={bat(n, 0.3 + i * 0.35)} />
          </Nhom>
        ))}
      </>
    ),
    them: [{loai: 'chu', chu: 'BA BUỔI SÁNG', tu: 0.1, x: 960, y: 120, co: 100}]}),
  canVat({neo: 'Ở đó, tay nghề', ten: 'hiếm thì quý', nen: MAU.vangDat,
    vat: (n) => (
      <>
        <The x={960} y={640} w={820} h={240} chu="TAY NGHỀ" co={140} s={bat(n, 0.1)} />
        <VuongMien x={960} y={n.gt([['Mà thứ gì hiếm', 180], [['Mà thứ gì hiếm', 0.5], 520]])} s={1.3} nay={bat(n, 'Mà thứ gì hiếm')} />
        <Nhom x={960} y={470} s={2.4}><SaoQuay t={n.tCanh} /></Nhom>
      </>
    ),
    them: [{loai: 'chu', chu: 'HIẾM THÌ QUÝ', tu: ['Mà thứ gì hiếm', 0.3], x: 960, y: 940, co: 100, mau: MAU.trang}]}),
  canVat({neo: 'Người dịch hay được', ten: 'săn đón, kính trọng, nhớ tên', nen: MAU.kem,
    vat: (n) => (
      <>
        <Hang y={280} chu="ĐƯỢC SĂN ĐÓN" hien={bat(n, 0.2)} />
        <Hang y={540} chu="ĐƯỢC KÍNH TRỌNG" hien={bat(n, ['Người viết kỹ được', 0.2])} />
        <Hang y={800} chu="ĐƯỢC NHỚ TÊN" hien={bat(n, ['Người giải được bài', 0.2])} />
      </>
    )}),
  canVat({neo: 'Nghe tới đây, thế', ten: 'thiên đường?', nen: MAU.muc, vat: kin('may-nang.jpg', {doPhu: 0.2}),
    them: [{loai: 'chu', chu: 'THIÊN ĐƯỜNG?', tu: 0.8, x: 960, y: 540, co: 150, mau: MAU.trang}]}),
  dungNoi({neo: 'Bạn gần như muốn', ten: 'muốn ngủ tiếp', phong: [1, 1],
    nguoi: {ban: {cuoi: true, ngaDau: 0.12}},
    them: [{loai: 'vat', C: (n) => MiCua(n, 'ban', n.gt([[0.2, 0], [1.2, 1]]), false)}]}),
  canMat({neo: 'Nhưng khoan đã.', ten: 'mở một mắt', ai: 'ban',
    nguoi: {ban: {may: 'lo'}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 1, false, [0])},
      {loai: 'chu', chu: 'KHOAN ĐÃ', tu: 0, x: 1500, y: 300, co: 110, mau: MAU.do},
    ]}),
  canVat({neo: 'Từ đầu tới giờ,', lech: 0.8, ten: 'thực đơn không có giá', nen: MAU.xanhReu,
    vat: (n) => (
      <Nhom x={960} y={560} s={bat(n, 0.05)}>
        <Hop x={-330} y={-420} w={680} h={860} mau="#0D0C2B24" r={24} />
        <Hop x={-340} y={-430} w={680} h={860} mau={MAU.kem} r={24} />
        <Chu chu="THỰC ĐƠN" x={0} y={-330} co={90} net={900} mau={MAU.do} can="middle" giua />
        <Hop x={-270} y={-262} w={540} h={8} mau={MAU.vangDat} r={4} />
        {['SĂN ĐÓN', 'KÍNH TRỌNG', 'NHỚ TÊN'].map((c, i) => (
          <Nhom key={c} x={0} y={-140 + i * 180}>
            <Chu chu={c} x={-270} y={0} co={62} net={800} mau={MAU.muc} giua />
            <Hop x={190} y={-10} w={80} h={20} mau="#D9D4BC" r={10} />
          </Nhom>
        ))}
      </Nhom>
    )}),
  canVat({neo: 'Bạn chưa nhìn hóa', ten: 'hóa đơn cuộn xuống', nen: DEM,
    vat: (n) => {
      const h = n.gt([[0, 80], [1.0, 760]]);
      return (
        <>
          <Hop x={730} y={200} w={460} h={h} mau={MAU.trang} r={10} />
          {[0, 1, 2, 3, 4, 5].map((i) => (h > 130 + i * 80 ? <Hop key={i} x={780} y={300 + i * 80} w={i % 2 ? 260 : 360} h={14} mau="#C9C9D2" r={7} /> : null))}
          <DauHoi x={960} y={850} s={0.8} nay={bat(n, 0.9)} />
        </>
      );
    },
    them: [{loai: 'chu', chu: 'HÓA ĐƠN', tu: 0.1, x: 960, y: 110, co: 110}]}),
];
export const Canh18: React.FC = () => <CanhNhip dan={DAN18} nhip={NHIP18} />;

export const CHUONG2: DinhNghiaCanh[] = [
  {id: 10, ten: 'Đổi vai', neo: 'Giờ mình thử đổi', C: Canh10},
  {id: 11, ten: 'Một năm với một cuốn sách', neo: 'Bạn vừa dịch xong', C: Canh11},
  {id: 12, ten: 'Máy dịch đời cũ', neo: 'Thế giới này cũng', C: Canh12},
  {id: 13, ten: 'Nhà báo đi hỏi chuyện', neo: 'Đổi vai lần nữa.', C: Canh13},
  {id: 14, ten: 'Chép băng ghi âm và viết', neo: 'Bạn ghi âm, rồi', C: Canh14},
  {id: 15, ten: 'Bài báo lên trang', neo: 'Nhưng ngày bài báo', C: Canh15},
  {id: 16, ten: 'Nhà toán học và cái dấu bằng', neo: 'Đổi vai lần cuối.', C: Canh16},
  {id: 17, ten: 'Đêm mọi thứ khớp vào nhau', neo: 'Có đêm bạn bật', C: Canh17},
  {id: 18, ten: 'Thực đơn và hóa đơn', neo: 'Đó là ba buổi', C: Canh18},
];
