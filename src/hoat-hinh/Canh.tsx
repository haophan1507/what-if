// Sân khấu một cảnh: bốn lớp theo chiều sâu cùng chịu một máy quay, lớp xa trôi chậm, lớp gần trôi nhanh.
// Thứ tự từ xa đến gần: bối cảnh, `sau`, người và đồ vật (children), `truoc`. Mọi nội dung là SVG trong hệ 1920×1080.
import type {ReactNode} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {BOI_CANH, type TenCanh} from '../hinh/canh/ds-canh';
import type {BoCuc, Gio} from '../hinh/canh/gio.ts';
import {KhungHinh} from '../hinh/khung-hinh';
import {FPS} from '../types';
import {useCanh} from './cau';
import {khopKhung, kiemMay, lopTai, mayTai, type May, type MocMay} from './may';

const SAU = {nen: 0.75, sau: 0.9, nguoi: 1, truoc: 1.25};
const MO_VAO = 10;   // số khung mờ dần vào
const MO_RA = 12;    // số khung mờ dần ra
const KEP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Lop: React.FC<{d: number; may: May; children: ReactNode}> = ({d, may, children}) => {
  const {s, dx, dy} = khopKhung(lopTai(may, d));
  return (
    <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${s})`}}>
      <KhungHinh tran>{children}</KhungHinh>
    </AbsoluteFill>
  );
};

export const Canh: React.FC<{
  nen: TenCanh;
  gio?: Gio;
  boCuc?: BoCuc;
  mau?: string;               // màu của nền 'tron'
  may: MocMay[];              // khung tính từ đầu Sequence chứa Canh
  mo?: [boolean, boolean];    // mờ dần vào, ra; mặc định cắt thẳng
  sau?: ReactNode;
  truoc?: ReactNode;
  children: ReactNode;
}> = ({nen, gio, boCuc, mau, may, mo = [false, false], sau, truoc, children}) => {
  const frame = useCurrentFrame();
  const {dur} = useCanh();
  // Chỉ soát lớp có nội dung: lớp càng gần càng chặt khi máy lùi.
  kiemMay(may, [SAU.nen, ...(sau ? [SAU.sau] : []), SAU.nguoi, ...(truoc ? [SAU.truoc] : [])]);
  const m = mayTai(may, frame);
  const Nen = BOI_CANH[nen];
  const vao = mo[0] ? interpolate(frame, [0, MO_VAO], [0, 1], KEP) : 1;
  const ra = mo[1] ? interpolate(frame, [dur - MO_RA, dur], [1, 0], KEP) : 1;
  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{opacity: Math.min(vao, ra)}}>
        <Lop d={SAU.nen} may={m}><Nen t={frame / FPS} gio={gio} boCuc={boCuc} mau={mau} /></Lop>
        {sau ? <Lop d={SAU.sau} may={m}>{sau}</Lop> : null}
        <Lop d={SAU.nguoi} may={m}>{children}</Lop>
        {truoc ? <Lop d={SAU.truoc} may={m}>{truoc}</Lop> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
