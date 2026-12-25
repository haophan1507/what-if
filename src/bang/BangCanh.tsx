// Bảng duyệt sáu bối cảnh, mỗi ô có một người đứng để thấy tỉ lệ.
import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {BacThem} from '../hinh/canh/BacThem';
import {LopHoc} from '../hinh/canh/LopHoc';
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

const O_CANH: O[] = [
  {ten: 'Bậc thềm', nen: () => <BacThem />, nguoi: {x: 620, y: 1010, s: 1.4}},
  {ten: 'Lớp học', nen: () => <LopHoc />, nguoi: {x: 620, y: 1020, s: 1.4}},
  {ten: 'Phòng ngủ', nen: (t) => <PhongNgu t={t} />, nguoi: {x: GIUONG.x, y: 1000, s: 1.4, ao: 'doNgu'},
    sau: <GiuongSau {...GIUONG} />, truoc: <Chan {...GIUONG} />},
  {ten: 'Văn phòng', nen: (t) => <VanPhong t={t} />, nguoi: {x: 960, y: 1000, s: 1.4}, truoc: <BanLam x={960} y={1016} />},
  {ten: 'Phố', nen: (t) => <Pho t={t} gio="dem" />, nguoi: {x: 760, y: 866, s: 1.2}},
  {ten: 'Phòng khám', nen: (t) => <PhongKham t={t} />, nguoi: {x: CHO_QUAY.x, y: 1000, s: 1.4}, truoc: <Quay {...CHO_QUAY} />},
];

export const BangCanh = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <KhungBang>
      {O_CANH.map(({ten, nen, nguoi, sau, truoc}, i) => {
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
