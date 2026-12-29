// Gói pho: biển báo, xe hơi, đèn giao thông.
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

// Tên bóng, màu khi sáng, màu khi tắt, tâm theo chiều dọc.
const DEN = [['do', '#ED3450', '#6E2433', -340], ['vang', MAU.vang, '#7A6630', -250], ['xanh', MAU.ngoc, '#1F6E66', -160]] as const;

// Gốc: chân cột, trên mặt đất. Cao 480, hộp đèn rộng 116. den: bóng đang sáng ('do', 'vang' hoặc 'xanh'); hai bóng kia tối.
export const DenGiaoThong: React.FC<DoProps & {den?: 'do' | 'vang' | 'xanh'}> = ({x, y, s, xoay, den = 'do'}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={0} y={2} rx={62} ry={10} mau={BONG} />
    <Hop x={-34} y={-18} w={68} h={18} mau={COT} r={6} />
    <Hop x={-9} y={-130} w={18} h={120} mau={COT} />
    <Hop x={-58} y={-400} w={116} h={300} mau={MAU.thanToi} r={22} />
    <Hop x={18} y={-400} w={40} h={300} mau={BONG} r={22} />
    <Hop x={-40} y={-430} w={80} h={36} mau={MAU.thanToi} r={10} />
    {DEN.map(([ten, sang, tat, cy]) => (
      <Fragment key={ten}>
        {ten === den ? <Oval x={0} y={cy} rx={52} ry={52} mau={SANG} /> : null}
        <Oval x={0} y={cy} rx={36} ry={36} mau={ten === den ? sang : tat} />
        {ten === den ? <Oval x={-12} y={cy - 12} rx={10} ry={10} mau={SANG} /> : null}
      </Fragment>
    ))}
  </Nhom>
);

// Gốc: tâm tờ báo. Tờ báo giấy mở một mặt: rộng 420, cao 560.
// chu: dòng tên báo ở đầu trang, tự thu cỡ; bỏ trống thì là một dải xám. Thân bài là các vạch, không có chữ.
export const ToBao: React.FC<DoProps & {chu?: string}> = ({x, y, s, xoay, chu = ''}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Hop x={-202} y={-270} w={420} h={560} mau={BONG} r={6} />
    <Hop x={-210} y={-280} w={420} h={560} mau={MAU.da} r={6} />
    {chu ? <Chu chu={chu} x={0} y={-226} co={58} net={900} mau={MAU.muc} can="middle" rongToiDa={360} giua /> : <Hop x={-150} y={-248} w={300} h={44} mau={MAU.thanToi} r={6} />}
    <Hop x={-186} y={-184} w={372} h={6} mau={MAU.muc} />
    <Hop x={-186} y={-158} w={372} h={34} mau={MAU.thanToi} r={4} />
    <Hop x={-186} y={-104} w={176} h={150} mau={MAU.xanhReu} r={4} />
    <Duong d="M-186 46L-130 -30L-80 20L-50 -10L-10 46Z" mau={SANG} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Hop key={`a${i}`} x={14} y={-100 + i * 22} w={i === 6 ? 110 : 172} h={8} mau="#B9B7AC" r={4} />)}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Hop key={`b${i}`} x={-186} y={70 + i * 24} w={i === 7 ? 96 : 176} h={8} mau="#B9B7AC" r={4} />)}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Hop key={`c${i}`} x={14} y={70 + i * 24} w={i === 7 ? 130 : 172} h={8} mau="#B9B7AC" r={4} />)}
  </Nhom>
);
