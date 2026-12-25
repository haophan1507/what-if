// Đồ nền: kệ, tranh, bảng treo, chậu cây, bụi cây. Không món nào có chữ.
import {Fragment, type ReactNode} from 'react';
import {Duong, Hop, Net, Nhom, Oval} from '../../co-so';
import {BONG, MAU, SANG} from '../../mau';
import {bangTheoGio, type Gio} from '../gio.ts';
import {day} from './rai.ts';

const O_KE = 112;   // chiều cao một tầng kệ
const VAN = 14;     // bề dày tấm ván

// Một hàng đồ đặt trên mặt ván ở y = 0, bắt đầu từ x = 0, không vượt quá rong.
type Hang = {rong: number; tang: number; mau: (i: number) => string};

function HangSach({rong, tang, mau}: Hang) {
  const ra: ReactNode[] = [];
  for (let i = 0, x = 0; ; i++) {
    const w = [24, 20, 28, 22, 26][(i * 3 + tang) % 5]!;
    const h = 60 + ((i * 7 + tang * 3) % 4) * 8;
    const nghieng = i > 0 && (i + tang * 3) % 7 === 5;   // quyển ngả vào quyển trước, để lại khe hở phía sau
    const them = nghieng ? 20 : 0;
    if (x + w + them > rong) break;
    ra.push(
      <Nhom key={i} x={x + (nghieng ? 13 : 0)} y={0} xoay={nghieng ? -0.19 : 0}>
        <Hop x={0} y={-h} w={w} h={h} mau={mau(i)} r={2} />
        <Hop x={0} y={-h + 12} w={w} h={6} mau={i % 2 ? SANG : BONG} />
        <Hop x={w - 5} y={-h} w={5} h={h} mau={BONG} r={2} />
      </Nhom>,
    );
    x += w + them + 2;
  }
  return <>{ra}</>;
}

function HangHop({rong, tang, mau}: Hang) {
  const so = Math.max(1, Math.floor(rong / 96));
  const o = rong / so;
  return day(so).map((i) => {
    const w = o - 14 - ((i * 5 + tang) % 3) * 6;
    const h = 52 + ((i * 3 + tang * 2) % 3) * 13;
    return (
      <Nhom key={i} x={i * o + (o - w) / 2} y={0}>
        <Hop x={0} y={-h} w={w} h={h} mau={mau(i)} r={4} />
        <Hop x={0} y={-h} w={w} h={15} mau={BONG} r={4} />
        <Hop x={w * 0.32} y={-h * 0.5} w={w * 0.36} h={14} mau={SANG} r={4} />
      </Nhom>
    );
  });
}

function HangLy({rong, tang, mau}: Hang) {
  const so = Math.max(1, Math.floor(rong / 56));
  const o = rong / so;
  return day(so).map((i) => {
    const h = 42 + ((i * 2 + tang) % 3) * 8;
    const x = i * o + o / 2;
    return (
      <Fragment key={i}>
        {(i + tang) % 4 === 3
          ? <Duong d={`M${x - 19} ${-h - 4}H${x + 19}L${x + 12} 0H${x - 12}Z`} mau={mau(i)} />
          : <Hop x={x - 17} y={-h} w={34} h={h} mau={mau(i)} r={6} />}
        {(i + tang) % 4 === 1 ? <Duong d={`M${x + 17} ${-h + 12}q12 1 11 11t-11 9`} mau={mau(i)} day={5} /> : null}
        <Hop x={x + 5} y={-h + 5} w={6} h={h - 12} mau={BONG} r={3} />
      </Fragment>
    );
  });
}

const HANG = {sach: HangSach, hop: HangHop, ly: HangLy};

// Kệ rộng w, tang tầng. (x, y): điểm giữa mép dưới; sach và hop là tủ đứng trên sàn (cao tang × 126 + 32),
// ly là ván treo tường, y là mép dưới tấm ván thấp nhất (mỗi tầng 112). do: màu của đồ trên kệ, xoay vòng.
// mau và do phải là màu đã đổi theo giờ; kệ chỉ tự phủ lớp sáng lên khung ban đêm.
export const KeDo: React.FC<{
  x: number; y: number; w: number; tang?: number; gio: Gio; mau: string; do: readonly string[]; kieu?: 'sach' | 'hop' | 'ly';
}> = ({x, y, w, tang = 2, gio, mau, do: mauDo, kieu = 'sach'}) => {
  const Do = HANG[kieu];
  // Đêm phủ thêm lớp sáng lên ván và khung, để kệ tách khỏi tường tối.
  const Sang = (p: {x: number; y: number; w: number; h: number}) => (gio === 'dem' ? <><Hop {...p} mau={SANG} r={5} /><Hop {...p} mau={SANG} r={5} /></> : null);
  const mauCua = (k: number) => (i: number) => mauDo[(i * 3 + Math.floor(i / mauDo.length) + k * 2) % mauDo.length] ?? mau;
  if (kieu === 'ly') {
    return (
      <Nhom x={x - w / 2} y={y}>
        {day(tang).map((k) => (
          <Nhom key={k} x={0} y={-VAN - 4 - k * O_KE}>
            {[0.12, 0.88].map((c) => <Duong key={c} d={`M${w * c - 6} 16h12v20l-12 -8Z`} mau={mau} />)}
            <Nhom x={10} y={0}><Do rong={w - 20} tang={k} mau={mauCua(k)} /></Nhom>
            <Hop x={0} y={0} w={w} h={VAN + 4} mau={mau} r={5} />
            {Sang({x: 0, y: 0, w, h: VAN + 4})}
            <Hop x={6} y={VAN + 4} w={w - 12} h={8} mau={BONG} />
          </Nhom>
        ))}
      </Nhom>
    );
  }
  const buoc = O_KE + VAN;
  const cao = tang * buoc + 32;
  return (
    <Nhom x={x - w / 2} y={y}>
      <Hop x={-6} y={-6} w={w + 12} h={14} mau={BONG} r={7} />
      <Hop x={0} y={-cao + 8} w={w} h={cao - 8} mau={mau} r={5} />
      {Sang({x: 0, y: -cao + 18, w, h: cao - 18})}
      {day(tang).map((k) => (
        <Nhom key={k} x={16} y={-18 - k * buoc}>
          {/* Hai lớp bóng chồng nhau cho lòng kệ tối hẳn hơn khung. */}
          <Hop x={0} y={-O_KE} w={w - 32} h={O_KE} mau={BONG} />
          <Hop x={0} y={-O_KE} w={w - 32} h={O_KE} mau={BONG} />
          <Nhom x={5} y={0}><Do rong={w - 42} tang={k} mau={mauCua(k)} /></Nhom>
          <Hop x={0} y={-O_KE} w={w - 32} h={11} mau={BONG} />
        </Nhom>
      ))}
      <Hop x={-9} y={-cao} w={w + 18} h={18} mau={mau} r={5} />
      {Sang({x: -9, y: -cao, w: w + 18, h: 18})}
      <Hop x={-9} y={-cao} w={w + 18} h={6} mau={SANG} r={3} />
      <Hop x={0} y={-cao + 18} w={w} h={6} mau={BONG} />
    </Nhom>
  );
};

const TRANH = {khung: MAU.go, nen: MAU.kem, troi: '#F6D58A', nui: MAU.xanhReu, nuiGan: '#4F6B68', cam: '#E07A5F', ngoc: MAU.ngoc, vang: MAU.vangDat};

const DE_TRANH = {'hoang-hon': {khung: '#96613F', nen: '#FBE8CB', troi: '#F4C67C'}, dem: {khung: '#6B5566', nen: '#8C86AE', troi: '#8F7A6A', nui: '#3B4A63', nuiGan: '#2C3850', cam: '#8A4A5E', ngoc: '#2D7F7F', vang: '#B99A3E'}} as const;

// Tranh treo tường. (x, y): góc trái trên của khung. nui: núi và mặt trời; tron: hai hình tròn chồng nhau; ke: các dải ngang.
export const KhungTranh: React.FC<{x: number; y: number; w: number; h: number; gio: Gio; kieu?: 'nui' | 'tron' | 'ke'}> = ({x, y, w, h, gio, kieu = 'nui'}) => {
  const mau = bangTheoGio(TRANH, gio, DE_TRANH);
  const k = Math.min(16, Math.max(6, Math.min(w, h) * 0.07));
  const [a, b] = [w - 2 * k, h - 2 * k];
  const r = Math.min(a, b);
  return (
    <Nhom x={x} y={y}>
      <Hop x={k * 0.4} y={k * 0.6} w={w} h={h} mau={BONG} r={k * 0.4} />
      <Hop x={0} y={0} w={w} h={h} mau={mau.khung} r={k * 0.4} />
      <svg x={k} y={k} width={a} height={b} viewBox={`0 0 ${a} ${b}`}>
        <Hop x={0} y={0} w={a} h={b} mau={kieu === 'nui' ? mau.troi : mau.nen} />
        {kieu === 'nui' ? (
          <>
            <Oval x={a * 0.7} y={b * 0.3} rx={r * 0.12} ry={r * 0.12} mau={mau.nen} />
            <Duong d={`M${-a * 0.1} ${b}L${a * 0.34} ${b * 0.4}L${a * 0.8} ${b}Z`} mau={mau.nui} />
            <Duong d={`M${a * 0.36} ${b}L${a * 0.78} ${b * 0.56}L${a * 1.2} ${b}Z`} mau={mau.nuiGan} />
          </>
        ) : null}
        {kieu === 'tron' ? (
          <>
            <Oval x={a / 2 - r * 0.14} y={b / 2 - r * 0.08} rx={r * 0.27} ry={r * 0.27} mau={mau.cam} />
            <Oval x={a / 2 + r * 0.16} y={b / 2 + r * 0.12} rx={r * 0.22} ry={r * 0.22} mau={mau.ngoc} />
          </>
        ) : null}
        {kieu === 'ke' ? [mau.ngoc, mau.vang, mau.cam, mau.nuiGan].map((m, i) => (
          <Hop key={m} x={a * 0.12} y={b * [0.12, 0.38, 0.52, 0.74][i]!} w={a * 0.76} h={b * [0.2, 0.08, 0.16, 0.14][i]!} mau={m} />
        )) : null}
      </svg>
    </Nhom>
  );
};

const BANG_TREO = {go: MAU.go, ban: '#C9925E', bang: '#3E6B5E', phan: MAU.kem, ghim: MAU.doTuoi,
  giay: [MAU.trang, MAU.vang, MAU.ngoc, '#F2A7A0']};
const DE_TREO = {
  'hoang-hon': {go: '#96613F', ban: '#C08850', bang: '#4E6A58', giay: ['#FFF0D8', '#F5C250', '#5FAE98', '#EFB287']},
  dem: {go: '#54414F', ban: '#7A6370', bang: '#27444F', phan: '#B9C3DE', ghim: '#B03A5C', giay: ['#B9BDD6', '#B5A36A', '#3F8F8B', '#A07A86']},
};

function GiayGhim({w, h, mau}: {w: number; h: number; mau: typeof BANG_TREO}) {
  const cot = Math.max(1, Math.round(w / 135));
  const hang = Math.max(1, Math.round(h / 125));
  const [ow, oh] = [w / cot, h / hang];
  return day(cot * hang).map((i) => {
    const c = i % cot;
    const d = Math.floor(i / cot);
    const so = c + d * 3;
    const gw = ow * (0.66 + ((so * 5) % 3) * 0.06);
    const gh = oh * (0.62 + ((so * 7) % 4) * 0.06);
    return (
      <Nhom key={i} x={(c + 0.5) * ow} y={(d + 0.5) * oh} xoay={(((so * 5) % 7) - 3) * 0.022}>
        <Hop x={-gw / 2 + 3} y={-gh / 2 + 5} w={gw} h={gh} mau={BONG} r={3} />
        <Hop x={-gw / 2} y={-gh / 2} w={gw} h={gh} mau={mau.giay[so % mau.giay.length]!} r={3} />
        {[0.34, 0.54, 0.74].map((k, j) => (
          <Hop key={k} x={-gw * 0.36} y={gh * (k - 0.5)} w={gw * (j === 2 ? 0.44 : 0.72)} h={gh * 0.08} mau={BONG} r={4} />
        ))}
        <Oval x={0} y={-gh * 0.4} rx={Math.min(7, gw * 0.07)} ry={Math.min(7, gw * 0.07)} mau={mau.ghim} />
      </Nhom>
    );
  });
}

// Vệt phấn, hình học và vết lau; không có chữ.
function NetPhan({w, h, mau}: {w: number; h: number; mau: string}) {
  const n = Math.min(7, Math.max(2.5, Math.min(w, h) * 0.022));
  const r = Math.min(w * 0.12, h * 0.2);
  return (
    <>
      <Nhom x={w * 0.52} y={h * 0.62} xoay={-0.12}><Hop x={-w * 0.3} y={-h * 0.12} w={w * 0.62} h={h * 0.24} mau={SANG} r={h * 0.12} /></Nhom>
      <Duong d={`M${w * 0.1} ${h * 0.66}L${w * 0.1 + r} ${h * 0.66 - r * 1.7}L${w * 0.1 + 2 * r} ${h * 0.66}Z`} mau={mau} day={n} />
      {[0.24, 0.38, 0.52].map((y, i) => <Net key={y} x1={w * 0.46} y1={h * y} x2={w * (0.88 - (i % 2) * 0.12)} y2={h * y} mau={mau} day={n} />)}
      <Duong d={`M${w * 0.46} ${h * 0.76}${day(4).map((i) => `q${w * 0.045} ${(i % 2 ? 1 : -1) * h * 0.12} ${w * 0.09} 0`).join('')}`} mau={mau} day={n} />
    </>
  );
}

// Bảng treo tường, không chữ. (x, y): góc trái trên của khung. ban: bảng tin bằng bần ghim giấy; phan: bảng phấn có máng.
export const BangTreo: React.FC<{x: number; y: number; w: number; h: number; gio: Gio; kieu?: 'ban' | 'phan'}> = ({x, y, w, h, gio, kieu = 'ban'}) => {
  const mau = bangTheoGio(BANG_TREO, gio, DE_TREO);
  const k = Math.min(16, Math.max(7, Math.min(w, h) * 0.05));
  const [a, b] = [w - 2 * k, h - 2 * k];
  return (
    <Nhom x={x} y={y}>
      <Hop x={k * 0.5} y={k * 0.7} w={w} h={h} mau={BONG} r={k * 0.6} />
      <Hop x={0} y={0} w={w} h={h} mau={mau.go} r={k * 0.6} />
      <Hop x={k} y={k} w={a} h={b} mau={kieu === 'ban' ? mau.ban : mau.bang} r={3} />
      <Hop x={k} y={k} w={a} h={k * 0.5} mau={BONG} />
      <Nhom x={k} y={k}>
        {kieu === 'ban' ? <GiayGhim w={a} h={b} mau={mau} /> : <NetPhan w={a} h={b} mau={mau.phan} />}
      </Nhom>
      {kieu === 'phan' ? (
        <>
          <Hop x={w * 0.68} y={h - k * 1.6} w={Math.min(70, w * 0.14)} h={k * 1.3} mau={mau.ban} r={3} />
          <Hop x={w * 0.56} y={h - k * 0.9} w={Math.min(34, w * 0.07)} h={k * 0.5} mau={mau.phan} r={3} />
          <Hop x={-k * 0.4} y={h - k * 0.4} w={w + k * 0.8} h={k} mau={mau.go} r={k * 0.3} />
          <Hop x={0} y={h + k * 0.6} w={w} h={k * 0.5} mau={BONG} />
        </>
      ) : null}
    </Nhom>
  );
};

const CAY = {la: '#519748', laSang: '#68AB49', chau: MAU.da, vien: MAU.trang, dat: '#7A5240', hoa: [MAU.doTuoi, MAU.vang, MAU.trang]};
const DE_CAY = {'hoang-hon': {chau: '#EDD9B8', vien: '#FBEBD0'}, dem: {la: '#24514F', laSang: '#2E655C', chau: '#9CA1C6', vien: '#B9BDD6', hoa: ['#B0406A', '#CDA843', '#B9BDD6']}};

// Chậu cây lá to đứng trên sàn, cao khoảng 455 × s. (x, y): điểm giữa đáy chậu.
export const ChauCayNen: React.FC<{x: number; y: number; gio: Gio; s?: number}> = ({x, y, gio, s = 1}) => {
  const mau = bangTheoGio(CAY, gio, DE_CAY);
  return (
    <Nhom x={x} y={y} s={s}>
      <Hop x={-78} y={-5} w={156} h={13} mau={BONG} r={6} />
      {([[-0.66, 0.84], [0.66, 0.84], [-0.3, 1.04], [0.32, 1], [0, 1.18]] as const).map(([xoay, c], i) => (
        <Nhom key={xoay} x={0} y={-132} xoay={xoay} s={c}>
          <Duong d="M0 0Q-70 -120 0 -270Q70 -120 0 0Z" mau={i % 2 ? mau.laSang : mau.la} />
          <Duong d="M0 0Q70 -120 0 -270Z" mau={BONG} />
        </Nhom>
      ))}
      <Duong d="M-72 -150H72L54 0H-54Z" mau={mau.chau} />
      <Duong d="M26 -150H72L54 0H20Z" mau={BONG} />
      <Hop x={-80} y={-164} w={160} h={28} mau={mau.vien} r={5} />
      <Hop x={-72} y={-136} w={144} h={8} mau={BONG} />
    </Nhom>
  );
};

// Bụi cây ngoài trời, rộng khoảng 250 × s, cao 112 × s. (x, y): điểm giữa chân bụi. hoa: điểm hoa ba màu.
export const BuiCay: React.FC<{x: number; y: number; gio: Gio; hoa?: boolean; s?: number}> = ({x, y, gio, hoa = false, s = 1}) => {
  const mau = bangTheoGio(CAY, gio, DE_CAY);
  return (
    <Nhom x={x} y={y} s={s}>
      <Oval x={0} y={0} rx={130} ry={11} mau={BONG} />
      <Duong d="M-126 0Q-134 -62 -78 -72Q-52 -112 4 -104Q60 -112 78 -76Q134 -62 124 0Z" mau={mau.la} />
      <Oval x={-52} y={-50} rx={44} ry={30} mau={mau.laSang} />
      <Oval x={28} y={-74} rx={42} ry={24} mau={mau.laSang} />
      <Oval x={82} y={-34} rx={28} ry={18} mau={mau.laSang} />
      <Duong d="M-126 0Q-130 -16 -124 -30Q-60 -8 0 -14T122 -28Q127 -14 124 0Z" mau={BONG} />
      {hoa ? ([[-88, -40], [-44, -70], [-14, -34], [22, -86], [54, -48], [96, -40]] as const).map(([hx, hy], i) => (
        <Fragment key={hx}>
          <Oval x={hx} y={hy} rx={10} ry={10} mau={mau.hoa[i % 3]!} />
          <Oval x={hx} y={hy} rx={3.6} ry={3.6} mau={i % 3 === 1 ? mau.hoa[0]! : mau.hoa[1]!} />
        </Fragment>
      )) : null}
    </Nhom>
  );
};
