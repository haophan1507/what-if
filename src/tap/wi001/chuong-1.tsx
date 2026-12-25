// Chương 1. Hiện mới có một cảnh tạm để thử bộ chạy nhịp.
import {dungNoi} from '../../hoat-hinh/khuon';
import {CanhNhip, type DanCanh, type Nhip} from '../../hoat-hinh/nhip';

const DAN: DanCanh = {
  nen: 'lop-hoc', y: 1010,
  nguoi: {ban: {vai: 'ban', x: 640}, bacSi: {vai: 'bac-si', x: 1290}},
};

const NHIP: Nhip[] = [
  dungNoi({neo: 'Ba giờ sáng', ten: 'mở đầu', nguoi: {bacSi: {noi: true, tay: 'chi'}}}),
  dungNoi({neo: 'Bây giờ, thử đặt', ten: 'đặt bạn vào', nguoi: {ban: {noi: true, tay: 'chong-hong'}, bacSi: {tay: 'khoanh'}}}),
  dungNoi({neo: 'Đồng hồ bắt đầu', ten: 'đồng hồ chạy', nguoi: {ban: {tay: 'om-dau', may: 'lo'}, bacSi: {noi: true, tay: 'gio'}}}),
];

export const Canh1: React.FC = () => <CanhNhip dan={DAN} nhip={NHIP} />;
