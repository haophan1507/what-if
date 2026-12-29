// wi001, chương 5: tỉnh dậy, ai được lợi, phần của con người.
// Cách viết: references/viet-canh.md. Hình có sẵn: references/danh-muc.md.
import {CHO_QUAY, Quay} from '../../hinh/canh/PhongKham';
import {Chan, GIUONG, GiuongSau} from '../../hinh/canh/PhongNgu';
import {BanQuan, CHO_BAN_QUAN} from '../../hinh/canh/QuanNuoc';
import {BanLam} from '../../hinh/canh/VanPhong';
import {Hop, Nhom, Oval} from '../../hinh/co-so';
import {BanTayLon} from '../../hinh/do/do-co-the';
import {DauTich, VuongMien} from '../../hinh/do/do-ky-hieu';
import {CanhCua, MayCay} from '../../hinh/do/do-minh-hoa';
import {CocCaPhe} from '../../hinh/do/do-quan-nuoc';
import {BieuDo} from '../../hinh/do/do-so-lieu';
import {DongHoBaoThuc, DongHoTreo} from '../../hinh/do/do-thoi-gian';
import {CuonSach} from '../../hinh/do/do-truong-hoc';
import {DienThoai, MayGhiAm, MayTinh} from '../../hinh/do/do-van-phong';
import {MAU} from '../../hinh/mau';
import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {canMat, canVat, dungNoi} from '../../hoat-hinh/khuon';
import {CanhNhip, type DanCanh, type Nhip, type NhipNay} from '../../hoat-hinh/nhip';
import {DEM, Dv, MiCua, The, hinhThatKin} from '../../hoat-hinh/phu';
import {HT, Hang, Ruong, bat} from './chung';

// Hình thật đã tải về. Tệp chưa có trong danh sách này thì nhịp dùng hình phẳng thay thế.
const DA_CO: string[] = ['trat-tuong.jpg', 'bat-dia.jpg'];
const kin = (ten: string, o: {doPhu?: number}, thay: (n: NhipNay) => React.ReactNode) => (DA_CO.includes(ten) ? hinhThatKin(HT(ten), o) : thay);

// @@canh 30
const DAN30: DanCanh = {
  nen: 'phong-ngu', y: 1010, sauNguoi: <GiuongSau {...GIUONG} gio="ngay" />, che: <Chan {...GIUONG} gio="ngay" />,
  nguoi: {ban: {vai: 'ban', x: GIUONG.x, y: 1000, nhin: -1, ao: 'doNgu'}},
};
const MON = ['PHỞ', 'BÚN BÒ', 'XÔI', 'CHÁO', 'BÁNH CUỐN', 'HỦ TIẾU', 'BÁNH MÌ'];
const NHIP30: Nhip[] = [
  canVat({neo: 'Đồng hồ lại reo.', ten: 'đồng hồ reo', nen: MAU.troi,
    vat: (n) => <DongHoBaoThuc x={960} y={800} s={2.6} t={n.tCanh} rung={1} />}),
  canMat({neo: 'Bạn dụi mắt thêm', ten: 'dụi mắt', ai: 'ban',
    them: [{loai: 'vat', C: (n) => MiCua(n, 'ban', n.gt([[0.2, 1], [1.2, 0]]))}]}),
  canVat({neo: 'Bạn với lấy điện', ten: 'ứng dụng ở chỗ cũ', nen: MAU.kem,
    vat: (n) => (
      <>
        <DienThoai x={640} y={560} s={1.6} t={n.tCanh} bat={1} o={12} />
        <DauTich x={1400} y={720} ve={bat(n, ['Cái ứng dụng quen', 0.8])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'VẪN Ở CHỖ CŨ', tu: ['Cái ứng dụng quen', 0.5], x: 1400, y: 440, co: 96}]}),
  canVat({neo: 'Ứng dụng xem tử', ten: 'tử vi biến mất', nen: DEM,
    vat: (n) => (
      <>
        <DienThoai x={640} y={560} s={1.5} t={n.tCanh} bat={1} man={{tep: HT('sao.jpg')}} />
        <DauTich x={640} y={560} s={1.5} kieu="cheo" ve={bat(n, 0.8)} />
      </>
    ),
    them: [
      {loai: 'chu', chu: 'TỬ VI', tu: 0.3, x: 1400, y: 450, co: 130, mau: MAU.vang},
      {loai: 'chu', chu: 'BIẾN MẤT', tu: 0.9, x: 1400, y: 610, co: 96, mau: MAU.trang},
    ]}),
  canVat({neo: 'Bạn hỏi nó câu', ten: 'danh sách món dài', nen: MAU.kem,
    vat: (n) => {
      const cuon = n.gt([[['Nó gợi ý một', 0.6], 0], [['Nó gợi ý một', 3.6], 560]]);
      return (
        <>
          {MON.map((c, i) => (
            <The key={c} x={960} y={420 + i * 160 - cuon} w={900} h={130} chu={c} co={70} s={bat(n, ['Nó gợi ý một', 0.1 + i * 0.12])} />
          ))}
          <Hop x={0} y={0} w={1920} h={300} mau={MAU.kem} />
        </>
      );
    },
    them: [{loai: 'chu', chu: 'SÁNG NAY ĂN GÌ?', tu: 2.0, x: 960, y: 160, co: 110}]}),
  canVat({neo: 'Bạn đọc hết, gật', ten: 'vẫn bánh mì', nen: MAU.vangDat,
    vat: (n) => <The x={960} y={440} w={900} h={300} chu="BÁNH MÌ" co={170} s={bat(n, 0.3)} />,
    them: [{loai: 'chu', chu: 'NHƯ MỌI NGÀY', tu: 2.0, x: 960, y: 770, co: 96, mau: MAU.muc}]}),
  dungNoi({neo: 'Hóa ra quyền quyết', ten: 'quyền quyết định vẫn còn', phong: [1, 1],
    nguoi: {ban: {cuoi: true}},
    them: [
      {loai: 'chu', chu: 'QUYỀN QUYẾT ĐỊNH', tu: 0.2, x: 330, y: 250, co: 62},
      {loai: 'chu', chu: 'VẪN CÒN', tu: 0.5, x: 330, y: 380, co: 110, mau: MAU.do},
    ]}),
];
export const Canh30: React.FC = () => <CanhNhip dan={DAN30} nhip={NHIP30} />;

// @@canh 31
const DAN31: DanCanh = {nen: 'pho', y: 866, s: 1.2, nguoi: {ban: {vai: 'ban', x: 300, nhin: 1}}};
const NHIP31: Nhip[] = [
  dungNoi({neo: 'Trên đường đi làm,', ten: 'trên đường đi làm', phong: [1, 1],
    nguoi: {ban: {cuoi: true}},
    them: [{loai: 'chu', chu: 'NHỮNG NGƯỜI TRONG MƠ', tu: 1.2, x: 800, y: 330, co: 50}]}),
  canVat({neo: 'Dịch giả giờ có', ten: 'máy dịch thô, người sửa', nen: MAU.troi,
    vat: (n) => (
      <>
        <Hop x={0} y={820} w={1920} h={260} mau={MAU.xanhReu} />
        <CuonSach x={960} y={820} s={2.2} mau={MAU.do} />
        <The x={520} y={330} w={640} h={180} chu="MÁY DỊCH THÔ" co={72} s={bat(n, 0.4)} />
        <The x={1400} y={330} w={640} h={180} chu="NGƯỜI SỬA" co={80} nen={MAU.vang} s={bat(n, 1.6)} />
      </>
    )}),
  canVat({neo: 'Nhưng hai nhân vật', ten: 'anh với em hay ông với cháu', nen: MAU.muc, vat: hinhThatKin(HT('doi-tinh-nhan.jpg'), {doPhu: 0.45}),
    them: [
      {loai: 'chu', chu: 'ANH VỚI EM?', tu: 1.0, x: 960, y: 360, co: 130},
      {loai: 'chu', chu: 'HAY ÔNG VỚI CHÁU?', tu: 2.2, x: 960, y: 530, co: 100, mau: MAU.vang},
      {loai: 'chu', chu: 'NGƯỜI QUYẾT: NGƯỜI HIỂU', tu: ['Người quyết vẫn phải', 0.4], x: 960, y: 900, co: 80},
    ]}),
  canVat({neo: 'Nhà báo không còn', ten: 'máy không gõ cửa hộ', nen: MAU.kem,
    vat: (n) => (
      <>
        <Hop x={0} y={900} w={1920} h={180} mau="#E6DFC3" />
        <MayGhiAm x={520} y={900} s={1.9} t={n.tCanh} quay={1} />
        <DauTich x={520} y={380} s={0.9} ve={bat(n, 2.4)} />
        <Nhom x={1400} y={900} s={bat(n, 'Nhưng máy không đi')}><CanhCua x={0} y={0} s={1.05} mau={MAU.do} /></Nhom>
      </>
    ),
    them: [
      {loai: 'chu', chu: 'MÁY KHÔNG GÕ CỬA HỘ', tu: ['Nhưng máy không đi', 0.4], x: 960, y: 120, co: 88},
      {loai: 'chu', chu: 'CÂU NÀO ĐÁNG HỎI NHẤT?', tu: ['Và máy không biết', 0.5], x: 960, y: 1000, co: 64, mau: MAU.do},
    ]}),
  canVat({neo: 'Nhà toán học có', ten: 'bài nào đáng mất ngủ', nen: MAU.muc, vat: hinhThatKin(HT('bang-den.jpg'), {doPhu: 0.5}),
    them: [
      {loai: 'chu', chu: 'THỬ NHIỀU HƯỚNG, KHÔNG MỆT', tu: 1.2, x: 960, y: 400, co: 80},
      {loai: 'chu', chu: 'BÀI NÀO ĐÁNG MẤT NGỦ?', tu: ['Nhưng bài toán nào', 0.6], x: 960, y: 600, co: 96, mau: MAU.vang},
    ]}),
  canVat({neo: 'Còn bạn, dân lập', ten: 'trước khi cà phê nguội', nen: MAU.troi,
    vat: (n) => (
      <>
        <Hop x={0} y={860} w={1920} h={220} mau={MAU.xanhReu} />
        <MayTinh x={720} y={860} s={2.3} bat={1} />
        <VuongMien x={720} y={370} s={0.9} nay={bat(n, 0.3)} />
        <CocCaPhe x={1430} y={724} s={2.2} t={n.tCanh} hoi={1} />
        <DauTich x={720} y={610} s={0.9} ve={bat(n, ['Bù lại, cái lỗi', 2.6])} />
      </>
    ),
    them: [
      {loai: 'chu', chu: 'KHÔNG CÒN LÀ VUA DUY NHẤT', tu: 1.2, den: 'Bù lại, cái lỗi', x: 960, y: 120, co: 76},
      {loai: 'chu', chu: 'TÌM RA LỖI TRƯỚC KHI CÀ PHÊ NGUỘI', tu: ['Bù lại, cái lỗi', 2.0], x: 960, y: 120, co: 62},
    ]}),
];
export const Canh31: React.FC = () => <CanhNhip dan={DAN31} nhip={NHIP31} />;

// @@canh 32
const Tuong = ({n}: {n: NhipNay}) => (
  <>
    {Array.from({length: 64}, (_, i) => {
      const hang = Math.floor(i / 8), cot = i % 8;
      return <Hop key={i} x={-120 + cot * 270 + (hang % 2) * 135} y={-10 + hang * 140} w={258} h={128} mau={hang % 2 ? '#C9785A' : '#BD6C4F'} r={8} />;
    })}
    <Hop x={0} y={0} w={1920 * n.gt([[0.2, 0.05], [2.0, 0.66]])} h={1080} mau="#E9E2CC" />
  </>
);
const BatDia = ({n}: {n: NhipNay}) => (
  <>
    <Hop x={0} y={820} w={1920} h={260} mau="#B9C9CC" />
    <Hop x={1180} y={640} w={520} h={200} mau={MAU.thep} r={24} />
    <Hop x={1400} y={420} w={30} h={230} mau={MAU.thep} r={12} />
    <Hop x={1300} y={400} w={130} h={30} mau={MAU.thep} r={14} />
    {Array.from({length: 8}, (_, i) => (
      <Nhom key={i} x={620} y={800 - i * 34} s={bat(n, 0.2 + i * 0.15)}>
        <Oval x={0} y={0} rx={230} ry={34} mau={i % 2 ? MAU.trang : '#E7EEF0'} />
        <Oval x={0} y={-6} rx={150} ry={18} mau="#D5DFE2" />
      </Nhom>
    ))}
  </>
);
const NGHE_TAY: [string, string][] = [['THỢ HỒ', 'Thợ hồ.'], ['THỢ LỢP MÁI', 'Thợ lợp mái.'], ['THỢ MÁT XA', 'Thợ mát xa.'], ['NGƯỜI RỬA BÁT', 'Người rửa bát.']];
const DAN32: DanCanh = {nen: 'quan-nuoc', y: 1010, che: <BanQuan {...CHO_BAN_QUAN} gio="ngay" />, nguoi: {phucVu: {vai: 'phuc-vu', x: CHO_BAN_QUAN.x, y: 1000, nhin: -1}}};
const NHIP32: Nhip[] = [
  dungNoi({neo: 'Chị chủ tiệm bánh thì', ten: 'chị tự làm ứng dụng', phong: [1, 1],
    nguoi: {phucVu: {tayT: 'gio', dangTay: 'nam', tayCam: 'T', doCam: <DienThoai x={0} y={-40} s={0.34} bat={1} o={5} />, cuoi: true}},
    them: [{loai: 'vat', lop: 'sau', C: (n) => (
      <>
        <The x={370} y={250} w={620} h={120} chu="TỰ LÀM, BA BUỔI TỐI" co={50} s={bat(n, ['Chị tự làm trong', 0.3])} />
        <The x={370} y={400} w={620} h={110} chu="KHÔNG VIẾT DÒNG MÃ NÀO" co={40} s={bat(n, ['Chị tự làm trong', 1.7])} />
        <The x={370} y={540} w={620} h={110} chu="NHẮC KHI SẮP HẾT BỘT" co={42} nen={MAU.vang} s={bat(n, ['Nó không đẹp, nhưng', 1.2])} />
      </>
    )}]}),
  canMat({neo: 'Vậy là người được', ten: 'hiểu việc tới từng hạt bột', ai: 'phucVu',
    nguoi: {phucVu: {cuoi: true}},
    them: [
      {loai: 'chu', chu: 'HIỂU VIỆC', tu: 3.4, x: 1500, y: 260, co: 100},
      {loai: 'chu', chu: 'TỚI TỪNG HẠT BỘT', tu: 3.9, x: 1500, y: 380, co: 62, mau: MAU.do},
    ]}),
  canVat({neo: 'Còn nếu bạn muốn', ten: 'bảng trượt xuống cuối', nen: MAU.troi,
    vat: (n) => {
      const cuon = n.gt([[2.6, 0], [6.2, 1900]]);
      return <>{Array.from({length: 14}, (_, i) => <Hop key={i} x={400} y={330 + i * 130 - cuon} w={1120 - (i % 3) * 120} h={92} mau={i % 2 ? MAU.trang : '#E8F3F3'} r={18} />)}</>;
    },
    them: [
      {loai: 'chu', chu: 'NGHỀ AI GẦN NHƯ KHÔNG ĐỤNG TỚI', tu: 0.8, den: 5.6, x: 960, y: 150, co: 72},
      {loai: 'chu', chu: 'CUỐI BẢNG', tu: 6.0, x: 960, y: 540, co: 170, mau: MAU.do},
    ]}),
  canVat({neo: 'Thợ hồ.', ten: 'bốn nghề chân tay', nen: MAU.xanhReu,
    vat: (n) => (
      <>
        {NGHE_TAY.map(([chu, neo], i) => (
          <The key={chu} x={520 + (i % 2) * 880} y={360 + Math.floor(i / 2) * 360} w={780} h={260} chu={chu} co={84} s={bat(n, neo)} />
        ))}
      </>
    )}),
  canVat({neo: 'AI viết được thơ,', ten: 'chưa trát được tường', nen: '#BD6C4F', vat: kin('trat-tuong.jpg', {doPhu: 0.4}, (n) => <Tuong n={n} />),
    them: [
      {loai: 'chu', chu: 'AI CHƯA TRÁT', tu: 2.1, x: 1180, y: 860, co: 100, mau: MAU.trang},
      {loai: 'chu', chu: 'ĐƯỢC TƯỜNG', tu: 2.4, x: 1180, y: 990, co: 100, mau: MAU.vang},
    ]}),
  canVat({neo: 'Văn phòng càng nhiều', ten: 'đôi tay biết làm', nen: MAU.vangDat,
    vat: (n) => <BanTayLon x={960} y={n.gt([[0, 300], [0.8, 560]])} mo={1} />,
    them: [
      {loai: 'chu', chu: 'ĐÔI TAY BIẾT LÀM', tu: 0.6, x: 960, y: 790, co: 104, mau: MAU.muc},
      {loai: 'chu', chu: 'CÀNG KHÓ THAY', tu: 1.7, x: 960, y: 940, co: 96, mau: MAU.do},
    ]}),
  canVat({neo: 'Hóa ra bao năm', ten: 'mẹ đang hướng nghiệp', nen: MAU.troi, vat: kin('bat-dia.jpg', {doPhu: 0.4}, (n) => <BatDia n={n} />),
    them: [{loai: 'chu', chu: 'MẸ ĐANG HƯỚNG NGHIỆP', tu: 'Mẹ đang hướng nghiệp.', x: 960, y: 190, co: 100, mau: MAU.trang}]}),
];
export const Canh32: React.FC = () => <CanhNhip dan={DAN32} nhip={NHIP32} />;

// @@canh 33
const LEN: [number, number][] = [[0, 0.15], [0.35, 0.3], [0.7, 0.6], [1, 0.9]];
const DAN33: DanCanh = {
  nen: 'phong-kham', y: 1010, che: <Quay {...CHO_QUAY} gio="ngay" />,
  nguoi: {tamLy: {vai: 'bac-si', x: CHO_QUAY.x, y: 1000, nhin: -1}, ban: {vai: 'ban', x: 900, nhin: 1}},
};
const NHIP33: Nhip[] = [
  dungNoi({neo: 'Rồi còn những nghề', ten: 'nghề thấu cảm', phong: [1, 1],
    nguoi: {tamLy: {cuoi: true}},
    them: [
      {loai: 'chu', chu: 'THẤU CẢM', tu: 0.8, x: 400, y: 110, co: 110},
      {loai: 'chu', chu: 'CHUYÊN VIÊN TÂM LÝ', tu: 'Chuyên viên tâm lý.', x: 400, y: 220, co: 56, mau: MAU.do},
      {loai: 'chu', chu: 'NGƯỜI HÒA GIẢI', tu: ['Người hòa giải cho', 0.2], x: 400, y: 300, co: 56, mau: MAU.do},
    ]}),
  canVat({neo: 'Máy nghe bạn kể', ten: 'máy nghe suốt đêm', nen: DEM,
    vat: (n) => (
      <>
        <DienThoai x={640} y={500} s={1.4} t={n.tCanh} bat={1} o={0} />
        <DongHoTreo x={1300} y={480} s={1.9} t={n.tCanh} gio={n.gt([[0, 1], [1.7, 4]])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'NGHE SUỐT ĐÊM', tu: 0.2, x: 960, y: 960, co: 96, mau: MAU.trang}]}),
  canMat({neo: 'Nhưng ngồi giữa hai', ten: 'biết lúc nào nên im', ai: 'tamLy',
    them: [
      {loai: 'chu', chu: 'BIẾT LÚC NÀO', tu: 2.4, x: 1520, y: 130, co: 76},
      {loai: 'chu', chu: 'NÊN IM', tu: 2.8, x: 1520, y: 250, co: 120, mau: MAU.do},
    ]}),
  canVat({neo: 'Mà thế giới đổi', ten: 'người cần được nghe', nen: MAU.kem,
    vat: (n) => <BieuDo x={960} y={900} s={1.4} muc={n.gt([[0.3, 0], [3.2, 1]])} diem={LEN} nhan="NGƯỜI CẦN ĐƯỢC NGHE" co={false} />}),
];
export const Canh33: React.FC = () => <CanhNhip dan={DAN33} nhip={NHIP33} />;

// @@canh 34
const DAN34: DanCanh = {nen: 'van-phong', y: 1010, che: <BanLam x={1300} y={1016} gio="ngay" />, nguoi: {ban: {vai: 'ban', x: 1300, y: 1000, nhin: -1}}};
const NHIP34: Nhip[] = [
  canVat({neo: 'Còn khi làm việc', ten: 'hai phần', nen: MAU.kem,
    vat: (n) => (
      <>
        <The x={560} y={640} w={600} h={340} chu="1" co={220} nen={MAU.ngoc} mau={MAU.trang} s={bat(n, 'Nó gồm hai phần.')} />
        <The x={1360} y={640} w={600} h={340} chu="2" co={220} nen={MAU.vang} s={bat(n, ['Nó gồm hai phần.', 0.35])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'PHẦN CỦA CON NGƯỜI?', tu: 0.5, x: 960, y: 220, co: 100}]}),
  canVat({neo: 'Phần đầu là nêu', ten: 'phần đầu: nêu ý tưởng', nen: MAU.ngoc,
    vat: (n) => <The x={960} y={470} w={1200} h={260} chu="NÊU Ý TƯỞNG" co={130} s={bat(n, 0.4)} />,
    them: [
      {loai: 'chu', chu: 'PHẦN ĐẦU', tu: 0.1, x: 960, y: 180, co: 80, mau: MAU.muc},
      {loai: 'chu', chu: 'LÀM RA CÁI GÌ, VÀ VÌ SAO', tu: 1.7, x: 960, y: 800, co: 80, mau: MAU.muc},
    ]}),
  canVat({neo: 'Phần sau là duyệt:', ten: 'phần sau: duyệt', nen: MAU.xanhReu,
    vat: (n) => <The x={520} y={560} w={680} h={280} chu="DUYỆT" co={160} nen={MAU.vang} s={bat(n, 0.4)} />,
    them: [
      {loai: 'chu', chu: 'PHẦN SAU', tu: 0.1, x: 520, y: 260, co: 80, mau: MAU.trang},
      {loai: 'chu', chu: 'ĐÚNG CHƯA?', tu: 0.9, x: 1380, y: 380, co: 84, mau: MAU.trang},
      {loai: 'chu', chu: 'HAY CHƯA?', tu: 1.6, x: 1380, y: 560, co: 84, mau: MAU.trang},
      {loai: 'chu', chu: 'DÁM KÝ TÊN CHƯA?', tu: 2.2, x: 1380, y: 740, co: 72, mau: MAU.vang},
    ]}),
  dungNoi({neo: 'Mà đừng tưởng duyệt', ten: 'duyệt không nhàn', phong: [1, 1],
    nguoi: {ban: {may: 'lo'}},
    them: [
      {loai: 'vat', lop: 'truoc', C: <MayTinh x={1130} y={680} bat={1} />},
      {loai: 'chu', chu: 'DUYỆT', tu: 0.2, x: 540, y: 200, co: 130},
      {loai: 'chu', chu: 'KHÔNG NHÀN', tu: 0.5, x: 540, y: 360, co: 96, mau: MAU.do},
    ]}),
  canVat({neo: 'Người chưa từng viết', ten: 'chưa từng viết, chưa từng tính', nen: MAU.kem,
    vat: (n) => (
      <>
        <Hang y={380} chu="CHƯA TỪNG VIẾT" kieu="cheo" hien={bat(n, 0.2)} />
        <Hang y={700} chu="CHƯA TỪNG TÍNH" kieu="cheo" hien={bat(n, ['Người chưa từng tính', 0.2])} />
      </>
    )}),
  canVat({neo: 'Nên chuyện học vẫn', ten: 'người thầy lúc nửa đêm', nen: DEM,
    vat: (n) => (
      <>
        <DongHoTreo x={520} y={580} s={2} t={n.tCanh} gio={n.gt([['Chỉ là bây giờ,', 23.5], [['Chỉ là bây giờ,', 1.6], 24]])} />
        <The x={1300} y={500} w={980} h={160} chu="NGƯỜI THẦY LÚC NỬA ĐÊM" co={60} s={bat(n, ['Chỉ là bây giờ,', 1.4])} />
      </>
    ),
    them: [
      {loai: 'chu', chu: 'CHUYỆN HỌC VẪN CÒN', tu: 0.2, x: 960, y: 140, co: 96, mau: MAU.trang},
      {loai: 'chu', chu: 'HỎI LẦN THỨ MƯỜI CŨNG ĐƯỢC', tu: ['Chỉ là bây giờ,', 4.2], x: 1300, y: 720, co: 54, mau: MAU.vang},
    ]}),
  canMat({neo: 'Mình không định nói', ten: 'đáng được giúp đỡ', ai: 'ban',
    them: [
      {loai: 'chu', chu: 'KHÔNG PHẢI', tu: 0.5, den: 'Sẽ có người vất', x: 1500, y: 260, co: 84},
      {loai: 'chu', chu: 'MỌI THỨ ĐỀU ỔN', tu: 0.8, den: 'Sẽ có người vất', x: 1500, y: 380, co: 66},
      {loai: 'chu', chu: 'ĐÁNG ĐƯỢC', tu: ['Sẽ có người vất', 2.2], x: 1500, y: 260, co: 90},
      {loai: 'chu', chu: 'GIÚP ĐỠ', tu: ['Sẽ có người vất', 2.5], x: 1500, y: 390, co: 110, mau: MAU.do},
    ]}),
  canVat({neo: 'Cái máy cày không', ten: 'học cách lái', nen: MAU.troi,
    vat: (n) => (
      <>
        <Ruong />
        <MayCay x={700} y={850} s={1.35} t={n.tCanh} khoi={0.6} />
        <Dv vai="ban" x={1420} y={850} s={1.2} t={n.tCanh} nhin={-1} trai="chi" phai="buong" cuoi />
      </>
    ),
    them: [
      {loai: 'chu', chu: 'CẦN NGƯỜI CẦM LÁI', tu: 1.7, den: 'Có điều, người cầm', x: 860, y: 130, co: 92},
      {loai: 'chu', chu: 'PHẢI HỌC CÁCH LÁI', tu: ['Có điều, người cầm', 0.5], x: 860, y: 130, co: 92, mau: MAU.do},
    ]}),
];
export const Canh34: React.FC = () => <CanhNhip dan={DAN34} nhip={NHIP34} />;

// @@canh 35
const DAN35: DanCanh = {
  nen: 'phong-ngu', gio: 'dem', y: 1010, sauNguoi: <GiuongSau {...GIUONG} gio="dem" />, che: <Chan {...GIUONG} gio="dem" />,
  nguoi: {ban: {vai: 'ban', x: GIUONG.x, y: 1000, nhin: -1, ao: 'doNgu'}},
};
const NHIP35: Nhip[] = [
  dungNoi({neo: 'Còn nếu một sáng', ten: 'đừng lo quá', phong: [1, 1],
    nguoi: {ban: {may: 'lo', cuoi: [['Thì cũng đừng lo', 9]]}},
    them: [
      {loai: 'chu', chu: 'AI BIẾN MẤT THẬT?', tu: 1.0, den: 'Thì cũng đừng lo', x: 330, y: 300, co: 62, mau: MAU.trang},
      {loai: 'chu', chu: 'ĐỪNG LO QUÁ', tu: ['Thì cũng đừng lo', 0.1], x: 330, y: 300, co: 84, mau: MAU.vang},
    ]}),
  canVat({neo: 'Ít nhất bây giờ', ten: 'ba chuyện biết trước', nen: MAU.kem,
    vat: (n) => (
      <>
        <Hang y={330} h={160} chu="SẾP PHA CÀ PHÊ" hien={bat(n, 'Sếp sẽ pha cà')} />
        <Hang y={580} h={160} co={62} chu="HỌ HÀNG NHỜ SỬA MÁY IN" hien={bat(n, 'Họ hàng vẫn nhờ')} />
        <Hang y={830} h={160} chu="ÔN TOÁN LỚP SÁU" hien={bat(n, 'Và bài toán lớp')} />
      </>
    ),
    them: [{loai: 'chu', chu: 'BIẾT TRƯỚC VÀI CHUYỆN', tu: 0.3, x: 960, y: 120, co: 88}]}),
  dungNoi({neo: 'Cảm ơn các bạn', ten: 'hẹn ở giấc mơ sau', phong: [1, 1],
    nguoi: {ban: {tayT: 'gio', cuoi: true}},
    them: [
      {loai: 'chu', chu: 'HẸN GẶP LẠI', tu: 'Hẹn gặp lại ở', x: 330, y: 250, co: 88, mau: MAU.trang},
      {loai: 'chu', chu: 'Ở GIẤC MƠ SAU', tu: ['Hẹn gặp lại ở', 0.3], x: 330, y: 380, co: 72, mau: MAU.vang},
    ]}),
];
export const Canh35: React.FC = () => <CanhNhip dan={DAN35} nhip={NHIP35} />;

export const CHUONG5: DinhNghiaCanh[] = [
  {id: 30, ten: 'Tỉnh dậy', neo: 'Đồng hồ lại reo.', C: Canh30},
  {id: 31, ten: 'Trên đường đi làm', neo: 'Trên đường đi làm,', C: Canh31},
  {id: 32, ten: 'Ai được lợi', neo: 'Chị chủ tiệm bánh thì', C: Canh32},
  {id: 33, ten: 'Nghề thấu cảm', neo: 'Rồi còn những nghề', C: Canh33},
  {id: 34, ten: 'Hai phần của con người', neo: 'Còn khi làm việc', C: Canh34},
  {id: 35, ten: 'Hẹn ở giấc mơ sau', neo: 'Còn nếu một sáng', C: Canh35},
];
