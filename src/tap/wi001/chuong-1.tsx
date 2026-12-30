// wi001, chương 1. Khung sinh từ bang-canh.md bằng "npm run khung-canh".
// Cách viết: references/viet-canh.md. Hình có sẵn: references/danh-muc.md.
import {Chan, GIUONG, GiuongSau} from '../../hinh/canh/PhongNgu';
import {CHO_SOFA, Sofa} from '../../hinh/canh/PhongKhach';
import {Nhom} from '../../hinh/co-so';
import {BienCam, DauHoi, DauTich, VuongMien} from '../../hinh/do/do-ky-hieu';
import {CocCaPhe} from '../../hinh/do/do-quan-nuoc';
import {ToLich} from '../../hinh/do/do-so-lieu';
import {DongHoBaoThuc, DongHoTreo} from '../../hinh/do/do-thoi-gian';
import {DienThoai, MayIn, MayTinh} from '../../hinh/do/do-van-phong';
import {HinhThat} from '../../hinh/hinh-that';
import {MAU} from '../../hinh/mau';
import {NAM, NGOI} from './chung';
import type {DinhNghiaCanh} from '../../hoat-hinh/cau';
import {canMat, canVat, conSo, dungNoi} from '../../hoat-hinh/khuon';
import {CanhNhip, type DanCanh, type Nhip, type NhipNay} from '../../hoat-hinh/nhip';
import {BongThoai, Dv, HAI_MAT, MiCua, Phang, SaoQuay, The, hinhThatKin} from '../../hoat-hinh/phu';

const HT = (ten: string) => `wi001/hinh-that/${ten}`;
// Bật lên từ giây `tu` trong 0,35 giây.
const bat = (n: NhipNay, tu: number, den = 1) => n.gt([[tu, 0], [tu + 0.35, den]]);
const giay = (n: NhipNay) => n.khung / n.fps;
const GIUONG_NGAY = {sauNguoi: <GiuongSau {...GIUONG} gio="ngay" />, che: <Chan {...GIUONG} gio="ngay" />};
const BAN_NGU = {vai: 'ban', x: GIUONG.x, y: 1000, nhin: -1, ao: 'doNgu'} as const;

// @@canh 1
const DAN1: DanCanh = {nen: 'phong-ngu', y: 1010, ...GIUONG_NGAY, nguoi: {ban: BAN_NGU}};
const NHIP1: Nhip[] = [
  canVat({neo: 'Sẽ thế nào, nếu', ten: 'phố thật, câu hỏi mở', nen: MAU.muc, vat: hinhThatKin(HT('pho-dong.mp4'), {tu: 1, doPhu: 0.45}),
    them: [
      {loai: 'chu', chu: 'NẾU MAI THỨC DẬY…', tu: 0.3, den: 2.6, x: 960, y: 520, co: 120},
      {loai: 'chu', chu: 'CHƯA TỪNG CÓ AI?', tu: 2.6, x: 960, y: 520, co: 140, mau: MAU.vang},
    ]}),
  canVat({neo: 'Không trợ lý ảo.', ten: 'bốn biển cấm', nen: MAU.kem,
    vat: (n) => (
      <>
        {([['TRỢ LÝ', 'ẢO', 0], ['VIẾT', 'HỘ', 1.5], ['VẼ', 'HỘ', 2.3], ['NGHĨ', 'HỘ', 3.1]] as const).map(([a, b, tu], i) => (
          <Nhom key={a} x={300 + i * 440} y={760} s={bat(n, tu, 1.45)}><BienCam x={0} y={0} chu1={a} chu2={b} /></Nhom>
        ))}
      </>
    )}),
  canMat({neo: 'Bạn dụi mắt một', ten: 'dụi mắt', ai: 'ban',
    // Nắm tay trái (trên màn hình) úp hẳn lên một mắt và day nhẹ; mắt kia nhắm tịt. Mí của mắt bị che chỉ vẽ khi tay đã rời.
    nguoi: {ban: {may: 'lo', dangTay: 'nam',
      tayT: [[0, -78, 274], [0.45, -30, 8], [0.7, -25, 3], [0.95, -35, 10], [1.2, -25, 3], [1.45, -35, 10], [1.7, -30, 6], [2.25, -78, 274]]}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', n.gt([[0.15, 0], [0.4, 1], [1.8, 1], [2.1, 0], [2.6, 0], [2.7, 1], [2.85, 0]]), false, [HAI_MAT[0]])},
      {loai: 'vat', tu: 1.95, C: (n) => MiCua(n, 'ban', n.gt([[1.95, 1], [2.2, 0], [2.6, 0], [2.7, 1], [2.85, 0]]), false, [HAI_MAT[1]])},
    ]}),
  dungNoi({neo: 'Chào mừng bạn đến', ten: 'lời chào, tên kênh', phong: [1, 1],
    nguoi: {ban: {tayT: 'gio', noi: true, cuoi: true}},
    them: [
      {loai: 'chu', chu: 'NGỦ MƠ', tu: 0.9, x: 420, y: 310, co: 190, mau: MAU.do},
      {loai: 'chu', chu: 'CHÀO MỪNG BẠN ĐẾN VỚI KÊNH', tu: 0.2, x: 420, y: 150, co: 50},
    ]}),
];
export const Canh1: React.FC = () => <CanhNhip dan={DAN1} nhip={NHIP1} />;

// @@canh 2
const DAN2: DanCanh = {nen: 'phong-ngu', y: 1010, ...GIUONG_NGAY, nguoi: {ban: {...BAN_NGU, ...NAM}}};
const NHIP2: Nhip[] = [
  dungNoi({neo: 'Sáng hôm đó, mọi', ten: 'phòng ngủ buổi sáng', phong: [1.4, 1.4], tam: [GIUONG.x + 420, 540], tamDen: [GIUONG.x - 60, 560],   // lướt ngang từ cửa sổ về giường
    nguoi: {ban: {nhin: -1}},
    them: [{loai: 'vat', C: (n) => MiCua(n, 'ban', 0.75, false)}]}),
  canVat({neo: 'Đồng hồ vẫn reo.', ten: 'đồng hồ báo thức rung', nen: MAU.troi,
    vat: (n) => <DongHoBaoThuc x={960} y={800} s={2.7} t={n.tCanh} gio={6.5} rung={1} />}),
  dungNoi({neo: 'Bạn vẫn bấm tắt,', ten: 'tắt đồng hồ, ngủ nướng', phong: [1, 1],
    nguoi: {ban: {tayT: [[0, -128, 50], [0.35, -150, 150], [0.9, -110, 170]], dangTay: 'xoe', ngaDau: 0.16, nghieng: -0.05}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', n.gt([[0, 0.5], [0.8, 1]]), false)},
      {loai: 'chu', chu: 'Z', tu: 1.2, x: 520, y: 420, co: 90},
      {loai: 'chu', chu: 'Z', tu: 1.7, x: 420, y: 300, co: 130},
      {loai: 'chu', chu: 'Z', tu: 2.2, x: 290, y: 160, co: 170},
    ]}),
  canMat({neo: 'Theo thói quen, bạn', ten: 'ngáp, nghĩ chuyện ăn sáng', ai: 'ban',
    doi: {ban: NGOI},
    nguoi: {ban: {mieng: [[0.1, 0], [0.5, 1], [1.3, 1], [1.7, 0]], ngaDau: 0.08}},
    them: [
      {loai: 'vat', C: (n) => MiCua(n, 'ban', n.gt([[0, 0.8], [1.6, 0.8], [2.2, 0.25]]), false)},
      {loai: 'chu', chu: 'SÁNG NAY', tu: 2.6, x: 420, y: 250, co: 96},
      {loai: 'chu', chu: 'ĂN GÌ?', tu: 3.0, x: 420, y: 370, co: 130, mau: MAU.do},
    ]}),
  canVat({neo: 'Bạn tìm cái ứng', ten: 'điện thoại, một ô trống', nen: MAU.troi,
    vat: (n) => (
      <>
        <DienThoai x={960} y={550} s={1.95} t={n.tCanh} trong={7} />
        <DauHoi x={960} y={538} s={0.5} mau={MAU.doTuoi} nay={bat(n, 1.2)} />
      </>
    )}),
  canVat({neo: 'Bạn vuốt sang trái,', ten: 'vuốt trái vuốt phải', nen: MAU.troi, 
    vat: (n) => <DienThoai x={960} y={550} s={1.95} t={n.tCanh} trong={7} truot={n.gt([[0.2, 0], [0.8, 0.92], [1.5, 0.92], [2.2, -0.92], [2.9, -0.92], [3.3, 0]])} />}),
  canVat({neo: 'Chỗ của nó giờ', ten: 'ứng dụng tử vi', nen: MAU.troi,
    vat: (n) => <DienThoai x={960} y={610} s={1.75} t={n.tCanh} man={{tep: HT('sao.jpg')}} />,
    them: [{loai: 'chu', chu: 'TỬ VI HÔM NAY', tu: 0.3, x: 960, y: 110, co: 96}]}),
];
export const Canh2: React.FC = () => <CanhNhip dan={DAN2} nhip={NHIP2} />;

// @@canh 3
const DAN3: DanCanh = {nen: 'phong-ngu', y: 1010, ...GIUONG_NGAY, nguoi: {ban: BAN_NGU}};
const ANH_TIM = ['lon-nuoc.jpg', 'tiem-cat-toc.jpg', 'quan-ca-phe.jpg'];
const NHIP3: Nhip[] = [
  canMat({neo: 'Bạn nghĩ chắc điện', ten: 'nhíu mày', ai: 'ban', nguoi: {ban: {may: 'gian', ngaDau: -0.06}}}),
  canVat({neo: 'Bạn mở máy tính,', ten: 'mở máy tính', nen: MAU.kem,
    vat: (n) => <MayTinh x={960} y={900} s={2.9} bat={n.gt([[0.1, 0], [0.6, 1]])} />}),
  canVat({neo: 'Kết quả trả về', ten: 'ba kết quả tìm kiếm', nen: MAU.kem,
    vat: (n) => <MayTinh x={960} y={900} s={2.9} man={{tep: HT(ANH_TIM[Math.min(2, Math.floor((3 * n.khung) / n.dur))]!)}} />,
    them: [
      {loai: 'chu', chu: 'NƯỚC NGỌT', tu: 0.2, den: 1.75, x: 960, y: 110, co: 90},
      {loai: 'chu', chu: 'TIỆM CẮT TÓC', tu: 1.8, den: 3.5, x: 960, y: 110, co: 90},
      {loai: 'chu', chu: 'QUÁN CÀ PHÊ ĐÀ LẠT', tu: 3.55, x: 960, y: 110, co: 90},
    ]}),
];
export const Canh3: React.FC = () => <CanhNhip dan={DAN3} nhip={NHIP3} />;

// @@canh 4
const DAN4: DanCanh = {
  nen: 'phong-khach', y: 1010, che: <Sofa {...CHO_SOFA} gio="ngay" />,
  nguoi: {ban: {vai: 'ban', x: 330, nhin: 1, ao: 'doNgu'}, banThan: {vai: 'ban-than', x: CHO_SOFA.x, y: 1000, nhin: -1}},
};
const NHIP4: Nhip[] = [
  dungNoi({neo: 'Bạn chạy ra phòng', ten: 'hỏi AI đâu hết rồi', phong: [1, 1],
    nguoi: {ban: {tay: 'gio', noi: [[2.2, 9]], may: 'lo'}},
    them: [{loai: 'chu', chu: 'AI ĐÂU HẾT RỒI?', tu: 1.9, x: 960, y: 95, co: 84, mau: MAU.do}]}),
  canMat({neo: 'Nó nhìn bạn rất', ten: 'bạn thân nhìn chằm chằm', ai: 'banThan',
    them: [{loai: 'vat', C: (n) => MiCua(n, 'banThan', n.gt([[0, 0.35], [0.7, 0.35], [0.8, 1], [0.95, 0.35]]), false)}]}),
  dungNoi({neo: 'Rồi nó trả lời:', ten: 'ai cũng đi làm rồi', phong: [1, 1],
    nguoi: {ban: {may: 'lo'}, banThan: {tayT: 'chi', noi: [[0.9, 9]]}},
    them: [
      {loai: 'chu', chu: 'AI CŨNG ĐI LÀM RỒI', tu: 0.9, x: 960, y: 70, co: 70},
      {loai: 'chu', chu: 'CÒN MỖI ÔNG ĐỨNG ĐÂY', tu: 2.8, x: 960, y: 152, co: 54},
    ]}),
  canMat({neo: 'Đến lúc này bạn', ten: 'sững người', ai: 'ban', phong: [1.8, 2.6], nguoi: {ban: {may: 'lo'}}}),
  canVat({neo: 'Không phải rớt mạng.', ten: 'gạch hai giả thuyết', nen: MAU.kem,
    vat: (n) => (
      <>
        <The x={560} y={420} w={640} h={200} chu="RỚT MẠNG?" co={96} s={bat(n, 0)} />
        <Nhom x={560} y={700} s={bat(n, 0.4, 1.2)}><DauTich x={0} y={0} kieu="cheo" ve={n.gt([[0.6, 0], [1.0, 1]])} /></Nhom>
        <The x={1360} y={420} w={640} h={200} chu="LỖI MÁY?" co={96} s={bat(n, 1.3)} />
        <Nhom x={1360} y={700} s={bat(n, 1.6, 1.2)}><DauTich x={0} y={0} kieu="cheo" ve={n.gt([[1.8, 0], [2.2, 1]])} /></Nhom>
      </>
    )}),
  conSo({neo: 'Ở thế giới này, AI', ten: 'AI chưa từng tồn tại', so: 'AI', nhan: 'CHƯA TỪNG TỒN TẠI', mau: MAU.muc}),
  canMat({neo: 'Và chỉ có mình', ten: 'ôm đầu', ai: 'ban', nguoi: {ban: {tay: 'om-dau', may: 'lo'}}}),
];
export const Canh4: React.FC = () => <CanhNhip dan={DAN4} nhip={NHIP4} />;

// @@canh 5
const DAN5: DanCanh = {
  nen: 'van-phong', y: 1010,
  nguoi: {ban: {vai: 'ban', x: 520, nhin: 1}, sep: {vai: 'sep', x: 1060, nhin: -1}, dongNghiep: {vai: 'dong-nghiep', x: 1520, nhin: -1, an: true}},
};
const NHIP5: Nhip[] = [
  canVat({neo: 'Bạn chưa kịp buồn', ten: 'tới giờ đi làm', nen: MAU.troi,
    vat: (n) => <DongHoTreo x={960} y={540} s={2.6} gio={n.gt([[0.1, 6.6], [2.0, 8.5]])} />}),
  canVat({neo: 'Bạn là dân lập', ten: 'dòng lệnh trong máy tính', nen: MAU.kem,
    vat: (n) => <MayTinh x={960} y={920} s={2.9} man={{tep: HT('chu-cuon.mp4'), giay: giay(n)}} />,
    them: [{loai: 'chu', chu: 'DÂN LẬP TRÌNH', tu: 0.2, x: 960, y: 110, co: 96}]}),
  dungNoi({neo: 'Và hôm nay, công', ten: 'bước vào văn phòng', phong: [1, 1],
    nguoi: {ban: {may: 'lo'}, sep: {cuoi: true, tayT: 'gio'}}}),
  dungNoi({neo: 'Sếp đứng chờ sẵn', ten: 'sếp nâng cốc cà phê', phong: [1.5, 1.5], tam: [800, 500],
    nguoi: {sep: {cuoi: true, tayT: 'gio', dangTay: 'nam', tayCam: 'T', doCam: (n) => <CocCaPhe x={0} y={0} ben={-1} hoi={1} t={n.tCanh} />}, ban: {may: 'lo'}}}),
  canVat({neo: 'Ly cà phê đó', ten: 'cốc cà phê của bạn', nen: MAU.vangDat,
    vat: (n) => <CocCaPhe x={480} y={620} s={3.4} hoi={1} t={n.tCanh} />,
    them: [{loai: 'chu', chu: 'PHA CHO BẠN', tu: 0.3, x: 1390, y: 540, co: 100, mau: MAU.trang}]}),
  canVat({neo: 'Phòng nhân sự gửi', ten: 'thư hỏi tăng lương', nen: MAU.kem,
    vat: (n) => (
      <>
        <The x={960} y={330} w={1100} h={170} chu="DẠO NÀY CÓ VUI KHÔNG?" co={76} s={bat(n, 0.2)} />
        <The x={960} y={600} w={1100} h={220} chu="TĂNG LƯƠNG NHÉ?" co={110} nen={MAU.ngoc} mau={MAU.trang} s={bat(n, 2.2)} />
      </>
    )}),
  canVat({neo: 'Điện thoại rung liên', ten: 'lời mời ăn trưa', nen: MAU.troi,
    vat: (n) => (
      <>
        <DienThoai x={520} y={550} s={1.8} t={n.tCanh} rung={1} />
        {[0, 1, 2].map((i) => <The key={i} x={1290 + i * 24} y={300 + i * 230} w={780} h={170} chu="MỜI BẠN ĂN TRƯA" co={66} xoay={(i - 1) * 0.04} s={bat(n, 0.3 + i * 0.75)} />)}
      </>
    )}),
  canMat({neo: 'Bạn mất một lúc', ten: 'gãi đầu', ai: 'ban', nguoi: {ban: {tayP: 'om-dau', may: 'lo'}}}),
  canVat({neo: 'Ở thế giới này, mỗi', ten: 'tay gõ bàn phím thật', nen: MAU.muc, vat: hinhThatKin(HT('go-phim.mp4'), {tu: 1, doPhu: 0.25}),
    them: [{loai: 'chu', chu: 'MỖI DÒNG LỆNH: NGƯỜI GÕ', tu: 0.3, x: 960, y: 930, co: 84}]}),
  canVat({neo: 'Mỗi cái lỗi đều', ten: 'máy tính báo lỗi', nen: MAU.kem,
    vat: (n) => (
      <>
        <MayTinh x={960} y={920} s={2.9} />
        <DauHoi x={960} y={560} s={1.1} mau={MAU.doTuoi} nay={bat(n, 0.3)} />
      </>
    )}),
  canVat({neo: 'Phần mềm thì nhà', ten: 'đếm trên đầu ngón tay', nen: MAU.troi,
    vat: (n) => (
      <>
        {[1, 2, 3, 4, 5].map((k, i) => <The key={k} x={320 + i * 320} y={480} w={250} h={300} chu={String(k)} co={190} nen={i < 3 ? MAU.vang : MAU.trang} mau={i < 3 ? MAU.muc : '#C9C9D2'} s={bat(n, 0.6 + i * 0.3)} />)}
      </>
    ),
    them: [{loai: 'chu', chu: 'ĐẾM TRÊN ĐẦU NGÓN TAY', tu: 2.2, x: 960, y: 940, co: 88}]}),
  dungNoi({neo: 'Bạn không còn là', ten: 'hàng hiếm', phong: [1, 1],
    nguoi: {ban: {cuoi: true, tay: 'chong-hong'}, sep: {cuoi: true, tay: 'gio'}, dongNghiep: {an: false, cuoi: true, tay: 'gio'}},
    them: [{loai: 'vat', C: (n) => <The x={520} y={170} w={520} h={150} chu="HÀNG HIẾM" co={86} nen={MAU.vang} s={bat(n, 1.7)} />}]}),
];
export const Canh5: React.FC = () => <CanhNhip dan={DAN5} nhip={NHIP5} />;

// @@canh 6
const DAN6: DanCanh = {
  nen: 'phong-khach', boCuc: 'rong', y: 1010,
  nguoi: {ban: {vai: 'ban', x: 1380, nhin: -1}, ongLao: {vai: 'ong-lao', x: 520, nhin: 1}, baLao: {vai: 'ba-lao', x: 860, nhin: 1}},
};
const NHIP6: Nhip[] = [
  dungNoi({neo: 'Tết về quê, họ', ten: 'về quê ăn Tết', phong: [1, 1],
    nguoi: {ban: {tayT: 'gio', cuoi: true}, ongLao: {cuoi: true}, baLao: {cuoi: true, tayP: 'gio'}},
    them: [{loai: 'chu', chu: 'TẾT', tu: 0.2, x: 250, y: 100, co: 120, mau: MAU.do}]}),
  canVat({neo: 'Họ xếp hàng nhờ', ten: 'hàng máy in hỏng', nen: MAU.kem,
    vat: (n) => (
      <>
        {[0, 1, 2, 3].map((i) => <MayIn key={i} x={300 + i * 440} y={800} s={1.15 * bat(n, i * 0.3)} t={n.tCanh + i * 0.4} loi={1} />)}
      </>
    ),
    them: [{loai: 'chu', chu: 'SỬA GIÚP BÁC CÁI MÁY IN', tu: 0.4, x: 960, y: 260, co: 92}]}),
  canMat({neo: 'Thật ra chuyện này', ten: 'nhún vai', ai: 'ban', nguoi: {ban: {noi: true, ngaDau: 0.1}}}),
];
export const Canh6: React.FC = () => <CanhNhip dan={DAN6} nhip={NHIP6} />;

// @@canh 7
const DAN7: DanCanh = {nen: 'van-phong', gio: 'hoang-hon', y: 1010, nguoi: {ban: {vai: 'ban', x: 1320, nhin: -1}}};
const NHIP7: Nhip[] = [
  dungNoi({neo: 'Bạn bắt đầu thấy', ten: 'mãn nguyện', phong: [1, 1], nguoi: {ban: {tay: 'chong-hong', cuoi: true}}}),
  canVat({neo: 'Vua của mọi nghề.', ten: 'đội vương miện', nen: MAU.troi,
    vat: (n) => (
      <>
        <Phang tuong={MAU.troi} san={MAU.xanhReu} />
        <Dv vai="ban" x={960} y={1010} t={n.tCanh} nhin={1} trai="chong-hong" phai="chong-hong" cuoi />
        <VuongMien x={960} y={n.gt([[0.2, 100], [0.6, 285]])} s={0.8} nay={bat(n, 0.2)} />
        <Nhom x={960} y={300} s={1.9}><SaoQuay t={n.tCanh} /></Nhom>
      </>
    ),
    them: [{loai: 'chu', chu: 'VUA CỦA', tu: 0.5, x: 420, y: 470, co: 100}, {loai: 'chu', chu: 'MỌI NGHỀ', tu: 0.8, x: 420, y: 590, co: 100, mau: MAU.do}]}),
  canVat({neo: 'Cho tới buổi chiều.', ten: 'kim quay sang chiều', nen: MAU.vangDat,
    vat: (n) => <DongHoTreo x={960} y={480} s={2.3} gio={n.gt([[0, 9], [1.0, 16]])} />,
    them: [{loai: 'chu', chu: 'BUỔI CHIỀU', tu: 0.15, x: 960, y: 940, co: 110, mau: MAU.trang}]}),
  canVat({neo: 'Buổi chiều, chương trình', ten: 'chương trình báo lỗi', nen: MAU.kem,
    vat: (n) => (
      <>
        <MayTinh x={960 + 7 * Math.sin(giay(n) * 40) * n.gt([[0.5, 0], [0.7, 1], [1.4, 0]])} y={920} s={2.9} />
        <The x={960} y={590} w={520} h={220} chu="LỖI" co={150} nen={MAU.doTuoi} mau={MAU.trang} s={bat(n, 0.5)} />
      </>
    )}),
  canVat({neo: 'Một cái lỗi bé', ten: 'rừng dòng lệnh thật', nen: MAU.muc, phong: [1.3, 1.3], tam: [960, 360], tamDen: [960, 720],   // lướt dọc xuống rừng dòng lệnh
    vat: hinhThatKin(HT('dong-lenh.mp4'), {tu: 9, doPhu: 0.4}),
    them: [{loai: 'chu', chu: 'LỖI NẰM Ở ĐÂU?', tu: 0.8, x: 960, y: 540, co: 130, mau: MAU.vang}]}),
  canMat({neo: 'Theo phản xạ, bạn', ten: 'định hỏi máy', ai: 'ban', nguoi: {ban: {tayT: 'gio'}}}),
  canVat({neo: 'Rồi bạn nhớ ra', ten: 'không có khung trò chuyện', nen: MAU.kem,
    vat: (n) => (
      <>
        <The x={960} y={400} w={1200} h={190} chu="HỎI GÌ CŨNG ĐƯỢC…" co={84} mau="#9A9AAC" s={bat(n, 0.1)} />
        <Nhom x={960} y={720} s={1.5 * bat(n, 1.4)}><DauTich x={0} y={0} kieu="cheo" ve={n.gt([[1.6, 0], [2.1, 1]])} /></Nhom>
      </>
    )}),
  canVat({neo: 'Bạn lên diễn đàn', ten: 'diễn đàn', nen: MAU.troi,
    vat: (n) => (
      <>
        <The x={960} y={250} w={760} h={170} chu="DIỄN ĐÀN" co={104} nen={MAU.thanToi} mau={MAU.trang} s={bat(n, 0.1)} />
        <The x={960} y={600} w={1400} h={220} chu="CÓ AI GẶP LỖI NÀY CHƯA?" co={84} s={bat(n, 0.6)} />
      </>
    )}),
  canVat({neo: 'Có đúng một người', ten: 'lịch lật nhiều năm', nen: MAU.troi,
    vat: (n) => <ToLich x={960} y={470} s={2.1} chu="NĂM TRƯỚC" ngay={n.gt([[0.6, 1], [3.2, 9]])} />,
    them: [{loai: 'chu', chu: 'ĐÚNG MỘT NGƯỜI TỪNG GẶP', tu: 0.3, x: 960, y: 950, co: 80}]}),
  canVat({neo: 'Bên dưới, chính người', ten: 'tôi sửa được rồi', nen: MAU.troi,
    vat: (n) => (
      <>
        <BongThoai x={520} y={640} dx={440} dy={-230} w={1040} h={300} chu={['THÔI, TÔI', 'SỬA ĐƯỢC RỒI']} co={92} t={giay(n) - 0.4} />
        <DauHoi x={960} y={820} s={1.05} nay={n.gt([['Sửa thế nào thì', 0], [['Sửa thế nào thì', 0.4], 1]])} />
      </>
    )}),
];
export const Canh7: React.FC = () => <CanhNhip dan={DAN7} nhip={NHIP7} />;

// @@canh 8
const DAN8: DanCanh = {
  nen: 'van-phong', gio: 'dem', y: 1010,
  nguoi: {ban: {vai: 'ban', x: 1300, nhin: -1}, sep: {vai: 'sep', x: 1620, nhin: -1, an: true}},
};
const MAY_DEM = (bat: number) => <MayTinh x={620} y={1000} s={2.1} bat={bat} />;
const NHIP8: Nhip[] = [
  dungNoi({neo: 'Đêm đó, bạn ngồi', ten: 'đêm dò lỗi', phong: [1, 1],
    nguoi: {ban: {may: 'lo', tayT: 'chi'}},
    them: [{loai: 'vat', lop: 'sau', C: MAY_DEM(1)}, {loai: 'chu', chu: 'ĐÊM', tu: 0.2, x: 300, y: 200, co: 150}]}),
  dungNoi({neo: 'Sếp vẫn mang cà', ten: 'sếp đứng sau lưng', phong: [1.45, 1.45], tam: [1440, 500],
    nguoi: {ban: {may: 'lo'}, sep: {an: false, tayP: 'gio', dangTay: 'nam', tayCam: 'P', doCam: (n) => <CocCaPhe x={0} y={0} ben={1} hoi={1} t={n.tCanh} />}},
    them: [{loai: 'vat', lop: 'sau', C: MAY_DEM(1)}]}),
  canMat({neo: 'Gần sáng thì bạn', ten: 'mắt sáng lên', ai: 'ban',
    nguoi: {ban: {cuoi: [[1.0, 9]]}},
    them: [{loai: 'vat', C: (n) => MiCua(n, 'ban', n.gt([[0, 0.6], [0.9, 0.6], [1.1, 0]]))}]}),
  conSo({neo: 'Thiếu một dấu chấm', ten: 'dấu chấm phẩy', so: ';', nhan: 'THIẾU ĐÚNG CÁI NÀY', mau: MAU.do}),
  dungNoi({neo: 'Bạn ngả lưng ra', ten: 'làm vua cũng mệt', phong: [1, 1],
    nguoi: {ban: {nghieng: 0.07, ngaDau: 0.1, tay: 'buong'}, sep: {an: true}},
    them: [
      {loai: 'vat', lop: 'sau', C: MAY_DEM(1)},
      {loai: 'vat', C: <VuongMien x={1326} y={270} s={0.62} xoay={0.14} />},
      {loai: 'chu', chu: 'LÀM VUA CŨNG MỆT', tu: 0.7, x: 520, y: 220, co: 84},
    ]}),
];
export const Canh8: React.FC = () => <CanhNhip dan={DAN8} nhip={NHIP8} />;

// @@canh 9
const DAN9: DanCanh = {nen: 'van-phong', gio: 'dem', y: 1010, nguoi: {ban: {vai: 'ban', x: 1300, nhin: -1}}};
const BA_NGHE = [['chong-sach.jpg', 'DỊCH SÁCH', 0.05], ['may-danh-chu.jpg', 'VIẾT BÁO', 0.6], ['bang-den.jpg', 'LÀM TOÁN', 1.1]] as const;
const NHIP9: Nhip[] = [
  canMat({neo: 'Còn những người khác', ten: 'nghĩ tới người khác', ai: 'ban', nguoi: {ban: {ngaDau: -0.12, may: 'lo'}}}),
  canVat({neo: 'Người dịch sách, người', ten: 'ba nghề, ba ảnh thật', nen: MAU.muc,
    vat: (n) => (
      <>
        {BA_NGHE.map(([tep, , tu], i) => (
          <g key={tep} opacity={n.gt([[tu, 0], [tu + 0.3, 1]])}>
            <HinhThat tep={HT(tep)} x={70 + i * 610} y={230} w={560} h={740} r={28} doPhu={0.12} />
          </g>
        ))}
      </>
    ),
    them: BA_NGHE.map(([, chu, tu], i) => ({loai: 'chu' as const, chu, tu, x: 350 + i * 610, y: 130, co: 76}))}),
  canVat({neo: 'Trong thế giới không', ten: 'họ sống thế nào', nen: MAU.muc, phong: [1, 1.12],   // đẩy chậm vào câu hỏi kết chương
    vat: (n) => <DauHoi x={960} y={430} s={2.2} nay={bat(n, 0.2)} />,
    them: [{loai: 'chu', chu: 'HỌ ĐANG SỐNG THẾ NÀO?', tu: 0.9, x: 960, y: 880, co: 104}]}),
];
export const Canh9: React.FC = () => <CanhNhip dan={DAN9} nhip={NHIP9} />;

export const CHUONG1: DinhNghiaCanh[] = [
  {id: 1, ten: 'Câu hỏi mở và lời chào', neo: 'Sẽ thế nào, nếu', C: Canh1},
  {id: 2, ten: 'Buổi sáng trong phòng ngủ', neo: 'Sáng hôm đó, mọi', C: Canh2},
  {id: 3, ten: 'Tìm trên máy tính', neo: 'Bạn nghĩ chắc điện', C: Canh3},
  {id: 4, ten: 'Phòng khách, đứa bạn cùng nhà', neo: 'Bạn chạy ra phòng', C: Canh4},
  {id: 5, ten: 'Công ty đón bạn', neo: 'Bạn chưa kịp buồn', C: Canh5},
  {id: 6, ten: 'Tết ở quê', neo: 'Tết về quê, họ', C: Canh6},
  {id: 7, ten: 'Vua của mọi nghề', neo: 'Bạn bắt đầu thấy', C: Canh7},
  {id: 8, ten: 'Đêm dò lỗi', neo: 'Đêm đó, bạn ngồi', C: Canh8},
  {id: 9, ten: 'Còn những người khác', neo: 'Còn những người khác', C: Canh9},
];
