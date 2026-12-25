// Các loại đồng hồ: báo thức, treo tường, cát.
import {useId} from 'react';
import {Chu} from '../chu';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {clamp, TAU} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

const VIEN = '#372F3F';

// Mặt số tròn bán kính r, gốc ở tâm. gio: 0 đến 24, có phần lẻ (7,5 là 7 giờ 30).
function MatSo({r, gio}: {r: number; gio: number}) {
  const day = r * 0.09;
  return (
    <>
      <Oval x={0} y={0} rx={r} ry={r} mau="#EDE5D1" />
      <Oval x={0} y={r * 0.03} rx={r * 0.96} ry={r * 0.96} mau="#FFFDF6" />
      {Array.from({length: 12}, (_, i) => {
        const goc = (i * TAU) / 12;
        const [cx, cy] = [Math.sin(goc), -Math.cos(goc)];
        const trong = i % 3 ? 0.8 : 0.7;
        return (
          <Net key={i} x1={r * trong * cx} y1={r * trong * cy} x2={r * 0.84 * cx} y2={r * 0.84 * cy}
            mau={i % 3 ? '#B9B2A6' : VIEN} day={i % 3 ? day * 0.6 : day} />
        );
      })}
      <Nhom x={0} y={0} xoay={(gio / 12) * TAU}><Net x1={0} y1={0} x2={0} y2={-r * 0.44} mau={MAU.muc} day={day * 1.35} /></Nhom>
      <Nhom x={0} y={0} xoay={(gio % 1) * TAU}><Net x1={0} y1={0} x2={0} y2={-r * 0.66} mau={MAU.muc} day={day} /></Nhom>
      <Oval x={0} y={0} rx={r * 0.11} ry={r * 0.11} mau={MAU.doTuoi} />
    </>
  );
}

// Gốc: giữa chân đồng hồ, trên mặt đặt. Cao 208, có tay chân thì cao 262.
// rung: 0 đến 1, độ rung chuông. tayChan: mọc tay chân, hai tay đẩy sang phải.
export const DongHoBaoThuc: React.FC<DoProps & {gio?: number; rung?: number; tayChan?: boolean}> = ({
  x, y, s, xoay, t = 0, gio = 7, rung: rungVao = 0, tayChan = false,
}) => {
  const rung = clamp(rungVao);
  const lac = 0.07 * rung * Math.sin(t * 55);
  const tam = tayChan ? -146 : -92;
  const buoc = 9 * Math.sin(t * 9);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={0} y={2} rx={78} ry={9} mau={BONG} />
      {tayChan ? [-1, 1].map((ben) => (
        <Nhom key={ben} x={ben * 32} y={0}>
          <Net x1={0} y1={-90} x2={ben * buoc} y2={-14} mau={MAU.muc} day={13} />
          <Duong d={`M${ben * buoc - 14} 0V-10Q${ben * buoc - 12} -22 ${ben * buoc + 4} -20Q${ben * buoc + 30} -18 ${ben * buoc + 32} 0Z`} mau={MAU.doTuoi} />
        </Nhom>
      )) : null}
      <Nhom x={0} y={tam} xoay={lac}>
        {tayChan ? null : [-1, 1].map((ben) => <Net key={ben} x1={ben * 44} y1={56} x2={ben * 58} y2={84} mau={VIEN} day={15} />)}
        {[-1, 1].map((ben) => (
          <Nhom key={ben} x={ben * 52} y={-72} xoay={ben * 0.62}>
            <Net x1={0} y1={0} x2={0} y2={20} mau={VIEN} day={10} />
            <Duong d="M-36 4Q-34 -32 0 -32Q34 -32 36 4Z" mau={MAU.vang} />
            <Duong d="M8 4Q14 -16 6 -32Q34 -30 36 4Z" mau="#E79D21" />
          </Nhom>
        ))}
        <Net x1={0} y1={-70} x2={0} y2={-102} mau={VIEN} day={9} />
        <Hop x={-19} y={-114} w={38} h={19} mau={VIEN} r={8} />
        <Oval x={0} y={0} rx={82} ry={82} mau={MAU.doTuoi} />
        <Duong d="M30 -76.3A82 82 0 0 1 -44 69.2A92 92 0 0 0 30 -76.3Z" mau={BONG} />
        <MatSo r={63} gio={gio} />
        <Duong d="M-70 -20Q-64 -44 -46 -58" mau={SANG} day={8} />
        {tayChan ? [[-22, 14], [14, 44]].map(([dy, y1]) => (
          <Nhom key={dy} x={0} y={0}>
            <Net x1={y1 === 44 ? 66 : 74} y1={y1!} x2={132} y2={dy!} mau={MAU.muc} day={13} />
            <Oval x={138} y={dy!} rx={18} ry={18} mau={MAU.kem} />
          </Nhom>
        )) : null}
      </Nhom>
      {/* Vạch rung hai bên chuông. */}
      {rung > 0.05 ? [-1, 1].map((ben) => (
        <Nhom key={ben} x={ben * 108} y={tam - 92} latX={ben === -1} s={0.7 + 0.3 * rung}>
          <Duong d="M-4 -22Q16 -8 14 16 M16 -36Q42 -14 38 22" mau={MAU.muc} day={8} />
        </Nhom>
      )) : null}
    </Nhom>
  );
};

// Gốc: tâm mặt đồng hồ. Đường kính 264. gio: 0 đến 24, có phần lẻ.
export const DongHoTreo: React.FC<DoProps & {gio?: number}> = ({x, y, s, xoay, gio = 0}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={5} y={11} rx={132} ry={132} mau={BONG} />
    <Oval x={0} y={0} rx={132} ry={132} mau={VIEN} />
    <Oval x={0} y={0} rx={118} ry={118} mau="#525978" />
    <MatSo r={108} gio={gio} />
    <Duong d="M-58 74L18 -88H58L-24 92Z" mau={SANG} />
  </Nhom>
);

const BAU_TREN = 'M-62 -276H62Q66 -200 10 -150H-10Q-66 -200 -62 -276Z';
const BAU_DUOI = 'M-10 -150H10Q66 -100 62 -24H-62Q-66 -100 -10 -150Z';

// Gốc: giữa đáy, trên mặt đặt. Cao 300, rộng 172. day: 0 đến 1, phần cát đã rơi xuống bầu dưới.
export const DongHoCat: React.FC<DoProps & {day?: number}> = ({x, y, s, xoay, t = 0, day = 0.5}) => {
  const id = useId();
  const d = clamp(day);
  const mucTren = -258 + 108 * d;
  const mucDuoi = -24 - 100 * d;
  const go = 24 * Math.min(1, d * 5);   // chỏm cát nhô lên giữa
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <clipPath id={`${id}t`}><path d={BAU_TREN} /></clipPath>
      <clipPath id={`${id}d`}><path d={BAU_DUOI} /></clipPath>
      <Oval x={0} y={2} rx={96} ry={10} mau={BONG} />
      {[-1, 1].map((ben) => <Hop key={ben} x={ben * 72 - 7} y={-286} w={14} h={272} mau={ben < 0 ? '#BF8862' : '#8A5A3C'} />)}
      <Duong d={BAU_TREN} mau="#E4F3F5" />
      <Duong d={BAU_DUOI} mau="#E4F3F5" />
      {/* Vệt trắng đặc cho phần kính trống; cát che lên rồi phủ thêm SANG. */}
      <Duong d="M-46 -258Q-46 -214 -26 -190 M-46 -44Q-46 -72 -36 -92" mau={MAU.trang} day={8} />
      <g clipPath={`url(#${id}t)`}>
        {d < 1 ? <Duong d={`M-80 ${mucTren}Q0 ${mucTren + 16} 80 ${mucTren}V-140H-80Z`} mau={MAU.vang} /> : null}
        <Hop x={26} y={-280} w={50} h={140} mau={BONG} />
      </g>
      <g clipPath={`url(#${id}d)`}>
        {d > 0 && d < 1 ? <Hop x={-3 + 0.8 * Math.sin(t * 20)} y={-152} w={6} h={130} mau={MAU.vang} /> : null}
        {d > 0 ? <Duong d={`M-80 ${mucDuoi + go * 0.5}Q-20 ${mucDuoi - go * 0.2} 0 ${mucDuoi - go}Q20 ${mucDuoi - go * 0.2} 80 ${mucDuoi + go * 0.5}V-10H-80Z`} mau={MAU.vang} /> : null}
        <Hop x={26} y={-150} w={50} h={140} mau={BONG} />
      </g>
      <Duong d="M-46 -258Q-46 -214 -26 -190 M-46 -44Q-46 -72 -36 -92" mau={SANG} day={8} />
      {[-300, -26].map((dinh) => (
        <Nhom key={dinh} x={0} y={dinh}>
          <Hop x={-86} y={0} w={172} h={26} mau={MAU.go} r={8} />
          <Hop x={-86} y={0} w={172} h={10} mau="#BF8862" r={5} />
        </Nhom>
      ))}
    </Nhom>
  );
};

// Gốc: tâm mặt đồng hồ. Đường kính 320, núm bấm nhô tới y = -222.
// gio: số giờ đã trôi, hiện phần nguyên thành chữ ("17 GIỜ"); kim và cung đỏ quay một vòng mỗi 24 giờ. bam: 0 đến 1, núm đang bị ấn.
// donVi: chữ dưới con số, mặc định "GIỜ".
export const DongHoBamGio: React.FC<DoProps & {gio?: number; bam?: number; donVi?: string}> = ({x, y, s, xoay, gio = 0, bam = 0, donVi = 'GIỜ'}) => {
  const gioDuong = Math.max(0, gio);
  const du = gioDuong % 24;
  const goc = ((gioDuong > 0 && du === 0 ? 24 : du) / 24) * TAU;   // tròn ngày thì cung đầy vòng
  const [cx, cy] = [122 * Math.sin(goc), -122 * Math.cos(goc)];
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Oval x={5} y={11} rx={160} ry={160} mau={BONG} />
      <Hop x={-15} y={-196} w={30} h={50} mau={MAU.thep} />
      <Hop x={-36} y={-222 + 16 * clamp(bam)} w={72} h={34} mau={MAU.doTuoi} r={10} />
      <Nhom x={0} y={0} xoay={0.72}>
        <Hop x={-10} y={-180} w={20} h={34} mau={MAU.thep} />
        <Hop x={-20} y={-194} w={40} h={24} mau={MAU.thep} r={7} />
      </Nhom>
      <Oval x={0} y={0} rx={160} ry={160} mau={VIEN} />
      <Oval x={0} y={0} rx={146} ry={146} mau="#FFFDF6" />
      <Oval x={0} y={0} rx={133} ry={133} mau="#E6E5DE" />
      {goc >= TAU ? <Oval x={0} y={0} rx={133} ry={133} mau={MAU.doTuoi} />
        : goc > 0 ? <Duong d={`M0 0V-133A133 133 0 ${goc > Math.PI ? 1 : 0} 1 ${133 * Math.sin(goc)} ${-133 * Math.cos(goc)}Z`} mau={MAU.doTuoi} /> : null}
      <Oval x={0} y={0} rx={111} ry={111} mau="#FFFDF6" />
      <Oval x={cx} y={cy} rx={18} ry={18} mau={MAU.muc} />
      <Chu chu={String(Math.floor(gioDuong))} x={0} y={-20} co={104} net={900} mau={MAU.muc} can="middle" rongToiDa={176} giua />
      <Chu chu={donVi} x={0} y={56} co={46} net={900} mau={MAU.do} can="middle" giua />
    </Nhom>
  );
};
