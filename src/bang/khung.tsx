// Nền kem và nhãn dùng chung cho các bảng duyệt.
import {loadFont} from '@remotion/google-fonts/BeVietnamPro';
import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {MAU} from '../hinh/mau';

const {fontFamily} = loadFont('normal', {weights: ['800'], subsets: ['vietnamese', 'latin']});

export function KhungBang({children}: {children: ReactNode}) {
  return (
    <AbsoluteFill style={{backgroundColor: MAU.kem}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>{children}</svg>
    </AbsoluteFill>
  );
}

export function Nhan({x, y, co = 30, children}: {x: number; y: number; co?: number; children: string}) {
  return (
    <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={co} fill={MAU.muc}>
      {children}
    </text>
  );
}
