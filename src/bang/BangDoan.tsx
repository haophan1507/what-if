// Bảng duyệt tám vai: hàng trên cỡ đủ, hàng dưới thu nhỏ một nửa.
import {Fragment} from 'react';
import {useCurrentFrame} from 'remotion';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import {DOAN, type TenVai} from '../hinh/nguoi/vai';
import {FPS} from '../types';
import {KhungBang, Nhan} from './khung';

export const BangDoan = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <KhungBang>
      {(Object.keys(DOAN) as TenVai[]).map((vai, i) => {
        const x = 134 + i * 236;
        return (
          <Fragment key={vai}>
            <Nguoi vai={vai} x={x} y={640} t={t} />
            <Nhan x={x} y={694}>{vai}</Nhan>
            <Nguoi vai={vai} x={x} y={1030} s={0.5} t={t} />
          </Fragment>
        );
      })}
    </KhungBang>
  );
};
