// Hình thật: một ảnh hoặc một clip quay thật, cắt cho vừa một ô chữ nhật trong khung SVG.
// Tệp nằm ở public/<mã>/hinh-that/ và phải có dòng nguồn trong hinh-that.md của tập (npm run kiem soát điều này).
// Như mọi đạo cụ, thành phần không tự đọc khung hình: clip hiện đúng khung ở giây `giay` do cảnh truyền vào, và luôn tắt tiếng.
import {useId, type CSSProperties, type FC} from 'react';
import {Freeze, Img, OffthreadVideo, staticFile, useVideoConfig} from 'remotion';
import {MAU} from './mau';

export type ManHinh = {tep: string; giay?: number};

const KIN: CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', display: 'block'};
const LA_CLIP = /\.(?:mp4|webm|mov)$/i;

// (x, y): góc trái trên của ô. r: bo góc. giay: giây trong clip (ảnh thì bỏ qua); clip ngắn hơn thì đứng ở khung cuối.
// phu, doPhu: lớp màu phủ lên hình để nó ngả về bảng màu của cảnh; doPhu từ 0 (không phủ) đến 1.
export const HinhThat: FC<{
  tep: string; x: number; y: number; w: number; h: number; r?: number; giay?: number; phu?: string; doPhu?: number;
}> = ({tep, x, y, w, h, r = 0, giay = 0, phu = MAU.muc, doPhu = 0}) => {
  const id = useId();
  const {fps} = useVideoConfig();
  const src = staticFile(tep);
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={r} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <foreignObject x={x} y={y} width={w} height={h}>
          {LA_CLIP.test(tep) ? (
            <Freeze frame={Math.max(0, Math.round(giay * fps))}><OffthreadVideo src={src} muted style={KIN} /></Freeze>
          ) : <Img src={src} style={KIN} />}
        </foreignObject>
        {doPhu > 0 ? <rect x={x} y={y} width={w} height={h} fill={phu} opacity={Math.min(1, doPhu)} /> : null}
      </g>
    </g>
  );
};
