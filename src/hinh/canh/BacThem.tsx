// Bậc thềm tòa nhà cột đá, chuyển từ facade() (nhánh ngang), column() và cloud()
// trong tham-khao/explainer-video/demo/index.html.
import {Fragment} from 'react';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {DU} from '../khung-hinh';
import {BONG, MAU} from '../mau';

const W = 1920;
const H = 1080;
const DAY = H + DU;         // mép dưới của phần vẽ dư
const RONG = W + 2 * DU;
const MAI = -46;            // mép dưới của mái, nằm trên mép khung
const GIUA = W * 0.54;      // trục cửa chính
const KHUNG_CUA = '#515267';

// Mẫu chỉ dùng mây ở cảnh chợ; bậc thềm nhánh ngang bị tường che kín trời.
export function DamMay({x, y, s}: {x: number; y: number; s: number}) {
  return (
    <Nhom x={x} y={y} s={s}>
      <Duong d="M-148 0Q-147 -39 -97 -35Q-79 -94 -18 -72Q41 -146 95 -49Q154 -49 155 0Z" mau={MAU.trang} />
    </Nhom>
  );
}

function Cot({x, y, h, w, da, ben, ranh}: {
  x: number; y: number; h: number; w: number; da: string; ben: string; ranh: string;
}) {
  return (
    <>
      <Hop x={x - w / 2} y={y} w={w} h={h} mau={da} />
      <Hop x={x + w * 0.23} y={y} w={w * 0.27} h={h} mau={ben} />
      {[-1, 0, 1].map((i) => (
        <Hop key={i} x={x + i * w * 0.2 - w * 0.14} y={y + 25} w={w * 0.08} h={h - 50} mau={ranh} r={6} />
      ))}
      {[y, y + h - 34].map((dau) => (
        <Fragment key={dau}>
          <Hop x={x - w * 0.64} y={dau} w={w * 1.28} h={34} mau={da} r={5} />
          <Hop x={x - w * 0.64} y={dau + 26} w={w * 1.28} h={8} mau={ben} />
        </Fragment>
      ))}
    </>
  );
}

function CuaSo({k, nen}: {k: number; nen: number}) {
  const x = GIUA + 276 * k;
  const y = nen - 427;
  const vien = Math.abs(k) === 1 ? '#EAE9E3' : MAU.trang;
  return (
    <>
      <Oval x={x} y={y} rx={103} ry={68} mau={vien} />
      <Hop x={x - 99} y={y} w={198} h={339} mau={vien} />
      <Hop x={x - 80} y={y + 13} w={160} h={302} mau="#83B7CE" />
      <Duong d={`M${x + 11} ${y + 13}h69v302H${x - 54}Z`} mau="#689EBE" />
      <Hop x={x - 7} y={y} w={14} h={338} mau={vien} />
      <Hop x={x - 86} y={y + 155} w={172} h={13} mau={vien} />
      <Hop x={x - 107} y={y} w={214} h={15} mau="#E1DED6" />
      <Hop x={x - 109} y={y + 327} w={218} h={21} mau={vien} />
      <Hop x={x - 92} y={y + 348} w={184} h={17} mau="#413C4812" />
    </>
  );
}

function CuaChinh({nen}: {nen: number}) {
  return (
    <>
      <Hop x={GIUA - 112} y={nen - 351} w={224} h={351} mau={MAU.trang} />
      <Hop x={GIUA - 97} y={nen - 335} w={194} h={335} mau="#674536" />
      <Hop x={GIUA - 5} y={nen - 335} w={10} h={335} mau="#493527" />
      {[-1, 1].map((ben) => (
        <Fragment key={ben}>
          <Hop x={GIUA + ben * 28 - 5} y={nen - 157} w={10} h={59} mau={MAU.vang} r={4} />
          {[0, 1].map((i) => (
            <Cot key={i} x={GIUA + ben * (183 + 344 * i)} y={MAI + 9} h={nen - MAI} w={119}
              da={MAU.trang} ben="#E6E5DE" ranh="#FAF8F2" />
          ))}
        </Fragment>
      ))}
    </>
  );
}

// Mái tam giác nằm ngoài khung ngang; chỉ đèn treo thò xuống trong hình.
function Mai() {
  return (
    <>
      <Hop x={-DU} y={MAI - 49} w={RONG} h={58} mau="#E5E3DA" />
      <Hop x={-DU} y={MAI - 58} w={RONG} h={20} mau={MAU.trang} />
      <Hop x={-DU} y={MAI + 8} w={RONG} h={14} mau={BONG} />
      <Nhom x={GIUA} y={MAI - 57}>
        <Duong d="M-810 0L0 -263L810 0Z" mau={MAU.trang} />
        <Duong d="M-657 -19L0 -229L657 -19Z" mau="#E5E3DA" />
        <Oval x={0} y={-103} rx={64} ry={64} mau="#D6CEB9" />
        <Oval x={0} y={-103} rx={51} ry={51} mau={MAU.da} />
        <Net x1={0} y1={27} x2={0} y2={151} mau={KHUNG_CUA} day={9} />
        <Hop x={-38} y={144} w={76} h={108} mau={KHUNG_CUA} r={3} />
        <Hop x={-28} y={154} w={56} h={86} mau="#DFEDF2" />
        <Net x1={0} y1={148} x2={0} y2={248} mau={KHUNG_CUA} day={7} />
      </Nhom>
    </>
  );
}

function BuiCay({nen}: {nen: number}) {
  // Bắt đầu từ -2 để hai bụi đầu lấp phần vẽ dư bên trái.
  return Array.from({length: 18}, (_, k) => {
    const i = k - 2;
    const x = i * 140;
    if (Math.abs(GIUA - x) < 586) return null;   // chừa chỗ cho bậc thềm
    return (
      <Fragment key={i}>
        <Oval x={x} y={nen - 27} rx={108} ry={98 + 33 * Math.cos(i)} mau="#519748" />
        <Oval x={x - 29} y={nen - 55} rx={64} ry={51 + 31 * Math.cos(i)} mau="#68AB49" />
      </Fragment>
    );
  });
}

// Mép dải cỏ gần: đường thẳng của mẫu qua (-40, 988) và (1980, 939), kéo dài sang hai bên.
const docCo = (x: number) => H - 92 - ((x + 40) * 49) / 2020;

// matCo: tung độ mặt cỏ, cũng là chỗ bậc thềm cuối chạm đất.
export const BacThem: React.FC<{matCo?: number}> = ({matCo = 791}) => {
  const nen = matCo - 85;
  return (
    <>
      <Hop x={-DU} y={-DU} w={RONG} h={H + 2 * DU} mau={MAU.troi} />
      <Hop x={-DU} y={MAI} w={RONG} h={nen - MAI} mau="#F6F4E9" />
      <Hop x={GIUA - 507} y={MAI} w={1014} h={nen - MAI} mau="#D3D2CD" />
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => <CuaSo key={k} k={k} nen={nen} />)}
      <CuaChinh nen={nen} />
      <Mai />
      <Hop x={-DU} y={nen} w={RONG} h={DAY - nen} mau="#73B453" />
      <BuiCay nen={nen} />
      {[0, 1, 2, 3].map((i) => (
        <Hop key={i} x={GIUA - 416 - 48 * i} y={nen + i * 26} w={832 + 96 * i} h={26} mau={i % 2 ? '#C6C7C2' : '#E3E2DE'} />
      ))}
      <Hop x={-DU} y={matCo + 8} w={RONG} h={DAY - matCo - 8} mau={MAU.co} />
      <Duong d={`M${-DU} ${docCo(-DU)}L${W + DU} ${docCo(W + DU)}V${DAY}H${-DU}Z`} mau="#B7CD60" />
    </>
  );
};
