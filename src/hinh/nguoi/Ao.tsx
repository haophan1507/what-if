// Thân áo. Kiểu vest chuyển từ jacket() trong tham-khao/explainer-video/demo/index.html;
// ba kiểu còn lại vẽ mới trên cùng đường bao thân.
import type {ReactNode} from 'react';
import {Duong, Hop, Net, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {aoCocTay, type KieuAo, type Vai} from './vai';

// Đường bao thân dùng chung, chỉ khác đoạn gấu: áo mở có xẻ giữa, áo thun liền một đường.
const thanVoiGau = (gau: string) =>
  `M-16 70L-57 84Q-71 88 -69 112L-59 193L-65 259${gau}L60 190L70 111Q71 88 57 84L16 70Z`;
const THAN = thanVoiGau('H-7L1 238L10 259H65');
const THAN_AO_THUN = thanVoiGau('H65');
export const BLOUSE_VIEN = '#DDD8C6';

export const mauAo = (vai: Vai, kieuAo: KieuAo) => (kieuAo === 'blouse' ? MAU.da : vai.ao);

// Vẽ cùng một hình cho hai bên thân, bên trái là ảnh gương.
function HaiBen({children}: {children: ReactNode}) {
  return (
    <>
      <g transform="scale(-1 1)">{children}</g>
      <g>{children}</g>
    </>
  );
}

const NepBen = () => <Duong d="M54 126L60 190L55 232" mau={BONG} day={4} />;

function Vest({vai}: {vai: Vai}) {
  const no = vai.phuKien === 'no';
  return (
    <>
      <Duong d="M-28 76L0 86L27 74L16 209H-15Z" mau={no ? '#FAE6BB' : '#EDECF2'} />
      {no ? (
        <>
          <Duong d="M0 89L-25 79V108L0 96L25 108V79Z" mau={vai.nhan} />
          <Oval x={0} y={93} rx={7} ry={9} mau="#E44147" />
          {[126, 151, 176, 199].map((y) => <Oval key={y} x={0} y={y} rx={3} ry={3} mau="#C58E34" />)}
        </>
      ) : vai.nu ? (
        <Duong d="M-17 89Q-1 142 17 89" mau="#DEA34D" day={3} />
      ) : (
        <Duong d="M-10 92L0 83L10 92L6 103L10 191L0 204L-10 191L-5 103Z" mau={vai.nhan} />
      )}
      <HaiBen>
        <Duong d={no ? 'M18 66L0 83L17 86L29 76Z' : 'M18 66L0 83L16 101L29 76Z'} mau={MAU.trang} />
        <Duong d="M21 71L46 84L36 102L48 111L13 195Z" mau={vai.vien} />
        <Duong d="M24 211H54V218H24Z" mau={vai.vien} />
        <NepBen />
      </HaiBen>
      {no && <Duong d="M29 143L37 134L44 141L49 137L53 143Z" mau={MAU.trang} />}
      <Net x1={28} y1={145} x2={54} y2={145} mau={vai.vien} day={4} />
      {vai.nu ? <Oval x={0} y={115} rx={6} ry={6} mau="#FFDA81" />
        : !no && <Oval x={0} y={223} rx={3.5} ry={3.5} mau={SANG} />}
    </>
  );
}

function AoThun({vai}: {vai: Vai}) {
  return (
    <>
      <Duong d="M-66.8 130H67.6L64.8 152H-64Z" mau={vai.nhan} />
      <Duong d="M-20 69Q0 98 20 69Z" mau={vai.da} />
      <Duong d="M-20 71Q0 98 20 71" mau={vai.vien} day={7} />
      <HaiBen><NepBen /></HaiBen>
    </>
  );
}

// Sơ mi cộc tay một màu, cổ bẻ.
function SoMi({vai}: {vai: Vai}) {
  return (
    <>
      <Duong d="M-18 68L0 98L18 68Z" mau={vai.da} />
      <Net x1={0} y1={100} x2={0} y2={256} mau={BONG} day={4} />
      <HaiBen>
        <Duong d="M16 64L0 98L27 108L38 78Z" mau={vai.vien} />
        <NepBen />
      </HaiBen>
      <Hop x={22} y={134} w={30} h={30} mau={vai.vien} r={4} />
      {[122, 152, 182, 212, 242].map((y) => <Oval key={y} x={0} y={y} rx={4} ry={4} mau={vai.nhan} />)}
    </>
  );
}

function DoNgu({vai}: {vai: Vai}) {
  return (
    <>
      {[-50, -33, -17, 17, 33, 50].map((x) => (
        <Net key={x} x1={x} y1={Math.abs(x) > 40 ? 92 : 86} x2={x} y2={254} mau={SANG} day={6} />
      ))}
      <Duong d="M-18 68L0 104L18 68Z" mau={vai.da} />
      <Net x1={0} y1={104} x2={0} y2={236} mau={BONG} day={4} />
      <HaiBen>
        <Duong d="M17 66L0 104L25 112L37 78Z" mau={vai.vien} />
        <NepBen />
      </HaiBen>
      <Hop x={24} y={136} w={29} h={31} mau={vai.vien} r={4} />
      {[124, 153, 182, 211].map((y) => <Oval key={y} x={0} y={y} rx={4.5} ry={4.5} mau={vai.nhan} />)}
    </>
  );
}

function Blouse({vai}: {vai: Vai}) {
  return (
    <>
      <Duong d="M-28 76L0 86L27 74L12 200H-11Z" mau={vai.ao} />
      <Duong d="M-18 68L0 106L18 68Z" mau={vai.da} />
      <Net x1={1} y1={200} x2={1} y2={238} mau={BONG} day={4} />
      <HaiBen>
        <Duong d="M18 66L46 82L38 102L49 112L12 198L15 120Z" mau={BLOUSE_VIEN} />
        <Hop x={23} y={204} w={33} h={35} mau={BLOUSE_VIEN} r={4} />
        <Net x1={25} y1={206} x2={54} y2={206} mau={BONG} day={4} />
        <NepBen />
      </HaiBen>
      {/* Ống nghe vắt qua cổ, mặt nghe thả bên phải ngực. */}
      <Duong d="M-24 76Q-34 128 -4 142Q22 128 23 76M-4 142Q-6 172 16 172" mau="#2B3350" day={6} />
      <Oval x={23} y={172} rx={12} ry={12} mau="#2B3350" />
      <Oval x={23} y={172} rx={7} ry={7} mau="#C9D3DA" />
      <Hop x={-54} y={138} w={22} h={13} mau={vai.nhan} r={3} />
    </>
  );
}

// Áo thun trơn, bên ngoài là tạp dề màu nhan: yếm che ngực, thân tạp dề tới gấu, dây vòng cổ và một túi giữa.
function TapDe({vai}: {vai: Vai}) {
  return (
    <>
      <Duong d="M-20 69Q0 98 20 69Z" mau={vai.da} />
      <Duong d="M-20 71Q0 98 20 71" mau={vai.vien} day={7} />
      <Duong d="M-24 112L-15 72M24 112L15 72" mau={vai.nhan} day={7} />
      <Duong d="M-27 108H27L33 156L52 166L56 259H-56L-52 166L-33 156Z" mau={vai.nhan} />
      <Duong d="M-52 166L-33 156H33L52 166L52 176H-52Z" mau={BONG} />
      <Hop x={-22} y={194} w={44} h={36} mau={BONG} r={6} />
      <HaiBen><NepBen /></HaiBen>
    </>
  );
}

const KIEU = {vest: Vest, aoThun: AoThun, doNgu: DoNgu, blouse: Blouse, soMi: SoMi, tapDe: TapDe};

export function Ao({vai, kieuAo}: {vai: Vai; kieuAo: KieuAo}) {
  const Kieu = KIEU[kieuAo];
  return (
    <>
      <Hop x={-17} y={38} w={35} h={61} mau={vai.da} r={8} />
      <Duong d="M-17 49L18 50V71L-17 62Z" mau={BONG} />
      <Duong d={aoCocTay(kieuAo) ? THAN_AO_THUN : THAN} mau={mauAo(vai, kieuAo)} />
      <Kieu vai={vai} />
    </>
  );
}
