// Nền lớp học, chuyển từ phần đầu lesson() trong tham-khao/explainer-video/demo/index.html.
import {YOUTUBE} from '../../types';
import {Hop} from '../co-so';
import {DU} from '../khung-hinh';
import {MAU} from '../mau';

const RONG = YOUTUBE.width + 2 * DU;

export const LopHoc: React.FC = () => (
  <>
    <Hop x={-DU} y={-DU} w={RONG} h={YOUTUBE.height + 2 * DU} mau={MAU.xanhReu} />
    <Hop x={-DU} y={973} w={RONG} h={YOUTUBE.height + DU - 973} mau="#B2D8CF" />
    <Hop x={-DU} y={957} w={RONG} h={16} mau="#536964" />
  </>
);
