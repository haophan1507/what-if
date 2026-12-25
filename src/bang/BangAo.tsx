// Bảng duyệt bốn kiểu áo trên cùng một vai.
import {Fragment} from 'react';
import {useCurrentFrame} from 'remotion';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import type {KieuAo} from '../hinh/nguoi/vai';
import {FPS} from '../types';
import {KhungBang, Nhan} from './khung';

const KIEU: KieuAo[] = ['vest', 'aoThun', 'doNgu', 'blouse'];

export const BangAo = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <KhungBang>
      {KIEU.map((ao, i) => {
        const x = 270 + i * 460;
        return (
          <Fragment key={ao}>
            <Nguoi vai="ban" ao={ao} x={x} y={940} s={1.5} t={t} tayP={{x: 118, y: 150, dang: 'xoe'}} />
            <Nhan x={x} y={1020} co={36}>{ao}</Nhan>
          </Fragment>
        );
      })}
    </KhungBang>
  );
};
