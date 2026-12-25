// Phố: hai cụm nhà hai bên, khoảng trời giữa để trống cho chữ, vỉa hè rồi tới lòng đường.
import {Fragment} from 'react';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {BONG, MAU, SANG} from '../mau';
import {DamMay} from './BacThem';
import {Dai, DAY, DINH, PHAI, TRAI, type CanhProps} from './dai';

const CHAN_NHA = 770;      // chân nhà, cũng là mép trong vỉa hè
const LE = 900;            // mép vỉa hè
const COT_DEN = '#515267';

const BANG = {
  ngay: {troi: MAU.troi, xa: '#83BFC6', nha: ['#F0CD94', '#D98A6A', MAU.da, '#E3B565'], kinh: '#689EBE', toi: '#689EBE',
    vien: MAU.trang, bui: '#519748', buiSang: '#68AB49', via: '#E3E2DE', le: '#C6C7C2', duong: MAU.xanhReu, vach: MAU.trang, den: '#DFEDF2'},
  dem: {troi: '#20265A', xa: '#2A316B', nha: ['#4A5288', '#5C4A7C', '#566093', '#434A80'], kinh: MAU.vang, toi: '#2B3163',
    vien: '#6F78AC', bui: '#24514F', buiSang: '#2E655C', via: '#7F86AE', le: '#666D98', duong: '#363B60', vach: '#C9CDE4', den: MAU.vang},
};
type BangPho = typeof BANG.ngay;

// x, bề rộng, đỉnh, số cột cửa sổ, số hàng cửa sổ, có cửa hàng ở tầng trệt hay không.
const NHA = [
  {x: TRAI, w: 300, dinh: 90, cot: 3, hang: 4, tiem: false},
  {x: 100, w: 370, dinh: 270, cot: 3, hang: 1, tiem: true},
  {x: 1370, w: 330, dinh: 230, cot: 3, hang: 3, tiem: false},
  {x: 1700, w: PHAI - 1700, dinh: 60, cot: 3, hang: 3, tiem: true},
];
const XA = [[470, 560], [600, 480], [730, 590], [860, 520], [990, 610], [1110, 500], [1240, 570]] as const;

function CuaTiem({x, w, mau}: {x: number; w: number; mau: BangPho}) {
  const soc = 8;
  const rong = (w - 24) / soc;
  return (
    <>
      <Hop x={x + 34} y={CHAN_NHA - 178} w={w * 0.5} h={138} mau={mau.vien} />
      <Hop x={x + 46} y={CHAN_NHA - 166} w={w * 0.5 - 24} h={114} mau={mau.kinh} />
      <Hop x={x + w * 0.66} y={CHAN_NHA - 178} w={w * 0.22} h={178} mau="#674536" />
      <Oval x={x + w * 0.69} y={CHAN_NHA - 84} rx={6} ry={6} mau={MAU.vang} />
      {Array.from({length: soc}, (_, i) => {
        const trai = x + 12 + i * rong;
        return (
          <Duong key={i} mau={i % 2 ? MAU.kem : MAU.do}
            d={`M${trai} ${CHAN_NHA - 256}h${rong}v70a${rong / 2} 22 0 0 1 ${-rong} 0Z`} />
        );
      })}
      <Hop x={x + 6} y={CHAN_NHA - 266} w={w - 12} h={14} mau={mau.vien} r={4} />
    </>
  );
}

function Nha({x, w, dinh, cot, hang, tiem, than, mau, so}: (typeof NHA)[number] & {than: string; mau: BangPho; so: number}) {
  const buoc = w / cot;
  return (
    <>
      <Hop x={x} y={dinh} w={w} h={CHAN_NHA - dinh} mau={than} />
      <Hop x={x + w - 42} y={dinh} w={42} h={CHAN_NHA - dinh} mau={BONG} />
      <Hop x={x - 10} y={dinh - 26} w={w + 20} h={30} mau={mau.vien} r={5} />
      <Hop x={x} y={dinh + 4} w={w} h={12} mau={BONG} />
      {Array.from({length: cot * hang}, (_, k) => {
        const o = x + (k % cot + 0.5) * buoc - 8;
        const y = dinh + 56 + Math.floor(k / cot) * 128;
        // Ban đêm chỉ vài ô còn sáng đèn.
        const sang = (so * 2 + k * 3) % 5 === 0;
        return (
          <Fragment key={k}>
            <Hop x={o - 32} y={y} w={64} h={84} mau={sang ? mau.kinh : mau.toi} />
            <Hop x={o - 40} y={y + 84} w={80} h={12} mau={mau.vien} r={3} />
          </Fragment>
        );
      })}
      {tiem ? <CuaTiem x={x} w={w} mau={mau} /> : (
        <>
          <Hop x={x + w / 2 - 58} y={CHAN_NHA - 126} w={100} h={126} mau={mau.vien} />
          <Hop x={x + w / 2 - 46} y={CHAN_NHA - 114} w={76} h={114} mau="#674536" />
        </>
      )}
    </>
  );
}

function CotDen({dem, mau}: {dem: boolean; mau: BangPho}) {
  return (
    <Nhom x={1290} y={812}>
      {dem ? <Duong d="M-184 -512H-96L40 8Q-140 56 -320 8Z" mau={SANG} /> : null}
      <Oval x={0} y={0} rx={46} ry={9} mau={BONG} />
      <Duong d="M0 -20V-520Q0 -556 -36 -556H-110" mau={COT_DEN} day={16} />
      <Hop x={-20} y={-60} w={40} h={62} mau={COT_DEN} r={6} />
      <Duong d="M-196 -524Q-190 -566 -140 -566Q-90 -566 -84 -524Z" mau={COT_DEN} />
      <Hop x={-184} y={-526} w={88} h={14} mau={mau.den} r={6} />
    </Nhom>
  );
}

// Chỗ chân đứng: vỉa hè y = 866; lòng đường (bánh xe, người qua đường) y = 1010.
export const Pho: React.FC<CanhProps> = ({t, gio = 'ngay'}) => {
  const mau = BANG[gio];
  const dem = gio === 'dem';
  return (
    <>
      <Dai y={DINH} den={CHAN_NHA} mau={mau.troi} />
      {dem ? (
        <>
          <Oval x={1130} y={150} rx={64} ry={64} mau="#FFF0BC" />
          <Oval x={1108} y={132} rx={15} ry={15} mau={BONG} />
          <Oval x={1150} y={172} rx={10} ry={10} mau={BONG} />
          {[[540, 110], [690, 230], [860, 70], [980, 320], [610, 380], [1290, 90]].map(([x, y]) => (
            <Oval key={x} x={x!} y={y!} rx={5} ry={5} mau={MAU.trang} />
          ))}
        </>
      ) : (
        <>
          <DamMay x={640 + 8 * t} y={150} s={0.9} />
          <DamMay x={960 + 6 * t} y={290} s={0.7} />
        </>
      )}
      {XA.map(([x, y]) => <Hop key={x} x={x} y={y} w={131} h={CHAN_NHA - y} mau={mau.xa} />)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Fragment key={i}>
          <Oval x={500 + i * 140} y={CHAN_NHA - 10} rx={100} ry={76 + 22 * Math.cos(i * 2)} mau={mau.bui} />
          <Oval x={474 + i * 140} y={CHAN_NHA - 26} rx={56} ry={42 + 16 * Math.cos(i * 2)} mau={mau.buiSang} />
        </Fragment>
      ))}
      {NHA.map((nha, i) => <Nha key={nha.x} {...nha} than={mau.nha[i]!} mau={mau} so={i} />)}
      <Dai y={CHAN_NHA} den={LE} mau={mau.via} />
      <Dai y={CHAN_NHA} den={CHAN_NHA + 10} mau={BONG} />
      {Array.from({length: 9}, (_, i) => (
        <Net key={i} x1={i * 280 - 130} y1={CHAN_NHA + 14} x2={i * 280 - 180} y2={LE - 4} mau={mau.le} day={5} />
      ))}
      <Dai y={LE} den={LE + 26} mau={mau.le} />
      <Dai y={LE + 26} den={DAY} mau={mau.duong} />
      <Dai y={LE + 26} den={LE + 38} mau={BONG} />
      {Array.from({length: 9}, (_, i) => (
        <Duong key={i} d={`M${i * 270 - 180} 1040h150l-8 18h-150Z`} mau={mau.vach} />
      ))}
      <CotDen dem={dem} mau={mau} />
    </>
  );
};
