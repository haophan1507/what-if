// Khung SVG phủ kín khung hình; mọi cảnh và bảng duyệt đều vẽ trong khung này.
import type {ReactNode} from 'react';
import {YOUTUBE} from '../types';

export {DU} from '../types';

// tran: để hiện cả phần vẽ dư ngoài khung (sân khấu cần khi máy lùi); mặc định svg tự cắt ở mép.
export const KhungHinh: React.FC<{tran?: boolean; children: ReactNode}> = ({tran = false, children}) => {
  const {width, height} = YOUTUBE;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={tran ? {overflow: 'visible'} : undefined}>
      {children}
    </svg>
  );
};
