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
  x, y, s, xoay, mo = 0, khoa = 0, chu1 = 'SỔ', chu2 = 'GHI CHÉP',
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

// Đường bao các châu lục (kinh độ, vĩ độ), tự giản lược cho hình phẳng; chỉ đủ để nhận ra dáng thế giới.
type Diem = readonly [number, number];
const CHAU_LUC: readonly (readonly Diem[])[] = [
  // Bắc Mỹ
  [[-168, 66], [-156, 71], [-125, 70], [-95, 72], [-80, 73], [-62, 60], [-55, 52], [-66, 44], [-75, 35], [-81, 25], [-90, 30],
    [-97, 22], [-87, 16], [-83, 9], [-78, 8], [-95, 16], [-105, 20], [-110, 24], [-117, 33], [-124, 42], [-125, 49], [-135, 58],
    [-152, 58], [-165, 55]],
  // Nam Mỹ
  [[-78, 8], [-72, 12], [-60, 9], [-50, 0], [-35, -6], [-39, -15], [-48, -25], [-58, -38], [-66, -46], [-68, -55], [-74, -50],
    [-72, -35], [-70, -18], [-81, -5]],
  // Greenland
  [[-52, 60], [-42, 60], [-20, 70], [-20, 80], [-45, 83], [-60, 78], [-55, 68]],
  // Châu Phi
  [[-17, 15], [-16, 24], [-6, 35], [10, 37], [20, 32], [32, 31], [43, 12], [51, 12], [42, -2], [40, -15], [35, -24], [28, -33],
    [19, -34], [13, -18], [9, 0], [5, 5], [-8, 5], [-15, 10]],
  // Âu Á
  [[-9, 37], [-9, 43], [-1, 44], [-4, 48], [3, 51], [8, 54], [8, 57], [5, 60], [12, 65], [25, 71], [40, 67], [60, 69], [75, 73],
    [105, 77], [140, 73], [170, 70], [180, 66], [172, 60], [160, 52], [156, 58], [142, 54], [135, 44], [128, 35], [122, 40],
    [122, 30], [110, 21], [108, 12], [104, 9], [100, 13], [98, 8], [103, 1], [98, 16], [92, 22], [80, 15], [77, 8], [72, 20],
    [66, 25], [57, 25], [59, 22], [52, 16], [44, 12], [34, 28], [36, 36], [28, 36], [24, 38], [19, 41], [14, 45], [18, 40],
    [16, 38], [12, 44], [8, 44], [3, 43], [0, 39], [-5, 36]],
  // Châu Úc
  [[114, -22], [122, -18], [131, -12], [137, -16], [142, -11], [146, -19], [153, -27], [150, -37], [144, -38], [135, -34],
    [125, -33], [115, -34]],
];
// Đảo lớn: tâm (kinh, vĩ) và bán kính ngang, dọc theo đơn vị hình.
const DAO: readonly (readonly [number, number, number, number])[] = [
  [-3, 54, 7, 12], [138, 37, 6, 13], [47, -19, 6, 13], [173, -41, 5, 11], [114, -1, 14, 7], [102, -1, 5, 12], [-19, 65, 7, 4],
];
// Kinh độ -180…180 trải theo chiều rộng, vĩ độ 85…-60 theo chiều cao của lòng bản đồ (608 × 368).
const chieu = (kinh: number, vi: number) => [kinh * 1.64, (12.5 - vi) * 2.538] as const;
const DUONG_DAT = CHAU_LUC.map((c) => `M${c.map(([k, v]) => chieu(k, v).map((n) => n.toFixed(1)).join(' ')).join('L')}Z`).join('');

// Gốc: tâm tấm bản đồ thế giới. Rộng 640, cao 400. kinh, vi: kinh độ (-180 đến 180) và vĩ độ (-60 đến 85) của chỗ cắm ghim.
// ghim: 0 (không có ghim) đến 1 (ghim đã rơi xuống và cắm); chu: nhãn hiện cạnh ghim khi đã cắm, bỏ trống thì không có nhãn.
// Chỉ có mức cả thế giới: hai nơi gần nhau sẽ trùng một chỗ.
export const BanDo: React.FC<DoProps & {ghim?: number; kinh?: number; vi?: number; chu?: string}> = ({
  x, y, s, xoay, ghim = 0, kinh = 0, vi = 0, chu = '',
}) => {
  const roi = smoothstep(0, 0.6, ghim);
  const nhan = chu ? spring(clamp(ghim * 2.5 - 1.5)) : 0;
  const [gx, gy] = chieu(clamp(kinh, -180, 180), clamp(vi, -60, 85));
  const trai = gx > 120;   // ghim ở nửa phải thì nhãn quay sang trái cho khỏi tràn mép
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Hop x={-314} y={-190} w={640} h={400} mau={BONG} r={14} />
      <Hop x={-320} y={-200} w={640} h={400} mau={MAU.kem} r={14} />
      <Hop x={-304} y={-184} w={608} h={368} mau="#6DB9CF" r={6} />
      <g strokeLinejoin="round" strokeWidth={7}>
        <path d={DUONG_DAT} transform="translate(4 7)" fill="#4E9DB5" stroke="#4E9DB5" />
        <path d={DUONG_DAT} fill={MAU.co} stroke={MAU.co} />
      </g>
      {DAO.map(([k, v, rx, ry]) => {
        const [dx, dy] = chieu(k, v);
        return <Oval key={`${k}-${v}`} x={dx} y={dy} rx={rx} ry={ry} mau={MAU.co} />;
      })}
      {ghim > 0 ? (
        <>
          <Oval x={gx} y={gy} rx={17 * roi} ry={7 * roi} mau={BONG} />
          <Nhom x={gx} y={gy - 170 * (1 - roi)}>
            <Duong d="M0 0Q-36 -44 -36 -72A36 36 0 0 1 36 -72Q36 -44 0 0Z" mau={MAU.doTuoi} />
            <Duong d="M0 0Q18 -50 8 -107A36 36 0 0 1 36 -72Q36 -44 0 0Z" mau={BONG} />
            <Oval x={0} y={-72} rx={14} ry={14} mau={MAU.trang} />
          </Nhom>
          {nhan > 0 ? (
            <Nhom x={gx + (trai ? -110 : 14)} y={gy + 38} s={nhan}>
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

// Gốc: tâm mặt đồng hồ đo. Đường kính 320. muc: 0 đến 1, kim quay nửa vòng từ trái sang phải, qua vùng xanh, vàng rồi đỏ.
// giaTri: con số lớn dưới kim; nhan1, nhan2: dòng chữ nhỏ trên và dưới con số. Bỏ trống thì không hiện.
export const KimDo: React.FC<DoProps & {muc?: number; giaTri?: string; nhan1?: string; nhan2?: string}> = ({
  x, y, s, xoay, muc = 0, giaTri = '', nhan1 = '', nhan2 = '',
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
    {nhan1 ? <Chu chu={nhan1} x={0} y={34} co={27} mau={MAU.muc} can="middle" rongToiDa={236} giua /> : null}
    {giaTri ? <Chu chu={giaTri} x={0} y={68} co={46} net={900} mau={MAU.do} can="middle" rongToiDa={200} giua /> : null}
    {nhan2 ? <Chu chu={nhan2} x={0} y={114} co={22} mau={MAU.muc} can="middle" rongToiDa={142} giua /> : null}
  </Nhom>
);

// Đường mặc định: đi lên, có một đỉnh ở u = 0,72. Mỗi điểm là (u, cao), cả hai từ 0 đến 1.
const DIEM_MAC_DINH: readonly Diem[] = [[0, 0.11], [0.16, 0.22], [0.3, 0.18], [0.5, 0.58], [0.58, 0.55], [0.72, 1], [1, 0.41]];
const CAO_DINH = 366;
function caoTai(diem: readonly Diem[], u: number): number {
  // Quá điểm cuối (điểm cuối có u < 1) thì giữ độ cao của điểm cuối.
  const tim = diem.findIndex(([m]) => m >= u);
  const i = Math.max(1, tim < 0 ? diem.length - 1 : tim);
  const [u0, h0] = diem[i - 1]!, [u1, h1] = diem[Math.min(i, diem.length - 1)]!;
  return CAO_DINH * (h0 + (h1 - h0) * smoothstep(u0, u1, u));
}
const NUA = 420;

// Đỉnh của đường mặc định tính từ gốc của BieuDo, để đặt người hoặc vật lên.
export const DINH_BIEU_DO = {x: -NUA + 2 * NUA * 0.72, y: -CAO_DINH};

// Gốc: giữa trục ngang. Rộng 900, cao 470. muc: 0 đến 1, đường biểu đồ chạy từ trái sang phải; cờ mọc lên khi đường qua đỉnh cao nhất.
// diem: các điểm (u, cao) của đường, cả hai từ 0 đến 1, u tăng dần, điểm đầu u = 0 và điểm cuối u = 1; bỏ trống thì dùng đường đi lên có một đỉnh.
// nhan: tên trục ở góc trái trên; chu: chữ trên cờ. co: false, hoặc chu trống, thì không có cờ.
export const BieuDo: React.FC<DoProps & {muc?: number; diem?: readonly Diem[]; chu?: string; nhan?: string; co?: boolean}> = ({
  x, y, s, xoay, muc = 1, diem: diemVao = DIEM_MAC_DINH, chu = '', nhan = '', co = true,
}) => {
  // Dưới hai điểm thì không thành đường: dùng đường mặc định.
  const moc0 = diemVao.length >= 2 ? diemVao : DIEM_MAC_DINH;
  const id = useId();
  const m = clamp(muc);
  const uDinh = moc0.reduce((a, d) => (d[1] > a[1] ? d : a))[0];
  const dinh = {x: -NUA + 2 * NUA * uDinh, y: -caoTai(moc0, uDinh)};
  const diem = Array.from({length: 101}, (_, i) => {
    const u = i / 100;
    return `${(-NUA + 2 * NUA * u).toFixed(1)} ${(-caoTai(moc0, u)).toFixed(1)}`;
  });
  const duong = `M${diem.join('L')}`;
  const moc = spring(clamp((m - uDinh) * 8));
  const dauX = -NUA + 2 * NUA * m, dauY = -caoTai(moc0, m);
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <clipPath id={id}><rect x={-NUA - 20} y={-460} width={2 * NUA * m + 20} height={460} /></clipPath>
      {[110, 220, 330].map((h) => <Hop key={h} x={-NUA} y={-h} w={2 * NUA} h={6} mau={BONG} r={3} />)}
      <g clipPath={`url(#${id})`}>
        <Duong d={`${duong}L${NUA} 0H${-NUA}Z`} mau="#5B5F9E" />
        {/* Mặt khuất sáng, sau đỉnh. */}
        <Duong d={`M${diem.slice(Math.round(uDinh * 100)).join('L')}V0H${dinh.x - 60}L${dinh.x + 24} ${dinh.y * 0.52}Z`} mau={BONG} />
        <Duong d={duong} mau={MAU.doTuoi} day={18} />
      </g>
      {m < 1 ? <Oval x={dauX} y={dauY} rx={19} ry={19} mau={MAU.doTuoi} /> : null}
      <Net x1={-NUA - 10} y1={0} x2={-NUA - 10} y2={-430} mau={MAU.thanToi} day={14} />
      <Duong d={`M${-NUA - 34} -424L${-NUA - 10} -462L${-NUA + 14} -424Z`} mau={MAU.thanToi} />
      <Net x1={-NUA - 10} y1={0} x2={NUA + 10} y2={0} mau={MAU.thanToi} day={14} />
      {nhan ? <Chu chu={nhan} x={-NUA + 28} y={-426} co={40} net={900} mau={MAU.thanToi} rongToiDa={400} giua /> : null}
      {co && chu && moc > 0 ? (
        <Nhom x={dinh.x} y={dinh.y} s={moc}>
          <Net x1={0} y1={0} x2={0} y2={-116} mau={MAU.thanToi} day={11} />
          <Duong d="M0 -120H214L194 -88L214 -56H0Z" mau={MAU.vang} />
          <Chu chu={chu} x={98} y={-88} co={32} net={900} mau={MAU.muc} can="middle" rongToiDa={172} giua />
        </Nhom>
      ) : null}
    </Nhom>
  );
};

// Gốc: tâm thẻ. Rộng 900, cao 190. tong: số ô (1 đến 20). so: 0 đến tong, có phần lẻ thì ô đang tô mới đầy một phần.
// nhan: chữ bên trái; donVi: chữ sau con số bên phải ("3/10 NGÀY"). Bỏ trống thì không hiện.
export const ThanhTienDo: React.FC<DoProps & {so?: number; tong?: number; nhan?: string; donVi?: string}> = ({
  x, y, s, xoay, so = 0, tong = 10, nhan = '', donVi = '',
}) => {
  const n = Math.round(clamp(tong, 1, 20));
  const m = clamp(so, 0, n);
  const buoc = 842 / n, w = buoc - 6.6;
  return (
    <Nhom x={x} y={y} s={s} xoay={xoay}>
      <Hop x={-450} y={-87} w={900} h={190} mau={BONG} r={18} />
      <Hop x={-450} y={-95} w={900} h={190} mau={MAU.trang} r={18} />
      {nhan ? <Chu chu={nhan} x={-418} y={-48} co={42} mau={MAU.muc} rongToiDa={520} giua /> : null}
      <Chu chu={`${Math.floor(m)}/${n}${donVi ? ` ${donVi}` : ''}`} x={418} y={-48} co={54} net={900} mau={MAU.do} can="end" giua />
      {Array.from({length: n}, (_, i) => {
        const day = clamp(m - i);
        return (
          <Fragment key={i}>
            <Hop x={-418 + i * buoc} y={2} w={w} h={64} mau="#E6E5DE" r={10} />
            {day > 0 ? <Hop x={-418 + i * buoc} y={2} w={w * day} h={64} mau={MAU.doTuoi} r={10} /> : null}
            {day > 0.5 ? <Hop x={-410 + i * buoc} y={10} w={Math.max(0, w * day - 16)} h={9} mau="#F7788A" r={4} /> : null}
          </Fragment>
        );
      })}
    </Nhom>
  );
};
