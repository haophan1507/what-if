// Đồ mang số liệu: tờ lịch, sổ kỷ lục, bản đồ, kim đo, biểu đồ, thanh tiến độ.
import {Fragment, useId} from 'react';
import {Chu} from '../chu';
import {Duong, Hop, Net, Nhom, Oval} from '../co-so';
import {clamp, smoothstep, spring} from '../dong';
import {BONG, MAU, SANG} from '../mau';
import type {DoProps} from './chung';

function MatLich({ngay}: {ngay: number}) {
  return (
    <>
      <Hop x={-120} y={0} w={240} h={214} mau={MAU.trang} r={6} />
      <Hop x={-120} y={196} w={240} h={18} mau="#E6E5DE" r={6} />
      <Chu chu={String(ngay)} x={0} y={102} co={168} net={900} mau={MAU.muc} can="middle" rongToiDa={196} giua />
    </>
  );
}

// Gốc: tâm tờ lịch. Rộng 256, cao 306. ngay: phần nguyên là số đang hiện, phần lẻ là độ lật sang ngày sau
// (chạy ngay từ 4 đến 11 thì lịch lật lần lượt bảy tờ).
export const ToLich: React.FC<DoProps & {ngay?: number; chu?: string}> = ({x, y, s, xoay, ngay = 4, chu = 'NGÀY'}) => {
  const so = Math.floor(ngay);
  const lat = ngay - so;
  // Tờ cũ cuốn lên về phía gáy rồi biến mất: 1 là phủ kín, 0 là đã cuốn hết.
  // Không lật ngược qua gáy, vì như thế tờ giấy che chữ ở đầu lịch và thò ra ngoài khung.
  const co = 1 - lat * lat * (3 - 2 * lat);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Hop x={-122} y={-142} w={256} h={304} mau={BONG} r={16} />
      <Hop x={-128} y={-152} w={256} h={304} mau="#CA3042" r={16} />
      <Hop x={-128} y={-152} w={256} h={84} mau={MAU.doTuoi} r={16} />
      <Chu chu={chu} x={0} y={-104} co={46} net={900} mau={MAU.trang} can="middle" rongToiDa={210} giua />
      <Nhom x={0} y={-72}>
        <MatLich ngay={lat > 0 ? so + 1 : so} />
        {lat > 0 ? (
          <g transform={`scale(1 ${co})`}>
            <MatLich ngay={so} />
            <g opacity={1 - co}><Hop x={-120} y={0} w={240} h={214} mau={BONG} r={6} /></g>
          </g>
        ) : null}
      </Nhom>
      {[-70, 70].map((dx) => (
        <Fragment key={dx}>
          <Oval x={dx} y={-60} rx={9} ry={9} mau={BONG} />
          <Hop x={dx - 7} y={-92} w={14} h={36} mau={MAU.thep} r={7} />
        </Fragment>
      ))}
    </Nhom>
  );
};

// Gốc: giữa mép dưới của sổ khi đóng. Rộng 250, cao 300; mở ra thì bìa lật sang trái, tới x = -368.
// mo: 0 (đóng) đến 1 (mở hết). khoa: 0 đến 1, đai và ổ khóa trượt vào rồi càng khóa sập xuống; chỉ dùng khi mo = 0.
export const SoKyLuc: React.FC<DoProps & {mo?: number; khoa?: number; chu1?: string; chu2?: string}> = ({
  x, y, s, xoay, mo = 0, khoa = 0, chu1 = 'SỔ', chu2 = 'KỶ LỤC',
}) => {
  const co = Math.cos(Math.PI * clamp(mo));
  const vao = smoothstep(0, 0.6, khoa), sap = smoothstep(0.6, 1, khoa);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Hop x={-122} y={-4} w={256} h={12} mau={BONG} r={6} />
      <Hop x={-125} y={-300} w={250} h={300} mau="#7E1F2B" r={10} />
      <Hop x={-119} y={-290} w={234} h={280} mau="#E6E5DE" r={4} />
      <Hop x={-119} y={-290} w={226} h={274} mau={MAU.kem} r={4} />
      {co < 0.98 ? (
        [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Hop key={i} x={-90} y={-252 + i * 28} w={i % 3 === 2 ? 116 : 172} h={10} mau="#CFC7B2" r={5} />)
      ) : null}
      {/* Bìa trước xoay quanh gáy bên trái. */}
      <Nhom x={-121} y={0}>
        <g transform={`scale(${co} 1)`}>
          <Hop x={0} y={-300} w={246} h={300} mau={co > 0 ? MAU.do : '#8E2630'} r={10} />
          {co > 0 ? (
            <>
              <Hop x={0} y={-300} w={34} h={300} mau={BONG} />
              <Duong d="M206 -300H236Q246 -300 246 -290V-260Z M246 -40V-10Q246 0 236 0H206Z" mau={MAU.vang} />
              <Chu chu={chu1} x={138} y={-246} co={50} net={900} mau={MAU.vang} can="middle" rongToiDa={170} giua />
              <Chu chu={chu2} x={138} y={-190} co={50} net={900} mau={MAU.vang} can="middle" rongToiDa={184} giua />
              <Nhom x={138} y={-83} s={1.05}>
                <Duong d="M0 -28L8 -9L28 -9L13 5L17 25L0 15L-17 25L-13 5L-28 -9L-8 -9Z" mau={MAU.vang} />
              </Nhom>
            </>
          ) : <Hop x={12} y={-290} w={226} h={280} mau="#EDE5D1" r={4} />}
        </g>
      </Nhom>
      {khoa > 0 ? (
        <Nhom x={(1 - vao) * 150} y={-92}>
          <Hop x={128 - 262 * vao} y={-17} w={262 * vao} h={34} mau={MAU.thep} r={4} />
          <Hop x={128 - 262 * vao} y={-17} w={262 * vao} h={9} mau={SANG} r={4} />
          <Nhom x={14} y={4}>
            <Duong d={`M-22 ${-14 - 18 * (1 - sap)}V-34${sap < 1 ? `V${-34 - 18 * (1 - sap)}` : ''}Q-22 ${-60 - 18 * (1 - sap)} 0 ${-60 - 18 * (1 - sap)}Q22 ${-60 - 18 * (1 - sap)} 22 ${-34 - 18 * (1 - sap)}V${-14 - 18 * (1 - sap)}`} mau="#B9C9C6" day={13} />
            <Hop x={-40} y={-24} w={80} h={68} mau={MAU.vang} r={10} />
            <Duong d="M12 -24H30Q40 -24 40 -14V34Q40 44 30 44H12Z" mau="#EEA622" />
            <Oval x={0} y={4} rx={10} ry={10} mau={MAU.nauToi} />
            <Hop x={-5} y={6} w={10} h={24} mau={MAU.nauToi} r={4} />
          </Nhom>
        </Nhom>
      ) : null}
    </Nhom>
  );
};

// Đường bao nước Mỹ lục địa (kinh độ, vĩ độ), giản lược.
const NUOC_MY: readonly (readonly [number, number])[] = [
  [-124.7, 48.4], [-122.8, 48.3], [-122.8, 49], [-95.2, 49], [-94.6, 48.7], [-91.4, 48.1], [-89.6, 48], [-92, 46.7],
  [-88.2, 47.4], [-87.4, 46.5], [-84.6, 46.4], [-84.8, 45.9], [-87, 45.7], [-87.9, 44.6], [-87.8, 43], [-87.5, 41.7],
  [-86.5, 41.9], [-86.3, 43.6], [-85.4, 45.2], [-84.7, 45.7], [-83.4, 45.1], [-83.8, 43.8], [-82.9, 44], [-82.5, 43],
  [-83.4, 41.7], [-81.3, 41.8], [-79, 42.7], [-78.9, 43.3], [-76.4, 43.5], [-75, 45], [-71.4, 45], [-69.3, 47.4],
  [-68.2, 47.2], [-67.8, 45.7], [-67, 44.8], [-70.3, 43.6], [-70.8, 42.4], [-70, 41.8], [-73.8, 40.8], [-74.8, 39],
  [-75.6, 39.3], [-76, 37], [-75.6, 35.4], [-77.8, 34], [-81, 32], [-81.4, 30.6], [-80.1, 27], [-80.5, 25.2],
  [-81.8, 26.1], [-82.8, 27.9], [-83.9, 30], [-85.3, 29.7], [-86.6, 30.4], [-89.4, 30.3], [-89.4, 29.1], [-91.5, 29.4],
  [-94.6, 29.5], [-97.1, 27.8], [-97.2, 25.9], [-99.2, 26.5], [-101.3, 29.7], [-103.1, 29], [-104.6, 29.7], [-106.5, 31.8],
  [-111.1, 31.4], [-114.8, 32.5], [-117.1, 32.5], [-118.4, 33.9], [-120.6, 34.6], [-122.5, 37.4], [-124.3, 40.3], [-124.3, 43], [-124, 46.3],
];
const chieu = (kinh: number, vi: number) => [(kinh + 95.9) * 9.3, (37.2 - vi) * 11.8] as const;
const DUONG_MY = `M${NUOC_MY.map(([k, v]) => chieu(k, v).map((n) => n.toFixed(1)).join(' ')).join('L')}Z`;

// Chỗ mũi ghim chạm bản đồ, tính từ gốc của BanDoMy.
const [GHIM_X, GHIM_Y] = chieu(-117.1, 32.9);

// Gốc: tâm tấm bản đồ. Rộng 640, cao 400. ghim: 0 đến 1, ghim rơi xuống San Diego; nhãn hiện khi ghim đã cắm.
export const BanDoMy: React.FC<DoProps & {ghim?: number; chu?: string}> = ({x, y, s, xoay, ghim = 1, chu = 'SAN DIEGO'}) => {
  const roi = smoothstep(0, 0.6, ghim);
  const nhan = spring(clamp(ghim * 2.5 - 1.5));
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Hop x={-314} y={-190} w={640} h={400} mau={BONG} r={14} />
      <Hop x={-320} y={-200} w={640} h={400} mau={MAU.kem} r={14} />
      <Hop x={-304} y={-184} w={608} h={368} mau="#6DB9CF" r={6} />
      <g strokeLinejoin="round" strokeWidth={8}>
        <path d={DUONG_MY} transform="translate(5 10)" fill="#4E9DB5" stroke="#4E9DB5" />
        <path d={DUONG_MY} fill={MAU.co} stroke={MAU.co} />
      </g>
      {/* Dãy núi phía tây và sông Mississippi, vừa đủ để ra dáng bản đồ. */}
      {[[-176, -66], [-140, -36], [-150, 6]].map(([nx, ny]) => (
        <Fragment key={nx}>
          <Duong d={`M${nx! - 26} ${ny! + 22}L${nx} ${ny! - 22}L${nx! + 26} ${ny! + 22}Z`} mau="#9DB04C" />
          <Duong d={`M${nx! - 9} ${ny! - 7}L${nx} ${ny! - 22}L${nx! + 9} ${ny! - 7}Z`} mau={MAU.trang} />
        </Fragment>
      ))}
      <Duong d="M24 -112Q30 -70 46 -46Q58 -10 44 24Q36 56 52 80" mau="#6DB9CF" day={7} />
      {ghim > 0 ? (
        <>
          <Oval x={GHIM_X} y={GHIM_Y} rx={17 * roi} ry={7 * roi} mau={BONG} />
          <Nhom x={GHIM_X} y={GHIM_Y - 170 * (1 - roi)}>
            <Duong d="M0 0Q-36 -44 -36 -72A36 36 0 0 1 36 -72Q36 -44 0 0Z" mau={MAU.doTuoi} />
            <Duong d="M0 0Q18 -50 8 -107A36 36 0 0 1 36 -72Q36 -44 0 0Z" mau={BONG} />
            <Oval x={0} y={-72} rx={14} ry={14} mau={MAU.trang} />
          </Nhom>
          {nhan > 0 ? (
            <Nhom x={GHIM_X + 14} y={GHIM_Y + 38} s={nhan}>
              <Hop x={-60} y={-22} w={220} h={52} mau={BONG} r={8} />
              <Hop x={-64} y={-28} w={220} h={52} mau={MAU.trang} r={8} />
              <Chu chu={chu} x={46} y={-2} co={32} net={900} mau={MAU.muc} can="middle" rongToiDa={196} giua />
            </Nhom>
          ) : null}
        </>
      ) : null}
    </Nhom>
  );
};

// Mức ngà ngà tương đương, không phải cồn thật trong máu, nên nhãn phải giữ chữ "tương đương".
// Gốc: tâm mặt đồng hồ đo. Đường kính 320. muc: 0 đến 1, kim quay nửa vòng từ trái sang phải.
export const KimDo: React.FC<DoProps & {muc?: number; giaTri?: string; nhan1?: string; nhan2?: string}> = ({
  x, y, s, xoay, muc = 0, giaTri = '0,05%', nhan1 = 'TƯƠNG ĐƯƠNG', nhan2 = 'NỒNG ĐỘ CỒN',
}) => (
  <Nhom x={x} y={y} s={s} xoay={xoay}>
    <Oval x={5} y={10} rx={160} ry={160} mau={BONG} />
    <Oval x={0} y={0} rx={160} ry={160} mau="#372F3F" />
    <Oval x={0} y={0} rx={148} ry={148} mau="#EDE5D1" />
    <Oval x={0} y={3} rx={143} ry={143} mau="#FFFDF6" />
    {Array.from({length: 13}, (_, i) => {
      const goc = Math.PI * (1 + i / 12);
      const [cx, cy] = [Math.cos(goc), Math.sin(goc)];
      return <Net key={i} x1={108 * cx} y1={108 * cy} x2={124 * cx} y2={124 * cy} mau={i < 5 ? '#1FB798' : i < 9 ? '#F9B92C' : MAU.doTuoi} day={12} />;
    })}
    <Nhom x={0} y={0} xoay={Math.PI * (1 + clamp(muc))}>
      <Duong d="M-14 -9L102 0L-14 9Z" mau={MAU.doTuoi} />
    </Nhom>
    <Oval x={0} y={0} rx={17} ry={17} mau={MAU.muc} />
    <Oval x={0} y={0} rx={8} ry={8} mau={MAU.vang} />
    <Chu chu={nhan1} x={0} y={34} co={27} mau={MAU.muc} can="middle" rongToiDa={236} giua />
    <Chu chu={giaTri} x={0} y={68} co={46} net={900} mau={MAU.do} can="middle" rongToiDa={200} giua />
    <Chu chu={nhan2} x={0} y={114} co={22} mau={MAU.muc} can="middle" rongToiDa={142} giua />
  </Nhom>
);

// Độ cao đường buồn ngủ theo u (0 đến 1); đỉnh ở u = 0,72.
const MOC_BUON_NGU = [[0, 40], [0.16, 82], [0.3, 66], [0.5, 214], [0.58, 200], [0.72, 366], [1, 150]] as const;
function caoBuonNgu(u: number): number {
  const i = Math.max(1, MOC_BUON_NGU.findIndex(([m]) => m >= u));
  const [u0, h0] = MOC_BUON_NGU[i - 1]!, [u1, h1] = MOC_BUON_NGU[i]!;
  return h0 + (h1 - h0) * smoothstep(u0, u1, u);
}
const NUA = 420;

// Đỉnh núi tính từ gốc của BieuDo, để đặt người nằm lên.
export const DINH_BIEU_DO = {x: -NUA + 2 * NUA * 0.72, y: -366};

// Gốc: giữa trục ngang. Rộng 900, cao 470. muc: 0 đến 1, đường biểu đồ chạy từ trái sang phải; cờ mọc lên khi đường qua đỉnh.
// co: false thì bỏ cờ ở đỉnh, chừa chỗ cho người.
export const BieuDo: React.FC<DoProps & {muc?: number; chu?: string; nhan?: string; co?: boolean}> = ({
  x, y, s, xoay, muc = 1, chu = 'GIỜ THỨ 26', nhan = 'CƠN BUỒN NGỦ', co = true,
}) => {
  const id = useId();
  const m = clamp(muc);
  const diem = Array.from({length: 101}, (_, i) => {
    const u = i / 100;
    return `${(-NUA + 2 * NUA * u).toFixed(1)} ${(-caoBuonNgu(u)).toFixed(1)}`;
  });
  const duong = `M${diem.join('L')}`;
  const moc = spring(clamp((m - 0.72) * 8));
  const dauX = -NUA + 2 * NUA * m, dauY = -caoBuonNgu(m);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <clipPath id={id}><rect x={-NUA - 20} y={-460} width={2 * NUA * m + 20} height={460} /></clipPath>
      {[110, 220, 330].map((h) => <Hop key={h} x={-NUA} y={-h} w={2 * NUA} h={6} mau={BONG} r={3} />)}
      <g clipPath={`url(#${id})`}>
        <Duong d={`${duong}L${NUA} 0H${-NUA}Z`} mau="#5B5F9E" />
        {/* Mặt núi khuất sáng. */}
        <Duong d={`M${diem.slice(72).join('L')}V0H${DINH_BIEU_DO.x - 60}L${DINH_BIEU_DO.x + 24} -190Z`} mau={BONG} />
        <Duong d={duong} mau={MAU.doTuoi} day={18} />
      </g>
      {m < 1 ? <Oval x={dauX} y={dauY} rx={19} ry={19} mau={MAU.doTuoi} /> : null}
      <Net x1={-NUA - 10} y1={0} x2={-NUA - 10} y2={-430} mau={MAU.thanToi} day={14} />
      <Duong d={`M${-NUA - 34} -424L${-NUA - 10} -462L${-NUA + 14} -424Z`} mau={MAU.thanToi} />
      <Net x1={-NUA - 10} y1={0} x2={NUA + 10} y2={0} mau={MAU.thanToi} day={14} />
      <Chu chu={nhan} x={-NUA + 28} y={-426} co={40} net={900} mau={MAU.thanToi} rongToiDa={400} giua />
      {co && moc > 0 ? (
        <Nhom x={DINH_BIEU_DO.x} y={DINH_BIEU_DO.y} s={moc}>
          <Net x1={0} y1={0} x2={0} y2={-116} mau={MAU.thanToi} day={11} />
          <Duong d="M0 -120H214L194 -88L214 -56H0Z" mau={MAU.vang} />
          <Chu chu={chu} x={98} y={-88} co={32} net={900} mau={MAU.muc} can="middle" rongToiDa={172} giua />
        </Nhom>
      ) : null}
    </Nhom>
  );
};

const O_NGAY = 11;

// Gốc: tâm thẻ. Rộng 900, cao 190. so: 0 đến 11, có phần lẻ thì ô đang tô mới đầy một phần.
export const ThanhTienDo: React.FC<DoProps & {so?: number}> = ({x, y, s, xoay, so = 0}) => {
  const m = clamp(so, 0, O_NGAY);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Hop x={-450} y={-87} w={900} h={190} mau={BONG} r={18} />
      <Hop x={-450} y={-95} w={900} h={190} mau={MAU.trang} r={18} />
      <Chu chu="KHÔNG NGỦ" x={-418} y={-48} co={42} mau={MAU.muc} giua />
      <Chu chu={`${Math.floor(m)}/${O_NGAY} NGÀY`} x={418} y={-48} co={54} net={900} mau={MAU.do} can="end" giua />
      {Array.from({length: O_NGAY}, (_, i) => {
        const day = clamp(m - i);
        return (
          <Fragment key={i}>
            <Hop x={-418 + i * 76.6} y={2} w={70} h={64} mau="#E6E5DE" r={10} />
            {day > 0 ? <Hop x={-418 + i * 76.6} y={2} w={70 * day} h={64} mau={MAU.doTuoi} r={10} /> : null}
            {day > 0.5 ? <Hop x={-410 + i * 76.6} y={10} w={Math.max(0, 70 * day - 16)} h={9} mau="#F7788A" r={4} /> : null}
          </Fragment>
        );
      })}
    </Nhom>
  );
};
