// Bảng duyệt nét mặt: ba trạng thái lông mày × nói, cười, nhìn trái cầm giấy.
import {Fragment} from 'react';
import {useCurrentFrame} from 'remotion';
import {Hop} from '../hinh/co-so';
import {MAU} from '../hinh/mau';
import type {May} from '../hinh/nguoi/kieu';
import {DAU_DEN_DAT, Nguoi, type NguoiProps} from '../hinh/nguoi/Nguoi';
import {FPS} from '../types';
import {KhungBang, Nhan} from './khung';

const MAY: May[] = ['thuong', 'lo', 'gian'];

const TO_GIAY = (
  <>
    <Hop x={-104} y={122} w={208} h={68} mau={MAU.trang} r={4} />
    <Nhan x={0} y={166} co={27}>XIN CHÀO</Nhan>
  </>
);

const COT: {nhan: string; props: Partial<NguoiProps>}[] = [
  {nhan: 'noi', props: {noi: true}},
  {nhan: 'cuoi', props: {cuoi: true}},
  {nhan: 'nhin -1', props: {nhin: -1, tayT: {x: -106, y: 164}, tayP: {x: 106, y: 164}, banTay: 25, doCam: TO_GIAY}},
];

export const BangMat = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <KhungBang>
      {MAY.flatMap((may, i) => COT.map(({nhan, props}, j) => {
        const x = 330 + j * 630, y = 20 + i * 353;
        return (
          <Fragment key={may + nhan}>
            {/* Lệch 0,3 giây để ở khung 0 miệng cột noi đang mở. */}
            {/* Nửa người: tâm đầu ở (x, y + 105), cắt dưới bằng khung ô. */}
            <svg x={x - 200} y={y} width={400} height={300} viewBox="0 0 400 300">
              <Nguoi vai="ban" may={may} nuaNguoi x={200} y={105 + DAU_DEN_DAT} t={t + 0.3} {...props} />
            </svg>
            <Nhan x={x} y={y + 334} co={26}>{`${may}, ${nhan}`}</Nhan>
          </Fragment>
        );
      }))}
    </KhungBang>
  );
};
