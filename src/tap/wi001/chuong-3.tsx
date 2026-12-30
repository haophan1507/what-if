// wi001, chương 3: bốn tờ hóa đơn của thế giới không có AI.
// Cách viết: references/viet-canh.md. Hình có sẵn: references/danh-muc.md.
import {CHO_SOFA, Sofa} from '../../hinh/canh/PhongKhach';
import {BanQuan, CHO_BAN_QUAN} from '../../hinh/canh/QuanNuoc';
import {BanLam} from '../../hinh/canh/VanPhong';
import {Hop, Nhom, Oval} from '../../hinh/co-so';
import {BienCam, DauHoi, DauTich, MuiTen, VuongMien} from '../../hinh/do/do-ky-hieu';
import {XeHoi} from '../../hinh/do/do-pho';
import {CocCaPhe} from '../../hinh/do/do-quan-nuoc';
import {KimDo, SoKyLuc, ThanhTienDo} from '../../hinh/do/do-so-lieu';
import {DongHoTreo} from '../../hinh/do/do-thoi-gian';
import {BanHoc, BangDen, CuonSach} from '../../hinh/do/do-truong-hoc';
import {DienThoai, MayTinh} from '../../hinh/do/do-van-phong';
import {MAU} from '../../hinh/mau';
import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {canMat, canVat, dungNoi} from '../../hoat-hinh/khuon';
import {CanhNhip, type DanCanh, type Nhip} from '../../hoat-hinh/nhip';
import {DEM, Dv, MiCua, Phang, The} from '../../hoat-hinh/phu';
import {HT, Hang, HoaDon, ToGiay, bat} from './chung';

// @@canh 19
const DAN19: DanCanh = {
  nen: 'phong-khach', gio: 'dem', y: 1010, che: <Sofa {...CHO_SOFA} gio="dem" />,
  nguoi: {ban: {vai: 'ban', x: 330, nhin: 1}, hocSinh3: {vai: 'hoc-sinh-3', x: CHO_SOFA.x, y: 1000, nhin: -1}},
};
const NHIP19: Nhip[] = [
  canVat({neo: 'Hóa đơn đầu tiên', ten: 'hóa đơn số một', nen: DEM,
    vat: (n) => <HoaDon n={n} so="SỐ MỘT" dong="BÀI TOÁN LỚP SÁU" />}),
  dungNoi({neo: 'Đứa em mang vở', ten: 'em hỏi bài', phong: [1, 1],
    nguoi: {hocSinh3: {tayT: 'chi', cuoi: true}, ban: {may: 'lo'}}}),
  canVat({neo: 'Bạn nhìn đề.', ten: 'đề nhìn lại bạn', nen: MAU.xanhReu,
    vat: (n) => (
      <>
        <BangDen x={960} y={470} s={1.6} chu="3/4 + 5/6 = ?" />
        <DauHoi x={1620} y={200} s={0.9} nay={bat(n, 'Hai bên im lặng')} />
      </>
    ),
    them: [{loai: 'chu', chu: 'ĐỀ CŨNG NHÌN LẠI BẠN', tu: 'Đề cũng nhìn', x: 960, y: 975, co: 84, mau: MAU.trang}]}),
  canMat({neo: 'Bạn nhớ là mình', ten: 'cố nhớ', ai: 'ban',
    nguoi: {ban: {may: 'lo', ngaDau: -0.1}},
    them: [
      {loai: 'chu', chu: 'NHỚ LÀ CÓ', tu: 'Nhớ là có', x: 1500, y: 260, co: 96, mau: MAU.trang},
      {loai: 'chu', chu: 'Ở ĐÂU THÌ CHỊU', tu: ['Nhớ là có', 0.9], x: 1500, y: 380, co: 72, mau: MAU.vang},
    ]}),
  canVat({neo: 'Ở thế giới cũ, cái', ten: 'lén hỏi máy', nen: DEM,
    vat: (n) => <DienThoai x={600} y={560} s={1.5} t={n.tCanh} bat={bat(n, 1.6)} o={9} />,
    them: [
      {loai: 'chu', chu: 'THẾ GIỚI CŨ', tu: 0.3, x: 1380, y: 420, co: 84, mau: MAU.vang},
      {loai: 'chu', chu: 'LÉN HỎI MÁY', tu: 2.4, x: 1380, y: 560, co: 100, mau: MAU.trang},
    ]}),
  dungNoi({neo: 'Ở thế giới này, bạn nói', ten: 'con tự nghĩ đi', phong: [1, 1],
    nguoi: {ban: {tayP: 'chi', noi: [[3.2, 5.9]]}, hocSinh3: {may: 'lo', ngaDau: 0.08}},
    them: [{loai: 'chu', chu: 'TỰ NGHĨ ĐI', tu: 3.3, x: 890, y: 170, co: 110, mau: MAU.trang}]}),
];
export const Canh19: React.FC = () => <CanhNhip dan={DAN19} nhip={NHIP19} />;

// @@canh 20
const DAN20: DanCanh = {nen: 'lop-hoc', y: 1010, nguoi: {hocSinh3: {vai: 'hoc-sinh-3', x: 330, nhin: 1}}};
const NHIP20: Nhip[] = [
  dungNoi({neo: 'Đứa em cũng chẳng', ten: 'em một mình giữa lớp', phong: [1, 1],
    nguoi: {hocSinh3: {may: 'lo'}},
    them: [{loai: 'vat', lop: 'sau', C: <BangDen x={1050} y={350} s={0.95} />}]}),
  canVat({neo: 'Cô giáo có mấy', ten: 'mười vạch đếm', nen: MAU.xanhReu,
    vat: (n) => (
      <>
        <BangDen x={960} y={450} s={1.6} />
        {Array.from({length: 10}, (_, i) => (
          <Hop key={i} x={500 + i * 96 + (i >= 5 ? 40 : 0)} y={340} w={22} h={220 * bat(n, 0.4 + i * 0.3)} mau={MAU.kem} r={11} />
        ))}
      </>
    ),
    them: [{loai: 'chu', chu: 'LẦN THỨ MƯỜI', tu: 2.4, x: 960, y: 975, co: 90, mau: MAU.trang}]}),
  canMat({neo: 'Còn hỏi bạn bè', ten: 'ngại hỏi', ai: 'hocSinh3',
    nguoi: {hocSinh3: {may: 'lo', ngaDau: 0.1}},
    them: [
      {loai: 'chu', chu: 'HỎI NHIỀU', tu: 1.2, x: 1500, y: 260, co: 96},
      {loai: 'chu', chu: '= CHẬM?', tu: 1.6, x: 1500, y: 380, co: 96, mau: MAU.do},
    ]}),
  canVat({neo: 'Những ứng dụng chụp', ten: 'cấm chụp đề', nen: MAU.kem,
    vat: (n) => (
      <>
        <DienThoai x={640} y={560} s={1.4} t={n.tCanh} bat={1} o={9} />
        <Nhom x={640} y={560} s={bat(n, 1.2)}><BienCam x={0} y={196 * 2.2} s={2.2} /></Nhom>
      </>
    ),
    them: [
      {loai: 'chu', chu: 'CHỤP ĐỀ', tu: 0.3, x: 1380, y: 470, co: 100},
      {loai: 'chu', chu: 'RA LỜI GIẢI', tu: 0.5, x: 1380, y: 600, co: 100},
    ]}),
  canVat({neo: 'Học sinh quay về', ten: 'mượn vở bàn trên', nen: MAU.troi,
    vat: (n) => (
      <>
        <Hop x={0} y={860} w={1920} h={220} mau={MAU.xanhReu} />
        <BanHoc x={560} y={860} s={1.5} />
        <BanHoc x={1360} y={860} s={1.5} />
        <MuiTen x={740} y={400} dai={440} mau={MAU.do} ve={bat(n, 2.4)} />
      </>
    ),
    them: [{loai: 'chu', chu: 'MƯỢN VỞ BÀN TRÊN', tu: 2.6, x: 960, y: 200, co: 96}]}),
  canVat({neo: 'Nói cho công bằng,', ten: 'cả tổ cùng sai', nen: MAU.kem,
    vat: (n) => (
      <>
        {[0, 1, 2, 3, 4].map((i) => (
          <DauTich key={i} x={320 + i * 320} y={560} s={1.1} kieu={n.khung < n.at('Chỉ là nó chậm') + 36 + i * 8 ? 'tich' : 'cheo'}
            ve={n.khung < n.at('Chỉ là nó chậm') + 36 + i * 8 ? bat(n, 0.5 + i * 0.25) : bat(n, ['Chỉ là nó chậm', 1.2 + i * 0.27])} />
        ))}
      </>
    ),
    them: [
      {loai: 'chu', chu: 'TRÍ TUỆ ĐI MƯỢN', tu: 0.4, x: 960, y: 230, co: 100},
      {loai: 'chu', chu: 'CẢ TỔ CÙNG SAI MỘT KIỂU', tu: ['Chỉ là nó chậm', 2.2], x: 960, y: 890, co: 84, mau: MAU.do},
    ]}),
];
export const Canh20: React.FC = () => <CanhNhip dan={DAN20} nhip={NHIP20} />;

// @@canh 21
const DAN21: DanCanh = {nen: 'pho', y: 866, s: 1.2, nguoi: {ban: {vai: 'ban', x: 300, nhin: 1}}};
const NHIP21: Nhip[] = [
  canVat({neo: 'Hóa đơn thứ hai', ten: 'hóa đơn số hai', nen: MAU.xanhReu,
    vat: (n) => <HoaDon n={n} so="SỐ HAI" dong="NGƯỜI LỚN ĐI HỌC" />}),
  dungNoi({neo: 'Bạn muốn học một', ten: 'ba thứ muốn học', phong: [1, 1],
    nguoi: {ban: {tay: 'chong-hong', cuoi: true}},
    them: [{loai: 'vat', lop: 'sau', C: (n) => (
      <>
        <The x={660} y={120} w={460} h={104} chu="NGOẠI NGỮ" co={62} s={bat(n, ['Một ngoại ngữ', 0.1])} />
        <The x={860} y={250} w={420} h={104} chu="CÂY ĐÀN" co={62} s={bat(n, ['Một ngoại ngữ', 1.0])} />
        <The x={700} y={380} w={480} h={104} chu="BẢNG LƯƠNG" co={62} s={bat(n, ['Một ngoại ngữ', 2.6])} />
      </>
    )}]}),
  canVat({neo: 'Bạn phải tìm lớp.', ten: 'bốn điều kiện', nen: MAU.kem,
    vat: (n) => (
      <>
        <Hang y={170} h={150} co={68} chu="TÌM LỚP" hien={bat(n, 0.15)} />
        <Hang y={400} h={150} co={68} chu="HỢP GIỜ" hien={bat(n, ['Lớp phải hợp giờ', 0.1])} />
        <Hang y={630} h={150} co={68} chu="HỢP TÍNH THẦY" hien={bat(n, ['Thầy phải hợp', 0.1])} />
        <Hang y={860} h={150} co={68} chu="HỢP HỌC PHÍ" kieu="cheo" hien={bat(n, ['Và ví phải hợp', 0.3])} />
      </>
    )}),
  canVat({neo: 'Ở thành phố lớn', ten: 'nửa ngày xe', nen: MAU.troi,
    vat: (n) => (
      <>
        <Hop x={0} y={800} w={1920} h={280} mau={MAU.thanToi} />
        <XeHoi x={n.gt([[0, 520], [5.3, 1420]])} y={800} s={1.1} t={n.tCanh} quang={n.gt([[0, 0], [5.3, 900]])}
          thuoc={n.gt([['Ở xa một chút', 0], [['Ở xa một chút', 3], 760]])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'NỬA NGÀY XE', tu: ['Ở xa một chút', 1.6], x: 960, y: 260, co: 120}]}),
  canMat({neo: 'Còn những câu hỏi', ten: 'câu hỏi ngớ ngẩn', ai: 'ban',
    nguoi: {ban: {may: 'lo'}},
    them: [
      {loai: 'chu', chu: 'LỚN RỒI', tu: ['Mấy câu mà bạn', 2.0], x: 1500, y: 260, co: 96},
      {loai: 'chu', chu: 'CÒN CHƯA BIẾT?', tu: ['Mấy câu mà bạn', 2.6], x: 1500, y: 380, co: 76, mau: MAU.do},
    ]}),
  canVat({neo: 'Ở thế giới cũ, bạn', ten: 'hỏi lúc nửa đêm', nen: DEM,
    vat: (n) => (
      <>
        <DongHoTreo x={520} y={500} s={2} t={n.tCanh} gio={n.gt([[0, 23.6], [1.2, 24]])} />
        <DauHoi x={1130} y={360} nay={bat(n, 1.5)} />
        <DauHoi x={1400} y={540} nay={bat(n, 1.9)} />
        <DauHoi x={1670} y={360} nay={bat(n, 2.3)} />
      </>
    ),
    them: [{loai: 'chu', chu: 'HỎI MƯỜI LẦN LIỀN', tu: 1.6, x: 960, y: 940, co: 90, mau: MAU.trang}]}),
  dungNoi({neo: 'Ở thế giới này, bạn giữ', ten: 'giữ trong bụng', phong: [1, 1],
    nguoi: {ban: {tay: 'khoanh', may: 'lo'}},
    them: [{loai: 'chu', chu: 'GIỮ TRONG BỤNG', tu: 0.5, x: 900, y: 300, co: 92}]}),
];
export const Canh21: React.FC = () => <CanhNhip dan={DAN21} nhip={NHIP21} />;

// @@canh 22
const O_BANG = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const BangSo = ({x, day}: {x: number; day: number}) => (
  <Nhom x={x} y={560}>
    <Hop x={-250} y={-250} w={500} h={500} mau={MAU.trang} r={20} />
    {O_BANG.map((i) => (
      <Hop key={i} x={-220 + (i % 3) * 152} y={-220 + Math.floor(i / 3) * 152} w={136} h={136} r={14} mau={i < day ? MAU.ngoc : '#E4E0CC'} />
    ))}
  </Nhom>
);
const DAN22: DanCanh = {nen: 'van-phong', y: 1010, che: <BanLam x={1300} y={1016} gio="ngay" />, nguoi: {ban: {vai: 'ban', x: 1300, y: 1000, nhin: -1}}};
const MAY_BAN = {loai: 'vat', lop: 'truoc', C: <MayTinh x={1130} y={680} bat={1} />} as const;
const NHIP22: Nhip[] = [
  canVat({neo: 'Hóa đơn thứ ba', ten: 'hóa đơn số ba', nen: MAU.vangDat,
    vat: (n) => (
      <>
        <HoaDon n={n} so="SỐ BA" dong="VĂN PHÒNG" x={760} />
        <Nhom x={1520} y={540} s={bat(n, 'Và lần này không')}>
          <CocCaPhe x={-110} y={0} s={2.2} hoi={0} />
          <DauTich x={150} y={-150} s={0.9} kieu="cheo" ve={bat(n, ['Và lần này không', 0.5])} />
        </Nhom>
      </>
    )}),
  canVat({neo: 'Bạn chép con số', ten: 'chép số', nen: MAU.kem,
    vat: (n) => (
      <>
        <BangSo x={480} day={9} />
        <BangSo x={1440} day={Math.floor(n.gt([[0.3, 0], [2.2, 6]]))} />
        <MuiTen x={780} y={560} dai={360} mau={MAU.do} ve={bat(n, 0.2)} />
      </>
    ),
    them: [{loai: 'chu', chu: 'CHÉP SỐ', tu: 0.2, x: 960, y: 170, co: 110}]}),
  dungNoi({neo: 'Bạn ngồi họp, rồi', ten: 'gõ biên bản', phong: [1, 1],
    nguoi: {ban: {may: 'lo'}},
    them: [
      MAY_BAN,
      {loai: 'vat', C: (n) => MiCua(n, 'ban', 0.5)},
      {loai: 'chu', chu: 'BIÊN BẢN HỌP', tu: 0.3, x: 540, y: 260, co: 104},
    ]}),
  canVat({neo: 'Bạn viết thư trả', ten: 'ba lá thư giống nhau', nen: MAU.troi,
    vat: (n) => (
      <>
        <ToGiay x={480} y={560} xoay={-0.05} s={bat(n, 0.2)} chu="KÍNH GỬI QUÝ KHÁCH" />
        <ToGiay x={960} y={560} s={bat(n, 1.4)} chu="KÍNH GỬI QUÝ KHÁCH" />
        <ToGiay x={1440} y={560} xoay={0.05} s={bat(n, 2.6)} chu="KÍNH GỬI QUÝ KHÁCH" />
      </>
    ),
    them: [{loai: 'chu', chu: 'GÕ TỪ ĐẦU', tu: 3.2, x: 960, y: 980, co: 90}]}),
  canVat({neo: 'Bạn làm báo cáo', ten: 'báo cáo tuần', nen: MAU.xanhReu,
    vat: (n) => <ThanhTienDo x={960} y={600} s={1.6} tong={10} so={n.gt([[0, 3], [4.5, 3.2]])} nhan="VIỆC" />,
    them: [{loai: 'chu', chu: 'BÁO CÁO TUẦN', tu: 0.2, x: 960, y: 240, co: 120, mau: MAU.trang}]}),
  canVat({neo: 'Tới cuối ngày, đầu', ten: 'sức nghĩ còn lại', nen: DEM,
    vat: (n) => <KimDo x={960} y={600} s={2.1} t={n.tCanh} muc={n.gt([[0.3, 0.5], [3.2, 0.96]])} nhan1="SỨC NGHĨ" />,
    them: [
      {loai: 'chu', chu: 'CHỌN QUÁN ĂN TỐI', tu: 2.2, den: 'Phần đáng giá nhất', x: 960, y: 130, co: 90, mau: MAU.trang},
      {loai: 'chu', chu: 'NGHĨ CÁI MỚI: 0 PHÚT', tu: ['Phần đáng giá nhất', 1.6], x: 960, y: 130, co: 90, mau: MAU.vang},
    ]}),
  canVat({neo: 'Ở thế giới cũ, chuyện', ten: 'nêu ý, nháp, duyệt', nen: MAU.kem,
    vat: (n) => (
      <>
        <The x={340} y={600} w={440} h={220} chu="NÊU Ý" co={90} s={bat(n, 'Bạn nêu ý.')} />
        <MuiTen x={580} y={600} dai={150} mau={MAU.do} ve={bat(n, 'Máy làm bản nháp.')} />
        <The x={960} y={600} w={440} h={220} chu="MÁY NHÁP" co={74} s={bat(n, 'Máy làm bản nháp.')} />
        <MuiTen x={1200} y={600} dai={150} mau={MAU.do} ve={bat(n, 'Bạn đọc, bạn sửa')} />
        <The x={1580} y={600} w={440} h={220} chu="BẠN DUYỆT" co={70} s={bat(n, 'Bạn đọc, bạn sửa')} />
      </>
    ),
    them: [{loai: 'chu', chu: 'Ở THẾ GIỚI CŨ', tu: 0.2, x: 960, y: 220, co: 100}]}),
  canVat({neo: 'Giống như bạn được', ten: 'nhân viên chăm, hay bịa', nen: MAU.troi,
    vat: (n) => (
      <>
        <MayTinh x={960} y={900} s={2.4} bat={1} />
        <VuongMien x={300} y={470} s={0.9} nay={bat(n, 0.4)} />
        <The x={300} y={560} w={420} h={130} chu="BẠN: SẾP" co={64} s={bat(n, 0.4)} />
        <The x={1620} y={420} w={440} h={130} chu="RẤT CHĂM" co={64} s={bat(n, 2.2)} />
        <The x={1620} y={600} w={440} h={130} chu="HAY BỊA" co={64} nen={MAU.do} mau={MAU.trang} s={bat(n, ['Nhân viên này có', 1.4])} />
      </>
    )}),
  dungNoi({neo: 'Nên bạn vẫn phải', ten: 'đọc kỹ vẫn nhẹ hơn', phong: [1, 1],
    nguoi: {ban: {tay: 'khoanh', cuoi: [['Nhưng đọc kỹ thì', 9]]}},
    them: [
      MAY_BAN,
      {loai: 'chu', chu: 'ĐỌC KỸ', tu: 0.2, x: 540, y: 220, co: 110},
      {loai: 'chu', chu: 'VẪN NHẸ HƠN', tu: 'Nhưng đọc kỹ thì', x: 540, y: 360, co: 90, mau: MAU.do},
    ]}),
];
export const Canh22: React.FC = () => <CanhNhip dan={DAN22} nhip={NHIP22} />;

// @@canh 23
const DAN23: DanCanh = {nen: 'quan-nuoc', y: 1010, che: <BanQuan {...CHO_BAN_QUAN} gio="ngay" />, nguoi: {phucVu: {vai: 'phuc-vu', x: CHO_BAN_QUAN.x, y: 1000, nhin: -1}}};
const NHIP23: Nhip[] = [
  canVat({neo: 'Hóa đơn thứ tư', ten: 'hóa đơn số bốn', nen: MAU.do,
    vat: (n) => <HoaDon n={n} so="SỐ BỐN" dong="NGƯỜI CÓ Ý TƯỞNG" />}),
  dungNoi({neo: 'Chị chủ tiệm bánh', ten: 'chị muốn có ứng dụng', phong: [1, 1],
    nguoi: {phucVu: {tayT: 'gio', cuoi: true}},
    them: [
      {loai: 'vat', lop: 'sau', C: (n) => (
        <>
          <The x={370} y={250} w={620} h={120} chu="ỨNG DỤNG ĐẶT BÁNH" co={52} s={bat(n, 1.0)} />
          <The x={370} y={400} w={620} h={110} chu="ĐẶT TRƯỚC GIỜ TAN TẦM" co={42} s={bat(n, ['Chị biết rất rõ', 1.6])} />
          <The x={370} y={540} w={620} h={110} chu="NHẮC KHI SẮP HẾT BỘT" co={42} s={bat(n, ['Chị biết rất rõ', 3.6])} />
        </>
      )},
    ]}),
  canMat({neo: 'Chỉ có điều, chị', ten: 'không biết viết mã', ai: 'phucVu',
    nguoi: {phucVu: {may: 'lo'}},
    them: [
      {loai: 'chu', chu: 'KHÔNG BIẾT', tu: 0.6, x: 1500, y: 260, co: 90},
      {loai: 'chu', chu: 'VIẾT MÃ', tu: 0.9, x: 1500, y: 380, co: 100, mau: MAU.do},
    ]}),
  canVat({neo: 'Vậy là chị phải', ten: 'vị vua hôm qua', nen: MAU.vangDat,
    vat: (n) => (
      <>
        <Phang tuong={MAU.vangDat} san="#B98C32" />
        <Dv vai="ban" x={700} y={1010} t={n.tCanh} nhin={1} trai="khoanh" phai="khoanh" cuoi />
        <VuongMien x={700} y={262} s={0.9} nay={bat(n, ['Mà người chị tìm', 2.4])} />
      </>
    ),
    them: [
      {loai: 'chu', chu: 'PHẢI THUÊ', tu: 0.2, den: ['Mà người chị tìm', 2.2], x: 1340, y: 420, co: 110, mau: MAU.muc},
      {loai: 'chu', chu: 'VỊ VUA HÔM QUA', tu: ['Mà người chị tìm', 2.6], x: 1340, y: 420, co: 80, mau: MAU.muc},
    ]}),
  canVat({neo: 'Bạn báo giá.', ten: 'báo giá và ổ bánh', nen: MAU.kem,
    vat: (n) => (
      <>
        <The x={960} y={300} w={760} h={240} chu="BÁO GIÁ" co={140} nen={MAU.do} mau={MAU.trang} s={bat(n, 0.05)} />
        {Array.from({length: 9}, (_, i) => (
          <Nhom key={i} x={320 + i * 160} y={760} s={bat(n, ['Chị nhẩm xem', 0.2 + i * 0.2])}>
            <Oval x={0} y={0} rx={72} ry={50} mau={MAU.go} />
            <Oval x={-8} y={-14} rx={46} ry={18} mau="#FFFFFF24" />
          </Nhom>
        ))}
      </>
    )}),
  canVat({neo: 'Chị cảm ơn, rồi', ten: 'cuốn sổ mở ra', nen: MAU.troi,
    vat: (n) => <SoKyLuc x={1180} y={900} s={2.1} mo={n.gt([[0.5, 0], [1.5, 1]])} />,
    them: [{loai: 'chu', chu: 'SỔ VÀ BÚT BI', tu: 0.3, x: 960, y: 150, co: 100}]}),
  canVat({neo: 'Ở thế giới cũ, chị', ten: 'xấu nhưng chạy', nen: DEM,
    vat: (n) => (
      <>
        <DienThoai x={560} y={560} s={1.5} t={n.tCanh} bat={bat(n, 3.6)} o={5} />
        <DauTich x={1380} y={760} s={1.1} ve={bat(n, ['Xấu, nhưng chạy.', 0.3])} />
      </>
    ),
    them: [
      {loai: 'chu', chu: 'TẢ BẰNG LỜI', tu: 1.4, x: 1380, y: 300, co: 90, mau: MAU.vang},
      {loai: 'chu', chu: 'XẤU, NHƯNG CHẠY', tu: 'Xấu, nhưng chạy.', x: 1380, y: 470, co: 84, mau: MAU.trang},
    ]}),
  canMat({neo: 'Người hiểu việc của', ten: 'tự làm công cụ', ai: 'phucVu',
    nguoi: {phucVu: {cuoi: true}},
    them: [
      {loai: 'chu', chu: 'TỰ LÀM', tu: 1.4, x: 1500, y: 260, co: 110},
      {loai: 'chu', chu: 'CÔNG CỤ', tu: 1.8, x: 1500, y: 390, co: 110, mau: MAU.do},
    ]}),
];
export const Canh23: React.FC = () => <CanhNhip dan={DAN23} nhip={NHIP23} />;

// @@canh 24
const MAU_SACH = [MAU.xanhReu, MAU.vangDat, MAU.ngoc, MAU.thep, MAU.go, MAU.do];
const DAN24: DanCanh = {nen: 'phong-khach', boCuc: 'rong', y: 1010, nguoi: {ban: {vai: 'ban', x: 1560, nhin: -1}}};
const NHIP24: Nhip[] = [
  dungNoi({neo: 'Và cuốn sách bạn', ten: 'cuốn sách chưa dịch', phong: [1, 1],
    nguoi: {ban: {tayT: 'chi', tayCam: 'T', doCam: <CuonSach x={-40} y={10} s={0.45} mau={MAU.do} />, may: 'lo'}},
    them: [
      {loai: 'chu', chu: 'CHƯA CÓ', tu: 'Nó chưa có bản', x: 690, y: 240, co: 110},
      {loai: 'chu', chu: 'BẢN TIẾNG VIỆT', tu: ['Nó chưa có bản', 0.3], x: 690, y: 380, co: 90, mau: MAU.do},
    ]}),
  canVat({neo: 'Dịch giả giỏi thì', ten: 'sách xếp hàng', nen: MAU.troi,
    vat: (n) => (
      <>
        <Hop x={0} y={760} w={1920} h={320} mau={MAU.xanhReu} />
        {MAU_SACH.map((m, i) => (
          <Nhom key={i} x={250 + i * 284} y={760} s={bat(n, 0.2 + i * 0.3)}>
            <CuonSach x={0} y={0} s={0.85} mau={m} />
          </Nhom>
        ))}
        <MuiTen x={1670} y={420} dai={230} xoay={Math.PI / 2} mau={MAU.do} ve={bat(n, 3.0)} />
        <The x={1560} y={340} w={520} h={110} chu="CUỐN CỦA BẠN" co={56} s={bat(n, 3.0)} />
      </>
    ),
    them: [{loai: 'chu', chu: 'XẾP HÀNG', tu: 1.6, x: 700, y: 260, co: 120}]}),
  canVat({neo: 'Trong lúc chờ, bạn', ten: 'máy dịch đời cũ', nen: DEM,
    vat: <MayTinh x={960} y={880} s={3.2} man={{tep: HT('xuc-xich.jpg')}} />,
    them: [{loai: 'chu', chu: 'CHÓ NÓNG', tu: ['Nó vẫn gọi xúc', 0.6], x: 960, y: 985, co: 100, mau: MAU.vang}]}),
  canVat({neo: 'Hóa ra, thế giới', ten: 'tay nghề được quý', nen: MAU.vangDat,
    vat: (n) => <The x={960} y={420} w={1100} h={240} chu="TAY NGHỀ ĐƯỢC QUÝ" co={96} s={bat(n, 0.2)} />,
    them: [{loai: 'chu', chu: 'NHIỀU NGƯỜI KHÔNG VỚI TỚI', tu: 2.6, x: 960, y: 760, co: 84, mau: MAU.muc}]}),
  canVat({neo: 'Người giỏi thì sướng', ten: 'hai mũi tên', nen: MAU.kem,
    vat: (n) => (
      <>
        <The x={500} y={260} w={640} h={160} chu="NGƯỜI GIỎI" co={80} s={bat(n, 0.05)} />
        <MuiTen x={500} y={900} dai={440} xoay={-Math.PI / 2} mau={MAU.ngoc} ve={bat(n, 0.3)} />
        <The x={1420} y={260} w={760} h={160} chu="NGƯỜI MUỐN GIỎI" co={68} s={bat(n, 'Còn người đang muốn')} />
        <MuiTen x={1420} y={440} dai={440} xoay={Math.PI / 2} mau={MAU.do} ve={bat(n, ['Còn người đang muốn', 2.6])} />
      </>
    )}),
  canVat({neo: 'Vậy rốt cuộc, mình', ten: 'nên ước điều gì', nen: DEM,
    vat: (n) => <DauHoi x={960} y={440} s={2.2} t={n.tCanh} nay={bat(n, 0.1)} />,
    them: [{loai: 'chu', chu: 'NÊN ƯỚC ĐIỀU GÌ?', tu: 0.3, x: 960, y: 900, co: 110, mau: MAU.trang}]}),
];
export const Canh24: React.FC = () => <CanhNhip dan={DAN24} nhip={NHIP24} />;

export const CHUONG3: DinhNghiaCanh[] = [
  {id: 19, ten: 'Bài toán lớp sáu', neo: 'Hóa đơn đầu tiên', C: Canh19},
  {id: 20, ten: 'Không còn ai để hỏi', neo: 'Đứa em cũng chẳng', C: Canh20},
  {id: 21, ten: 'Người lớn đi học', neo: 'Hóa đơn thứ hai', C: Canh21},
  {id: 22, ten: 'Văn phòng làm bằng tay', neo: 'Hóa đơn thứ ba', C: Canh22},
  {id: 23, ten: 'Chị chủ tiệm bánh', neo: 'Hóa đơn thứ tư', C: Canh23},
  {id: 24, ten: 'Cuốn sách chờ dịch', neo: 'Và cuốn sách bạn', C: Canh24},
];
