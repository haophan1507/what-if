// Đèn. Đêm có vệt sáng, hoàng hôn vệt nhạt và hẹp bằng một nửa, ban ngày không có vệt.
import {Duong, Hop, Nhom, Oval} from '../../co-so';
import {BONG, MAU, SANG} from '../../mau';
import {bangTheoGio, type Gio} from '../gio.ts';

const BANG = {than: MAU.thep, thanSang: '#6A6B82', chup: MAU.kem};
// Đêm: thân đèn sáng hơn màu suy ra, để không chìm vào trời chàm và tường đêm.
const DE = {'hoang-hon': {chup: '#FFE39A'}, dem: {than: '#8790C0', thanSang: '#A9B2DC', chup: MAU.vang}} as const;
// Màu bóng đèn chọn tay: theoGio kéo màu vàng về xám.
const BONG_DEN: Record<Gio, string> = {ngay: '#EDF4F2', 'hoang-hon': '#FFE39A', dem: MAU.vang};

// Vệt sáng hình nón từ miệng đèn (nửa rộng r1 ở y1) xuống nửa rộng r2 ở y2, đáy cong như vũng sáng trên sàn.
// Đêm có thêm lõi hẹp bên trong cho chỗ gần trục đèn sáng hơn.
function VetSang({gio, x = 0, y1, y2, r1, r2}: {gio: Gio; x?: number; y1: number; y2: number; r1: number; r2: number}) {
  if (gio === 'ngay') return null;
  const non = (k: number) =>
    <Duong d={`M${x - r1 * k} ${y1}H${x + r1 * k}L${x + r2 * k} ${y2}A${r2 * k} ${r2 * 0.11 * k} 0 0 1 ${x - r2 * k} ${y2}Z`} mau={SANG} />;
  return gio === 'dem' ? <>{non(1)}{non(0.58)}</> : <g opacity={0.75}>{non(0.5)}</g>;
}

// Quầng quanh bóng đèn, chỉ ban đêm.
const Quang = ({gio, x = 0, y, r}: {gio: Gio; x?: number; y: number; r: number}) =>
  gio === 'dem' ? <Oval x={x} y={y} rx={r} ry={r} mau={SANG} /> : null;

// Đèn thả từ trần tại x. dai: y của miệng chụp đèn, tính từ mép trên khung hình; dây kéo dài lên hết phần vẽ dư. mau: màu chụp.
// san: độ cao vệt sáng dừng lại, mặc định là mặt sàn chung của các phòng; đèn trên quầy, bàn thì truyền mặt quầy, mặt bàn.
export const DenTran: React.FC<{x: number; gio: Gio; dai?: number; mau?: string; san?: number}> = ({x, gio, dai = 150, mau, san = 1000}) => {
  const {than, thanSang} = bangTheoGio(BANG, gio, DE);
  const chup = mau ?? than;
  return (
    <Nhom x={x} y={dai}>
      <VetSang gio={gio} y1={0} y2={san - dai} r1={54} r2={54 + (san - dai) * 0.24} />
      <Quang gio={gio} y={22} r={62} />
      <Hop x={-3} y={-dai - 200} w={6} h={dai + 140} mau={thanSang} />
      <Hop x={-13} y={-84} w={26} h={24} mau={than} r={5} />
      <Oval x={0} y={0} rx={38} ry={16} mau={BONG_DEN[gio]} />
      <Duong d="M-20 -66H20Q58 -48 66 0H-66Q-58 -48 -20 -66Z" mau={chup} />
      <Duong d="M8 -66H20Q58 -48 66 0H34Q32 -44 8 -66Z" mau={BONG} />
      <Hop x={-66} y={-6} w={132} h={7} mau={SANG} r={3} />
    </Nhom>
  );
};

// Đèn cây trong nhà, cao 640. (x, y): điểm giữa đế trên mặt sàn. mau: màu chụp; bỏ trống thì kem, tối trời thì vàng.
export const DenCay: React.FC<{x: number; y: number; gio: Gio; mau?: string}> = ({x, y, gio, mau}) => {
  const {than: thanGoc, thanSang, chup} = bangTheoGio(BANG, gio, DE);
  const than = gio === 'dem' ? thanSang : thanGoc;   // đêm thân nằm giữa vệt sáng nên phải sáng hơn vệt
  return (
    <Nhom x={x} y={y}>
      <VetSang gio={gio} y1={-500} y2={0} r1={84} r2={240} />
      <Quang gio={gio} y={-566} r={150} />
      <Oval x={0} y={0} rx={74} ry={11} mau={BONG} />
      <Hop x={-52} y={-15} w={104} h={15} mau={than} r={7} />
      <Hop x={-6} y={-510} w={12} h={500} mau={than} />
      <Duong d="M-56 -640H56L92 -500H-92Z" mau={mau ?? chup} />
      <Duong d="M20 -640H56L92 -500H44Z" mau={BONG} />
      <Hop x={42} y={-500} w={4} h={56} mau={than} />
      <Oval x={44} y={-440} rx={7} ry={7} mau={than} />
    </Nhom>
  );
};

// Cột đèn ngoài trời. (x, y): điểm giữa chân cột. cao: từ chân tới đỉnh.
// Từ 650 trở lên là đèn đường có cần vươn sang trái 150; thấp hơn là đèn vườn bóng tròn trên đầu cột.
export const CotDen: React.FC<{x: number; y: number; gio: Gio; cao?: number}> = ({x, y, gio, cao = 840}) => {
  const {than, thanSang} = bangTheoGio(BANG, gio, DE);
  const den = BONG_DEN[gio];
  if (cao < 650) {
    const tam = -cao + 60;   // tâm bóng đèn
    return (
      <Nhom x={x} y={y}>
        <VetSang gio={gio} y1={tam + 48} y2={0} r1={44} r2={44 + cao * 0.36} />
        <Quang gio={gio} y={tam} r={96} />
        <Oval x={0} y={2} rx={50} ry={9} mau={BONG} />
        <Hop x={-24} y={-20} w={48} h={20} mau={than} r={5} />
        <Hop x={-15} y={-64} w={30} h={50} mau={thanSang} r={4} />
        <Hop x={-7} y={tam + 40} w={14} h={-tam - 90} mau={than} />
        <Oval x={0} y={tam} rx={38} ry={44} mau={den} />
        <Oval x={-13} y={tam - 12} rx={8} ry={14} mau={SANG} />
        <Hop x={-38} y={tam + 38} w={76} h={14} mau={than} r={7} />
        <Hop x={-30} y={tam - 54} w={60} h={14} mau={than} r={7} />
        <Hop x={-6} y={-cao} w={12} h={14} mau={than} r={5} />
      </Nhom>
    );
  }
  return (
    <Nhom x={x} y={y}>
      <VetSang gio={gio} x={-150} y1={-cao + 78} y2={0} r1={56} r2={56 + cao * 0.19} />
      <Quang gio={gio} x={-150} y={-cao + 72} r={104} />
      <Oval x={0} y={2} rx={54} ry={10} mau={BONG} />
      <Duong d={`M0 -20V${-cao + 56}Q0 ${-cao + 10} -46 ${-cao + 10}H-124`} mau={than} day={20} />
      <Hop x={-25} y={-92} w={50} h={94} mau={than} r={7} />
      <Hop x={-25} y={-92} w={50} h={12} mau={thanSang} r={6} />
      <Hop x={-210} y={-cao + 58} w={120} h={20} mau={den} r={8} />
      <Duong d={`M-226 ${-cao + 62}Q-218 ${-cao} -150 ${-cao}Q-82 ${-cao} -74 ${-cao + 62}Z`} mau={than} />
      <Duong d={`M-206 ${-cao + 40}Q-192 ${-cao + 14} -156 ${-cao + 13}`} mau={thanSang} day={8} />
    </Nhom>
  );
};
