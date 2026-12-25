// Bảng duyệt bối cảnh, mỗi ô có một người đứng để thấy tỉ lệ. Trang 1: ban ngày; trang 2: các gói thêm sau; trang 3: ban đêm.
import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {BacThem} from '../hinh/canh/BacThem';
import {CongVien} from '../hinh/canh/CongVien';
import {LopHoc} from '../hinh/canh/LopHoc';
import {CHO_SOFA, PhongKhach, Sofa} from '../hinh/canh/PhongKhach';
import {BanQuan, CHO_BAN_QUAN, QuanNuoc} from '../hinh/canh/QuanNuoc';
import {Pho} from '../hinh/canh/Pho';
import {CHO_QUAY, PhongKham, Quay} from '../hinh/canh/PhongKham';
import {Chan, GIUONG, GiuongSau, PhongNgu} from '../hinh/canh/PhongNgu';
import {BanLam, VanPhong} from '../hinh/canh/VanPhong';
import {Nguoi, type NguoiProps} from '../hinh/nguoi/Nguoi';
import {FPS, YOUTUBE} from '../types';
import {KhungBang, Nhan} from './khung';

const RONG = 600;
const CAO = (RONG * YOUTUBE.height) / YOUTUBE.width;

// sau: vẽ trước người, nằm sau lưng người; truoc: vẽ sau người, che thân dưới.
type O = {ten: string; nen: (t: number) => ReactNode; nguoi: Pick<NguoiProps, 'x' | 'y' | 's' | 'ao'>; sau?: ReactNode; truoc?: ReactNode};

type Gio = 'ngay' | 'dem';
const phongNgu = (gio: Gio): O => ({ten: gio === 'dem' ? 'Phòng ngủ, đêm' : 'Phòng ngủ', nen: (t) => <PhongNgu t={t} gio={gio} />,
  nguoi: {x: GIUONG.x, y: 1000, s: 1.4, ao: 'doNgu'}, sau: <GiuongSau {...GIUONG} gio={gio} />, truoc: <Chan {...GIUONG} gio={gio} />});
const vanPhong = (gio: Gio): O => ({ten: gio === 'dem' ? 'Văn phòng, đêm' : 'Văn phòng', nen: (t) => <VanPhong t={t} gio={gio} />,
  nguoi: {x: 960, y: 1000, s: 1.4}, truoc: <BanLam x={960} y={1016} gio={gio} />});
const pho = (gio: Gio): O => ({ten: gio === 'dem' ? 'Phố, đêm' : 'Phố', nen: (t) => <Pho t={t} gio={gio} />, nguoi: {x: 760, y: 866, s: 1.2}});
const phongKham = (gio: Gio): O => ({ten: gio === 'dem' ? 'Phòng khám, đêm' : 'Phòng khám', nen: (t) => <PhongKham t={t} gio={gio} />,
  nguoi: {x: CHO_QUAY.x, y: 1000, s: 1.4}, truoc: <Quay {...CHO_QUAY} gio={gio} />});
const lopHoc = (gio: Gio): O => ({ten: gio === 'dem' ? 'Lớp học, đêm' : 'Lớp học', nen: (t) => <LopHoc t={t} gio={gio} />, nguoi: {x: 1050, y: 1010, s: 1.4}});
const phongKhach = (gio: Gio): O => ({ten: gio === 'dem' ? 'Phòng khách, đêm' : 'Phòng khách', nen: (t) => <PhongKhach t={t} gio={gio} />,
  nguoi: {x: CHO_SOFA.x, y: 1000, s: 1.4}, truoc: <Sofa {...CHO_SOFA} gio={gio} />});
const congVien = (gio: Gio): O => ({ten: gio === 'dem' ? 'Công viên, đêm' : 'Công viên', nen: (t) => <CongVien t={t} gio={gio} />, nguoi: {x: 960, y: 1010, s: 1.4}});
const quanNuoc = (gio: Gio): O => ({ten: gio === 'dem' ? 'Quán nước, đêm' : 'Quán nước', nen: (t) => <QuanNuoc t={t} gio={gio} />,
  nguoi: {x: CHO_BAN_QUAN.x, y: 1000, s: 1.4}, truoc: <BanQuan {...CHO_BAN_QUAN} gio={gio} />});

const TRANG: O[][] = [
  [{ten: 'Bậc thềm (nội bộ, không đăng)', nen: () => <BacThem />, nguoi: {x: 620, y: 1010, s: 1.4}},
    phongNgu('ngay'), vanPhong('ngay'), pho('ngay'), phongKham('ngay'), lopHoc('ngay')],
  [phongKhach('ngay'), congVien('ngay'), quanNuoc('ngay'), phongKhach('dem'), congVien('dem'), quanNuoc('dem')],
  [phongNgu('dem'), vanPhong('dem'), pho('dem'), phongKham('dem'), lopHoc('dem')],
];

export const BangCanh: React.FC<{trang: 1 | 2 | 3}> = ({trang}) => {
  const t = useCurrentFrame() / FPS;
  return (
    <KhungBang>
      {TRANG[trang - 1]!.map(({ten, nen, nguoi, sau, truoc}, i) => {
        const x = 30 + (i % 3) * 630;
        const y = 80 + Math.floor(i / 3) * 490;
        return (
          <g key={ten}>
            {/* svg lồng nhau tự cắt phần vẽ dư ở mép ô. */}
            <svg x={x} y={y} width={RONG} height={CAO} viewBox={`0 0 ${YOUTUBE.width} ${YOUTUBE.height}`}>
              {nen(t)}
              {sau}
              <Nguoi vai="ban" t={t} {...nguoi} />
              {truoc}
            </svg>
            <Nhan x={x + RONG / 2} y={y + CAO + 52} co={38}>{ten}</Nhan>
          </g>
        );
      })}
    </KhungBang>
  );
};
