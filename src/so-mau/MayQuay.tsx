// Máy quay ảo, chuyển từ useCamera() trong tham-khao/explainer-video/runtime/stage.js:
// phóng quanh tâm khung; x, y dương là máy sang phải, xuống dưới.
import type {ReactNode} from 'react';
import {Nhom} from '../hinh/co-so';
import {DAU_DEN_DAT} from '../hinh/nguoi/Nguoi';
import {YOUTUBE} from '../types';

const GIUA_X = YOUTUBE.width / 2;
const GIUA_Y = YOUTUBE.height / 2;

export const MayQuay: React.FC<{phong: number; x: number; y: number; children: ReactNode}> = ({phong, x, y, children}) => (
  <Nhom x={GIUA_X} y={GIUA_Y} s={phong}>
    <Nhom x={-GIUA_X - x} y={-GIUA_Y - y}>{children}</Nhom>
  </Nhom>
);

// person() của mẫu đặt người theo tâm đầu, Nguoi đặt theo chân: chân thấp hơn tâm đầu DAU_DEN_DAT đơn vị.
export const theoDau = (x: number, y: number, s: number) => ({x, y: y + DAU_DEN_DAT * s, s});

// Nhãn góc của mẫu đứng yên từ khung đầu, nên cho NhanGoc một mốc đã trượt xong.
export const NHAN_DA_VAO = 9;
