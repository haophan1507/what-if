// Khuôn hình của một nhịp. Mỗi khuôn là một hàm ngắn để khai nhịp (dungNoi) và một component vẽ nó (DungNoi).
import {Fragment, type FC, type ReactNode} from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {mauChuCua} from '../hinh/canh/dia-diem.ts';
import {Chu, ConSo, NhanGoc, ThuocDo} from '../hinh/chu';
import {Nhom} from '../hinh/co-so';
import {clamp, ramp} from '../hinh/dong';
import {KhungHinh} from '../hinh/khung-hinh';
import {MAU} from '../hinh/mau';
import {DAU_DEN_DAT, Nguoi, type NguoiProps} from '../hinh/nguoi/Nguoi';
import {
  SanKhau, useNhip, veHinh, type ChiTiet, type DanCanh, type Hinh, type Nhip, type NhipNay, type NhipProps, type Them,
} from './nhip';
import {
  dangAn, dauCuoiMay, huongChi, mauChuTren, mocGiua, moTheoCau, nhinTai, rongChu, tamMay, trongKhoang, tuTheTai, xTai, yChu, type NhipDaXep,
} from './dien';
import type {MocMay} from './may';

const CO_NGUOI = 1.4;   // cỡ người khi dàn cảnh không khai s

const coCua = (dan: DanCanh, ten: string) => dan.nguoi[ten].s ?? dan.s ?? CO_NGUOI;

// Trạng thái của một người ở khung đang vẽ, thành props của Nguoi.
const ve = (n: NhipNay, ten: string): NguoiProps => {
  const {canh, ds, k, khung} = n;
  const d = ds[k];
  const st = d.dan.nguoi[ten];
  const ct: ChiTiet = d.nhip.nguoi?.[ten] ?? {};
  const {tayT, tayP, ...than} = tuTheTai(canh, ds, k, ten, khung);
  const doCam = veHinh(ct.doCam !== undefined ? ct.doCam : st.doCam, n);
  const tayCam = (ct.tayCam ?? st.tayCam) === 'T' ? tayT : tayP;
  const mieng = ct.mieng && n.gt(ct.mieng);
  const dangNoi = n.noi(ct.noi ?? st.noi);
  return {
    vai: st.vai, x: xTai(canh, d, ten, khung), y: st.y ?? d.dan.y, s: coCua(d.dan, ten), t: n.tCanh,
    nhin: nhinTai(canh, d, ten, khung), ...than, tayT, tayP, chiHuong: huongChi(canh, d, ten),
    noi: mieng !== undefined ? mieng > 0.02 : dangNoi, mo: mieng ?? (dangNoi ? moTheoCau(canh.cau, (canh.tu + d.tu + khung) / canh.fps) : undefined), cuoi: trongKhoang(canh, d, ct.cuoi ?? st.cuoi, khung), may: ct.may ?? st.may,
    nuaNguoi: st.nuaNguoi, ao: st.ao,
    doCam: doCam ? <Nhom x={tayCam.x} y={tayCam.y}>{doCam}</Nhom> : undefined,
  };
};

// Mọi người đang hiện trong nhịp: người nhỏ (đứng xa) vẽ trước, cùng cỡ thì từ trái sang phải.
export const CacNguoi: FC = () => {
  const n = useNhip();
  const d = n.ds[n.k];
  return Object.keys(d.dan.nguoi).filter((ten) => !dangAn(d, ten))
    .map((ten) => ({ten, p: ve(n, ten)}))
    .sort((a, b) => a.p.s! - b.p.s! || a.p.x - b.p.x)
    .map(({ten, p}) => <Nguoi key={ten} {...p} />);
};

// ---------------------------------------------------------------- lớp phụ thêm
type LopVe = 'sau' | 'truoc' | 'man';
const THUOC = {x: 1404, y: 76, cach: 160};   // góc phải trên; thẻ thứ hai trở đi xếp xuống dưới

const lopCua = (t: Them): LopVe =>
  t.loai === 'vat' ? t.lop ?? 'truoc' : t.loai === 'C' && t.lop !== 'man' ? 'truoc' : 'man';

// Màu chữ khi người viết không khai: nền 'tron' theo màu nền, nơi khác theo dữ liệu địa điểm.
const mauChuDan = ({nen, mau, gio = 'ngay'}: DanCanh): string => {
  if (nen === 'tron') return mauChuTren(mau ?? MAU.kem);
  return MAU[mauChuCua(nen, gio)];
};

const veThem = (t: Them, thu: number, n: NhipNay, mauChu: string) => {
  const tu = 'tu' in t && t.tu !== undefined ? n.at(t.tu) : 0;
  if (n.khung < tu || ('den' in t && t.den !== undefined && n.khung >= n.at(t.den))) return null;
  const giay = (n.khung - tu) / n.fps;
  switch (t.loai) {
    case 'chu': return (
      <Nhom x={t.x} y={yChu(t.y, t.co)} s={ramp(giay, 0, 0.2)}>
        <Chu chu={t.chu} x={0} y={0} co={t.co} mau={t.mau ?? mauChu} net={900} can="middle" giua rongToiDa={rongChu(t.x, t.rong)} />
      </Nhom>
    );
    case 'nhan': return <NhanGoc nhan={t.nhan} giaTri={t.giaTri} t={giay} />;
    case 'thuoc': return <ThuocDo x={t.x ?? THUOC.x} y={t.y ?? THUOC.y + thu * THUOC.cach} ten={t.nhan} phanTram={n.gt(t.phanTram)} />;
    case 'vat': return veHinh(t.C, n);
    case 'C': return <t.C />;
  }
};

// mauChu: màu mặc định của 'chu'; bỏ trống thì theo bối cảnh của dàn cảnh.
export const LopThem: FC<{them?: Them[]; lop: LopVe; mauChu?: string}> = ({them = [], lop, mauChu}) => {
  const n = useNhip();
  const mau = mauChu ?? mauChuDan(n.ds[n.k].dan);
  const thuoc = them.filter((t) => t.loai === 'thuoc');
  return them.map((t, i) => (lopCua(t) === lop
    ? <Fragment key={i}>{veThem(t, t.loai === 'thuoc' ? thuoc.indexOf(t) : 0, n, mau)}</Fragment> : null));
};

// ---------------------------------------------------------------- máy quay
// Tâm mặc định: những người có nói trong nhịp; không ai nói thì mọi người đang hiện.
// Phóng gần 1 thì nhắm giữa thân để thấy cả người, phóng càng lớn nhắm càng cao để đầu không bị cắt.
const diemNhin = (canh: NhipNay['canh'], d: NhipDaXep, khung: number, s: number): [number, number] => {
  const hien = Object.keys(d.dan.nguoi).filter((ten) => !dangAn(d, ten));
  const noi = hien.filter((ten) => d.nhip.nguoi?.[ten]?.noi ?? d.dan.nguoi[ten].noi);
  const ai = noi.length ? noi : hien;
  if (!ai.length) return [960, 540];
  const cao = 0.5 + 0.35 * clamp((s - 1) / 0.4);
  const tb = (lay: (ten: string) => number) => ai.reduce((a, ten) => a + lay(ten), 0) / ai.length;
  return [
    tb((ten) => xTai(canh, d, ten, khung)),
    tb((ten) => (d.dan.nguoi[ten].y ?? d.dan.y) - cao * DAU_DEN_DAT * coCua(d.dan, ten)),
  ];
};

// Độ phóng cận mặt cho người cỡ CO_NGUOI: đầu kể cả tóc cao chừng 40% khung. Người cỡ khác thì đổi theo để mặt vẫn to bằng ấy.
const CAN_MAT: [number, number] = [2.6, 2.6];   // đứng máy; muốn đẩy vào thì khai phong
const DUOI_MAT = 30;    // nhắm thấp hơn tâm đầu chừng này (hệ người) để thấy vai
const CAO_THAN = 241;   // từ tâm đầu tới trục nghiêng ở hông, như Nguoi

const diemMat = (n: NhipNay, ai: string): [number, number] => {
  const {dan} = n.ds[n.k];
  const s = coCua(dan, ai);
  const {nghieng} = tuTheTai(n.canh, n.ds, n.k, ai, n.khung);
  return [
    xTai(n.canh, n.ds[n.k], ai, n.khung) + CAO_THAN * Math.sin(nghieng) * s,
    (dan.nguoi[ai].y ?? dan.y) - (DAU_DEN_DAT - DUOI_MAT) * s,
  ];
};

// Máy của nhịp: mốc viết tay thì dùng nguyên, {phong, tam} thì tính cho đúng khung đang vẽ.
const mayCua = (n: NhipNay): MocMay[] => {
  const {may} = n.ds[n.k].nhip;
  if (Array.isArray(may)) return may;
  if ('mat' in may) {
    const diem = diemMat(n, may.mat);
    const ti = CO_NGUOI / coCua(n.ds[n.k].dan, may.mat);
    return [tamMay(may.phong ?? [CAN_MAT[0] * ti, CAN_MAT[1] * ti], diem, diem, n.khung / n.dur, true)];
  }
  const [dau, cuoi] = dauCuoiMay(n.ds, n.k, (d, f, s) => diemNhin(n.canh, d, f, s));
  return [mocGiua(dau, cuoi, n.khung / n.dur)];
};

// ---------------------------------------------------------------- khuôn
// Lớp đứng yên trên màn hình, mờ vào 10 khung và mờ ra 12 khung cùng lúc với Canh.
const LopMan: FC<{them?: Them[]; mo: [boolean, boolean]; mauChu?: string}> = ({them, mo, mauChu}) => {
  const {khung, dur} = useNhip();
  const kep = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const vao = mo[0] ? interpolate(khung, [0, 10], [0, 1], kep) : 1;
  const ra = mo[1] ? interpolate(khung, [dur - 12, dur], [1, 0], kep) : 1;
  return (
    <AbsoluteFill style={{opacity: Math.min(vao, ra)}}>
      <KhungHinh><LopThem them={them} lop="man" mauChu={mauChu} /></KhungHinh>
    </AbsoluteFill>
  );
};

const CoNguoi: FC<NhipProps> = ({dan, nhip, mo}) => {
  const n = useNhip();
  return (
    <>
      <SanKhau nen={dan.nen} gio={dan.gio} boCuc={dan.boCuc} mau={dan.mau} may={mayCua(n)} mo={mo} sau={dan.sau} truoc={dan.truoc}>
        {veHinh(dan.sauNguoi, n)}
        <LopThem them={nhip.them} lop="sau" />
        <CacNguoi />
        {veHinh(dan.che, n)}
        <LopThem them={nhip.them} lop="truoc" />
      </SanKhau>
      <LopMan them={nhip.them} mo={mo} />
    </>
  );
};

// Nền một màu, không có người.
const NenTron: FC<Pick<NhipProps, 'nhip' | 'mo'> & {mau: string; children: ReactNode}> = ({nhip, mo, mau, children}) => (
  <>
    <SanKhau nen="tron" mau={mau} may={mayCua(useNhip())} mo={mo}>
      <LopThem them={nhip.them} lop="sau" />
      {children}
      <LopThem them={nhip.them} lop="truoc" />
    </SanKhau>
    <LopMan them={nhip.them} mo={mo} mauChu={mauChuTren(mau)} />
  </>
);

type Khai = Omit<Nhip, 'may' | 'C' | 'vang'>;
type KhaiVat = Omit<Khai, 'nguoi'>;

// Người đứng trong khung rộng. Không khai phong, tam thì máy giữ nguyên khung của nhịp trước và đứng yên; nhịp mở đầu là toàn cảnh.
// tamDen: chỗ nhắm ở cuối nhịp, để máy lướt ngang hoặc dọc từ tam tới đó (cần phong lớn hơn 1 mới có chỗ lướt).
export const dungNoi = ({phong, tam, tamDen, ...o}: Khai & {phong?: [number, number]; tam?: [number, number]; tamDen?: [number, number]}): Nhip =>
  ({...o, may: {phong, tam, tamDen}, C: CoNguoi});

// Cận mặt người `ai`, cùng bối cảnh; máy bám theo khi người đó đi.
export const canMat = ({ai, phong, ...o}: Khai & {ai: string; phong?: [number, number]}): Nhip =>
  ({...o, may: {mat: ai, phong}, C: CoNguoi});

const VatNay: FC<{vat: Hinh}> = ({vat}) => veHinh(vat, useNhip());

// Một món đồ trên nền một màu. nen: mã màu.
export const canVat = (
  {vat, nen = MAU.kem, phong = [1, 1], tam = [960, 540], tamDen, ...o}:
  KhaiVat & {vat: Hinh; nen?: string; phong?: [number, number]; tam?: [number, number]; tamDen?: [number, number]},
): Nhip => ({
  ...o, vang: true, may: {phong, tam, tamDen},
  C: ({nhip, mo}) => <NenTron nhip={nhip} mo={mo} mau={nen}><VatNay vat={vat} /></NenTron>,
});

// ConSo tự phủ một nền kín khung; để trong suốt, vì sân khấu đã tô nền và `them` lớp 'sau' nằm giữa nền và con số.
const SoNay: FC<{so: string; nhan?: string}> = (p) => {
  const {khung, fps} = useNhip();
  return <ConSo so={p.so} ghiChu={p.nhan} mau="none" t={khung / fps} />;
};

// Màn con số lớn; chữ màu trắng nên mau phải đậm.
export const conSo = ({so, nhan, mau = MAU.do, ...o}: KhaiVat & {so: string; nhan?: string; mau?: string}): Nhip => ({
  ...o, vang: true, may: [[0, 1, 960, 540]],
  C: ({nhip, mo}) => <NenTron nhip={nhip} mo={mo} mau={mau}><SoNay so={so} nhan={nhan} /></NenTron>,
});
