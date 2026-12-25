// Nền lớp học, chuyển từ phần đầu lesson() trong tham-khao/explainer-video/demo/index.html.
import {Hop} from '../co-so';
import {MAU} from '../mau';

export const LopHoc: React.FC = () => (
  <>
    <Hop x={0} y={0} w={1920} h={1080} mau={MAU.xanhReu} />
    <Hop x={0} y={973} w={1920} h={107} mau="#B2D8CF" />
    <Hop x={0} y={957} w={1920} h={16} mau="#536964" />
  </>
);
