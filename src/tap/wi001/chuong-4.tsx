// wi001, chương 4: cái đã mất, con trâu và cái máy cày, bộ phim cũ.
// Cách viết: references/viet-canh.md. Hình có sẵn: references/danh-muc.md.
import {Chan, GIUONG, GiuongSau} from '../../hinh/canh/PhongNgu';
import {Hop, Nhom, Oval} from '../../hinh/co-so';
import {DauHoi, MuiTen, VuongMien} from '../../hinh/do/do-ky-hieu';
import {BongLa, CanhCua, ConTrau, MatTroi, MayCay} from '../../hinh/do/do-minh-hoa';
import {Tivi} from '../../hinh/do/do-nha';
import {BienBao, DenGiaoThong, ToBao, XeHoi} from '../../hinh/do/do-pho';
import {LyNuoc} from '../../hinh/do/do-quan-nuoc';
import {BieuDo, ThanhTienDo, ToLich} from '../../hinh/do/do-so-lieu';
import {DongHoTreo} from '../../hinh/do/do-thoi-gian';
import {BangDen} from '../../hinh/do/do-truong-hoc';
import {DienThoai, MayIn} from '../../hinh/do/do-van-phong';
import {MAU} from '../../hinh/mau';
import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {canMat, canVat, conSo, dungNoi} from '../../hoat-hinh/khuon';
import {CanhNhip, type DanCanh, type Nhip, type NhipNay} from '../../hoat-hinh/nhip';
import {DEM, Dv, The, hinhThatKin} from '../../hoat-hinh/phu';
import {HT, Hang, Ruong, bat} from './chung';

// Hình thật đã tải về. Tệp chưa có trong danh sách này thì nhịp dùng hình phẳng thay thế.
const DA_CO: string[] = ['tong-dai.jpg', 'thap-den.jpg'];
const kin = (ten: string, o: {doPhu?: number}, thay: (n: NhipNay) => React.ReactNode) => (DA_CO.includes(ten) ? hinhThatKin(HT(ten), o) : thay);
// Một hàng "làm ra cái gì thì phải học cái đó".
const LamRoiHoc = ({y, lam, hoc, hien}: {y: number; lam: string; hoc: string; hien: number}) => (
  <>
    <The x={440} y={y} w={620} h={170} chu={lam} co={72} s={hien} />
    <MuiTen x={790} y={y} dai={250} mau={MAU.do} ve={hien} />
    <The x={1450} y={y} w={760} h={170} chu={hoc} co={62} nen={MAU.vang} s={hien} />
  </>
);

// @@canh 25
const DAN25: DanCanh = {
  nen: 'phong-ngu', gio: 'dem', y: 1010, sauNguoi: <GiuongSau {...GIUONG} gio="dem" />, che: <Chan {...GIUONG} gio="dem" />,
  nguoi: {ban: {vai: 'ban', x: GIUONG.x, y: 1000, nhin: -1, ao: 'doNgu'}},
};
const NHIP25: Nhip[] = [
  dungNoi({neo: 'Thú thật đi.', ten: 'đã có lúc bạn ước', phong: [1, 1],
    nguoi: {ban: {may: 'lo', ngaDau: -0.08}},
    them: [
      {loai: 'chu', chu: 'ƯỚC AI', tu: ['Đã có lúc bạn', 0.2], x: 330, y: 250, co: 120, mau: MAU.vang},
      {loai: 'chu', chu: 'ĐỪNG XUẤT HIỆN', tu: ['Đã có lúc bạn', 0.6], x: 330, y: 390, co: 72, mau: MAU.trang},
    ]}),
  canVat({neo: 'Có thể là hôm bạn nắn', ten: 'cả buổi tối, một cốc nước', nen: MAU.muc,
    vat: (n) => (
      <>
        {hinhThatKin(HT('go-phim.mp4'), {doPhu: 0.45})(n)}
        <Nhom x={1560} y={760} s={bat(n, 3.9)}><LyNuoc x={0} y={0} s={2.4} muc={0.7} /></Nhom>
      </>
    ),
    them: [
      {loai: 'chu', chu: 'BẠN: CẢ BUỔI TỐI', tu: 0.8, x: 760, y: 400, co: 100},
      {loai: 'chu', chu: 'MÁY: MỘT CỐC NƯỚC', tu: 3.8, x: 760, y: 560, co: 84, mau: MAU.vang},
    ]}),
  canVat({neo: 'Có thể là hôm bạn đọc', ten: 'tin cắt giảm người', nen: MAU.xanhReu,
    vat: (n) => <ToBao x={960} y={n.gt([[0, 700], [0.5, 560]])} s={1.55} chu="CẮT GIẢM NGƯỜI" />}),
  canVat({neo: 'Và bạn có lý', ten: 'ba nghề không chọn bừa', nen: MAU.kem,
    vat: (n) => (
      <>
        <The x={340} y={620} w={520} h={200} chu="DỊCH GIẢ" co={76} s={bat(n, ['Ba nghề bạn vừa', 0.2])} />
        <The x={960} y={620} w={520} h={200} chu="NHÀ BÁO" co={76} s={bat(n, ['Ba nghề bạn vừa', 0.5])} />
        <The x={1580} y={620} w={600} h={200} chu="NHÀ TOÁN HỌC" co={66} s={bat(n, ['Ba nghề bạn vừa', 0.8])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'CÓ LÝ DO ĐỂ ƯỚC', tu: 0.2, x: 960, y: 260, co: 110}]}),
  canVat({neo: 'Đã có người ngồi', ten: 'hàng trăm nghìn cuộc trò chuyện', nen: MAU.muc, vat: hinhThatKin(HT('chu-cuon.mp4'), {doPhu: 0.5}),
    them: [
      {loai: 'chu', chu: 'HÀNG TRĂM NGHÌN', tu: 0.8, x: 960, y: 440, co: 130},
      {loai: 'chu', chu: 'CUỘC TRÒ CHUYỆN', tu: 1.1, x: 960, y: 620, co: 100, mau: MAU.vang},
    ]}),
  canVat({neo: 'Người dịch đứng ngay', ten: 'bảng xếp hạng', nen: MAU.troi,
    vat: (n) => (
      <>
        {([['NGƯỜI DỊCH', '1', 0.1], ['NGƯỜI VIẾT BÁO', 'TỐP ĐẦU', 1.7], ['NGƯỜI LÀM TOÁN', 'TỐP ĐẦU', 2.4]] as const).map(([chu, so, tu], i) => (
          <Nhom key={chu} x={0} y={0}>
            <The x={400} y={260 + i * 260} w={320} h={180} chu={so} co={i === 0 ? 120 : 52} nen={i === 0 ? MAU.do : MAU.vang} mau={i === 0 ? MAU.trang : MAU.muc} s={bat(n, tu)} />
            <The x={1130} y={260 + i * 260} w={980} h={180} chu={chu} co={80} s={bat(n, tu)} />
          </Nhom>
        ))}
      </>
    )}),
  canVat({neo: 'Chính những người làm', ten: 'chưa có nghĩa là mất nghề', nen: MAU.xanhReu,
    vat: (n) => (
      <>
        <The x={960} y={380} w={1500} h={200} chu="MÁY LÀM ĐƯỢC NHIỀU PHẦN VIỆC" co={72} s={bat(n, 1.3)} />
        <The x={960} y={680} w={1500} h={220} chu="CHƯA CÓ NGHĨA LÀ MẤT NGHỀ" co={80} nen={MAU.vang} s={bat(n, 3.0)} />
      </>
    )}),
];
export const Canh25: React.FC = () => <CanhNhip dan={DAN25} nhip={NHIP25} />;

// @@canh 26
const XUONG: [number, number][] = [[0, 0.85], [0.3, 0.78], [0.55, 0.55], [0.8, 0.3], [1, 0.18]];
const DAN26: DanCanh = {nen: 'pho', gio: 'hoang-hon', y: 866, s: 1.2, nguoi: {ban: {vai: 'ban', x: 300, nhin: 1}}};
const NHIP26: Nhip[] = [
  canVat({neo: 'Nhưng người trong nghề', ten: 'ví nhẹ đi', nen: DEM,
    vat: (n) => <BieuDo x={960} y={900} s={1.4} muc={n.gt([[0.3, 0], [2.4, 1]])} diem={XUONG} nhan="THU NHẬP" co={false} />,
    them: [{loai: 'chu', chu: 'Ở ANH', tu: ['Ở Anh, một hội', 0.2], x: 1500, y: 330, co: 120, mau: MAU.vang}]}),
  conSo({neo: 'Hơn một phần ba', ten: 'hơn một phần ba', so: 'HƠN 1/3', nhan: 'DỊCH GIẢ ĐÃ MẤT BỚT VIỆC', mau: MAU.do}),
  conSo({neo: 'Hơn bốn phần mười', ten: 'hơn bốn phần mười', so: 'HƠN 4/10', nhan: 'NÓI THU NHẬP ĐÃ GIẢM', mau: '#2B3163'}),
  canVat({neo: 'Trên một sàn việc', ten: 'việc viết thuê ít dần', nen: MAU.kem,
    vat: (n) => <BieuDo x={720} y={880} s={1.2} muc={n.gt([[2.6, 0], [6.6, 1]])} diem={XUONG} nhan="VIỆC VIẾT THUÊ" co={false} />,
    them: [
      {loai: 'chu', chu: 'ÍT VIỆC', tu: 4.6, x: 1570, y: 400, co: 100, mau: MAU.do},
      {loai: 'chu', chu: 'ÍT TIỀN', tu: 6.2, x: 1570, y: 540, co: 100, mau: MAU.do},
      {loai: 'chu', chu: 'NGƯỜI GIỎI NHẤT CŨNG VẬY', tu: ['Kể cả những người', 0.3], x: 960, y: 990, co: 70},
    ]}),
  canVat({neo: 'Người mới ra trường', ten: 'chỗ cho người trẻ ít dần', nen: MAU.xanhReu,
    vat: (n) => <ThanhTienDo x={960} y={660} s={1.6} tong={10} so={n.gt([[['Họ thấy ở những', 0.6], 10], [['Họ thấy ở những', 4.4], 6]])} nhan="CHỖ CHO NGƯỜI TRẺ" />,
    them: [
      {loai: 'chu', chu: 'NGƯỜI MỚI RA TRƯỜNG', tu: 0.3, x: 960, y: 200, co: 100, mau: MAU.trang},
      {loai: 'chu', chu: 'BẢNG LƯƠNG CỦA HÀNG TRIỆU NGƯỜI', tu: ['Ở Mỹ, có nhóm', 0.9], x: 960, y: 350, co: 64, mau: MAU.vang},
    ]}),
  canVat({neo: 'Người lâu năm thì', ten: 'người lâu năm', nen: MAU.kem,
    vat: (n) => <The x={960} y={430} w={1000} h={220} chu="NGƯỜI LÂU NĂM" co={104} s={bat(n, 0.05)} />,
    them: [{loai: 'chu', chu: 'GẦN NHƯ KHÔNG SAO', tu: 0.3, x: 960, y: 720, co: 90, mau: MAU.xanhReu}]}),
  dungNoi({neo: 'Không ai đuổi bạn', ten: 'cánh cửa không mở', phong: [1, 1],
    nguoi: {ban: {may: 'lo'}},
    them: [
      {loai: 'vat', lop: 'sau', C: <CanhCua x={700} y={866} s={0.92} mau={MAU.do} />},
      {loai: 'chu', chu: 'KHÔNG MỞ NỮA', tu: ['Chỉ là cánh cửa', 1.4], x: 800, y: 170, co: 100},
    ]}),
  canVat({neo: 'Còn người đang trong', ten: 'một người, việc của ba', nen: MAU.troi,
    vat: (n) => {
      const d = n.gt([[['Khi một người', 3.6], 0], [['Khi một người', 5.4], 1]]);
      return (
        <>
          <Hop x={0} y={900} w={1920} h={180} mau={MAU.xanhReu} />
          <Nhom x={1700} y={900} s={bat(n, ['Khi một người', 4.6])}><CanhCua x={0} y={0} s={0.9} mau={MAU.do} /></Nhom>
          <BongLa x={380} y={900} s={1.05} mau={MAU.ngoc} />
          <BongLa x={700 + d * 520} y={900} s={1.05} />
          <BongLa x={1000 + d * 420} y={900} s={1.05} />
        </>
      );
    },
    them: [
      {loai: 'chu', chu: 'MỘT NGƯỜI = VIỆC CỦA BA', tu: ['Khi một người', 1.8], x: 960, y: 130, co: 88},
      {loai: 'chu', chu: 'CÙNG NỘP ĐƠN MỘT CHỖ', tu: ['Khi một người', 5.8], x: 960, y: 1000, co: 70, mau: MAU.trang},
    ]}),
  canMat({neo: 'Nên nếu bạn từng', ten: 'không ai trách bạn', ai: 'ban',
    them: [
      {loai: 'chu', chu: 'KHÔNG AI', tu: 1.4, x: 1500, y: 260, co: 100},
      {loai: 'chu', chu: 'TRÁCH BẠN', tu: 1.7, x: 1500, y: 390, co: 100, mau: MAU.do},
    ]}),
];
export const Canh26: React.FC = () => <CanhNhip dan={DAN26} nhip={NHIP26} />;

// @@canh 27
const DAN27: DanCanh = {nen: 'cong-vien', y: 1010, nguoi: {nongDan: {vai: 'ban-toc-dung', x: 520, nhin: 1}}};
const NHIP27: Nhip[] = [
  canVat({neo: 'Nhưng có một phép', ten: 'phép so sánh khập khiễng', nen: MAU.kem,
    vat: (n) => <The x={960} y={430} w={1100} h={240} chu="PHÉP SO SÁNH" co={120} xoay={-0.04} s={bat(n, 0.1)} />,
    them: [{loai: 'chu', chu: 'HƠI KHẬP KHIỄNG', tu: 1.3, x: 960, y: 740, co: 84, mau: MAU.do}]}),
  canVat({neo: 'Bạn ước AI chưa', ten: 'con trâu ước', nen: MAU.troi,
    vat: (n) => (
      <>
        <Ruong />
        <ConTrau x={620} y={840} s={1.3} />
        <The x={1300} y={250} w={980} h={150} chu="ƯỚC GÌ ĐỪNG CÓ MÁY CÀY" co={58} s={bat(n, 2.0)} />
        {[0, 1, 2].map((i) => <Oval key={i} x={1010 - i * 46} y={370 + i * 44} rx={(22 - i * 5) * bat(n, 1.8)} ry={(22 - i * 5) * bat(n, 1.8)} mau={MAU.trang} />)}
      </>
    )}),
  canVat({neo: 'Con trâu có lý', ten: 'đầu cơ nghiệp', nen: MAU.troi,
    vat: (n) => (
      <>
        <Ruong />
        <ConTrau x={900} y={840} s={1.5} />
        <VuongMien x={1296} y={262} s={0.8} xoay={0.1} nay={bat(n, ['Bao đời nay nó', 0.5])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'ĐẦU CƠ NGHIỆP', tu: ['Bao đời nay nó', 0.6], x: 620, y: 200, co: 104}]}),
  canVat({neo: 'Thế rồi một hôm,', ten: 'máy cày chạy ngang ruộng', nen: MAU.troi,
    vat: (n) => {
      const mx = n.gt([[0, -320], [5, 1640]]);
      return (
        <>
          <Ruong />
          <ConTrau x={330} y={830} s={0.8} />
          <MayCay x={mx} y={850} s={1.3} t={n.tCanh} quang={mx} khoi={1} />
        </>
      );
    },
    them: [{loai: 'chu', chu: 'MỘT BUỔI = CẢ TUẦN', tu: 2.7, x: 960, y: 180, co: 100}]}),
  canVat({neo: 'Đứng ở chỗ con', ten: 'con trâu cúi đầu', nen: MAU.troi,
    vat: (n) => (
      <>
        <Ruong />
        <ConTrau x={900} y={840} s={1.6} buon={n.gt([[0.2, 0], [1.2, 1]])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'MỘT NGÀY RẤT BUỒN', tu: 0.6, x: 960, y: 160, co: 96}]}),
  dungNoi({neo: 'Nhưng thử hỏi bác', ten: 'hỏi bác nông dân', phong: [1, 1],
    nguoi: {nongDan: {tay: 'khoanh', may: 'lo'}},
    them: [
      {loai: 'chu', chu: 'LỘI BÙN', tu: ['Bác có muốn quay', 2.3], x: 1060, y: 170, co: 110},
      {loai: 'chu', chu: 'TỚI TỐI MỊT?', tu: ['Bác có muốn quay', 2.7], x: 1060, y: 310, co: 96, mau: MAU.do},
    ]}),
  canVat({neo: 'Mà hỏi kỹ thì', ten: 'con trâu thảnh thơi', nen: MAU.troi,
    vat: (n) => (
      <>
        <MatTroi x={1560} y={780} s={1.2} cao={1} t={n.tCanh} />
        <Ruong />
        <ConTrau x={640} y={840} s={1.5} />
      </>
    ),
    them: [{loai: 'chu', chu: 'CHƯA CHẮC ĐÃ TIẾC', tu: 'Chưa chắc nó đã', x: 700, y: 150, co: 96}]}),
  canVat({neo: 'Phép so sánh này', ten: 'ta không phải con trâu', nen: MAU.troi,
    vat: (n) => (
      <>
        <Ruong />
        <ConTrau x={560} y={840} s={1.2} />
        <Dv vai="ban" x={1400} y={850} s={1.2} t={n.tCanh} nhin={-1} trai="buong" phai="chong-hong" />
      </>
    ),
    them: [{loai: 'chu', chu: 'KHÔNG PHẢI CON TRÂU', tu: ['Chúng ta không phải', 0.2], x: 960, y: 120, co: 88}]}),
  canVat({neo: 'Con trâu không đi', ten: 'học lái máy cày', nen: MAU.troi,
    vat: (n) => (
      <>
        <Ruong />
        <MayCay x={700} y={850} s={1.35} t={n.tCanh} khoi={0.6} />
        <Dv vai="ban" x={1420} y={850} s={1.2} t={n.tCanh} nhin={-1} trai="gio" phai="buong" cuoi />
      </>
    ),
    them: [{loai: 'chu', chu: 'HỌC LÁI ĐƯỢC', tu: ['Còn chúng ta thì', 0.1], x: 860, y: 130, co: 110, mau: MAU.do}]}),
];
export const Canh27: React.FC = () => <CanhNhip dan={DAN27} nhip={NHIP27} />;

// @@canh 28
const TongDai = ({n}: {n: NhipNay}) => (
  <Nhom x={960} y={500}>
    <Hop x={-520} y={-330} w={1040} h={660} mau={MAU.thanToi} r={28} />
    {Array.from({length: 24}, (_, i) => (
      <Oval key={i} x={-420 + (i % 8) * 120} y={-220 + Math.floor(i / 8) * 150} rx={26} ry={26} mau={i % 5 === 1 ? MAU.vang : MAU.thep} />
    ))}
    {[[-420, -220, 0.5], [-60, -70, -0.6], [180, -220, 1.0]].map(([cx, cy, goc], i) => (
      <Nhom key={i} x={cx!} y={cy!} xoay={goc!}><Hop x={0} y={-8} w={330 * bat(n, 0.3 + i * 0.5)} h={16} mau={MAU.do} r={8} /></Nhom>
    ))}
  </Nhom>
);
const DenDuong = ({n}: {n: NhipNay}) => (
  <Nhom x={960} y={0}>
    <Oval x={0} y={330} rx={260 * bat(n, 0.6)} ry={260 * bat(n, 0.6)} mau="#FFCE4433" />
    <Hop x={-14} y={400} w={28} h={520} mau={MAU.thep} r={10} />
    <Hop x={-90} y={900} w={180} h={30} mau={MAU.thep} r={12} />
    <Hop x={-70} y={250} w={140} h={170} mau={MAU.thanToi} r={20} />
    <Hop x={-50} y={270} w={100} h={130} mau={bat(n, 0.6) > 0.5 ? MAU.vang : '#6B6A80'} r={14} />
    <Hop x={-84} y={226} w={168} h={30} mau={MAU.thep} r={12} />
  </Nhom>
);
const DAN28: DanCanh = {nen: 'phong-khach', boCuc: 'rong', y: 1010, nguoi: {ban: {vai: 'ban', x: 1560, nhin: -1}}};
const NGHE_CU = ['ĐÁNH MÁY THUÊ', 'TỔNG ĐÀI NỐI DÂY', 'THẮP ĐÈN ĐƯỜNG'];
const NHIP28: Nhip[] = [
  canVat({neo: 'Chuyện này cũng không', ten: 'lịch lật lùi', nen: DEM,
    vat: (n) => <ToLich x={960} y={440} s={2.1} t={n.tCanh} ngay={n.gt([[0, 14], [1.5, 6]])} />,
    them: [{loai: 'chu', chu: 'KHÔNG PHẢI LẦN ĐẦU', tu: 0.2, x: 960, y: 940, co: 90, mau: MAU.trang}]}),
  canVat({neo: 'Ngày xưa có cả', ten: 'đánh máy thuê', nen: MAU.muc, vat: hinhThatKin(HT('may-danh-chu.jpg'), {doPhu: 0.3}),
    them: [{loai: 'chu', chu: 'ĐÁNH MÁY THUÊ', tu: 0.3, x: 960, y: 900, co: 110}]}),
  canVat({neo: 'Có những cô tổng', ten: 'tổng đài nối dây', nen: MAU.xanhReu, vat: kin('tong-dai.jpg', {doPhu: 0.3}, (n) => <TongDai n={n} />),
    them: [{loai: 'chu', chu: 'TỔNG ĐÀI NỐI DÂY', tu: 0.3, x: 960, y: 950, co: 96, mau: MAU.trang}]}),
  canVat({neo: 'Có người đi thắp', ten: 'thắp đèn đường', nen: DEM, vat: kin('thap-den.jpg', {doPhu: 0.3}, (n) => <DenDuong n={n} />),
    them: [{loai: 'chu', chu: 'THẮP ĐÈN ĐƯỜNG', tu: 0.3, x: 960, y: 1000, co: 90, mau: MAU.trang}]}),
  canVat({neo: 'Mỗi lần một cái', ten: 'nghề cũ lùi lại', nen: MAU.xanhReu,
    vat: (n) => {
      const lui = n.gt([[1.2, 0], [3.0, 1]]);
      return (
        <>
          {NGHE_CU.map((c, i) => (
            <Nhom key={c} x={960} y={300 + i * 200 - lui * (i - 1) * 60} s={1 - lui * 0.45}>
              <The x={0} y={0} w={980} h={160} chu={c} co={72} nen={lui > 0.5 ? '#C9D0C4' : MAU.trang} />
            </Nhom>
          ))}
        </>
      );
    },
    them: [{loai: 'chu', chu: 'LÙI LẠI PHÍA SAU', tu: 1.6, x: 960, y: 950, co: 90, mau: MAU.trang}]}),
  canVat({neo: 'Nhưng cũng mỗi lần', ten: 'nghề mới chưa ai tưởng tượng', nen: MAU.troi,
    vat: (n) => <>{[0, 1, 2, 3, 4].map((i) => <DauHoi key={i} x={320 + i * 320} y={470 + (i % 2) * 70} t={n.tCanh} nay={bat(n, 0.6 + i * 0.35)} />)}</>,
    them: [{loai: 'chu', chu: 'NGHỀ MỚI', tu: 1.0, x: 960, y: 860, co: 130}]}),
  dungNoi({neo: 'Bạn thử giải thích', ten: 'giải thích cho ông cố', phong: [1, 1],
    nguoi: {ban: {tayT: 'gio', dangTay: 'nam', tayCam: 'T', doCam: <DienThoai x={0} y={-40} s={0.34} bat={1} o={6} />, cuoi: true}},
    them: [
      {loai: 'chu', chu: 'QUAY CẢNH MÌNH ĂN', tu: 3.4, den: 'Ông sẽ nghĩ bạn', x: 690, y: 260, co: 84},
      {loai: 'chu', chu: 'ĐANG NGỦ MƠ À?', tu: ['Ông sẽ nghĩ bạn', 0.15], x: 690, y: 260, co: 100, mau: MAU.do},
    ]}),
];
export const Canh28: React.FC = () => <CanhNhip dan={DAN28} nhip={NHIP28} />;

// @@canh 29
const CAT = '#F3D9A0';
const Pho = () => (
  <>
    {[[120, 420, 300], [470, 560, 240], [1180, 500, 280], [1500, 380, 320]].map(([bx, cao, rong], i) => (
      <Nhom key={i} x={bx!} y={800}>
        <Hop x={0} y={-cao!} w={rong!} h={cao!} mau={i % 2 ? '#7C8FA6' : '#93A6BA'} />
        {Array.from({length: 6}, (_, j) => <Hop key={j} x={40 + (j % 2) * 120} y={-cao! + 50 + Math.floor(j / 2) * 110} w={70} h={60} mau="#CFE9EA" r={8} />)}
      </Nhom>
    ))}
    <Hop x={0} y={800} w={1920} h={280} mau={MAU.thanToi} />
  </>
);
const DAN29: DanCanh = {nen: 'lop-hoc', y: 1010, nguoi: {hocSinh3: {vai: 'hoc-sinh-3', x: 330, nhin: 1}}};
const NHIP29: Nhip[] = [
  canVat({neo: 'Nói tới đây, mình', ten: 'tivi bật lên', nen: DEM,
    vat: (n) => <Tivi x={960} y={880} s={2.1} t={n.tCanh} bat={n.gt([[0.4, 0], [1.4, 1]])} />,
    them: [{loai: 'chu', chu: 'MỘT BỘ PHIM CŨ', tu: 1.5, x: 960, y: 985, co: 84, mau: MAU.vang}]}),
  canVat({neo: 'Phim kể về một', ten: 'bộ lạc giữa sa mạc', nen: CAT,
    vat: (n) => (
      <>
        <MatTroi x={1440} y={770} s={1.3} cao={1} t={n.tCanh} />
        <Hop x={0} y={770} w={1920} h={310} mau="#E2B96A" />
        <Oval x={500} y={790} rx={520} ry={70} mau="#EBC77E" />
        {[380, 600, 820].map((bx, i) => <BongLa key={bx} x={bx} y={900} s={0.8 - i * 0.06} mau={MAU.nauToi} />)}
      </>
    ),
    them: [{loai: 'chu', chu: 'CHẲNG VỘI ĐI ĐÂU', tu: ['Họ gần như chẳng', 1.6], x: 800, y: 170, co: 100}]}),
  canVat({neo: 'Còn cách đó không', ten: 'thành phố', nen: MAU.troi,
    vat: (n) => (
      <>
        <Pho />
        <DenGiaoThong x={980} y={800} s={0.9} den="do" />
        <XeHoi x={n.gt([[0, 200], [2.9, 620]])} y={880} s={0.9} t={n.tCanh} quang={n.gt([[0, 0], [2.9, 420]])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'NGƯỜI VĂN MINH', tu: 0.5, x: 960, y: 150, co: 104}]}),
  canVat({neo: 'Lời dẫn của phim', ten: 'thuận hay bắt chiều', nen: MAU.xanhReu,
    vat: (n) => (
      <>
        <Hang y={440} chu="THUẬN THEO THIÊN NHIÊN" co={64} kieu="cheo" hien={bat(n, ['Người văn minh không', 0.5])} />
        <Hang y={740} chu="BẮT THIÊN NHIÊN CHIỀU MÌNH" co={58} hien={bat(n, ['Họ bắt thiên nhiên', 0.3])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'LỜI DẪN CỦA PHIM', tu: 0.2, x: 960, y: 170, co: 96, mau: MAU.trang}]}),
  canVat({neo: 'Họ xây thành phố,', ten: 'thành phố, đường, máy móc', nen: MAU.troi,
    vat: (n) => (
      <>
        <Pho />
        <Nhom x={880} y={800} s={bat(n, 0.9)}><BienBao x={0} y={0} s={0.9} /></Nhom>
        <Nhom x={420} y={900} s={bat(n, 1.3)}><XeHoi x={0} y={0} s={0.9} /></Nhom>
        <Nhom x={1080} y={940} s={bat(n, 2.0)}><MayIn x={0} y={0} s={1.2} giay={0.6} /></Nhom>
      </>
    ),
    them: [{loai: 'chu', chu: 'ĐỂ ĐỜI NHẸ NHÀNG HƠN', tu: 2.6, x: 960, y: 150, co: 84}]}),
  canVat({neo: 'Nhưng càng xây, mọi', ten: 'ba cột đèn chen nhau', nen: MAU.kem,
    vat: (
      <>
        <DenGiaoThong x={720} y={960} s={1.4} xoay={-0.08} den="do" />
        <DenGiaoThong x={960} y={960} s={1.4} den="vang" />
        <DenGiaoThong x={1200} y={960} s={1.4} xoay={0.08} den="xanh" />
      </>
    ),
    them: [{loai: 'chu', chu: 'CÀNG XÂY CÀNG RẮC RỐI', tu: 0.2, x: 960, y: 130, co: 88, mau: MAU.do}]}),
  dungNoi({neo: 'Rắc rối tới mức', ten: 'nhiều năm trên ghế nhà trường', phong: [1, 1],
    nguoi: {hocSinh3: {may: 'lo'}},
    them: [{loai: 'vat', lop: 'sau', C: <BangDen x={1050} y={350} s={0.95} chu="CÁCH SỐNG Ở ĐÂY" />}]}),
  canMat({neo: 'Nghe thì buồn cười,', ten: 'ngẫm lại thấy đúng', ai: 'hocSinh3',
    nguoi: {hocSinh3: {cuoi: true}},
    them: [
      {loai: 'chu', chu: 'NGẪM LẠI', tu: 0.9, x: 1500, y: 260, co: 96},
      {loai: 'chu', chu: 'THẤY ĐÚNG', tu: 1.1, x: 1500, y: 380, co: 96, mau: MAU.do},
    ]}),
  canVat({neo: 'Chúng ta làm ra', ten: 'làm ra rồi phải học', nen: MAU.kem,
    vat: (n) => (
      <>
        <LamRoiHoc y={250} lam="CHỮ VIẾT" hoc="HỌC CHỮ" hien={bat(n, 0.3)} />
        <LamRoiHoc y={540} lam="XE CỘ" hoc="HỌC LUẬT GIAO THÔNG" hien={bat(n, ['Làm ra xe cộ,', 0.2])} />
        <LamRoiHoc y={830} lam="MÁY TÍNH" hoc="HỌC TIN HỌC VĂN PHÒNG" hien={bat(n, ['Làm ra máy tính,', 0.2])} />
      </>
    )}),
  canVat({neo: 'Và bây giờ, chúng', ten: 'làm ra AI, đi học tiếp', nen: DEM,
    vat: (n) => (
      <>
        <The x={440} y={470} w={560} h={300} chu="AI" co={190} nen={MAU.vang} s={bat(n, 0.9)} />
        <MuiTen x={760} y={470} dai={280} mau={MAU.trang} ve={bat(n, ['Thế là cả loài', 0.2])} />
        <The x={1450} y={470} w={760} h={240} chu="ĐI HỌC TIẾP" co={100} s={bat(n, ['Thế là cả loài', 0.5])} />
      </>
    ),
    them: [{loai: 'chu', chu: 'CẢ LOÀI NGƯỜI', tu: ['Thế là cả loài', 0.7], x: 960, y: 860, co: 100, mau: MAU.trang}]}),
  canVat({neo: 'Xã hội chưa bao', ten: 'mũi tên chạy mãi', nen: MAU.xanhReu,
    vat: (n) => <MuiTen x={180} y={560} dai={1560} mau={MAU.vang} ve={n.gt([[0.2, 0], [4.6, 1]])} />,
    them: [
      {loai: 'chu', chu: 'XÃ HỘI KHÔNG ĐỨNG YÊN', tu: 0.3, x: 960, y: 300, co: 96, mau: MAU.trang},
      {loai: 'chu', chu: 'MÌNH LỚN LÊN THEO', tu: ['Nó cứ đổi, và', 1.0], x: 960, y: 820, co: 88, mau: MAU.trang},
    ]}),
  canVat({neo: 'Nên ước cho AI', ten: 'ngày mai vẫn tới', nen: '#2B3163',
    vat: (n) => (
      <>
        <MatTroi x={960} y={780} s={1.1} t={n.tCanh} cao={n.gt([[['Có điều ngày mai', 0], 0], [['Có điều ngày mai', 2.4], 1]])} />
        <Hop x={0} y={780} w={1920} h={300} mau="#1B1F45" />
        <DongHoTreo x={1600} y={260} s={1.1} t={n.tCanh} gio={n.gt([[0, 5.2], [6.8, 6]])} />
      </>
    ),
    them: [
      {loai: 'chu', chu: 'ƯỚC NGÀY MAI ĐỪNG TỚI?', tu: 0.5, den: 'Ước thì được.', x: 760, y: 180, co: 84, mau: MAU.trang},
      {loai: 'chu', chu: 'ƯỚC THÌ ĐƯỢC', tu: 'Ước thì được.', den: ['Có điều ngày mai', 0.6], x: 760, y: 180, co: 100, mau: MAU.trang},
      {loai: 'chu', chu: 'NGÀY MAI VẪN TỚI', tu: ['Có điều ngày mai', 0.8], x: 760, y: 180, co: 100, mau: MAU.vang},
    ]}),
];
export const Canh29: React.FC = () => <CanhNhip dan={DAN29} nhip={NHIP29} />;

export const CHUONG4: DinhNghiaCanh[] = [
  {id: 25, ten: 'Thú thật đi', neo: 'Thú thật đi.', C: Canh25},
  {id: 26, ten: 'Cái đã mất', neo: 'Nhưng người trong nghề', C: Canh26},
  {id: 27, ten: 'Con trâu và cái máy cày', neo: 'Nhưng có một phép', C: Canh27},
  {id: 28, ten: 'Nghề cũ, nghề mới', neo: 'Chuyện này cũng không', C: Canh28},
  {id: 29, ten: 'Thượng đế cũng phải cười', neo: 'Nói tới đây, mình', C: Canh29},
];
