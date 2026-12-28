// Bộ chạy nhịp: một cảnh là một mảng nhịp, mỗi nhịp neo vào một câu kể và kéo tới nhịp sau.
// Mọi thời điểm ghi bằng neo câu (Tg), không ghi số khung, để đổi giọng chỉ cần chạy lại mốc câu.
// Phần tính (xếp nhịp, trạng thái mang sang, dáng tay, tâm máy) nằm ở dien.ts.
import {createContext, useContext, useMemo, type ComponentProps, type FC, type ReactNode} from 'react';
import {Sequence, useCurrentFrame} from 'remotion';
import type {TenCanh} from '../hinh/canh/ds-canh';
import type {BoCuc, Gio} from '../hinh/canh/gio.ts';
import type {DangTay, May} from '../hinh/nguoi/kieu';
import type {KieuAo, TenVai} from '../hinh/nguoi/vai';
import {Canh} from './Canh';
import {CanhCtx, type Ctx} from './cau';
import {dangNoi, khungTai, xepNhip, type DiemTay, type Khoang, type NhipDaXep, type TenTay, type Tg} from './dien';
import type {MocMay} from './may';
import {theoMoc} from './moc';

export type {DiemTay, Khoang, TenTay, Tg} from './dien';

// ---------------------------------------------------------------- kiểu dữ liệu
// Những gì một hình cần biết về lúc đang vẽ.
export type NhipNay = {
  at: (tg: Tg) => number;                        // khung tính từ đầu nhịp
  gt: (moc: [Tg, number][]) => number;           // giá trị đang chạy theo các mốc, để làm đồ vật cử động
  noi: (khoang: Khoang | undefined) => boolean;
  dur: number; fps: number; khung: number;
  tCanh: number;                                 // giây từ đầu cảnh: dùng cho `t` của Nguoi và đạo cụ
  canh: Ctx; ds: NhipDaXep[]; k: number;         // cho các hàm của dien.ts
};
// Hình tĩnh, hoặc hàm vẽ theo thời gian: (n) => <KimDo x={960} y={700} t={n.tCanh} muc={n.gt([[0, 0], [2, 0.5]])} />
export type Hinh = ReactNode | ((n: NhipNay) => ReactNode);
export const veHinh = (h: Hinh, n: NhipNay): ReactNode => (typeof h === 'function' ? h(n) : h);

// Phần của một người thay đổi trong một nhịp. Góc (ngaDau, nghieng) tính bằng radian như Nguoi.
export type ChiTiet = {
  noi?: Khoang;                                  // đang nói: miệng mở theo từng tiếng của câu kể đang đọc, ngậm ở quãng lặng
  mieng?: [Tg, number][];                        // độ mở miệng 0..1 theo mốc, cho lúc không theo lời kể (ngáp, há hốc); thắng `noi`
  nhin?: 1 | -1;                                 // bỏ trống thì nhìn sang người đứng gần nhất
  quay?: number; ngaDau?: number; nghieng?: number; goi?: number;
  may?: May; cuoi?: Khoang;
  tay?: TenTay;                                  // dáng cho cả hai tay
  tayT?: TenTay | DiemTay[]; tayP?: TenTay | DiemTay[];   // riêng từng tay (trái, phải màn hình), thắng `tay`
  dangTay?: DangTay;                             // hình bàn tay cho các tay không buông
  chiHuong?: 1 | -1;                             // bỏ trống thì theo hướng nhìn
  doCam?: Hinh; tayCam?: 'T' | 'P';         // đồ vẽ với gốc ở cổ tay cầm (mặc định P); null là bỏ xuống
  x?: [Tg, number][];
  an?: boolean;
};
// Người trong dàn cảnh: chỗ đứng, cỡ, và mặc định cho mọi mục của ChiTiet.
export type NguoiDan = {vai: TenVai; x: number; y?: number; s?: number; ao?: KieuAo; nuaNguoi?: boolean} & Omit<ChiTiet, 'x'>;
export type DanCanh = {
  nen: TenCanh; gio?: Gio; boCuc?: BoCuc; mau?: string;
  y: number; s?: number;                         // mặt đất và cỡ người mặc định
  nguoi: Record<string, NguoiDan>;
  sau?: ReactNode; truoc?: ReactNode;            // hai lớp trôi lệch của Canh
  // Đồ lớn cùng lớp với người, không tách khỏi người khi máy phóng:
  sauNguoi?: Hinh;                               // vẽ trước người: đầu giường
  che?: Hinh;                                    // vẽ đè lên người: chăn, bàn, quầy
};
// Thứ gắn thêm lên một nhịp. 'chu', 'nhan', 'thuoc' đứng yên trên màn hình, không chịu máy quay;
// 'vat' ở trong cảnh, sau hoặc trước người (mặc định trước).
export type Them =
  | {loai: 'chu'; chu: string; tu: Tg; den?: Tg; x: number; y: number; co: number; mau?: string; rong?: number}   // (x, y): tâm dòng chữ
  | {loai: 'nhan'; nhan: string; giaTri: string; tu?: Tg; den?: Tg}
  | {loai: 'thuoc'; nhan: string; phanTram: [Tg, number][]; x?: number; y?: number}   // (x, y): góc trái trên, thẻ 420 × 128
  | {loai: 'vat'; C: Hinh; lop?: 'sau' | 'truoc'; tu?: Tg; den?: Tg}
  | {loai: 'C'; C: FC; lop?: 'may' | 'man'};
// tam: điểm cần nhìn, tọa độ cảnh; bỏ trống thì khuôn tự chọn. Bỏ trống cả phong và tam thì nối tiếp khung của nhịp trước. mat: bám mặt một người, phong bỏ trống thì theo cỡ người.
export type MayNhip = MocMay[] | {phong?: [number, number]; tam?: [number, number]; tamDen?: [number, number]} | {mat: string; phong?: [number, number]};
export type NhipProps = {dan: DanCanh; nhip: Nhip; mo: [boolean, boolean]};
export type Nhip = {
  neo: string; lech?: number; ten: string;
  doi?: Record<string, Partial<NguoiDan>>;       // đổi từ đầu nhịp, giữ cho các nhịp sau
  nguoi?: Record<string, ChiTiet>;               // chỉ trong nhịp này; riêng x, doCam, tayCam, nhin mang sang nhịp sau
  them?: Them[];
  may: MayNhip;
  vang?: boolean;                                // nhịp không vẽ người (cận vật, màn con số)
  C: FC<NhipProps>;
};

// ---------------------------------------------------------------- ngữ cảnh nhịp
const NhipCtx = createContext<{canh: Ctx; ds: NhipDaXep[]; k: number} | null>(null);

const useNhipCtx = () => {
  const n = useContext(NhipCtx);
  if (!n) throw new Error('useNhip() chỉ dùng trong CanhNhip');
  return n;
};

export const useNhip = (): NhipNay => {
  const {canh, ds, k} = useNhipCtx();
  const khung = useCurrentFrame();
  const d = ds[k];
  const at = (tg: Tg) => khungTai(canh, d, tg);
  return {
    at,
    gt: (moc) => theoMoc(khung, moc.map(([tg, v]): [number, number] => [at(tg), v]).sort((a, b) => a[0] - b[0])),
    noi: (khoang) => dangNoi(canh, d, khoang, khung),
    dur: d.dur, fps: canh.fps, khung,
    tCanh: (d.tu + khung) / canh.fps,
    canh, ds, k,
  };
};

// Sân khấu của một nhịp. Canh chạy theo giờ của cảnh để nền động (mây, xe) không chạy lại ở mỗi chỗ cắt;
// nội dung bên trong vẫn chạy theo giờ của nhịp. Mọi khuôn dựng hình qua đây, không gọi thẳng Canh.
export const SanKhau: FC<ComponentProps<typeof Canh>> = ({may, sau, truoc, children, ...con}) => {
  const {canh, ds, k} = useNhipCtx();
  const trongNhip = useContext(CanhCtx);
  const {tu, dur} = ds[k];
  const theoNhip = (noiDung: ReactNode) => noiDung && (
    <Sequence from={tu} durationInFrames={dur} layout="none" showInTimeline={false}>
      <CanhCtx.Provider value={trongNhip}>{noiDung}</CanhCtx.Provider>
    </Sequence>
  );
  return (
    <Sequence from={-tu} durationInFrames={tu + dur} layout="none" showInTimeline={false}>
      <CanhCtx.Provider value={canh}>
        <Canh {...con} may={may.map(([f, ...m]): MocMay => [f + tu, ...m])} sau={theoNhip(sau)} truoc={theoNhip(truoc)}>
          {theoNhip(children)}
        </Canh>
      </CanhCtx.Provider>
    </Sequence>
  );
};

// ---------------------------------------------------------------- bộ chạy
export const CanhNhip: FC<{dan: DanCanh; nhip: Nhip[]; mo?: [boolean, boolean]}> = ({dan, nhip, mo = [false, false]}) => {
  const canh = useContext(CanhCtx);
  if (!canh) throw new Error('CanhNhip chỉ dùng trong một cảnh (CanhCtx)');
  const ds = useMemo(() => xepNhip(canh, dan, nhip), [canh, dan, nhip]);
  return (
    <>
      {ds.map((d, k) => (
        <Sequence key={k} from={d.tu} durationInFrames={d.dur} name={d.nhip.ten}>
          <CanhCtx.Provider value={{...canh, i0: d.i0, tu: canh.tu + d.tu, dur: d.dur}}>
            <NhipCtx.Provider value={{canh, ds, k}}>
              <d.nhip.C dan={d.dan} nhip={d.nhip} mo={[k === 0 && mo[0], k === ds.length - 1 && mo[1]]} />
            </NhipCtx.Provider>
          </CanhCtx.Provider>
        </Sequence>
      ))}
    </>
  );
};
