// Đồ ngoài phố và trên sân khấu: biển báo, biển cấm cầm tay, xe hơi, đèn rọi.
import {Fragment} from 'react';
import {Chu} from '../chu';
import {Duong, Hop, Nhom, Oval} from '../co-so';
import {clamp, TAU} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

const COT = MAU.thep;

// Gốc: chân cột, trên mặt đất. Cao 470, rộng 164, dáng gần bằng một người.
// bongNguoi: 0 đến 1, bóng đổ trên đất (dài khoảng 400 về bên trái) đổi từ hình biển sang hình người đang vẫy tay.
export const BienBao: React.FC<DoProps & {bongNguoi?: number; chu?: string}> = ({x, y, s, xoay, bongNguoi = 0, chu = 'ĐI CHẬM'}) => {
  const k = clamp(bongNguoi);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      {/* Bóng là cả hình ngả xuống đất; mờ ở nhóm để các phần chồng nhau không bị đậm. */}
      <g transform="scale(0.85 0.55) rotate(-115)">
        {k < 1 ? (
          <g opacity={0.14 * (1 - k)}>
            <Hop x={-8} y={-300} w={16} h={300} mau={MAU.muc} />
            <Hop x={-82} y={-320} w={164} h={80} mau={MAU.muc} r={8} />
            <Oval x={0} y={-396} rx={72} ry={72} mau={MAU.muc} />
          </g>
        ) : null}
        {k > 0 ? (
          <g opacity={0.14 * k}>
            <Oval x={0} y={-392} rx={50} ry={62} mau={MAU.muc} />
            <Hop x={-62} y={-342} w={124} h={176} mau={MAU.muc} r={34} />
            <Duong d="M-50 -310L-92 -200 M50 -310L112 -360L122 -440" mau={MAU.muc} day={36} />
            <Duong d="M-30 -180V-8 M30 -180V-8" mau={MAU.muc} day={46} />
          </g>
        ) : null}
      </g>
      <Oval x={0} y={0} rx={34} ry={8} mau={BONG} />
      <Hop x={-9} y={-440} w={18} h={440} mau={COT} r={5} />
      <Hop x={2} y={-440} w={7} h={440} mau={BONG} />
      <Hop x={-20} y={-20} w={40} h={20} mau={COT} r={5} />
      <Oval x={3} y={-391} rx={74} ry={74} mau={BONG} />
      <Oval x={0} y={-396} rx={74} ry={74} mau={MAU.trang} />
      <Oval x={0} y={-396} rx={65} ry={65} mau="#2F6FB5" />
      <Duong d="M0 -444L36 -402H15V-350H-15V-402H-36Z" mau={MAU.trang} />
      <Hop x={-79} y={-306} w={164} h={72} mau={BONG} r={9} />
      <Hop x={-82} y={-312} w={164} h={72} mau={MAU.trang} r={9} />
      <Chu chu={chu} x={0} y={-276} co={34} net={900} mau={MAU.muc} can="middle" rongToiDa={142} giua />
    </Nhom>
  );
};

const batGiac = (r: number) => `M${Array.from({length: 8}, (_, i) => {
  const goc = ((i + 0.5) * TAU) / 8;
  return `${(r * Math.cos(goc)).toFixed(1)} ${(r * Math.sin(goc)).toFixed(1)}`;
}).join('L')}Z`;

// Gốc: chỗ nắm trên cán. Biển rộng 222, tâm biển ở y = -196; cán thò xuống dưới tay 44.
export const BienCam: React.FC<DoProps & {chu1?: string; chu2?: string}> = ({x, y, s, xoay, chu1 = 'CẤM', chu2 = ''}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Hop x={-9} y={-120} w={18} h={164} mau={MAU.go} r={7} />
    <Hop x={1} y={-120} w={8} h={164} mau={BONG} r={4} />
    <Nhom x={0} y={-196}>
      <Nhom x={4} y={7}><Duong d={batGiac(120)} mau={BONG} /></Nhom>
      <Duong d={batGiac(120)} mau={MAU.trang} />
      <Duong d={batGiac(109)} mau="#D62A40" />
      <Duong d="M-100.7 -41.7L-41.7 -100.7H41.7L-100.7 41.7Z" mau={SANG} />
      <Chu chu={chu1} x={0} y={chu2 ? -26 : 4} co={chu2 ? 56 : 72} net={900} mau={MAU.trang} can="middle" rongToiDa={176} giua />
      {chu2 ? <Chu chu={chu2} x={0} y={34} co={56} net={900} mau={MAU.trang} can="middle" rongToiDa={184} giua /> : null}
    </Nhom>
  </Nhom>
);

const BANH = 48;
const DUOI_XE = -312;

// Gốc: giữa hai bánh, trên mặt đường. Dài 630, cao 258, đầu xe quay sang phải.
// quang: quãng xe đã đi (đơn vị hình), chỉ để quay bánh. thuoc: chiều dài thước dây kéo ra sau đuôi xe (đơn vị hình), từ 240 trở lên thì hiện chu (số đo ghi trên thước), nếu có.
export const XeHoi: React.FC<DoProps & {quang?: number; thuoc?: number; chu?: string; mau?: string}> = ({
  x, y, s, xoay, quang = 0, thuoc = 0, chu = '', mau = MAU.doTuoi,
}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    {thuoc > 0 ? (
      <Nhom x={DUOI_XE} y={-66}>
        <Hop x={-thuoc} y={6} w={thuoc + 16} h={48} mau={BONG} />
        <Hop x={-thuoc} y={0} w={thuoc + 16} h={48} mau={MAU.vang} />
        {Array.from({length: Math.floor(thuoc / 30)}, (_, i) => (
          <Hop key={i} x={-(i + 1) * 30} y={0} w={5} h={i % 5 === 4 ? 30 : 17} mau={MAU.nauToi} />
        ))}
        <Hop x={-thuoc - 12} y={-14} w={14} h={76} mau={COT} r={4} />
        {thuoc >= 240 && chu ? (
          <Nhom x={-thuoc / 2} y={24}>
            <Hop x={-86} y={-37} w={172} h={74} mau={MAU.trang} r={12} />
            <Chu chu={chu} x={0} y={0} co={52} net={900} mau={MAU.do} can="middle" rongToiDa={148} giua />
          </Nhom>
        ) : null}
      </Nhom>
    ) : null}
    <Oval x={0} y={0} rx={310} ry={12} mau={BONG} />
    <Duong d="M-196 -140Q-160 -250 -110 -256H50Q92 -254 164 -140Z" mau={mau} />
    <Duong d="M-164 -146Q-138 -228 -104 -232H-30V-146Z M-10 -232H44Q74 -230 128 -146H-10Z" mau="#BFE3EC" />
    <Duong d="M-92 -232H-56L-104 -146H-142Z M14 -232H42L-6 -154V-196Z" mau="#DDF1F5" />
    <Duong d="M-312 -108Q-310 -146 -270 -150H160Q272 -144 300 -112Q314 -94 312 -58Q312 -44 298 -44H-296Q-312 -44 -312 -58Z" mau={mau} />
    <Duong d="M-312 -78H312V-58Q312 -44 298 -44H-296Q-312 -44 -312 -58Z" mau={BONG} />
    <Hop x={-22} y={-150} w={5} h={92} mau={BONG} />
    <Hop x={6} y={-126} w={36} h={10} mau={BONG} r={5} />
    <Duong d="M-264 -134H-190" mau={SANG} day={9} />
    <Duong d="M266 -128Q302 -116 306 -92H272Q258 -110 266 -128Z" mau="#FFF0BC" />
    <Hop x={-312} y={-126} w={22} h={34} mau="#8E2630" r={6} />
    <Hop x={-322} y={-66} w={60} h={20} mau="#B9C9C6" r={8} />
    <Hop x={264} y={-66} w={58} h={20} mau="#B9C9C6" r={8} />
    {[-178, 184].map((bx) => (
      <Fragment key={bx}>
        <Duong d={`M${bx - 62} -44A62 62 0 0 1 ${bx + 62} -44Z`} mau={MAU.thanToi} />
        <Nhom x={bx} y={-BANH} xoay={quang / BANH}>
          <Oval x={0} y={0} rx={BANH} ry={BANH} mau="#23222F" />
          <Oval x={0} y={0} rx={28} ry={28} mau="#D5DBE0" />
          {[0, 1, 2, 3, 4].map((i) => (
            <Oval key={i} x={17 * Math.cos((i * TAU) / 5)} y={17 * Math.sin((i * TAU) / 5)} rx={5} ry={5} mau={COT} />
          ))}
          <Oval x={0} y={0} rx={8} ry={8} mau={COT} />
        </Nhom>
      </Fragment>
    ))}
  </Nhom>
);

// Gốc: tâm vệt sáng trên sàn. cao: từ sàn lên đèn; rong: bề rộng vệt sáng. mo: 0 đến 1, độ mở của luồng sáng.
// Vẽ trước người để người đứng trong luồng sáng. Dùng trên nền tối.
export const DenRoi: React.FC<DoProps & {cao?: number; rong?: number; mo?: number}> = ({
  x, y, s, xoay, cao = 720, rong = 360, mo = 1,
}) => {
  const k = clamp(mo);
  const r = (rong / 2) * k;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      {k > 0 ? (
        <>
          <Duong d={`M-34 ${-cao + 44}H34L${r} 0A${r} ${r * 0.17} 0 0 1 ${-r} 0Z`} mau="#FFE08A52" />
          <Oval x={0} y={0} rx={r} ry={r * 0.17} mau="#FFE9A88C" />
        </>
      ) : null}
      <Hop x={-7} y={-cao - 90} w={14} h={60} mau={MAU.thanToi} />
      <Duong d={`M-30 ${-cao - 40}H30L46 ${-cao + 36}H-46Z`} mau={MAU.thep} />
      <Duong d={`M6 ${-cao - 40}H30L46 ${-cao + 36}H14Z`} mau={BONG} />
      <Hop x={-50} y={-cao + 32} w={100} h={15} mau={k > 0 ? '#FFF0BC' : MAU.thanToi} r={7} />
    </Nhom>
  );
};
