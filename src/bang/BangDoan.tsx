// Bảng duyệt mười hai vai của kênh: hai hàng, mỗi hàng sáu vai.
import {Fragment} from 'react';
import {useCurrentFrame} from 'remotion';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import {DOAN, type TenVai} from '../hinh/nguoi/vai';
import {FPS} from '../types';
import {KhungBang, Nhan} from './khung';

const COT = 6, RONG_COT = 320, CAO_HANG = 535;

export const BangDoan = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <KhungBang>
      {(Object.keys(DOAN) as TenVai[]).map((vai, i) => {
        const x = RONG_COT * (i % COT + 0.5), y = 482 + CAO_HANG * Math.floor(i / COT);
        return (
          <Fragment key={vai}>
            <Nguoi vai={vai} x={x} y={y} s={0.76} t={t} />
            <Nhan x={x} y={y + 40}>{vai}</Nhan>
          </Fragment>
        );
      })}
    </KhungBang>
  );
};
