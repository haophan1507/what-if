// Composition thử sân khấu: máy lùi và lia về góc trái trên, để soát mép khung hình.
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Nguoi} from '../hinh/nguoi/Nguoi';
import {Canh} from './Canh';
import {CanhCtx} from './cau';

export const ThuCanh = () => {
  const {fps, durationInFrames} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  return (
    <CanhCtx.Provider value={{cau: [], id: 0, i0: 0, tu: 0, dur: durationInFrames, fps}}>
      <Canh nen="lop-hoc" may={[[0, 1, 960, 540], [90, 0.9, 400, 300]]}>
        <Nguoi vai="ban" x={960} y={1010} s={1.4} t={t} />
      </Canh>
    </CanhCtx.Provider>
  );
};
