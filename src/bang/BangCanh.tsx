// Bảng duyệt bối cảnh, mỗi ô có một người đứng để thấy tỉ lệ. Trang 1: ban ngày; trang 2: các gói thêm sau; trang 3: ban đêm.
import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {BacThem} from '../hinh/canh/BacThem';
import {CongVien} from '../hinh/canh/CongVien';
import {LopHoc} from '../hinh/canh/LopHoc';
import {PhongKhach} from '../hinh/canh/PhongKhach';
import {QuanNuoc} from '../hinh/canh/QuanNuoc';
import {Pho} from '../hinh/canh/Pho';
import {PhongKham} from '../hinh/canh/PhongKham';
import {PhongNgu} from '../hinh/canh/PhongNgu';
import {VanPhong} from '../hinh/canh/VanPhong';
import type {TenCanh} from '../hinh/canh/ds-canh';
import type {Gio} from '../hinh/canh/gio.ts';
import {Nguoi, type NguoiProps} from '../hinh/nguoi/Nguoi';
import {FPS, YOUTUBE} from '../types';
import {CHO} from './cho-dung';
import {KhungBang, Nhan} from './khung';

const RONG = 600;
const CAO = (RONG * YOUTUBE.height) / YOUTUBE.width;

// sau: vẽ trước người, nằm sau lưng người; truoc: vẽ sau người, che thân dưới.
type O = {ten: string; nen: (t: number) => ReactNode; nguoi: Pick<NguoiProps, 'x' | 'y' | 's' | 'ao'>; sau?: ReactNode; truoc?: ReactNode};

// Một ô: nền của nơi đó, chỗ đứng và mảnh che lấy từ CHO.
const o = (noi: TenCanh, nhan: string, gio: Gio, nen: O['nen']): O => {
  const {nguoi, sau, truoc} = CHO[noi];
  return {ten: gio === 'dem' ? `${nhan}, đêm` : nhan, nen, nguoi, sau: sau?.(gio), truoc: truoc?.(gio)};
};
const phongNgu = (gio: Gio) => o('phong-ngu', 'Phòng ngủ', gio, (t) => <PhongNgu t={t} gio={gio} />);
const vanPhong = (gio: Gio) => o('van-phong', 'Văn phòng', gio, (t) => <VanPhong t={t} gio={gio} />);
const pho = (gio: Gio) => o('pho', 'Phố', gio, (t) => <Pho t={t} gio={gio} />);
const phongKham = (gio: Gio) => o('phong-kham', 'Phòng khám', gio, (t) => <PhongKham t={t} gio={gio} />);
const lopHoc = (gio: Gio) => o('lop-hoc', 'Lớp học', gio, (t) => <LopHoc t={t} gio={gio} />);
const phongKhach = (gio: Gio) => o('phong-khach', 'Phòng khách', gio, (t) => <PhongKhach t={t} gio={gio} />);
const congVien = (gio: Gio) => o('cong-vien', 'Công viên', gio, (t) => <CongVien t={t} gio={gio} />);
const quanNuoc = (gio: Gio) => o('quan-nuoc', 'Quán nước', gio, (t) => <QuanNuoc t={t} gio={gio} />);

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
