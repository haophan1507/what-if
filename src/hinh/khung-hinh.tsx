// Khung SVG phủ kín khung hình; mọi cảnh và bảng duyệt đều vẽ trong khung này.
import type {ReactNode} from 'react';
import {YOUTUBE} from '../types';

// Mọi bối cảnh vẽ dư chừng này mỗi phía ngoài khung, để máy quay lùi hoặc lia không lộ vùng trống.
export const DU = 200;

export const KhungHinh: React.FC<{children: ReactNode}> = ({children}) => {
  const {width, height} = YOUTUBE;
  return <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height}>{children}</svg>;
};
