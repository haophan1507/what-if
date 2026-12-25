// Chương 1. Hiện mới có hai cảnh tạm để thử các khuôn và lớp phụ thêm.
import {Chan, GIUONG, GiuongSau} from '../../hinh/canh/PhongNgu';
import {DongHoBaoThuc} from '../../hinh/do/do-dong-ho';
import {Phieu} from '../../hinh/do/Phieu';
import {canMat, canVat, conSo, dungNoi} from '../../hoat-hinh/khuon';
import {CanhNhip, type DanCanh, type Nhip} from '../../hoat-hinh/nhip';

// @@canh 1
const DAN1: DanCanh = {
  nen: 'lop-hoc', y: 1010,
  nguoi: {ban: {vai: 'ban', x: 640}, bacSi: {vai: 'bac-si', x: 1290}},
};

const NHIP1: Nhip[] = [
  dungNoi({neo: 'Ba giờ sáng', ten: 'mở đầu', nguoi: {bacSi: {noi: true, tay: 'chi'}},
    them: [{loai: 'nhan', nhan: 'ĐÃ THỨC', giaTri: '4 đêm', tu: ['Ba giờ sáng', 1]}]}),
  conSo({neo: 'Và cậu sẽ còn thức', ten: '264 giờ', so: '264 GIỜ', nhan: '11 ngày liền'}),
  dungNoi({neo: 'Bây giờ, thử đặt', ten: 'đặt bạn vào', nguoi: {ban: {tay: 'chong-hong'}, bacSi: {noi: true, tay: 'khoanh'}},
    them: [{loai: 'thuoc', nhan: 'TỈNH TÁO', phanTram: [['Bây giờ, thử đặt', 90], [{e: 'Bây giờ, thử đặt'}, 35]]}]}),
  canMat({neo: 'Chỉ tưởng tượng', ten: 'cận mặt bạn', ai: 'ban', nguoi: {ban: {may: 'lo'}}}),
  canVat({neo: 'Ngay cả Guinness', ten: 'cận phiếu', nen: '#2DC9B3',
    vat: (n) => <Phieu x={960} y={560} s={2.6} xoay={0.03 * Math.sin(n.tCanh * 2)} dong1="KỶ LỤC" dong2="NGỪNG GHI NHẬN" />,
    them: [{loai: 'chu', chu: 'Quá nguy hiểm để tiếp tục theo dõi, nên dừng hẳn từ lâu rồi', tu: ['Ngay cả Guinness', 1.5], x: 960, y: 170, co: 90}]}),
];
export const Canh1: React.FC = () => <CanhNhip dan={DAN1} nhip={NHIP1} />;

// @@canh 2
const DAN2: DanCanh = {
  nen: 'phong-ngu', gio: 'dem', y: 1010,
  sauNguoi: <GiuongSau {...GIUONG} gio="dem" />, che: <Chan {...GIUONG} gio="dem" />,
  nguoi: {ban: {vai: 'ban', x: 1080, y: 1000, ao: 'doNgu', nhin: 1}},
};

const NHIP2: Nhip[] = [
  dungNoi({neo: 'Hai giờ, ba giờ', ten: 'thao thức', phong: [1, 1.4], nguoi: {ban: {may: 'lo', tay: 'om-dau'}},
    them: [{loai: 'chu', chu: '3 GIỜ SÁNG', tu: 'Hai giờ, ba giờ', x: 330, y: 300, co: 100}]}),
  canMat({neo: 'Cái gối nhìn bạn', ten: 'cận mặt đêm', ai: 'ban', nguoi: {ban: {may: 'lo', ngaDau: 0.12}}}),
  dungNoi({neo: 'Bảy giờ sáng thứ Ba', ten: 'chuông reo', nguoi: {ban: {tay: 'buong'}},
    them: [{loai: 'vat', lop: 'sau', C: (n) => <DongHoBaoThuc x={420} y={560} s={1.4} t={n.tCanh} gio={7} rung={1} />}]}),
];
export const Canh2: React.FC = () => <CanhNhip dan={DAN2} nhip={NHIP2} />;
