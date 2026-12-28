// Đầu và nét mặt, chuyển từ face() trong tham-khao/explainer-video/demo/index.html.
import {Fragment} from 'react';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {chopMat, moMieng} from '../dong';
import {MAU, SANG} from '../mau';
import type {May} from './kieu';
import type {Vai} from './vai';

// Phần tóc xõa sau lưng: Nguoi vẽ trước thân áo.
export function TocSau({vai}: {vai: Vai}) {
  if (vai.kieuToc !== 'dai') return null;
  return <Duong d="M-50 -20Q-66 40 -68 118Q-40 138 0 132Q44 138 68 116Q66 40 50 -20Z" mau={vai.toc} />;
}

// Phần tóc nằm sau hộp sọ, thò ra quanh viền đầu.
function TocNen({vai}: {vai: Vai}) {
  const nen = <Hop x={-55} y={-52} w={107} h={75} mau={vai.toc} r={29} />;
  switch (vai.kieuToc) {
    case 'tocBac':
      return <Duong d="M-48 -26Q-48 -68 6 -67Q56 -66 54 -18Z" mau={vai.da} />;   // đỉnh đầu hói tròn
    case 'buiBac':   // búi thấp sau gáy
      return (
        <>
          <Oval x={-56} y={14} rx={26} ry={24} mau={vai.toc} />
          <Duong d="M-72 8Q-66 -4 -54 -6" mau={SANG} day={4} />
          {nen}
        </>
      );
    case 'bui':
      return (
        <>
          <Oval x={-24} y={-78} rx={31} ry={27} mau={vai.toc} />
          <Duong d="M-40 -84Q-32 -98 -14 -96" mau={SANG} day={5} />
          {nen}
        </>
      );
    case 'duoiNgua':
      return (
        <>
          <Duong d="M-44 -46Q-88 -66 -106 -24Q-116 14 -98 66Q-92 78 -84 64Q-68 26 -44 -6Z" mau={vai.toc} />
          <Duong d="M-86 -34Q-98 -10 -94 24" mau={SANG} day={5} />
          {nen}
        </>
      );
    default:
      return nen;
  }
}

// Phần tóc phủ trước trán.
function TocTruoc({vai}: {vai: Vai}) {
  switch (vai.kieuToc) {
    case 'reNgoi':
      return (
        <>
          <Duong d="M-46 5Q-56 -12 -53 -34Q-55 -50 -33 -56Q-34 -64 -18 -65Q-15 -60 0 -59Q34 -64 50 -51Q62 -42 55 -22Q41 -25 34 -41Q8 -22 -29 -29Q-37 -18 -38 4Z" mau={vai.toc} />
          <Duong d="M-38 -43Q-12 -41 16 -51" mau={SANG} day={5} />
        </>
      );
    case 'maiNgang':
      return (
        <>
          <Duong d="M-46 5Q-57 -14 -54 -36Q-48 -65 2 -66Q51 -66 57 -38Q59 -28 54 -17L47 -31L33 -27L24 -33L10 -27L0 -33L-14 -27L-24 -32L-34 -27Q-38 -14 -38 4Z" mau={vai.toc} />
          <Duong d="M-38 -47Q-14 -58 14 -57" mau={SANG} day={5} />
        </>
      );
    case 'dung':
      return (
        <>
          <Duong d="M-50 -30L-72 -56L-46 -54L-48 -82L-22 -64L-8 -92L10 -66L32 -88L34 -60L64 -70L52 -30Q0 -56 -50 -30Z" mau={vai.toc} />
          <TocTruoc vai={{...vai, kieuToc: 'reNgoi'}} />
        </>
      );
    case 'vuot':
      return (
        <>
          <Duong d="M-46 4Q-66 -22 -55 -48Q-38 -80 10 -77Q54 -75 58 -40L55 -23Q46 -42 14 -44Q-22 -45 -34 -20L-38 4Z" mau={vai.toc} />
          <Duong d="M-42 -40Q-24 -64 14 -63 M-22 -51Q-4 -56 22 -54" mau={SANG} day={5} />
        </>
      );
    case 'hoaRam':
      return (
        <>
          <Duong d="M-46 4Q-60 -18 -54 -42Q-44 -66 0 -66Q48 -70 58 -44L55 -20L46 -33Q10 -38 -22 -33Q-34 -28 -37 4Z" mau={vai.toc} />
          <Duong d="M-47 5Q-62 -14 -54 -36Q-46 -42 -38 -31Q-40 -14 -38 4ZM47 -34Q58 -38 57 -25L55 -14Z" mau="#C4C0BA" />
          <Duong d="M-34 -52Q-12 -58 8 -56 M18 -55L36 -53" mau="#C4C0BA" day={5} />
        </>
      );
    case 'xoanNgan':
      return (
        <>
          <Duong d="M-46 4L-54 -34Q-40 -62 4 -62Q48 -62 55 -24L-30 -28L-37 4Z" mau={vai.toc} />
          {[[-51, -18, 11], [-52, -37, 14], [-39, -55, 16], [-18, -66, 17], [6, -69, 17], [29, -63, 16], [46, -48, 15], [51, -31, 11],
            [-26, -31, 11], [-8, -32, 11], [10, -33, 11], [28, -33, 11]].map(([x, y, r]) => (
            <Oval key={`${x} ${y}`} x={x} y={y} rx={r} ry={r} mau={vai.toc} />
          ))}
          <Duong d="M-45 -53Q-41 -62 -33 -62 M-22 -72Q-15 -76 -8 -72 M7 -75Q14 -78 20 -72" mau={SANG} day={5} />
        </>
      );
    case 'dai':
      return (
        <>
          <Duong d="M-46 62Q-72 50 -67 -14Q-58 -68 -4 -69Q58 -72 66 -14Q70 40 58 62Q48 40 51 -4Q34 -14 20 -44Q2 -26 -36 -21Q-46 14 -46 62Z" mau={vai.toc} />
          <Duong d="M-50 -22Q-42 -48 -10 -56" mau={SANG} day={5} />
        </>
      );
    case 'bui':
    case 'buiBac':
      return (
        <>
          <Duong d="M-50 5Q-68 -48 -24 -61Q42 -80 60 -22Q36 -20 14 -42Q-6 -22 -38 -18L-42 4Z" mau={vai.toc} />
          <Duong d="M-38 -39Q-20 -54 4 -55" mau={SANG} day={5} />
        </>
      );
    case 'duoiNgua':
      return (
        <>
          <Duong d="M-50 5Q-66 -46 -26 -60Q44 -82 60 -18Q50 -20 44 -33Q8 -20 -26 -34Q-38 -22 -41 4Z" mau={vai.toc} />
          <Duong d="M-36 -46Q-10 -60 20 -57" mau={SANG} day={5} />
          <Hop x={-65} y={-46} w={15} h={29} mau={vai.nhan} r={7} />
        </>
      );
    case 'tocBac':
      return (
        <>
          <Duong d="M-44 4Q-62 10 -68 -4Q-78 -18 -66 -28Q-66 -44 -50 -42Q-38 -40 -39 -24Q-34 -10 -38 3Z" mau={vai.toc} />
          <Duong d="M51 -36Q66 -34 63 -20Q68 -8 56 0Q50 -16 51 -36Z" mau={vai.toc} />
          <Duong d="M-14 -64Q-8 -80 12 -76 M0 -65Q10 -75 26 -69" mau={vai.toc} day={5} />
          <Duong d="M-20 -36Q4 -41 32 -36" mau={vai.ma} day={2.6} />
        </>
      );
  }
}

function MatKinh({den}: {den: boolean}) {
  return (
    <>
      {[-10, 35].map((x) => (
        <Fragment key={x}>
          <rect x={x - 19} y={-7} width={37} height={24} rx={8} fill={den ? '#171922' : '#C9DCF426'}
            stroke="#201D29" strokeWidth={4} />
          {den && <Duong d={`M${x - 8} 12l11 -14m-2 14l9 -12`} mau="#667386" day={3} />}
        </Fragment>
      ))}
      <Net x1={8} y1={1} x2={16} y2={1} mau={MAU.muc} day={4} />
      <Net x1={-29} y1={-1} x2={-44} y2={-3} mau={MAU.muc} day={4} />
    </>
  );
}

// noi: đang nói thì luôn vẽ miệng mở, khép dần về một khe mỏng, để miệng không nhảy qua lại giữa nét cong và hình mở.
function Mieng({mo, noi, cuoi, buon}: {mo: number; noi: boolean; cuoi: boolean; buon: boolean}) {
  if (noi || cuoi) {
    return (
      <g transform={`translate(13 34) scale(${noi && !cuoi ? 0.8 + 0.2 * mo : 1} ${noi ? Math.max(cuoi ? 0.6 : 0.16, 0.16 + 0.95 * mo) : 0.6})`}>
        <Duong d="M-16 -5H16Q15 11 0 11Q-13 10 -16 -5Z" mau="#541F32" />
        <Duong d="M-14 -5H14L12 1H-11Z" mau={MAU.trang} />
        {mo > 0.4 && <Oval x={1} y={7} rx={7} ry={3} mau="#F5756F" />}
      </g>
    );
  }
  return <Duong d={buon ? 'M3 36Q14 28 25 35' : 'M2 32Q13 40 25 30'} mau="#6B302B" day={3} />;
}

const LONG_MAY: Record<May, number> = {thuong: 0, lo: 1, gian: -0.93};

export function Mat({vai, t, nhin, quay, ngaDau, noi, mo: moKhai, cuoi, may}: {
  vai: Vai; t: number; nhin: -1 | 1; quay: number; ngaDau: number; noi: boolean; mo?: number; cuoi: boolean; may: May;
}) {
  const mo = noi ? moKhai ?? moMieng(t, vai.pha) : 0;
  const mayLech = LONG_MAY[may];
  const mauMay = vai.kieuToc === 'tocBac' || vai.kieuToc === 'buiBac' ? '#A39C92' : vai.toc;   // mày bạc cùng màu tóc thì chìm vào da
  const mat = 4.6 * chopMat(t, vai.pha);
  return (
    <Nhom x={0} y={1 + 1.8 * Math.sin(t * 3 + vai.pha)}
      xoay={ngaDau + 0.018 * Math.sin(t * 3 + vai.pha) + mo * 0.02}>
      <g transform={`scale(${nhin * (vai.nu ? 0.87 : 0.82)} 1)`}>
        <TocNen vai={vai} />
        <Oval x={51} y={8} rx={12} ry={14} mau={vai.da} />
        <Duong d="M-49 -30Q-46 -55 7 -53Q54 -55 54 -21V20Q52 43 28 56Q10 66 -7 57L-36 35Q-49 29 -49 7Z" mau={vai.da} />
        <Duong d="M-49 -16H-33L-32 9Q-30 41 10 61Q-3 62 -34 38Q-47 30 -49 19Z" mau="#58212921" />
        <Oval x={-48} y={9} rx={13} ry={15} mau={vai.da} />
        <Oval x={-48} y={10} rx={6} ry={8} mau={vai.ma} />
        <TocTruoc vai={vai} />
        {/* Chòm râu cằm dính vào hàm nên không trượt theo quay; chỉ ria mép trượt. */}
        {vai.phuKien === 'rau' && <Duong d="M-9 48Q6 54 23 46L19 63L8 69L-4 63Z" mau={vai.toc} />}
        {vai.phuKien === 'khuyenTai' && (
          <>
            <Oval x={-48} y={27} rx={6} ry={8} mau={vai.nhan} />
            <Oval x={55} y={26} rx={5} ry={7} mau={vai.nhan} />
          </>
        )}
        {/* Mắt, mũi, miệng trượt ngang qua mặt khi quay đầu. */}
        <g transform={`translate(${11 * (quay - 1)} 0)`}>
          {[-9, 34].map((x) => {
            const ben = x < 0 ? -1 : 1;
            const nhac = mayLech * ben * 6;   // lông mày đứng yên theo nét mặt, chỉ nhướn nhẹ khi mở miệng
            return (
              <Fragment key={x}>
                <Duong d={`M${x - 11} ${-10 - nhac}Q${x} ${-14 - 2 * mo} ${x + 9} ${-10 + nhac}`} mau={mauMay} day={4.4} />
                <Oval x={x + quay * 1.8} y={3} rx={4} ry={mat} mau={MAU.muc} />
                {vai.nu && <Net x1={x + ben * 2} y1={2} x2={x + ben * 7} y2={-1} mau={MAU.muc} day={2.5} />}
              </Fragment>
            );
          })}
          <Duong d={`M13 3l${7 * quay} 12l${-8 * quay} 1`} mau={vai.ma} day={2.6} />
          {(vai.phuKien === 'kinh' || vai.phuKien === 'kinhDen') && <MatKinh den={vai.phuKien === 'kinhDen'} />}
          <Mieng mo={mo} noi={noi} cuoi={cuoi} buon={mayLech !== 0} />
          {vai.phuKien === 'rau' && <Duong d="M-7 29Q-4 20 12 22Q26 19 33 29Z" mau={vai.toc} />}
        </g>
      </g>
    </Nhom>
  );
}
