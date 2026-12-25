// Nền kem và nhãn dùng chung cho các bảng duyệt.
import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {Chu} from '../hinh/chu';
import {MAU} from '../hinh/mau';

export function KhungBang({children}: {children: ReactNode}) {
  return (
    <AbsoluteFill style={{backgroundColor: MAU.kem}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>{children}</svg>
    </AbsoluteFill>
  );
}

export function Nhan({x, y, co = 30, children}: {x: number; y: number; co?: number; children: string}) {
  return <Chu chu={children} x={x} y={y} co={co} can="middle" />;
}
