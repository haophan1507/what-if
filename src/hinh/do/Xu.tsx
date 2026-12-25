// Chồng xu, chuyển từ coins() trong tham-khao/explainer-video/demo/index.html.
import {Fragment} from 'react';
import {Hop, Oval} from '../co-so';
import {MAU} from '../mau';

// (x, y) là đáy chồng, so là số đồng; mỗi đồng cao thêm 21.
export const Xu: React.FC<{x: number; y: number; so: number}> = ({x, y, so}) => (
  <>
    {Array.from({length: so}, (_, j) => {
      const dinh = y - 21 * j;
      return (
        <Fragment key={j}>
          <Hop x={x - 79} y={dinh - 18} w={158} h={22} mau="#E79921" />
          <Oval x={x} y={dinh + 4} rx={79} ry={13} mau="#CE771D" />
          <Hop x={x - 79} y={dinh - 18} w={158} h={19} mau="#EEA622" />
          {[-54, -43, 19, 31].map((dx) => <Hop key={dx} x={x + dx} y={dinh - 16} w={6} h={20} mau="#FFD765" />)}
          <Oval x={x} y={dinh - 18} rx={79} ry={14} mau={MAU.vang} />
          <Oval x={x} y={dinh - 18} rx={58} ry={9} mau="#E79D21" />
          <Oval x={x} y={dinh - 16} rx={54} ry={7} mau="#FFDC5C" />
        </Fragment>
      );
    })}
  </>
);
