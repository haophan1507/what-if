// Khuôn hình của một nhịp. Mỗi khuôn là một hàm ngắn để khai nhịp (dungNoi) và một component vẽ nó (DungNoi).
import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {Nhom} from '../hinh/co-so';
import {KhungHinh} from '../hinh/khung-hinh';
import {DAU_DEN_DAT, Nguoi, type NguoiProps} from '../hinh/nguoi/Nguoi';
import type {ChiTiet, DanCanh, Nhip, NhipProps, Them} from './nhip';
import {SanKhau, useNhip} from './nhip';
import {dangAn, nhinTai, tamMay, trongKhoang, tuTheTai, xTai} from './dien';
import type {MocMay} from './may';

const CO_NGUOI = 1.4;   // cỡ người khi dàn cảnh không khai s

const coCua = (dan: DanCanh, ten: string) => dan.nguoi[ten].s ?? dan.s ?? CO_NGUOI;

// Trạng thái của một người ở khung đang vẽ, thành props của Nguoi.
const ve = (n: ReturnType<typeof useNhip>, ten: string): NguoiProps => {
  const {canh, ds, k, khung} = n;
  const d = ds[k];
  const st = d.dan.nguoi[ten];
  const ct: ChiTiet = d.nhip.nguoi?.[ten] ?? {};
  const {tayT, tayP, ...than} = tuTheTai(canh, ds, k, ten, khung);
  const nhin = nhinTai(canh, d, ten, khung);
  const doCam = ct.doCam !== undefined ? ct.doCam : st.doCam;
  const tayCam = (ct.tayCam ?? st.tayCam) === 'T' ? tayT : tayP;
  return {
    vai: st.vai, x: xTai(canh, d, ten, khung), y: st.y ?? d.dan.y, s: coCua(d.dan, ten), t: n.tCanh,
    nhin, ...than, tayT, tayP, chiHuong: ct.chiHuong ?? st.chiHuong ?? nhin,
    noi: n.noi(ct.noi ?? st.noi), cuoi: trongKhoang(canh, d, ct.cuoi ?? st.cuoi, khung), may: ct.may ?? st.may,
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

export const LopThem: FC<{them?: Them[]; lop: 'may' | 'man'}> = ({them = [], lop}) =>
  them.map((t, i) => ((t.lop ?? 'may') === lop ? <t.C key={i} /> : null));

// Tâm mặc định: giữa thân những người có nói trong nhịp; không ai nói thì mọi người đang hiện.
const diemNhin = (n: ReturnType<typeof useNhip>, khung: number): [number, number] => {
  const d = n.ds[n.k];
  const hien = Object.keys(d.dan.nguoi).filter((ten) => !dangAn(d, ten));
  const noi = hien.filter((ten) => d.nhip.nguoi?.[ten]?.noi ?? d.dan.nguoi[ten].noi);
  const ai = noi.length ? noi : hien;
  if (!ai.length) return [960, 540];
  const tb = (lay: (ten: string) => number) => ai.reduce((a, ten) => a + lay(ten), 0) / ai.length;
  return [
    tb((ten) => xTai(n.canh, d, ten, khung)),
    tb((ten) => (d.dan.nguoi[ten].y ?? d.dan.y) - (DAU_DEN_DAT * coCua(d.dan, ten)) / 2),
  ];
};

// Máy của nhịp: mốc viết tay thì dùng nguyên, {phong, tam} thì tính cho đúng khung đang vẽ.
const mayCua = (n: ReturnType<typeof useNhip>): MocMay[] => {
  const {may} = n.ds[n.k].nhip;
  if (Array.isArray(may)) return may;
  const {phong, tam} = may;
  return [tamMay(phong, tam ?? diemNhin(n, 0), tam ?? diemNhin(n, n.dur), n.khung / n.dur, !!tam)];
};

// ---------------------------------------------------------------- đứng nói
const DungNoi: FC<NhipProps> = ({dan, nhip, mo}) => {
  const n = useNhip();
  return (
    <>
      <SanKhau nen={dan.nen} gio={dan.gio} mau={dan.mau} may={mayCua(n)} mo={mo} sau={dan.sau} truoc={dan.truoc}>
        <CacNguoi />
        {dan.che}
        <LopThem them={nhip.them} lop="may" />
      </SanKhau>
      <AbsoluteFill>
        <KhungHinh><LopThem them={nhip.them} lop="man" /></KhungHinh>
      </AbsoluteFill>
    </>
  );
};

// Người đứng trong khung rộng, máy đẩy chậm.
export const dungNoi = (
  {phong = [1, 1.06], tam, ...o}: Omit<Nhip, 'may' | 'C'> & {phong?: [number, number]; tam?: [number, number]},
): Nhip => ({...o, may: {phong, tam}, C: DungNoi});
